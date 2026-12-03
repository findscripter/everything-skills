import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import http from 'node:http';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { buildApiSnapshot, buildStaticApi } from '../scripts/build-api.mjs';
import { createClient } from '../client/skills-client.mjs';

const hash = value => createHash('sha256').update(value).digest('hex');
const commit = 'a'.repeat(40);
async function fixture(t) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'everything-api-dist-'));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  const write = async (file, value) => {
    await fs.mkdir(path.dirname(path.join(root, file)), { recursive: true });
    await fs.writeFile(path.join(root, file), typeof value === 'string' || Buffer.isBuffer(value) ? value : JSON.stringify(value));
  };
  const rows = ['alpha', 'beta', 'retired', 'internal'].map(name => ({ name, title: name, status: name === 'retired' ? 'deprecated' : 'stable', path: `00-meta/${name}/SKILL.md`, vol: '00-meta', description: 'fixture task', quality: { dependencies: { skills: [], tools: ['Python 3'] } } }));
  const entries = [];
  for (const row of rows) {
    const body = `---\nname: ${row.name}\nlicense: CC-BY-SA-4.0\nstatus: ${row.status}\n${row.name === 'internal' ? 'metadata: {internal: true}\n' : ''}${row.name === 'alpha' ? 'source: example/upstream\nsource_license: MIT\nsource_license_scope: "Instructions and helper have separate license notices."\n' : ''}---\n# ${row.name}\n`;
    await write(row.path, body);
    entries.push({ name: row.name, local_path: row.path, local_sha256: hash(body), kind: row.name === 'alpha' ? 'curated' : 'native', declared_license: 'CC-BY-SA-4.0', ...(row.name === 'alpha' ? { source_repository: 'example/upstream', declared_source_license: 'MIT', origin_revision_status: 'unrecorded', origin_commit_sha: null, reference_status: 'needs-review' } : { origin_revision_status: 'native-repository-history' }) });
  }
  const resourcePath = '00-meta/alpha/scripts/helper.py';
  const licensePath = '00-meta/alpha/UPSTREAM-LICENSE.txt';
  const script = "raise RuntimeError('must never run')\n";
  await write(resourcePath, script); await write(licensePath, 'MIT fixture notice\n');
  await write('00-meta/beta/LICENSE', 'CC-BY-SA-4.0 fixture notice\n');
  const resource = (file, body) => ({ path: file, sha256: hash(body), source_url: `https://github.com/example/upstream/blob/${commit}/${file}`, license: 'MIT', license_path: licensePath });
  const resources = { schema_version: 1, skills: [{ name: 'alpha', skill_path: '00-meta/alpha', resolution: 'bundle', source: { repository: 'example/upstream', commit, path: '00-meta/alpha', url: `https://github.com/example/upstream/blob/${commit}/00-meta/alpha/SKILL.md` }, resources: [resource(resourcePath, script), resource(licensePath, 'MIT fixture notice\n')], dependencies: ['Python 3'] }] };
  const provenance = { schema_version: 1, skills: entries };
  await write('INDEX/search.json', rows); await write('data/skill-provenance.json', provenance); await write('data/skill-resources.json', resources);
  await write('INDEX/graph.json', { edges: [{ from: 'alpha', to: 'beta', type: 'combines_with' }, { from: 'beta', to: 'alpha', type: 'combines_with' }, { from: 'alpha', to: 'retired', type: 'related' }] });
  await write('data/workflows.json', [{ id: 'demo', title: 'Demo', source: 'examples/demo/README.md', triggers: ['demo'], inputs: ['input'], outputs: ['output'], limits: ['plan only'], steps: [{ skill: 'alpha', inputs: ['input'], outputs: ['output'], check: 'verify' }] }]);
  await write('examples/demo/README.md', '# Example\n');
  await write('data/skill-repos.jsonl', JSON.stringify({ full_name: 'example/external', html_url: 'https://github.com/example/external', stars: 2, summary: 'Public external metadata', license: 'MIT', skill_count: '1', status: '仅索引', section: 'vertical', repository_id: 123, local_secret: 'MUST_NOT_LEAK' }) + '\n');
  await write('LICENSE', 'Repository license notice\n'); await write('NOTICE', 'Repository attribution\n');
  return { root, write, rows, resources, provenance, resourcePath };
}

