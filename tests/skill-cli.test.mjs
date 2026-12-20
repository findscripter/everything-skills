import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync, execFile } from 'node:child_process';
import http from 'node:http';
import path from 'node:path';
import fs from 'node:fs';
import os from 'node:os';

const root = path.resolve(import.meta.dirname, '..');
const cli = path.join(root, 'scripts', 'everything-skills.mjs');
function run(...args) {
  return execFileSync(process.execPath, [cli, ...args], { cwd: root, encoding: 'utf8' }).trim();
}

test('search returns ranked JSON skill entries', () => {
  const rows = JSON.parse(run('search', '无障碍审计', '--limit', '2', '--json'));
  assert.equal(rows.length, 2);
  assert.ok(rows.some(row => ['wcag-22-audit-patterns', 'accessibility-wcag-audit'].includes(row.name)));
  assert.ok(rows[0].score > 0);
});

test('list filters by domain', () => {
  const rows = JSON.parse(run('list', '--domain', 'frontend', '--limit', '3', '--json'));
  assert.ok(rows.length > 0 && rows.length <= 3);
  assert.ok(rows.every(row => row.domain.includes('frontend')));
});

test('why exposes graph relations', () => {
  const result = JSON.parse(run('why', 'agent-self-reflection', '--json'));
  assert.equal(result.skill.id, 'agent-self-reflection');
  assert.ok(result.relations.length > 0);
});

test('repo resolves indexed repository', () => {
  const result = JSON.parse(run('repo', 'anthropics/skills', '--json'));
  assert.equal(result.full_name, 'anthropics/skills');
  assert.equal(result.license, 'Apache-2.0');
});

test('search eval fixture passes', () => {
  const result = JSON.parse(run('eval', '--json'));
  assert.ok(result.total >= 8);
  assert.equal(result.passed, result.total);
});

test('installed entry searches from a different working directory', () => {
  const output = execFileSync(process.execPath, [path.join(root, 'bin/everything-skills.mjs'), 'search', '代码库导览', '--json'], { cwd: os.tmpdir(), encoding: 'utf8' });
  assert.equal(JSON.parse(output)[0].name, 'codebase-onboarding-doc');
});

test('show returns the actual skill and its resource base without changing cwd', () => {
  const output = execFileSync(process.execPath, [cli, '--root', root, 'show', 'api-design-reviewer', '--json'], { cwd: os.tmpdir(), encoding: 'utf8' });
  const result = JSON.parse(output);
  assert.equal(result.content, fs.readFileSync(path.join(root, result.path), 'utf8'));
  assert.equal(result.absolute_path, fs.realpathSync(path.join(root, result.path)));
  assert.equal(result.skill_dir, path.dirname(result.absolute_path));
  assert.equal(result.name, 'api-design-reviewer');
});

test('compose exposes the documented API workflow with explicit handoffs', () => {
  const result = JSON.parse(run('compose', 'api-review', '--json'));
  assert.equal(result.kind, 'workflow');
  assert.equal(result.execution, 'plan-only');
  assert.equal(result.recipe.id, 'api-review');
  assert.deepEqual(result.steps.map(step => step.skill.name), ['api-design-reviewer', 'api-security-best-practices']);
  assert.ok(result.steps.every(step => step.inputs.length && step.outputs.length && step.check));
  assert.ok(result.recipe.limits.length);
});

