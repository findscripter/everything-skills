#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash, randomUUID } from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import { loadManifest } from './skill-provenance.mjs';
import { checkSkillAssets } from './check-skill-assets.mjs';
import { loadSkillRepos } from './load-skill-repos.mjs';
import { composePlan } from './skill-query.mjs';

const run = promisify(execFile);
const ROOT = path.resolve(import.meta.dirname, '..');
const REPOSITORY = 'findscripter/everything-skills';
const BODY_LIMIT = 256 * 1024, RESOURCE_LIMIT = 1024 * 1024, SNAPSHOT_LIMIT = 50 * 1024 * 1024;
const INPUT_LIMIT = 256 * 1024 * 1024;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const VOLUMES = new Set(['00-meta', '01-documents', '02-engineering', '03-data', '04-ai', '05-business', '06-creative', '07-productivity', '08-security', '09-verticals', '10-platform']);
const EXTRA_FILES = ['RESOURCES.md', 'LICENSE', 'LICENSE.md', 'LICENSE.txt', 'NOTICE', 'NOTICE.md', 'NOTICE.txt'];
const hash = value => createHash('sha256').update(value).digest('hex');
const pick = (value, fields) => Object.fromEntries(fields.filter(key => value?.[key] !== undefined).map(key => [key, value[key]]));
const inside = (parent, child) => { const rel = path.relative(parent, child); return rel === '' || (rel !== '..' && !rel.startsWith(`..${path.sep}`) && !path.isAbsolute(rel)); };
function safePath(value) {
  if (typeof value !== 'string' || !value || /[\\%\x00-\x1f:?#]/.test(value) || path.posix.isAbsolute(value) || value.split('/').some(part => !part || part.startsWith('.'))) throw new Error('API distribution path is not a normalized public relative path');
  return value;
}
function sourceUrl(commit, relative) {
  return commit ? `https://github.com/${REPOSITORY}/blob/${commit}/${relative.split('/').map(encodeURIComponent).join('/')}` : null;
}
async function gitState(root, sourceCommit) {
  if (sourceCommit !== null && !/^[a-f0-9]{40}$/.test(sourceCommit)) throw new Error('source commit must be a complete 40-character hexadecimal commit');
  let git;
  try { git = await run('git', ['rev-parse', '--show-toplevel'], { cwd: root, timeout: 10000 }); }
  catch (error) {
    try { await fs.lstat(path.join(root, '.git')); } catch (missing) { if (missing.code === 'ENOENT') return { sourceCommit, tracked: null }; throw missing; }
    throw new Error(`Cannot inspect source Git state: ${error.code || 'git failure'}`);
  }
  if (path.relative(root, await fs.realpath(git.stdout.trim())) !== '') return { sourceCommit, tracked: null };
  const command = args => run('git', args, { cwd: root, timeout: 10000, maxBuffer: SNAPSHOT_LIMIT });
  const [head, status, files] = await Promise.all([command(['rev-parse', 'HEAD']), command(['status', '--porcelain', '--untracked-files=normal']), command(['ls-files', '-z'])]);
  if (sourceCommit && sourceCommit !== head.stdout.trim()) throw new Error('Explicit source commit does not match the source checkout');
  return { sourceCommit: status.stdout.trim() ? null : head.stdout.trim(), tracked: new Set(files.stdout.split('\0').filter(Boolean)) };
}

/** Freeze public local bytes. Never import, install, fetch or run a skill. */
export async function buildApiSnapshot(root = ROOT, { sourceCommit = null } = {}) {
  root = await fs.realpath(root);
  const git = await gitState(root, sourceCommit);
  sourceCommit = git.sourceCommit;
  let bytesRead = 0;
  async function read(relative, limit, { optional = false, extra = false } = {}) {
    safePath(relative);
    if (git.tracked && !git.tracked.has(relative)) {
      if (optional || extra) return null;
      throw new Error(`Untracked distribution path: ${relative}`);
    }
    const parts = relative.split('/');
    for (let index = 0; index < parts.length; index++) {
      const current = path.join(root, ...parts.slice(0, index + 1));
      let stat;
      try { stat = await fs.lstat(current); }
      catch (error) { if (optional && error.code === 'ENOENT') return null; throw error; }
      if (stat.isSymbolicLink() || !inside(root, await fs.realpath(current))) throw new Error(`Symbolic link or scope escape: ${relative}`);
      if (index < parts.length - 1) {
        if (!stat.isDirectory()) throw new Error(`Not a distribution directory: ${relative}`);
        try { await fs.lstat(path.join(current, '.git')); throw new Error(`Nested checkout in distribution path: ${relative}`); }
        catch (error) { if (error.code !== 'ENOENT') throw error; }
      } else if (!stat.isFile() || stat.size > limit) throw new Error(`Distribution file exceeds size limit or is not regular: ${relative}`);
    }
    const bytes = await fs.readFile(path.join(root, relative));
    bytesRead += bytes.length;
    if (bytes.length > limit || bytesRead > INPUT_LIMIT) throw new Error('Distribution input byte limit exceeded');
    return bytes;
  }
  const json = async relative => JSON.parse((await read(relative, SNAPSHOT_LIMIT)).toString('utf8'));
  const index = await json('INDEX/search.json');
  if (!Array.isArray(index)) throw new Error('API catalog index must be an array');
  await read('data/skill-provenance.json', SNAPSHOT_LIMIT);
  const provenance = await loadManifest(root);
  const byName = new Map(provenance.skills.map(row => [row.name, row]));
  const assets = await json('data/skill-resources.json');
  if (assets.schema_version !== 1 || !Array.isArray(assets.skills)) throw new Error('Invalid API resource manifest');
  const resourceBytes = new Map(), resourceSets = new Map();
  for (const entry of assets.skills) {
    if (!SLUG.test(entry.name) || entry.skill_path !== byName.get(entry.name)?.local_path.replace(/\/SKILL\.md$/, '') || resourceSets.has(entry.name) || !Array.isArray(entry.resources)) throw new Error('Resource identity/path differs from provenance');
    resourceSets.set(entry.name, entry);
    for (const resource of entry.resources) {
      safePath(resource.path);
      if (!resource.path.startsWith(`${entry.skill_path}/`) || resourceBytes.has(resource.path)) throw new Error('Resource path scope or duplicate error');
      const bytes = await read(resource.path, RESOURCE_LIMIT);
      if (hash(bytes) !== resource.sha256) throw new Error(`Resource hash mismatch: ${resource.path}`);
      resourceBytes.set(resource.path, bytes);
    }
  }
  // Keep the existing immutable-source and same-skill license-pair checks.
  const assetCheck = checkSkillAssets(root);
  if (assetCheck.errors.length) throw new Error(`Invalid distribution resources: ${assetCheck.errors.map(error => error.code).join(', ')}`);
  const allIds = new Set(), skills = [];
  for (const row of index) {
    if (typeof row?.name !== 'string' || row.name.length > 120 || !SLUG.test(row.name)) throw new Error('Skill ID must be ASCII kebab-case with at most 120 characters');
    const declared = byName.get(row.name);
    const pieces = typeof row.path === 'string' ? row.path.split('/') : [];
    if (allIds.has(row.name) || !declared || declared.local_path !== row.path || pieces.length !== 3 || !VOLUMES.has(pieces[0]) || pieces[1] !== row.name || pieces[2] !== 'SKILL.md') throw new Error('Catalog identity/path differs from controlled provenance');
    allIds.add(row.name);
    if (row.status === 'deprecated') continue;
    if (!['stable', 'draft'].includes(row.status)) throw new Error(`Invalid skill status: ${row.name}`);
    const bytes = await read(row.path, BODY_LIMIT);
    if (hash(bytes) !== declared.local_sha256) throw new Error(`Skill provenance hash mismatch: ${row.name}`);
    const content = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes);
    // Match the installer boundary: gray-matter also dispatches executable engines.
    if (!/^\uFEFF?---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/.test(content)) throw new Error(`Expected plain YAML frontmatter: ${row.name}`);
    const fm = matter(content, { language: 'yaml' }).data;
    if (fm.name !== row.name || (fm.license ?? null) !== declared.declared_license || (fm.source ?? null) !== (declared.source_repository ?? null) || (fm.source_license ?? null) !== (declared.declared_source_license ?? null)) throw new Error(`Skill declaration differs from provenance: ${row.name}`);
    if (fm.metadata !== undefined && (!fm.metadata || typeof fm.metadata !== 'object' || Array.isArray(fm.metadata))) throw new Error(`Invalid skill metadata: ${row.name}`);
    if (fm.metadata?.internal !== undefined && typeof fm.metadata.internal !== 'boolean') throw new Error(`metadata.internal must be a YAML boolean: ${row.name}`);
    if (fm.metadata?.internal === true || fm.status === 'deprecated') continue;
    if (fm.status && fm.status !== row.status) throw new Error(`Skill status differs from index: ${row.name}`);
    if (fm.source_license_scope !== undefined && typeof fm.source_license_scope !== 'string') throw new Error(`Invalid source license scope: ${row.name}`);
    const skillPath = pieces.slice(0, -1).join('/');
    const resourceSet = resourceSets.get(row.name);
    const resources = (resourceSet?.resources || []).map(resource => ({ path: resource.path.slice(skillPath.length + 1), sha256: resource.sha256, bytes: resourceBytes.get(resource.path).length, encoding: 'base64', content: resourceBytes.get(resource.path).toString('base64'), license: resource.license, license_path: resource.license_path.slice(skillPath.length + 1), source_url: resource.source_url }));
    for (const name of EXTRA_FILES) {
      if (resources.some(resource => resource.path === name)) continue;
      const relative = `${skillPath}/${name}`, bytes = await read(relative, RESOURCE_LIMIT, { optional: true, extra: true });
      if (!bytes) continue;
      resources.push({ path: name, sha256: hash(bytes), bytes: bytes.length, encoding: 'base64', content: bytes.toString('base64'), license: name === 'RESOURCES.md' ? 'CC-BY-4.0' : declared.declared_source_license || declared.declared_license, source_url: sourceUrl(sourceCommit, relative) });
    }
    const quality = pick(row.quality, ['review_status', 'last_reviewed', 'source_type', 'source_freshness', 'license_confidence', 'capabilities', 'maturity', 'security_risk']);
    if (row.quality?.dependencies) quality.dependencies = pick(row.quality.dependencies, ['skills', 'tools', 'runtime']);
    const source = { declared_license: declared.declared_license, declared_source_license: declared.declared_source_license ?? null, source_license_scope: fm.source_license_scope ?? null, repository: REPOSITORY, path: row.path, url: sourceUrl(sourceCommit, row.path), upstream_repository: declared.source_repository ?? null, origin_commit_sha: declared.origin_commit_sha ?? null, origin_revision_status: declared.origin_revision_status };
    const skill = { ...pick(row, ['name', 'title', 'vol', 'domain', 'level', 'status', 'tags', 'triggers', 'description', 'path']), quality, content, sha256: declared.local_sha256, source, resources: resources.sort((a, b) => a.path.localeCompare(b.path)) };
    if (row.task_rankings) skill.task_rankings = row.task_rankings.map(rank => pick(rank, ['task', 'title', 'title_en', 'triggers', 'rank', 'reason', 'reason_en']));
    if (resourceSet) skill.resource_resolution = { resolution: resourceSet.resolution, dependencies: resourceSet.dependencies || [], notes: resourceSet.notes || [] };
    skills.push(skill);
  }
  skills.sort((a, b) => a.name.localeCompare(b.name));
  const active = new Set(skills.map(row => row.name));
  const graph = await json('INDEX/graph.json');
  if (!Array.isArray(graph.edges)) throw new Error('Invalid API graph edges');
  for (const edge of graph.edges) if (!allIds.has(edge.from) || !allIds.has(edge.to) || !['requires', 'related', 'combines_with'].includes(edge.type)) throw new Error('Graph references unknown skill or relation');
  const edges = graph.edges.filter(edge => active.has(edge.from) && active.has(edge.to)).map(edge => pick(edge, ['from', 'to', 'type']));
  const workflows = await json('data/workflows.json');
  if (!Array.isArray(workflows)) throw new Error('Invalid workflow registry');
  const ids = new Set(), strings = value => Array.isArray(value) && value.every(item => typeof item === 'string' && item.trim());
  for (const recipe of workflows) {
    if (!SLUG.test(recipe.id) || ids.has(recipe.id) || typeof recipe.title !== 'string' || !recipe.title.trim() || !/^examples\/[a-z0-9-]+\/README\.md$/.test(recipe.source || '') || !['triggers', 'inputs', 'outputs', 'limits'].every(key => strings(recipe[key])) || !recipe.inputs.length || !recipe.outputs.length || !recipe.limits.length || !Array.isArray(recipe.steps) || !recipe.steps.length) throw new Error('Invalid workflow metadata or source path');
    ids.add(recipe.id); await read(recipe.source, RESOURCE_LIMIT);
    for (const step of recipe.steps) if (!active.has(step.skill) || !strings(step.inputs) || !step.inputs.length || !strings(step.outputs) || !step.outputs.length || typeof step.check !== 'string' || !step.check.trim()) throw new Error('Workflow references an unavailable public skill or invalid handoff');
  }
  const publicWorkflows = workflows.map(recipe => ({ ...pick(recipe, ['id', 'title', 'source', 'triggers', 'inputs', 'outputs', 'limits']), steps: recipe.steps.map(step => pick(step, ['skill', 'inputs', 'outputs', 'check'])) }));
  // External records provide discovery metadata, never proxyable file bodies.
  for (const filename of await fs.readdir(path.join(root, 'data'))) {
    if (filename === 'skill-repos.availability.json' || /^skill-repos(?:\.part\d+)?\.jsonl$/.test(filename)) await read(`data/${filename}`, SNAPSHOT_LIMIT);
  }
  const repositories = (await loadSkillRepos(root)).map(repo => ({ ...pick(repo, ['full_name', 'previous_names', 'html_url', 'summary', 'summary_zh', 'section', 'license', 'license_scope', 'recommendation', 'repository_id']), upstream_state: repo.availability?.state ?? repo.upstream_snapshot?.state ?? 'unknown' }));
  const notices = { license: (await read('LICENSE', RESOURCE_LIMIT)).toString('utf8'), notice: (await read('NOTICE', RESOURCE_LIMIT)).toString('utf8') };
  const snapshot = { schema_version: 1, source_commit: sourceCommit, skills, graph: { edges }, workflows: publicWorkflows, repositories, notices };
  const encoded = JSON.stringify(snapshot);
  if (Buffer.byteLength(encoded) > SNAPSHOT_LIMIT) throw new Error('API snapshot exceeds total byte limit');
  return { schema_version: 1, revision: hash(encoded), ...snapshot };
}

const STATIC_OWNER = 'everything-skills-static-api-v1';
const STATIC_MARKER = '.everything-skills-static-api.json';
const SDK_FILES = ['client.mjs', 'skill-query.mjs', 'skill-ranking.mjs'];
const encodePath = value => value.split('/').map(encodeURIComponent).join('/');
const generatedFile = file => /^(?:index|repositories|notices|manifest|openapi)\.json$/.test(file) || /^(?:workflows|bundles)\/[a-z0-9]+(?:-[a-z0-9]+)*\.json$/.test(file) || /^skills\/[a-z0-9]+(?:-[a-z0-9]+)*(?:\.(?:json|md)|\/files\/.+\.json)$/.test(file);

async function staticDestination(root, output) {
  root = await fs.realpath(root);
  output = path.resolve(output || path.join(root, '_site/api/v1'));
  const relative = path.relative(root, output).split(path.sep).join('/');
  if (relative !== '_site/api/v1' && !/^\.qa\/[a-zA-Z0-9-]{1,80}\/api\/v1$/.test(relative)) throw new Error('Static API output must be root/_site/api/v1 or root/.qa/<test-name>/api/v1');
  let current = root;
  for (const part of relative.split('/')) {
    current = path.join(current, part);
    try {
      const stat = await fs.lstat(current);
      if (!stat.isDirectory() || stat.isSymbolicLink() || path.relative(current, await fs.realpath(current)) !== '') throw new Error('Static API output scope contains a symbolic link or non-directory');
    } catch (error) { if (error.code !== 'ENOENT') throw error; }
  }
  return { root, output, parent: path.dirname(output) };
}

async function managedOutput(output) {
  try { await fs.access(output); } catch (error) { if (error.code === 'ENOENT') return new Map(); throw error; }
  let owned = [];
  const marker = path.join(output, STATIC_MARKER);
  try {
    const stat = await fs.lstat(marker);
    if (!stat.isFile() || stat.isSymbolicLink() || stat.size > 1024 * 1024) throw new Error('Invalid managed API output marker');
    const value = JSON.parse(await fs.readFile(marker, 'utf8'));
    if (value.generator !== STATIC_OWNER || !Array.isArray(value.files) || value.files.length > 10000) throw new Error('Output is not owned by the static API builder');
    owned = value.files.map(safePath);
    if (new Set(owned).size !== owned.length || owned.some(file => !generatedFile(file))) throw new Error('Invalid managed API output file list');
  } catch (error) { if (error.code !== 'ENOENT') throw error; }
  const allowed = new Set([...owned, STATIC_MARKER, ...SDK_FILES]);
  const preserved = new Map();
  async function inspect(relative = '') {
    for (const entry of await fs.readdir(path.join(output, relative), { withFileTypes: true })) {
      const file = relative ? `${relative}/${entry.name}` : entry.name;
      if (entry.isSymbolicLink()) throw new Error('Managed API output contains a symbolic link');
      if (entry.isDirectory()) {
        if (!owned.some(item => item.startsWith(`${file}/`))) throw new Error(`Refusing unmanaged API output directory: ${file}`);
        await inspect(file);
      } else {
        if (!entry.isFile() || !allowed.has(file)) throw new Error(`Refusing unmanaged API output file: ${file}`);
        if (SDK_FILES.includes(file)) {
          if ((await fs.stat(path.join(output, file))).size > RESOURCE_LIMIT) throw new Error('SDK module exceeds output size limit');
          preserved.set(file, await fs.readFile(path.join(output, file)));
        }
      }
    }
  }
  await inspect();
  return preserved;
}

function staticOpenApi() {
  const json = summary => ({ summary, responses: { 200: { description: 'Existing static JSON artifact with data and revision metadata.' }, 404: { description: 'Artifact does not exist; GitHub Pages supplies the not-found response.' } } });
  const id = { name: 'id', in: 'path', required: true, schema: { type: 'string', pattern: '^[a-z0-9]+(?:-[a-z0-9]+)*$' } };
  const skillId = { ...id, schema: { ...id.schema, maxLength: 120 } };
  return {
    openapi: '3.1.0', info: { title: 'Everything Skills static API', version: '1.0.0', description: 'GitHub Pages hosts fixed files. Search and arbitrary composition run in the SDK or CLI; there is no query-processing backend or skill execution.' }, servers: [{ url: './' }],
    paths: {
      '/manifest.json': { get: json('Read static capabilities, file links and limits') },
      '/index.json': { get: json('Read skill metadata, graph and workflow recipes without skill bodies') },
      '/repositories.json': { get: json('Read external repository discovery metadata') },
      '/notices.json': { get: json('Read repository license and attribution notices') },
      '/skills/{id}.json': { get: { ...json('Read one current skill and its resource URLs'), parameters: [skillId] } },
      '/skills/{id}.md': { get: { summary: 'Read one current SKILL.md as unmodified UTF-8 text', parameters: [skillId], responses: { 200: { description: 'Plain skill instructions. Clean builds also publish a commit-pinned raw GitHub content_url.' }, 404: { description: 'Skill artifact does not exist.' } } } },
      '/skills/{id}/files/{resourcePath}.json': { get: { ...json('Read an inert base64 resource envelope; use the URL supplied by skill metadata'), parameters: [skillId, { name: 'resourcePath', in: 'path', required: true, description: 'Resource path segments are individually URL encoded; copy its metadata URL.', schema: { type: 'string' } }] } },
      '/workflows/{id}.json': { get: { ...json('Read an existing authored workflow plan'), parameters: [id] } },
      '/bundles/{id}.json': { get: { ...json('Read the skills in an existing authored workflow'), parameters: [id] } },
    },
  };
}

/** Publish inert, individually addressable files; GitHub Pages performs no queries. */
export async function buildStaticApi(root = ROOT, output) {
  const destination = await staticDestination(root, output);
  root = destination.root; output = destination.output;
  const preserved = await managedOutput(output);
  const snapshot = await buildApiSnapshot(root);
  const meta = { revision: snapshot.revision, source_commit: snapshot.source_commit };
  const envelope = data => ({ meta, data });
  const resourceMetadata = (id, resource) => ({ ...pick(resource, ['path', 'sha256', 'bytes', 'license', 'license_path', 'source_url']), url: `skills/${id}/files/${encodePath(resource.path)}.json` });
  const metadata = row => {
    const { content, resources, ...value } = row;
    return { ...value, content_url: snapshot.source_commit ? `https://raw.githubusercontent.com/${REPOSITORY}/${snapshot.source_commit}/${encodePath(row.path)}` : `skills/${row.name}.md`, resources: resources.map(resource => resourceMetadata(row.name, resource)) };
  };
  const publicSkills = snapshot.skills.map(metadata);
  const byId = new Map(snapshot.skills.map((row, index) => [row.name, { ...publicSkills[index], content: row.content }]));
  const artifacts = new Map();
  const add = (file, value, plain = false) => {
    safePath(file);
    if (artifacts.has(file)) throw new Error(`Duplicate static API artifact: ${file}`);
    artifacts.set(file, Buffer.from(plain ? value : JSON.stringify(value) + '\n'));
  };
  add('index.json', envelope({ skills: publicSkills, graph: snapshot.graph, workflows: snapshot.workflows }));
  add('repositories.json', envelope(snapshot.repositories));
  add('notices.json', envelope(snapshot.notices));
  for (const row of snapshot.skills) {
    add(`skills/${row.name}.json`, envelope(byId.get(row.name)));
    add(`skills/${row.name}.md`, row.content, true);
    for (const resource of row.resources) add(`skills/${row.name}/files/${resource.path}.json`, envelope(pick(resource, ['path', 'sha256', 'bytes', 'encoding', 'content', 'license', 'license_path', 'source_url'])));
  }
  for (const recipe of snapshot.workflows) {
    const plan = composePlan({ rows: publicSkills, graph: snapshot.graph, workflows: snapshot.workflows }, recipe.id);
    if (plan.kind !== 'workflow' || plan.recipe.id !== recipe.id) throw new Error('Static workflow did not resolve to its authored recipe');
    const ids = [...new Set(plan.steps.map(step => step.skill.name))];
    add(`workflows/${recipe.id}.json`, envelope({ ...plan, bundle_url: `bundles/${recipe.id}.json`, bundle_ids: ids }));
    add(`bundles/${recipe.id}.json`, envelope(ids.map(id => byId.get(id))));
  }
  const counts = { skills: snapshot.skills.length, repositories: snapshot.repositories.length, workflows: snapshot.workflows.length, resources: snapshot.skills.reduce((total, row) => total + row.resources.length, 0) };
  add('manifest.json', envelope({ name: 'Everything Skills', hosting: 'github-pages-static', execution: 'client-side-query-and-composition', counts,
    links: { index: 'index.json', repositories: 'repositories.json', openapi: 'openapi.json', notices: 'notices.json', client: 'client.mjs', workflows: Object.fromEntries(snapshot.workflows.map(row => [row.id, `workflows/${row.id}.json`])), bundles: Object.fromEntries(snapshot.workflows.map(row => [row.id, `bundles/${row.id}.json`])) },
    limits: { skill_body_bytes: BODY_LIMIT, resource_bytes: RESOURCE_LIMIT, generated_bytes: SNAPSHOT_LIMIT },
  }));
  add('openapi.json', staticOpenApi());
  const files = [...artifacts.keys()].sort();
  const marker = Buffer.from(JSON.stringify({ generator: STATIC_OWNER, files }) + '\n');
  const totalBytes = [...artifacts.values(), ...preserved.values(), marker].reduce((total, bytes) => total + bytes.length, 0);
  if (files.length > 10000 || totalBytes > SNAPSHOT_LIMIT) throw new Error('Static API output exceeds its file/byte limit');
  await fs.mkdir(destination.parent, { recursive: true });
  await staticDestination(root, output);
  // Failed staging or backup cleanup must not leave old bodies in a Pages upload.
  const stagingParent = (await staticDestination(root, path.join(root, '.qa/static-api-staging/api/v1'))).parent;
  await fs.mkdir(stagingParent, { recursive: true });
  await staticDestination(root, path.join(stagingParent, 'v1'));
  const staging = await fs.mkdtemp(path.join(stagingParent, '.v1-stage-'));
  let backup = null;
  async function removeOwned(directory) {
    if (path.dirname(directory) !== stagingParent || !/^\.v1-(?:stage|backup)-[a-zA-Z0-9-]+$/.test(path.basename(directory))) throw new Error('Refusing to remove an unowned staging path');
    try {
      if ((await fs.lstat(directory)).isSymbolicLink() || path.relative(directory, await fs.realpath(directory)) !== '') throw new Error('Staging cleanup path escaped its owner');
      await fs.rm(directory, { recursive: true });
    } catch (error) { if (error.code !== 'ENOENT') throw error; }
  }
  try {
    const queue = [...artifacts, ...preserved, [STATIC_MARKER, marker]];
    let position = 0;
    const writes = await Promise.allSettled(Array.from({ length: 8 }, async () => {
      while (position < queue.length) {
        const [file, bytes] = queue[position++], target = path.join(staging, file);
        if (!inside(staging, target)) throw new Error('Static artifact path escaped staging');
        await fs.mkdir(path.dirname(target), { recursive: true }); await fs.writeFile(target, bytes, { flag: 'wx' });
      }
    }));
    const failure = writes.find(result => result.status === 'rejected');
    if (failure) throw failure.reason;
    await staticDestination(root, output);
    await managedOutput(output);
    try {
      await fs.access(output); backup = path.join(stagingParent, `.v1-backup-${randomUUID()}`);
      await fs.rename(output, backup);
    } catch (error) { if (error.code !== 'ENOENT') throw error; }
    try { await fs.rename(staging, output); }
    catch (error) {
      if (backup) {
        try { await fs.access(output); } catch (missing) { if (missing.code === 'ENOENT') await fs.rename(backup, output); else throw missing; }
      }
      throw error;
    }
    if (backup) await removeOwned(backup);
  } finally { await removeOwned(staging); }
  return { ...meta, counts, files: files.length, bytes: totalBytes };
}

async function main(args) {
  let root = ROOT, output = null;
  for (let index = 0; index < args.length; index++) {
    if (args[index] === '--root' && args[index + 1]) root = path.resolve(args[++index]);
    else if (args[index] === '--out' && args[index + 1]) output = path.resolve(args[++index]);
    else throw new Error('Usage: node scripts/build-api.mjs [--root DIRECTORY] [--out DIRECTORY]');
  }
  const result = await buildStaticApi(root, output);
  console.log(`Built static API: ${result.counts.skills} current skills, ${result.counts.repositories} external records; revision ${result.revision}.`);
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2)).catch(error => { console.error(error.message); process.exitCode = 1; });
}