test('static publication enforces the client ID boundary and preserves the last readable index', async t => {
  const f = await fixture(t);
  async function add(name) {
    const row = { ...f.rows[1], name, title: name, path: `00-meta/${name}/SKILL.md` };
    const body = `---\nname: ${name}\nlicense: CC-BY-SA-4.0\nstatus: stable\n---\n# Boundary fixture\n`;
    f.rows.push(row);
    f.provenance.skills.push({ ...f.provenance.skills[1], name, local_path: row.path, local_sha256: hash(body) });
    await f.write(row.path, body); await f.write('INDEX/search.json', f.rows); await f.write('data/skill-provenance.json', f.provenance);
  }
  const maximum = 'a'.repeat(120), tooLong = 'b'.repeat(121);
  await add(maximum);
  const output = path.join(f.root, '_site/api/v1');
  await buildStaticApi(f.root, output);
  const contract = JSON.parse(await fs.readFile(path.join(output, 'openapi.json'), 'utf8'));
  assert.equal(contract.paths['/skills/{id}.json'].get.parameters[0].schema.maxLength, 120);
  const files = new Map(await Promise.all(['index.json', `skills/${maximum}.json`].map(async name => [name, await fs.readFile(path.join(output, name))])));
  const server = http.createServer((request, response) => {
    const item = files.get(new URL(request.url, 'http://localhost').pathname.slice('/api/v1/'.length));
    if (!item) { response.writeHead(404); response.end(); return; }
    response.setHeader('content-type', 'application/json'); response.end(item);
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => { server.closeAllConnections(); server.close(resolve); }));
  const client = createClient({ baseUrl: `http://127.0.0.1:${server.address().port}/api/v1/` });
  assert.equal((await client.getSkill(maximum)).data.name, maximum);
  assert.equal((await client.search('alpha')).data[0].name, 'alpha');
  await add(tooLong);
  await assert.rejects(buildStaticApi(f.root, output), /ID|120/i);
  assert.deepEqual(await fs.readFile(path.join(output, 'index.json')), files.get('index.json'));
  await assert.rejects(fs.access(path.join(output, `skills/${tooLong}.json`)));
});

test('API snapshot exports current instructions, declared resources and notices without executing code', async t => {
  const f = await fixture(t);
  await f.write('00-meta/alpha/.env', 'MUST_NOT_LEAK'); await f.write('00-meta/alpha/secret.txt', 'MUST_NOT_LEAK');
  const result = await buildApiSnapshot(f.root, { sourceCommit: commit });
  assert.equal(result.schema_version, 1);
  assert.match(result.revision, /^[a-f0-9]{64}$/);
  assert.equal(result.source_commit, commit);
  assert.deepEqual(result.skills.map(row => row.name), ['alpha', 'beta']);
  const skill = result.skills[0];
  assert.equal(skill.content, await fs.readFile(path.join(f.root, f.rows[0].path), 'utf8'));
  assert.equal(skill.sha256, hash(skill.content));
  assert.equal(skill.source.declared_license, 'CC-BY-SA-4.0');
  assert.equal(skill.source.declared_source_license, 'MIT');
  assert.equal(skill.source.source_license_scope, 'Instructions and helper have separate license notices.');
  assert.equal(skill.source.origin_commit_sha, null);
  assert.equal(skill.resources.find(row => row.path === 'scripts/helper.py').encoding, 'base64');
  assert.equal(Buffer.from(skill.resources.find(row => row.path === 'scripts/helper.py').content, 'base64').toString(), "raise RuntimeError('must never run')\n");
  assert.ok(result.skills[1].resources.some(row => row.path === 'LICENSE'));
  assert.equal(result.notices.notice, 'Repository attribution\n');
  assert.ok(result.graph.edges.every(edge => edge.from !== 'retired' && edge.to !== 'retired'));
  assert.equal(result.workflows[0].steps[0].skill, 'alpha');
  assert.equal(result.repositories[0].full_name, 'example/external');
  assert.doesNotMatch(JSON.stringify(result), /MUST_NOT_LEAK|absolute_path|skill_dir|local_secret/);
  assert.ok(!JSON.stringify(result).includes(f.root));
  assert.deepEqual(await buildApiSnapshot(f.root, { sourceCommit: commit }), result);
});