function catalogFixture(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'everything-skills-cli-'));
  t.after(() => {
    assert.equal(path.dirname(dir), fs.realpathSync(os.tmpdir()));
    fs.rmSync(dir, { recursive: true, force: true });
  });
  for (const folder of ['INDEX', 'data', '00-meta/alpha', '00-meta/beta', '00-meta/retired']) fs.mkdirSync(path.join(dir, folder), { recursive: true });
  const rows = ['alpha', 'beta', 'retired'].map(name => ({ name, title: name, description: 'fixture task', status: name === 'retired' ? 'deprecated' : 'stable', path: `00-meta/${name}/SKILL.md` }));
  for (const row of rows) fs.writeFileSync(path.join(dir, row.path), `# ${row.name}\n`);
  const write = (file, value) => fs.writeFileSync(path.join(dir, file), JSON.stringify(value));
  write('INDEX/search.json', rows);
  write('INDEX/graph.json', { nodes: rows.map(row => ({ id: row.name })), edges: [
    { from: 'alpha', to: 'beta', type: 'combines_with' },
    { from: 'beta', to: 'alpha', type: 'combines_with' },
    { from: 'alpha', to: 'retired', type: 'combines_with' },
  ] });
  write('data/workflows.json', []);
  const invoke = (...args) => spawnSync(process.execPath, [cli, '--root', dir, ...args], { cwd: os.tmpdir(), encoding: 'utf8' });
  return { dir, rows, write, invoke };
}

const repoRow = {
  full_name: 'demo/entry', html_url: 'https://github.com/demo/entry', stars: 2,
  summary: 'Try [skill](SKILL.md) and ![image](../logo.png).', license: 'MIT',
  status: '仅索引', section: 'other', skill_count: 1,
  upstream_snapshot: { state: 'unavailable', checked_at: '2026-01-01' },
  current_review: { schema_version: 1, status: 'closed-unavailable', reviewed_at: '2026-01-01', commit: null, tree: null, fields: {} },
};

test('repo requires a nonempty query and warns on historical records', t => {
  const { write, invoke } = catalogFixture(t);
  write('data/skill-repos.jsonl', repoRow);
  for (const args of [[], ['   '], ['--json']]) {
    const invalid = invoke('repo', ...args);
    assert.notEqual(invalid.status, 0);
    assert.doesNotMatch(invalid.stdout, /demo\/entry/);
    assert.match(invalid.stderr, /repo/);
  }
  const result = invoke('repo', 'demo/entry');
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /不可访问.*历史/);
});

test('availability rechecks preserve review eligibility and reject conflicting identities', t => {
  const { write, invoke } = catalogFixture(t);
  write('data/skill-repos.jsonl', repoRow);
  const check = { full_name: repoRow.full_name, repository_id: 123, state: 'active', commit: 'a'.repeat(40), tree: 'b'.repeat(40) };
  write('data/skill-repos.availability.json', { schema_version: 1, checked_at: '2026-02-01', repositories: [check] });
  const result = invoke('repo', 'demo/entry', '--json');
  assert.equal(result.status, 0, result.stderr);
  const row = JSON.parse(result.stdout);
  assert.equal(row.repository_id, 123);
  assert.equal(row.availability.state, 'active');
  assert.equal(row.availability.checked_at, '2026-02-01');
  assert.deepEqual(row.upstream_snapshot, repoRow.upstream_snapshot);
  assert.equal(row.recommendation, 'historical-only');
  assert.equal(row.stars, repoRow.stars);
  assert.match(invoke('repo', 'demo/entry').stdout, /可访问.*历史/);
  write('data/skill-repos.jsonl', { ...repoRow, upstream_snapshot: { state: 'unavailable', checked_at: '2026-03-02' } });
  assert.match(invoke('repo', 'demo/entry').stdout, /不可访问.*历史/);
  write('data/skill-repos.jsonl', { ...repoRow, repository_id: 456 });
  assert.notEqual(invoke('repo', 'demo/entry', '--json').status, 0);
  write('data/skill-repos.jsonl', repoRow);
  write('data/skill-repos.availability.json', { schema_version: 1, checked_at: '2026-02-01', repositories: [{ ...check, tree: check.commit }] });
  assert.notEqual(invoke('repo', 'demo/entry', '--json').status, 0);
});

function copyRepoScripts(dir) {
  fs.mkdirSync(path.join(dir, 'scripts'));
  for (const name of ['build-skill-repos.mjs', 'load-skill-repos.mjs', 'skill-ranking.mjs'])
    fs.copyFileSync(path.join(root, 'scripts', name), path.join(dir, 'scripts', name));
}

