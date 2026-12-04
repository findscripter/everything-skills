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
  for (const tools of ['tools: [python3, scripts/helper.py]', 'tools:\n  - python3\n  - "Helper (scripts/helper.py)"', 'tools: ["Helper #1 (scripts/helper.py)"]', String.raw`tools: ["scripts\u002fhelper.py"]`]) await t.test(tools.split('\n')[0], async t => {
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

test('quoted tools keys fail closed rather than bypassing local resource coverage', async t => {
  for (const key of ['"tools"', "'tools'", String.raw`"\u0074ools"`]) await t.test(key, async t => {
    const f = await fixture(t, `${key}: [scripts/helper.py]`);
    assert.ok(checkSkillAssets(f.root).errors.some(error => error.code === 'ASSET_DECLARATION'));
    await f.write('data/skill-resources.json', { schema_version: 1, skills: [] });
    assert.ok(checkSkillAssets(f.root).errors.some(error => error.code === 'ASSET_DECLARATION'));
  });
});

test('unsupported YAML declaration forms fail closed instead of hiding local resources', async t => {
  const declarations = [
    'tools: [\n  scripts/helper.py\n]',
    'tools: [\n  scripts/helper.py\n  ]',
    'declared: &declared [scripts/helper.py]\ntools: *declared',
    'helper: &helper scripts/helper.py\ntools: [*helper]',
    'defaults: &defaults {tools: [scripts/helper.py]}\n<<: *defaults',
    String.raw`"\x74ools": [scripts/helper.py]`,
    String.raw`tools: ["scripts\x2fhelper.py"]`,
    'tools: {helper: scripts/helper.py}',
  ];
  for (const declaration of declarations) await t.test(declaration.split('\n')[0], async t => {
    const f = await fixture(t, declaration);
    await f.write('data/skill-resources.json', { schema_version: 1, skills: [] });
    assert.ok(checkSkillAssets(f.root).errors.some(error => error.code === 'ASSET_DECLARATION'));
  });
});

test('coverage ignores comments, body examples, upstream URLs and archived sources', async t => {
  const f = await fixture(t, 'tools: [python3, "https://example.test/scripts/external.py"] # scripts/comment.py');
  await f.write('data/skill-resources.json', { schema_version: 1, skills: [] });
  await f.write('02-engineering/retired/SKILL.md', '---\nname: retired\nstatus: "\\u0064eprecated"\ntools: [scripts/old.py]\n---\n# History\n');
  await f.write('02-engineering/nested/.git', 'A nested checkout is not a distribution source.\n');
  await f.write('02-engineering/nested/SKILL.md', '---\nname: nested\ntools: [scripts/other.py]\n---\n# External\n');
  assert.deepEqual(checkSkillAssets(f.root).errors, []);
});

test('declared helper paths cannot escape their skill', async t => {
  const f = await fixture(t, 'tools: [scripts/../private.py]');
  assert.ok(checkSkillAssets(f.root).errors.some(error => error.code === 'ASSET_DECLARATION'));
});

test('Windows relative tool spellings are detected and rejected rather than ignored', async t => {
  for (const tool of [String.raw`.\scripts\absent.py`, String.raw`..\scripts\absent.py`, String.raw`Helper (.\scripts\absent.py)`]) {
    const f = await fixture(t, `tools: ${JSON.stringify([tool])}`);
    await f.write('data/skill-resources.json', { schema_version: 1, skills: [] });
    assert.ok(checkSkillAssets(f.root).errors.some(error => error.code === 'ASSET_DECLARATION'), tool);
  }
});

test('script-directory spelling cannot bypass exact manifest path matching', async t => {
  for (const tool of ['Scripts/helper.py', 'Helper (SCRIPTS/helper.py)']) {
    const f = await fixture(t, `tools: ${JSON.stringify([tool])}`);
    assert.ok(checkSkillAssets(f.root).errors.some(error => error.code === 'ASSET_UNDECLARED'), tool);
  }
});

test('declared helper names retain exact case for case-sensitive distributions', async t => {
  const f = await fixture(t, 'tools: [scripts/Helper.py]');
  assert.ok(checkSkillAssets(f.root).errors.some(error => error.code === 'ASSET_UNDECLARED'));
});

test('a quoted local script path retains spaces and is checked as one exact path', async t => {
  const f = await fixture(t, 'tools: ["scripts/helper file.py"]');
  const resource = f.entry.resources[0];
  const bytes = await fs.readFile(path.join(f.root, resource.path));
  resource.path = `${f.directory}/scripts/helper file.py`;
  await f.write(resource.path, bytes.toString());
  await f.write('data/skill-resources.json', f.manifest);
  assert.deepEqual(checkSkillAssets(f.root).errors, []);
});

test('the MDR inline workflow produces a review matrix without claiming compliance', async t => {
  const command = process.platform === 'win32' ? 'python' : 'python3';
  const locate = spawnSync(command, ['-c', 'import sys; print(sys.executable)'], { encoding: 'utf8' });
  assert.equal(locate.status, 0);
  const sandbox = await fs.mkdtemp(path.join(os.tmpdir(), 'everything-mdr-matrix-'));
  t.after(() => {
    assert.equal(path.dirname(sandbox), path.resolve(os.tmpdir()));
    assert.ok(path.basename(sandbox).startsWith('everything-mdr-matrix-'));
    return fs.rm(sandbox, { recursive: true, force: true });
  });
  const body = await fs.readFile(new URL('../09-verticals/eu-mdr-745-specialist/SKILL.md', import.meta.url), 'utf8');
  const code = body.match(/```python\n([\s\S]*?)\n```/)[1];
  const input = JSON.parse(body.match(/```json\n([\s\S]*?)\n```/)[1]);
  await fs.writeFile(path.join(sandbox, 'matrix.py'), code);
  await fs.writeFile(path.join(sandbox, 'input.json'), JSON.stringify(input));
  const env = { PATH: sandbox, HOME: sandbox, USERPROFILE: sandbox, PYTHONNOUSERSITE: '1', PYTHONUTF8: '1',
    ...(process.env.SystemRoot ? { SystemRoot: process.env.SystemRoot } : {}) };
  const run = () => spawnSync(locate.stdout.trim(), ['matrix.py', 'input.json'], { cwd: sandbox, env, encoding: 'utf8', timeout: 5000 });
  const result = run();
  assert.equal(result.status, 0, result.stderr);
  const lines = result.stdout.trim().split(/\r?\n/);
  assert.equal(lines.length, 3);
  assert.match(lines[1], /^REQ-001,.*needs-review$/);
  assert.match(lines[2], /^REQ-002,.*missing-evidence$/);
  input[0].source_reference = 'first line\r\n"quoted", section';
  input[0].evidence_refs = ['document\r\n"reviewed", section'];
  await fs.writeFile(path.join(sandbox, 'input.json'), JSON.stringify(input));
  const roundTrip = run();
  assert.equal(roundTrip.status, 0, roundTrip.stderr);
  const parsed = spawnSync(locate.stdout.trim(), ['-c', 'import csv, io, json, sys; sys.stdin.reconfigure(newline=""); print(json.dumps(list(csv.reader(io.StringIO(sys.stdin.read(), newline="")))))'],
    { cwd: sandbox, env, input: roundTrip.stdout, encoding: 'utf8', timeout: 5000 });
  assert.equal(parsed.status, 0, parsed.stderr);
  const parsedRows = JSON.parse(parsed.stdout);
  assert.equal(parsedRows.length, 3);
  assert.equal(parsedRows[1][1], input[0].source_reference);
  assert.equal(parsedRows[1][3], input[0].evidence_refs[0]);
  await fs.writeFile(path.join(sandbox, 'input.json'), JSON.stringify([...input, input[0]]));
  const invalid = run();
  assert.notEqual(invalid.status, 0);
  assert.equal(invalid.stdout, '');

  const demonstration = JSON.parse(await fs.readFile(new URL('../09-verticals/eu-mdr-745-specialist/examples/synthetic-requirements.json', import.meta.url), 'utf8'));
  await fs.writeFile(path.join(sandbox, 'input.json'), JSON.stringify(demonstration));
  const sample = run();
  assert.equal(sample.status, 0, sample.stderr);
  const decoded = spawnSync(locate.stdout.trim(), ['-c', 'import csv, io, json, sys; sys.stdin.reconfigure(newline=""); print(json.dumps(list(csv.DictReader(io.StringIO(sys.stdin.read(), newline="")))))'],
    { cwd: sandbox, env, input: sample.stdout, encoding: 'utf8', timeout: 5000 });
  assert.equal(decoded.status, 0, decoded.stderr);
  const sampleRows = JSON.parse(decoded.stdout);
  assert.deepEqual(sampleRows.map(row => row.review_status), ['needs-review', 'missing-evidence', 'needs-applicability-review', 'needs-applicability-review']);
  assert.equal(sampleRows[2].evidence_refs, demonstration[2].evidence_refs[0]);
  for (const change of [{ owner: '' }, { applicability: 'compliant' }]) {
    await fs.writeFile(path.join(sandbox, 'input.json'), JSON.stringify([{ ...demonstration[0], ...change }]));
    const refused = run();
    assert.notEqual(refused.status, 0);
    assert.equal(refused.stdout, '');
  }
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