test('API snapshot rejects executable frontmatter before parsing skill metadata', async t => {
  for (const language of ['javascript', 'js']) await t.test(language, async t => {
    const f = await fixture(t);
    const marker = '__everythingSkillsApiFrontmatterTest';
    t.after(() => { delete globalThis[marker]; });
    const body = `---${language}\n(globalThis.${marker} = true, { name: 'beta', license: 'CC-BY-SA-4.0', status: 'stable' })\n---\n# beta\n`;
    await f.write(f.rows[1].path, body);
    f.provenance.skills[1].local_sha256 = hash(body);
    await f.write('data/skill-provenance.json', f.provenance);
    try { await assert.rejects(buildApiSnapshot(f.root), /plain YAML frontmatter/i); }
    finally { assert.equal(globalThis[marker], undefined, 'Skill metadata must not execute JavaScript'); }
  });
});

test('static API preserves BOM bytes through publication and SDK reads', async t => {
  const f = await fixture(t);
  const bytes = Buffer.concat([Buffer.from([0xef, 0xbb, 0xbf]), await fs.readFile(path.join(f.root, f.rows[1].path))]);
  await f.write(f.rows[1].path, bytes);
  f.provenance.skills[1].local_sha256 = hash(bytes);
  await f.write('data/skill-provenance.json', f.provenance);
  const output = path.join(f.root, '_site/api/v1');
  await buildStaticApi(f.root, output);
  const published = new Map(await Promise.all(['index.json', 'skills/beta.json', 'skills/beta.md'].map(async name => [name, await fs.readFile(path.join(output, name))])));
  const server = http.createServer((request, response) => {
    const name = new URL(request.url, 'http://localhost').pathname.slice('/api/v1/'.length);
    if (!published.has(name)) { response.writeHead(404); response.end(); return; }
    response.setHeader('content-type', name.endsWith('.json') ? 'application/json' : 'text/plain');
    response.end(published.get(name));
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => { server.closeAllConnections(); server.close(resolve); }));
  const client = createClient({ baseUrl: `http://127.0.0.1:${server.address().port}/api/v1/` });
  const detail = await client.getSkill('beta');
  const bundle = await client.bundle(['beta']);
  assert.deepEqual(published.get('skills/beta.md'), bytes);
  for (const row of [detail.data, bundle.data[0]]) {
    assert.deepEqual(Buffer.from(row.content), bytes);
    assert.equal(hash(row.content), row.sha256);
  }
});

test('invalid repository aliases fail static publication without replacing the last valid snapshot', async t => {
  const f = await fixture(t);
  const row = JSON.parse((await fs.readFile(path.join(f.root, 'data/skill-repos.jsonl'), 'utf8')).trim());
  row.previous_names = ['old/alias'];
  await f.write('data/skill-repos.jsonl', JSON.stringify(row) + '\n');
  const output = path.join(f.root, '_site/api/v1');
  await buildStaticApi(f.root, output);
  const before = await fs.readFile(path.join(output, 'repositories.json'));
  assert.deepEqual(JSON.parse(before).data[0].previous_names, ['old/alias']);
  for (const previousNames of ['old/alias', null, 123, [''], [123], ['invalid/name/extra'], ['bad owner/repo'], ['../repo'], ['owner/..']]) {
    row.previous_names = previousNames;
    await f.write('data/skill-repos.jsonl', JSON.stringify(row) + '\n');
    await assert.rejects(buildStaticApi(f.root, output), /previous_names/);
    assert.deepEqual(await fs.readFile(path.join(output, 'repositories.json')), before);
  }
});