test('alias snapshot can be regenerated and checked after a repository rename', t => {
  const { dir, write } = catalogFixture(t);
  copyRepoScripts(dir);
  const invoke = flag => spawnSync(process.execPath, ['scripts/load-skill-repos.mjs', flag], { cwd: dir, encoding: 'utf8' });
  const current = { ...repoRow, repository_id: 123, previous_names: ['demo/first'], identity_checked_at: '2026-01-03' };
  write('data/skill-repos.jsonl', current);
  assert.notEqual(invoke('--check').status, 0);
  assert.equal(invoke('--write').status, 0);
  assert.equal(invoke('--check').status, 0);
  write('data/skill-repos.jsonl', { ...current, previous_names: ['demo/first', 'demo/second'] });
  assert.notEqual(invoke('--check').status, 0);
  assert.equal(invoke('--write').status, 0);
  const saved = JSON.parse(fs.readFileSync(path.join(dir, 'data/skill-repos.identity-aliases.json'), 'utf8'));
  assert.deepEqual(saved.aliases[0].previous_names, ['demo/first', 'demo/second']);
});

test('repository index keeps summary links inert and derives the latest batch from metadata', t => {
  const { dir, write } = catalogFixture(t);
  write('data/skill-repos.jsonl', repoRow);
  copyRepoScripts(dir);
  fs.writeFileSync(path.join(dir, 'data/skill-repos.meta.md'), '{{LATEST_BATCH}}\n\npart93（2026-01-02）新增 1\n\npart101（2026-02-03）新增 1\n');
  const output = execFileSync(process.execPath, ['scripts/build-skill-repos.mjs', '--lang=en'], { cwd: dir, encoding: 'utf8' });
  assert.match(output, /1 indexed/);
  const index = fs.readFileSync(path.join(dir, 'INDEX/skill-repos.md'), 'utf8');
  assert.doesNotMatch(index, /\]\((?:SKILL\.md|\.\.\/logo\.png)\)/);
  assert.match(index, /\[demo\/entry\]\(https:\/\/github.com\/demo\/entry\)/);
  assert.match(index.split('part93')[0], /2026-02-03.*part101/);
});

test('task recommendations rank alternatives, explain the choice and preserve exact IDs', t => {
  const { rows, write, invoke } = catalogFixture(t);
  for (const [index, row] of rows.entries()) row.task_rankings = [{ task: 'fixture-task', title: 'Fixture task', title_en: 'Fixture task', triggers: ['fixture task', 'alpha'], rank: index === 0 ? 2 : 1, reason: 'Reviewed scope', reason_en: 'Reviewed scope' }];
  rows[0].triggers = ['fixture task'];
  write('INDEX/search.json', rows);
  const found = JSON.parse(invoke('search', 'fixture task', '--json').stdout);
  assert.deepEqual(found.map(row => row.name), ['beta', 'alpha']);
  assert.equal(found[0].recommendation.rank, 1);
  assert.equal(found[0].recommendation.reason, 'Reviewed scope');
  assert.deepEqual(JSON.parse(invoke('search', '  FIXTURE   TASK  ', '--json').stdout).slice(0,2).map(row => row.name), ['beta', 'alpha']);
  assert.ok(invoke('search', 'fixture task').stdout.includes('fixture-task #1'));
  assert.equal(JSON.parse(invoke('search', 'alpha', '--json').stdout)[0].name, 'alpha');
  assert.ok(!JSON.parse(invoke('search', 'fixture', '--json').stdout)[0].recommendation);
});

test('compose deduplicates reverse declarations, excludes archives and invents no order', t => {
  const { invoke } = catalogFixture(t);
  const result = invoke('compose', 'alpha', '--json');
  assert.equal(result.status, 0, result.stderr);
  const plan = JSON.parse(result.stdout);
  assert.equal(plan.kind, 'suggestions');
  assert.equal(plan.ordered, false);
  assert.equal(plan.execution, 'plan-only');
  assert.deepEqual(plan.combinations.map(row => row.name), ['beta']);
});

