import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { checkSkillAssets } from '../scripts/check-skill-assets.mjs';

const hash = value => createHash('sha256').update(value).digest('hex');
const commit = 'a'.repeat(40);
async function fixture(t, tools, status = 'stable') {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'everything-declared-resources-'));
  t.after(() => {
    assert.equal(path.dirname(root), path.resolve(os.tmpdir()));
    assert.ok(path.basename(root).startsWith('everything-declared-resources-'));
    return fs.rm(root, { recursive: true, force: true });
  });
  const directory = '02-engineering/demo';
  const write = async (name, value) => {
    await fs.mkdir(path.dirname(path.join(root, name)), { recursive: true });
    await fs.writeFile(path.join(root, name), typeof value === 'string' ? value : JSON.stringify(value));
  };
  await write(`${directory}/SKILL.md`, `---\nname: demo\nstatus: ${status}\n${tools}\n---\n# Workflow\nRead a user-owned scripts/example.py only if supplied.\n`);
  const script = `${directory}/scripts/helper.py`, license = `${directory}/LICENSE`;
  await write(script, '# Inert fixture; never executed\n');
  await write(license, 'MIT fixture notice\n');
  const resource = async name => ({ path: name, sha256: hash(await fs.readFile(path.join(root, name))),
    source_url: `https://github.com/example/skills/blob/${commit}/${name}`, license: 'MIT', license_path: license });
  const entry = { name: 'demo', skill_path: directory, resolution: 'bundle',
    source: { repository: 'example/skills', commit, path: directory, url: `https://github.com/example/skills/blob/${commit}/${directory}/SKILL.md` },
    resources: [await resource(script), await resource(license)], dependencies: ['Python 3'] };
  const manifest = { schema_version: 1, skills: [entry] };
  await write('data/skill-resources.json', manifest);
  return { root, write, directory, entry, manifest };
}

test('declared local helpers cannot disappear with their entire resource-manifest entry', async t => {
  for (const tools of ['tools: [python3, scripts/helper.py]', 'tools:\n  - python3\n  - "Helper (scripts/helper.py)"']) await t.test(tools.split('\n')[0], async t => {
    const f = await fixture(t, tools);
    assert.deepEqual(checkSkillAssets(f.root).errors, []);
    await f.write('data/skill-resources.json', { schema_version: 1, skills: [] });
    assert.ok(checkSkillAssets(f.root).errors.some(error => error.code === 'ASSET_UNDECLARED' && error.message.includes('scripts/helper.py')));
  });
});

test('every explicit helper needs its own resource declaration even when the file exists', async t => {
  const f = await fixture(t, 'tools: [scripts/helper.py, scripts/second.py]');
  await f.write(`${f.directory}/scripts/second.py`, '# Present but not distributed\n');
  assert.ok(checkSkillAssets(f.root).errors.some(error => error.code === 'ASSET_UNDECLARED' && error.message.includes('scripts/second.py')));
});

test('coverage ignores comments, body examples, upstream URLs and archived sources', async t => {
  const f = await fixture(t, 'tools: [python3, "https://example.test/scripts/external.py"] # scripts/comment.py');
  await f.write('data/skill-resources.json', { schema_version: 1, skills: [] });
  await f.write('02-engineering/retired/SKILL.md', '---\nname: retired\nstatus: deprecated\ntools: [scripts/old.py]\n---\n# History\n');
  await f.write('02-engineering/nested/.git', 'A nested checkout is not a distribution source.\n');
  await f.write('02-engineering/nested/SKILL.md', '---\nname: nested\ntools: [scripts/other.py]\n---\n# External\n');
  assert.deepEqual(checkSkillAssets(f.root).errors, []);
});

test('declared helper paths cannot escape their skill', async t => {
  const f = await fixture(t, 'tools: [scripts/../private.py]');
  assert.ok(checkSkillAssets(f.root).errors.some(error => error.code === 'ASSET_DECLARATION'));
});

test('the design-token skill runs from its own folder and exports the documented formats', async t => {
  const command = process.platform === 'win32' ? 'python' : 'python3';
  const locate = spawnSync(command, ['-c', 'import sys; print(sys.executable)'], { encoding: 'utf8' });
  assert.equal(locate.status, 0, 'Python 3 is required for the packaged token workflow');
  const sandbox = await fs.mkdtemp(path.join(os.tmpdir(), 'everything-token-workflow-'));
  t.after(() => {
    assert.equal(path.dirname(sandbox), path.resolve(os.tmpdir()));
    assert.ok(path.basename(sandbox).startsWith('everything-token-workflow-'));
    return fs.rm(sandbox, { recursive: true, force: true });
  });
  const source = path.resolve(import.meta.dirname, '../06-creative/ui-design-system-builder');
  await fs.cp(source, path.join(sandbox, 'skill'), { recursive: true });
  const env = { PATH: sandbox, HOME: sandbox, USERPROFILE: sandbox, PYTHONNOUSERSITE: '1', PYTHONUTF8: '1',
    ...(process.env.SystemRoot ? { SystemRoot: process.env.SystemRoot } : {}) };
  const run = args => spawnSync(locate.stdout.trim(), ['scripts/design_token_generator.py', ...args], { cwd: path.join(sandbox, 'skill'), env, encoding: 'utf8', timeout: 5000 });
  for (const style of ['modern', 'classic', 'playful']) {
    const result = run(['#0066CC', '--style', style, '--format', 'json']);
    assert.equal(result.status, 0, result.stderr);
    const tokens = JSON.parse(result.stdout);
    assert.equal(tokens.colors.primary['500'], '#0066cc');
    assert.equal(tokens.meta.style, style);
    for (const category of ['typography', 'spacing', 'sizing', 'borders', 'shadows', 'animation', 'breakpoints', 'z-index']) assert.ok(tokens[category]);
    for (const semantic of Object.values(tokens.colors.semantic)) assert.ok(semantic.contrast_ratio >= 4.5);
  }
  for (const [format, expected] of [['css', '--colors-primary-500: #0066cc;'], ['scss', '$colors-primary-500: #0066cc;'], ['summary', 'Brand: #0066cc']]) {
    const result = run(['#0066CC', '--format', format]);
    assert.equal(result.status, 0, result.stderr);
    assert.ok(result.stdout.includes(expected));
  }
  for (const args of [['bad-color'], ['#fff'], ['#0066CC', '--style', 'unknown'], ['#0066CC', '--format', 'unknown']]) {
    const result = run(args);
    assert.notEqual(result.status, 0);
    assert.equal(result.stdout, '');
  }
});