test('API snapshot rejects mismatched catalog identity, stale bytes and invalid source commits', async t => {
  for (const scenario of ['outside', 'in-repository', 'body-hash', 'resource-hash', 'source-commit']) await t.test(scenario, async t => {
    const f = await fixture(t);
    if (scenario === 'outside') f.rows[0].path = '../SKILL.md';
    if (scenario === 'in-repository') f.rows[0].path = '00-meta/beta/SKILL.md';
    await f.write('INDEX/search.json', f.rows);
    if (scenario === 'body-hash') await f.write(f.rows[0].path, 'Changed content\n');
    if (scenario === 'resource-hash') await f.write(f.resourcePath, 'Changed resource\n');
    await assert.rejects(buildApiSnapshot(f.root, { sourceCommit: scenario === 'source-commit' ? 'main' : commit }), /path|identity|hash|commit|scope|provenance/i);
  });
});

test('API snapshot bounds body and resource bytes and rejects cross-skill and symlink resources', async t => {
  for (const scenario of ['body-size', 'resource-size', 'cross-skill', 'symlink']) await t.test(scenario, async t => {
    const f = await fixture(t);
    if (scenario === 'body-size') {
      const body = 'x'.repeat(262145); await f.write(f.rows[0].path, body); f.provenance.skills[0].local_sha256 = hash(body); await f.write('data/skill-provenance.json', f.provenance);
    }
    if (scenario === 'resource-size') {
      const body = 'x'.repeat(1048577); await f.write(f.resourcePath, body); f.resources.skills[0].resources[0].sha256 = hash(body); await f.write('data/skill-resources.json', f.resources);
    }
    if (scenario === 'cross-skill') { f.resources.skills[0].resources[0].path = '00-meta/beta/LICENSE'; await f.write('data/skill-resources.json', f.resources); }
    if (scenario === 'symlink') {
      await fs.unlink(path.join(f.root, f.resourcePath));
      try { await fs.symlink(path.join(f.root, 'NOTICE'), path.join(f.root, f.resourcePath)); }
      catch (error) { if (error.code === 'EPERM') { t.skip('File symlinks require Windows privilege'); return; } throw error; }
    }
    await assert.rejects(buildApiSnapshot(f.root), /large|limit|scope|path|symlink|symbolic/i);
  });
});