test('show rejects paths outside the catalog and missing skills', t => {
  const { rows, write, invoke } = catalogFixture(t);
  rows[0].path = '../SKILL.md';
  write('INDEX/search.json', rows);
  const escaped = invoke('show', 'alpha', '--json');
  assert.equal(escaped.status, 1);
  assert.match(escaped.stderr, /越界|outside/i);
  assert.equal(invoke('show', 'missing', '--json').status, 1);
  assert.equal(invoke('show', 'retired', '--json').status, 1);
  assert.equal(invoke('show', 'retired', '--include-deprecated', '--json').status, 0);
});

test('show rejects a skill directory linked outside the catalog', t => {
  const { dir, invoke } = catalogFixture(t);
  fs.unlinkSync(path.join(dir, '00-meta/alpha/SKILL.md'));
  fs.rmdirSync(path.join(dir, '00-meta/alpha'));
  try { fs.symlinkSync(os.tmpdir(), path.join(dir, '00-meta/alpha'), process.platform === 'win32' ? 'junction' : 'dir'); }
  catch (error) { if (error.code === 'EPERM') { t.skip('symlink creation unavailable'); return; } throw error; }
  const result = invoke('show', 'alpha', '--json');
  assert.equal(result.status, 1);
  assert.match(result.stderr, /越界|outside/i);
});

test('compose rejects a corrupt registry instead of silently losing workflows', t => {
  const { dir, invoke } = catalogFixture(t);
  fs.writeFileSync(path.join(dir, 'data/workflows.json'), '{broken');
  const result = invoke('compose', 'alpha', '--json');
  assert.equal(result.status, 1);
  assert.match(result.stderr, /workflows/);
});

test('a combination limit never hides declared prerequisites', t => {
  const { dir, rows, write, invoke } = catalogFixture(t);
  rows.push({ name: 'gamma', status: 'stable', path: '00-meta/gamma/SKILL.md' });
  fs.mkdirSync(path.join(dir, '00-meta/gamma'));
  fs.writeFileSync(path.join(dir, '00-meta/gamma/SKILL.md'), '# gamma\n');
  write('INDEX/search.json', rows);
  write('INDEX/graph.json', { edges: ['beta', 'gamma'].map(to => ({ from: 'alpha', to, type: 'requires' })) });
  const result = invoke('compose', 'alpha', '--limit', '1', '--json');
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(JSON.parse(result.stdout).prerequisites.map(row => row.name), ['beta', 'gamma']);
});

test('compose rejects a workflow source outside the installed catalog', t => {
  const { write, invoke } = catalogFixture(t);
  write('data/workflows.json', [{ id: 'unsafe', title: 'unsafe', source: '../SKILL.md', triggers: [], inputs: ['input'], outputs: ['output'], limits: ['bounded'],
    steps: [{ skill: 'alpha', inputs: ['input'], outputs: ['output'], check: 'check' }] }]);
  const result = invoke('compose', 'unsafe', '--json');
  assert.equal(result.status, 1);
  assert.match(result.stderr, /越界|outside/i);
});