test('API snapshot does not publish untracked extras or label dirty bytes with a Git commit', async t => {
  const f = await fixture(t);
  const git = (...args) => execFileSync('git', args, { cwd: f.root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  git('init', '-q'); git('config', 'core.autocrlf', 'false'); git('add', '.');
  git('-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.invalid', '-c', 'commit.gpgsign=false', 'commit', '-qm', 'Fixture');
  const clean = await buildApiSnapshot(f.root);
  assert.equal(clean.source_commit, git('rev-parse', 'HEAD'));
  await f.write('00-meta/alpha/RESOURCES.md', 'MUST_NOT_LEAK_UNTRACKED');
  const dirty = await buildApiSnapshot(f.root);
  assert.equal(dirty.source_commit, null);
  assert.ok(!dirty.skills[0].resources.some(row => row.path === 'RESOURCES.md'));
  assert.doesNotMatch(JSON.stringify(dirty), /MUST_NOT_LEAK_UNTRACKED/);
  await f.write('data/skill-repos.part99.jsonl', JSON.stringify({ full_name: 'example/private-draft', html_url: 'https://github.com/example/private-draft', stars: 0, summary: 'UNREVIEWED_PRIVATE_DRAFT', license: 'MIT', skill_count: '1', status: '仅索引', section: 'vertical' }) + '\n');
  await assert.rejects(buildApiSnapshot(f.root), /Untracked distribution path/);
});

test('API snapshot rejects resource-directory junctions and non-boolean internal flags', async t => {
  const f = await fixture(t);
  const target = await fs.mkdtemp(path.join(os.tmpdir(), 'everything-api-outside-'));
  t.after(() => fs.rm(target, { recursive: true, force: true }));
  await fs.writeFile(path.join(target, 'helper.py'), 'PRIVATE_OUTSIDE_BYTES');
  await fs.rm(path.join(f.root, '00-meta/alpha/scripts'), { recursive: true });
  await fs.symlink(target, path.join(f.root, '00-meta/alpha/scripts'), process.platform === 'win32' ? 'junction' : 'dir');
  await assert.rejects(buildApiSnapshot(f.root), /symbolic|scope/i);
  const other = await fixture(t);
  const file = other.rows[3].path;
  const bytes = (await fs.readFile(path.join(other.root, file), 'utf8')).replace('internal: true', 'internal: "true"');
  await other.write(file, bytes); other.provenance.skills[3].local_sha256 = hash(bytes); await other.write('data/skill-provenance.json', other.provenance);
  await assert.rejects(buildApiSnapshot(other.root), /YAML boolean/);
});

test('static API publishes metadata, selected content, inert resources and all four workflow bundles', async t => {
  const f = await fixture(t);
  const recipe = JSON.parse(await fs.readFile(path.join(f.root, 'data/workflows.json'), 'utf8'))[0];
  const recipes = ['demo', 'review', 'write', 'compare'].map((id, i) => ({ ...recipe, id, steps: [{ ...recipe.steps[0], skill: i % 2 ? 'beta' : 'alpha' }] }));
  await f.write('data/workflows.json', recipes);
  const output = path.join(f.root, '_site/api/v1');
  await buildStaticApi(f.root, output);
  const read = async relative => JSON.parse(await fs.readFile(path.join(output, relative), 'utf8'));
  const index = await read('index.json'), manifest = await read('manifest.json');
  assert.equal(manifest.data.hosting, 'github-pages-static');
  assert.equal(manifest.data.execution, 'client-side-query-and-composition');
  assert.equal(manifest.data.counts.skills, 2);
  assert.deepEqual(index.data.skills.map(row => row.name), ['alpha', 'beta']);
  assert.doesNotMatch(JSON.stringify(index.data), /"content":|"encoding":/);
  const alpha = index.data.skills[0], detail = await read('skills/alpha.json');
  assert.deepEqual(index.meta, detail.meta); assert.deepEqual(index.meta, manifest.meta);
  assert.equal(detail.data.content, await fs.readFile(path.join(f.root, f.rows[0].path), 'utf8'));
  assert.equal(alpha.content_url, 'skills/alpha.md');
  assert.equal(await fs.readFile(path.join(output, 'skills/alpha.md'), 'utf8'), detail.data.content);
  const resource = alpha.resources.find(row => row.path === 'scripts/helper.py');
  assert.equal(resource.url, 'skills/alpha/files/scripts/helper.py.json');
  const file = await read(resource.url);
  assert.deepEqual(file.meta, index.meta);
  assert.equal(file.data.encoding, 'base64');
  assert.equal(hash(Buffer.from(file.data.content, 'base64')), resource.sha256);
  await assert.rejects(fs.access(path.join(output, 'skills/alpha/files/scripts/helper.py')));
  for (const recipe of recipes) {
    const plan = await read(`workflows/${recipe.id}.json`), bundle = await read(`bundles/${recipe.id}.json`);
    assert.deepEqual(plan.meta, index.meta); assert.deepEqual(bundle.meta, index.meta);
    assert.equal(plan.data.execution, 'plan-only'); assert.equal(plan.data.ordered, true);
    assert.equal(plan.data.bundle_url, `bundles/${recipe.id}.json`);
    assert.deepEqual(plan.data.bundle_ids, recipe.steps.map(step => step.skill));
    assert.deepEqual(bundle.data.map(row => row.name), plan.data.bundle_ids);
    assert.equal(typeof bundle.data[0].content, 'string');
    assert.ok(!Object.hasOwn(plan.data.steps[0].skill, 'content'));
  }
  assert.equal((await read('repositories.json')).data[0].full_name, 'example/external');
  assert.equal((await read('notices.json')).data.notice, 'Repository attribution\n');
  const openapi = await read('openapi.json');
  assert.ok(openapi.paths['/skills/{id}.json']);
  assert.ok(!openapi.paths['/skills'] && !openapi.paths['/compose'] && !openapi.paths['/bundles']);
  assert.ok(!JSON.stringify(openapi).includes('"name":"q"'));
});

test('static API removes archived, deleted and removed-resource artifacts while preserving SDK modules', async t => {
  const f = await fixture(t), output = path.join(f.root, '_site/api/v1');
  await buildStaticApi(f.root, output);
  for (const name of ['client.mjs', 'skill-query.mjs', 'skill-ranking.mjs']) await fs.writeFile(path.join(output, name), '// SDK remains owned by the site build\n');
  f.resources.skills[0].resources = f.resources.skills[0].resources.filter(row => row.path !== f.resourcePath);
  await f.write('data/skill-resources.json', f.resources);
  await buildStaticApi(f.root, output);
  await assert.rejects(fs.access(path.join(output, 'skills/alpha/files/scripts/helper.py.json')));
  f.rows[0].status = 'deprecated';
  await f.write('INDEX/search.json', f.rows.filter(row => row.name !== 'beta'));
  f.provenance.skills = f.provenance.skills.filter(row => row.name !== 'beta');
  await f.write('data/skill-provenance.json', f.provenance);
  await f.write('INDEX/graph.json', { edges: [] }); await f.write('data/workflows.json', []);
  await buildStaticApi(f.root, output);
  for (const relative of ['skills/alpha.json', 'skills/alpha.md', 'skills/beta.json', 'skills/alpha/files/UPSTREAM-LICENSE.txt.json', 'workflows/demo.json', 'bundles/demo.json']) await assert.rejects(fs.access(path.join(output, relative)));
  for (const name of ['client.mjs', 'skill-query.mjs', 'skill-ranking.mjs']) assert.equal(await fs.readFile(path.join(output, name), 'utf8'), '// SDK remains owned by the site build\n');
});

test('static API pins clean source commits and rejects unmanaged or escaping output targets', async t => {
  const f = await fixture(t), output = path.join(f.root, '.qa/static-probe/api/v1');
  const git = (...args) => execFileSync('git', args, { cwd: f.root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  await f.write('.gitignore', '_site/\n.qa/\n');
  git('init', '-q'); git('config', 'core.autocrlf', 'false'); git('add', '.');
  git('-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.invalid', '-c', 'commit.gpgsign=false', 'commit', '-qm', 'Fixture');
  await buildStaticApi(f.root, output);
  const index = JSON.parse(await fs.readFile(path.join(output, 'index.json'), 'utf8'));
  assert.equal(index.meta.source_commit, git('rev-parse', 'HEAD'));
  assert.equal(index.data.skills[0].content_url, `https://raw.githubusercontent.com/findscripter/everything-skills/${index.meta.source_commit}/00-meta/alpha/SKILL.md`);
  const outside = await fs.mkdtemp(path.join(os.tmpdir(), 'everything-static-outside-'));
  t.after(() => fs.rm(outside, { recursive: true, force: true }));
  await fs.writeFile(path.join(outside, 'keep.txt'), 'Preserve');
  await assert.rejects(buildStaticApi(f.root, outside), /output|scope/i);
  assert.equal(await fs.readFile(path.join(outside, 'keep.txt'), 'utf8'), 'Preserve');
  await fs.symlink(outside, path.join(f.root, '.qa/junction-test'), process.platform === 'win32' ? 'junction' : 'dir');
  await assert.rejects(buildStaticApi(f.root, path.join(f.root, '.qa/junction-test/api/v1')), /symbolic|scope/i);
  assert.equal(await fs.readFile(path.join(outside, 'keep.txt'), 'utf8'), 'Preserve');
  const markerFile = path.join(output, '.everything-skills-static-api.json');
  const marker = JSON.parse(await fs.readFile(markerFile, 'utf8'));
  marker.files.push('user-notes.txt');
  await fs.writeFile(markerFile, JSON.stringify(marker)); await fs.writeFile(path.join(output, 'user-notes.txt'), 'Preserve');
  await assert.rejects(buildStaticApi(f.root, output), /managed.*file list/i);
  assert.equal(await fs.readFile(path.join(output, 'user-notes.txt'), 'utf8'), 'Preserve');
  await f.write('_site/api/v1/user-notes.txt', 'Preserve');
  await assert.rejects(buildStaticApi(f.root, path.join(f.root, '_site/api/v1')), /unmanaged|owned/i);
  assert.equal(await fs.readFile(path.join(f.root, '_site/api/v1/user-notes.txt'), 'utf8'), 'Preserve');
});