test('Arch package staging preserves runtime queries, source licenses and resources', { skip: process.platform !== 'linux' || !fs.existsSync('/usr/bin/node') ? 'Arch staging needs Linux with its declared system interpreter' : false }, async t => {
  const stage = fs.mkdtempSync(path.join(os.tmpdir(), 'everything-skills-package-'));
  t.after(() => {
    assert.equal(path.dirname(stage), fs.realpathSync(os.tmpdir()));
    fs.rmSync(stage, { recursive: true, force: true });
  });
  fs.mkdirSync(path.join(stage, 'source'));
  fs.symlinkSync(root, path.join(stage, 'source/everything-skills'), 'dir');
  const recipe = path.join(root, 'packaging/arch/PKGBUILD');
  execFileSync('bash', ['-euo', 'pipefail', '-c', 'source "$1"; package', 'package-stage', recipe], {
    cwd: os.tmpdir(), env: { ...process.env, srcdir: path.join(stage, 'source'), pkgdir: path.join(stage, 'package') }, encoding: 'utf8',
  });
  const installed = path.join(stage, 'package/usr/share/everything-skills');
  const entry = path.join(installed, 'bin/everything-skills.mjs');
  const result = JSON.parse(execFileSync(process.execPath, [entry, 'compose', 'api-review', '--json'], { cwd: os.tmpdir(), encoding: 'utf8' }));
  assert.equal(result.recipe.id, 'api-review');
  assert.ok(result.steps.every(step => step.skill.absolute_path.startsWith(installed + path.sep)));
  const decoy = path.join(stage, 'decoy');
  fs.mkdirSync(decoy);
  fs.writeFileSync(path.join(decoy, 'node'), '#!/bin/sh\nexit 99\n', { mode: 0o755 });
  const direct = JSON.parse(execFileSync(entry, ['compose', 'api-review', '--json'], { cwd: os.tmpdir(), env: { ...process.env, PATH: decoy }, encoding: 'utf8' }));
  assert.equal(direct.recipe.id, 'api-review');
  const repository = JSON.parse(execFileSync(process.execPath, [entry, 'repo', 'anthropics/skills', '--json'], { cwd: os.tmpdir(), encoding: 'utf8' }));
  assert.equal(repository.full_name, 'anthropics/skills');
  const recovered = JSON.parse(execFileSync(process.execPath, [entry, 'repo', 'KieranGao/general-readme-skill', '--json'], { cwd: os.tmpdir(), encoding: 'utf8' }));
  assert.equal(recovered.availability.state, 'active');
  assert.equal(recovered.repository_id, 1255215630);
  assert.equal(recovered.recommendation, 'historical-only');
  const ranked = JSON.parse(execFileSync(process.execPath, [entry, 'search', '做PPT', '--limit', '1', '--json'], {cwd:os.tmpdir(), encoding:'utf8'}));
  assert.equal(ranked[0].name, 'pptx-document-processing');
  assert.equal(ranked[0].recommendation.rank, 1);
  const remote = http.createServer((request, response) => {
    response.setHeader('content-type', 'application/json');
    response.end(JSON.stringify({ data: { skills: [{ name: 'package-remote-fixture', title: 'Package remote fixture', description: 'package-remote-fixture', status: 'stable', vol: '00-meta', path: '00-meta/package-remote-fixture/SKILL.md', tags: [], triggers: [], sha256: 'b'.repeat(64), resources: [] }], graph: { edges: [] }, workflows: [] }, meta: { revision: 'a'.repeat(64), source_commit: null } }));
  });
  await new Promise(resolve => remote.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => remote.close(resolve)));
  const online = await new Promise((resolve, reject) => execFile(process.execPath,
    [entry, 'search', 'package-remote-fixture', '--remote', '--api-base', `http://127.0.0.1:${remote.address().port}/api/v1`, '--json'],
    { cwd: os.tmpdir(), encoding: 'utf8' }, (error, stdout) => error ? reject(error) : resolve(stdout)));
  assert.equal(JSON.parse(online).data[0].name, 'package-remote-fixture');
  for (const file of ['INDEX/task-rankings.md','data/skill-rankings.json','data/skill-ranking-review.json'])
    assert.deepEqual(fs.readFileSync(path.join(installed, file)), fs.readFileSync(path.join(root, file)));
  assert.equal(fs.readlinkSync(path.join(stage, 'package/usr/bin/everything-skills')), '/usr/share/everything-skills/bin/everything-skills.mjs');
  assert.deepEqual(fs.readFileSync(path.join(installed, 'LICENSE')), fs.readFileSync(path.join(root, 'LICENSE')));
  const resources = JSON.parse(fs.readFileSync(path.join(installed, 'data/skill-resources.json'), 'utf8'));
  assert.ok(resources.skills.length);
  for (const skill of resources.skills) for (const resource of skill.resources) {
    assert.deepEqual(fs.readFileSync(path.join(installed, resource.path)), fs.readFileSync(path.join(root, resource.path)));
  }
});
