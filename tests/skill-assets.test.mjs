import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';

const checker = path.resolve(import.meta.dirname, '../scripts/check-skill-assets.mjs');
const commit = 'a'.repeat(40);
const skillPath = '02-engineering/demo-skill';
const sourceBase = `https://github.com/example/skills/blob/${commit}/`;
const sha256 = value => createHash('sha256').update(value).digest('hex');

const requiredHelpers = {
  '10-platform/google-workspace-cli-admin': ['scripts/output_analyzer.py'],
  '06-creative/ux-research-design-toolkit': ['scripts/persona_generator.py'],
  '05-business/buyer-persona-builder': ['scripts/persona_generator.py'],
};

function assertRequiredHelpers(manifest) {
  for (const [directory, files] of Object.entries(requiredHelpers)) {
    const entry = manifest.skills.find(skill => skill.skill_path === directory);
    assert.ok(entry, `Required helper skill is absent from the resource manifest: ${directory}`);
    for (const file of files) assert.ok(entry.resources.some(resource => resource.path === `${directory}/${file}`), `Undeclared required helper: ${directory}/${file}`);
  }
}

function pythonHarness(t) {
  const command = process.platform === 'win32' ? 'python' : 'python3';
  const locate = spawnSync(command, ['-c', 'import sys; print(sys.executable)'], { encoding: 'utf8' });
  assert.equal(locate.status, 0, 'Python 3 is required to verify packaged Python helpers');
  const sandbox = fs.mkdtempSync(path.join(os.tmpdir(), 'everything-required-helpers-'));
  t.after(() => fs.rmSync(sandbox, { recursive: true, force: true }));
  const env = {
    PATH: sandbox, HOME: sandbox, USERPROFILE: sandbox, APPDATA: sandbox, LOCALAPPDATA: sandbox,
    GOOGLE_WORKSPACE_CLI_CONFIG_DIR: sandbox, PYTHONNOUSERSITE: '1', PYTHONUTF8: '1',
    TEMP: sandbox, TMP: sandbox,
    ...(process.env.SystemRoot ? { SystemRoot: process.env.SystemRoot } : {}),
  };
  const run = (relative, args = [], input = '') => spawnSync(locate.stdout.trim(), [path.resolve(import.meta.dirname, '..', relative), ...args], {
    cwd: sandbox, env, input, encoding: 'utf8', timeout: 10000,
  });
  run.sandbox = sandbox;
  return run;
}

test('required skill helpers remain declared even when an entire resource entry is removed', () => {
  const manifest = JSON.parse(fs.readFileSync(path.resolve(import.meta.dirname, '../data/skill-resources.json'), 'utf8'));
  assertRequiredHelpers(manifest);
  for (const directory of Object.keys(requiredHelpers)) {
    assert.throws(() => assertRequiredHelpers({ skills: manifest.skills.filter(entry => entry.skill_path !== directory) }), /absent from the resource manifest/);
  }
});

test('Workspace output helper processes real input and never replaces an empty result with demo data', t => {
  const run = pythonHarness(t);
  const script = '10-platform/google-workspace-cli-admin/scripts/output_analyzer.py';
  const response = run(script, ['--select', 'id,name', '--format', 'json'], JSON.stringify({ files: [{ id: 'real-1', name: 'Report' }] }));
  assert.equal(response.status, 0, response.stderr);
  assert.deepEqual(JSON.parse(response.stdout), [{ id: 'real-1', name: 'Report' }]);
  const empty = run(script, ['--count'], '{"files":[]}');
  assert.equal(empty.status, 0, empty.stderr);
  assert.deepEqual(JSON.parse(empty.stdout), { count: 0 });
  fs.writeFileSync(path.join(run.sandbox, 'drive-results.json'), '{"files":[{"id":"file-1","name":"Quarterly report"}]}');
  const fromFile = run(script, ['--input', 'drive-results.json', '--select', 'id,name', '--format', 'table']);
  assert.equal(fromFile.status, 0, fromFile.stderr);
  assert.match(fromFile.stdout, /file-1\s+Quarterly report/);
  const mixed = JSON.stringify({ files: [{ id: 'large', size: '1024' }, { id: 'folder' }, { id: 'small', size: 12 }] });
  for (const [options, expected] of [[[], ['small', 'large', 'folder']], [['--reverse'], ['large', 'small', 'folder']]]) {
    const sorted = run(script, ['--sort', 'size', ...options], mixed);
    assert.equal(sorted.status, 0, sorted.stderr);
    assert.deepEqual(JSON.parse(sorted.stdout).map(row => row.id), expected);
  }
  const uneven = JSON.stringify([{ id: 'one' }, { id: 'two', name: 'Report' }]);
  const csv = run(script, ['--format', 'csv'], uneven);
  assert.equal(csv.status, 0, csv.stderr);
  assert.equal(csv.stdout.replaceAll('\r\n', '\n').trim(), 'id,name\none,\ntwo,Report');
  const table = run(script, ['--format', 'table'], uneven);
  assert.equal(table.status, 0, table.stderr);
  assert.match(table.stdout, /id\s+name/);
  assert.match(table.stdout, /two\s+Report/);
  for (const filter of ['invalid', '=value', 'name=', 'name..nested=value']) {
    const invalid = run(script, ['--filter', filter], uneven);
    assert.notEqual(invalid.status, 0, `Malformed filter must fail: ${filter}`);
    assert.equal(invalid.stdout, '');
  }
  for (const input of ['', 'not json', '{"files":[]}\nbroken']) {
    const invalid = run(script, [], input);
    assert.notEqual(invalid.status, 0, 'Missing or malformed input must fail');
    assert.equal(invalid.stdout, '');
  }
});

test('Workspace output helper flattens NDJSON pages without losing ordinary records or hiding bad pages', t => {
  const run = pythonHarness(t);
  const script = '10-platform/google-workspace-cli-admin/scripts/output_analyzer.py';
  const records = [{ id: 'one', name: 'A' }, { id: 'two', name: 'B' }, { id: 'three', name: 'C' }];
  const pages = [{ files: records.slice(0, 2), nextPageToken: 'next' }, { files: records.slice(2) }];
  const ndjson = pages.map(page => JSON.stringify(page)).join('\n');
  const counted = run(script, ['--count'], ndjson);
  assert.equal(counted.status, 0, counted.stderr);
  assert.deepEqual(JSON.parse(counted.stdout), { count: 3 });
  const selected = run(script, ['--select', 'id,name'], ndjson);
  assert.equal(selected.status, 0, selected.stderr);
  assert.deepEqual(JSON.parse(selected.stdout), records);
  fs.writeFileSync(path.join(run.sandbox, 'pages.ndjson'), ndjson);
  assert.deepEqual(JSON.parse(run(script, ['--input', 'pages.ndjson', '--count']).stdout), { count: 3 });
  for (const input of ['{"files":[]}\n{"files":[]}', '[]\n[]']) {
    const empty = run(script, ['--count'], input);
    assert.equal(empty.status, 0, empty.stderr);
    assert.deepEqual(JSON.parse(empty.stdout), { count: 0 });
  }
  const direct = { id: 'direct', name: 'D', error: 'ordinary record field' };
  for (const input of [records.map(row => JSON.stringify(row)).join('\n'), JSON.stringify(records), JSON.stringify({ files: records })]) {
    const response = run(script, ['--select', 'id,name'], input);
    assert.equal(response.status, 0, response.stderr);
    assert.deepEqual(JSON.parse(response.stdout), records);
  }
  const mixed = run(script, [], `{"files":[]}\n${ndjson}\n${JSON.stringify(direct)}`);
  assert.equal(mixed.status, 0, mixed.stderr);
  assert.deepEqual(JSON.parse(mixed.stdout), [...records, direct]);
  for (const badPage of ['broken', 'null', '[]\n1', '{"files":null}', '{"files":[1]}', '{"files":[],"users":[]}', '{"error":{"code":403,"message":"denied"}}']) {
    const invalid = run(script, ['--count'], `${JSON.stringify(pages[0])}\n${badPage}`);
    assert.notEqual(invalid.status, 0, `Invalid page must reject the entire input: ${badPage}`);
    assert.equal(invalid.stdout, '');
  }
});

test('Workspace grouped CSV round-trips commas, quotes and embedded newlines', t => {
  const run = pythonHarness(t);
  const script = '10-platform/google-workspace-cli-admin/scripts/output_analyzer.py';
  const labels = ['Sales, EMEA', 'Sales, EMEA', 'R&D "Platform"', 'Operations\nNight', 'Support\r\nDesk'];
  const response = run(script, ['--group-by', 'department', '--format', 'csv'], JSON.stringify(labels.map(department => ({ department }))));
  assert.equal(response.status, 0, response.stderr);
  assert.equal(response.stdout, 'department,count\n"Sales, EMEA",2\n"R&D ""Platform""",1\n"Operations\nNight",1\n"Support\r\nDesk",1\n');
  assert.doesNotMatch(response.stdout, /\r\r\n/);
  const header = run(script, ['--group-by', 'field,name', '--format', 'csv'], '[{"field,name":"A"}]');
  assert.equal(header.status, 0, header.stderr);
  assert.equal(header.stdout, '"field,name",count\nA,1\n');
  const empty = run(script, ['--group-by', 'department', '--format', 'csv'], '[]');
  assert.equal(empty.status, 0, empty.stderr);
  assert.equal(empty.stdout, 'department,count\n');
});

test('Workspace nested records retain parent fields instead of being mistaken for result pages', t => {
  const run = pythonHarness(t);
  const script = '10-platform/google-workspace-cli-admin/scripts/output_analyzer.py';
  const records = [
    { id: 'one', items: [{ sku: 'x' }] },
    { id: 'two', items: [{ sku: 'y' }] },
    { label: 'team', groups: [{ name: 'A' }] },
    { summary: 'order', items: [{ sku: 'z' }] },
    { kind: 'order', items: [{ sku: 'kind-record' }] },
    { label: 'mixed', items: [{ sku: 'z' }], groups: [{ name: 'A' }] },
  ];
  for (const input of [JSON.stringify(records), records.map(record => JSON.stringify(record)).join('\n')]) {
    const response = run(script, [], input);
    assert.equal(response.status, 0, response.stderr);
    assert.deepEqual(JSON.parse(response.stdout), records);
  }
  for (const record of records) {
    const response = run(script, [], JSON.stringify(record));
    assert.equal(response.status, 0, response.stderr);
    assert.deepEqual(JSON.parse(response.stdout), [record]);
  }
  const selected = run(script, ['--select', 'id'], records.slice(0, 2).map(record => JSON.stringify(record)).join('\n'));
  assert.equal(selected.status, 0, selected.stderr);
  assert.deepEqual(JSON.parse(selected.stdout), [{ id: 'one' }, { id: 'two' }]);
  const drive = { kind: 'drive#fileList', files: [{ id: 'drive-file' }], incompleteSearch: false };
  const calendar = { kind: 'calendar#events', summary: 'Team calendar', timeZone: 'UTC', items: [{ id: 'event' }], nextSyncToken: 'sync' };
  const gmail = { messages: [{ id: 'message' }], resultSizeEstimate: 1 };
  const mixed = run(script, [], [drive, records[2], calendar, gmail].map(value => JSON.stringify(value)).join('\n'));
  assert.equal(mixed.status, 0, mixed.stderr);
  assert.deepEqual(JSON.parse(mixed.stdout), [{ id: 'drive-file' }, records[2], { id: 'event' }, { id: 'message' }]);
  const invalid = run(script, [], '{"kind":"drive#fileList","items":[]}');
  assert.notEqual(invalid.status, 0);
  assert.equal(invalid.stdout, '');
});

test('Workspace known page kinds reject incomplete and error responses before returning records', t => {
  const run = pythonHarness(t);
  const script = '10-platform/google-workspace-cli-admin/scripts/output_analyzer.py';
  const good = { kind: 'drive#fileList', files: [{ id: 'real' }] };
  const empty = { kind: 'drive#fileList', files: [], incompleteSearch: false };
  for (const [input, count] of [[JSON.stringify(empty), 0], [[good, empty].map(page => JSON.stringify(page)).join('\n'), 1]]) {
    const response = run(script, ['--count'], input);
    assert.equal(response.status, 0, response.stderr);
    assert.deepEqual(JSON.parse(response.stdout), { count });
  }
  for (const page of [
    { kind: 'drive#fileList', incompleteSearch: false },
    { kind: 'drive#fileList', files: [], error: { code: 403 } },
    { kind: 'drive#fileList', files: null },
    { kind: 'drive#fileList', files: [1] },
    { kind: 'drive#fileList', files: [], unexpected: 'unclassified payload' },
    { files: [], error: { code: 403 } },
  ]) {
    for (const input of [JSON.stringify(page), [good, page].map(value => JSON.stringify(value)).join('\n')]) {
      const invalid = run(script, ['--count'], input);
      assert.notEqual(invalid.status, 0, `Incomplete/error pages must not become records: ${input}`);
      assert.equal(invalid.stdout, '');
    }
  }
  const record = { kind: 'order', items: [{ sku: 'A' }], error: { code: 'review-needed' } };
  const ordinary = run(script, [], JSON.stringify(record));
  assert.equal(ordinary.status, 0, ordinary.stderr);
  assert.deepEqual(JSON.parse(ordinary.stdout), [record]);
});

test('persona helper uses supplied research data rather than an implicit bundled sample', t => {
  const run = pythonHarness(t);
  const script = '06-creative/ux-research-design-toolkit/scripts/persona_generator.py';
  const rows = [
    { user_id: 'p1', age: 48, usage_frequency: 'weekly', features_used: ['calls'], primary_device: 'mobile', usage_context: 'personal', tech_proficiency: 2, pain_points: ['missed calls'] },
    { user_id: 'p2', age: 50, usage_frequency: 'weekly', features_used: ['calls'], primary_device: 'mobile', usage_context: 'personal', tech_proficiency: 2, pain_points: ['missed calls'] },
  ];
  const response = run(script, ['--input', '-', 'json'], JSON.stringify(rows));
  assert.equal(response.status, 0, response.stderr);
  const persona = JSON.parse(response.stdout);
  assert.equal(persona.data_points.sample_size, 2);
  assert.equal(persona.archetype, 'mobile_first');
  assert.equal(persona.demographics.age_range, '45+');
  assert.deepEqual(persona.frustrations, ['missed calls']);
  assert.deepEqual(persona.observed_pain_points, [{ pain_point: 'missed calls', users: 2, sample_size: 2 }]);
  assert.equal(persona.quote, null);
  assert.equal(persona.data_points.demo_mode, false);
  fs.writeFileSync(path.join(run.sandbox, 'users.json'), JSON.stringify(rows));
  const fromFile = run(script, ['--input', 'users.json']);
  assert.equal(fromFile.status, 0, fromFile.stderr);
  assert.match(fromFile.stdout, /Based on 2 users/);
  assert.doesNotMatch(fromFile.stdout, /Quote:/);
  const other = run(script, ['--input', '-', 'json'], JSON.stringify([{ ...rows[0], age: 22, primary_device: 'desktop' }]));
  assert.equal(other.status, 0, other.stderr);
  assert.equal(JSON.parse(other.stdout).data_points.sample_size, 1);
  assert.equal(JSON.parse(other.stdout).demographics.age_range, '18-24');
  const larger = run(script, ['--input', '-', 'json'], JSON.stringify(Array.from({ length: 45 }, (_, index) => ({ ...rows[0], user_id: `sample-${index}` }))));
  assert.equal(larger.status, 0, larger.stderr);
  assert.equal(JSON.parse(larger.stdout).data_points.confidence_level, 'Medium');
  assert.match(JSON.parse(larger.stdout).data_points.confidence_basis, /not statistical confidence/);
  for (const input of ['[]', 'not json', '[{"age":"forty"}]', '[{"user_id":"only-id"}]']) {
    const invalid = run(script, ['--input', '-', 'json'], input);
    assert.notEqual(invalid.status, 0);
    assert.equal(invalid.stdout, '');
  }
  assert.notEqual(run(script).status, 0, 'No-input invocation must request research data');
});

test('buyer persona helper is independently packaged and reads actual customer observations', t => {
  const run = pythonHarness(t);
  const installed = path.join(run.sandbox, 'buyer-installed');
  fs.cpSync(path.resolve(import.meta.dirname, '../05-business/buyer-persona-builder'), installed, { recursive: true });
  const script = path.join(installed, 'scripts/persona_generator.py');
  const rows = [
    { user_id: 'buyer-1', age: 32, usage_frequency: 'daily', features_used: ['reports'], primary_device: 'desktop', usage_context: 'work', tech_proficiency: 7, pain_points: ['approval delays', 'approval delays'] },
    { user_id: 'buyer-2', age: 36, usage_frequency: 'daily', features_used: ['reports'], primary_device: 'desktop', usage_context: 'work', tech_proficiency: 6, pain_points: ['approval delays'] },
  ];
  fs.writeFileSync(path.join(run.sandbox, 'customers.json'), JSON.stringify(rows));
  const response = run(script, ['--input', 'customers.json', 'json']);
  assert.equal(response.status, 0, response.stderr);
  const persona = JSON.parse(response.stdout);
  assert.equal(persona.data_points.sample_size, 2);
  assert.equal(persona.data_points.confidence_level, 'Low');
  assert.equal(persona.data_points.demo_mode, false);
  assert.equal(persona.archetype, 'business_user');
  assert.equal(persona.quote, null);
  assert.deepEqual(persona.observed_pain_points, [{ pain_point: 'approval delays', users: 2, sample_size: 2 }]);
  assert.notEqual(run(script, ['--input', '-', 'json'], '[{"user_id":"only-id"}]').status, 0);
  assert.notEqual(run(script).status, 0);
});

test('persona interaction style uses all distinct observed features before display truncation', t => {
  const run = pythonHarness(t);
  const scripts = ['06-creative/ux-research-design-toolkit/scripts/persona_generator.py', '05-business/buyer-persona-builder/scripts/persona_generator.py'];
  const distinct = count => Array.from({ length: count }, (_, index) => `feature-${index}`);
  for (const script of scripts) {
    for (const [features, expected] of [
      [distinct(10), 'Focused - uses core features'],
      [distinct(11), 'Exploratory - uses many features'],
      [distinct(12), 'Exploratory - uses many features'],
      [[...distinct(5), ...distinct(5), ...distinct(5)], 'Focused - uses core features'],
    ]) {
      const users = [{ user_id: 'observed-user', usage_frequency: 'daily', features_used: features, primary_device: 'desktop', usage_context: 'personal' }];
      const response = run(script, ['--input', '-', 'json'], JSON.stringify(users));
      assert.equal(response.status, 0, response.stderr);
      const persona = JSON.parse(response.stdout);
      assert.equal(persona.behaviors.interaction_style, expected, `${script}: ${new Set(features).size} distinct features`);
      assert.equal(persona.behaviors.feature_preferences.length, 5);
      assert.equal(persona.data_points.sample_size, 1);
    }
  }
  assert.deepEqual(...scripts.map(script => fs.readFileSync(path.resolve(import.meta.dirname, '..', script))));
});

test('documented persona example excerpts match their explicit input records', t => {
  const run = pythonHarness(t);
  for (const directory of ['06-creative/ux-research-design-toolkit', '05-business/buyer-persona-builder']) {
    const body = fs.readFileSync(path.resolve(import.meta.dirname, '..', directory, 'SKILL.md'), 'utf8');
    const section = body.split('## 示例\n')[1].split('## 注意事项\n')[0];
    const [input, excerpt] = [...section.matchAll(/```json\n([\s\S]*?)\n```/g)].map(match => JSON.parse(match[1]));
    const response = run(`${directory}/scripts/persona_generator.py`, ['--input', '-', 'json'], JSON.stringify(input));
    assert.equal(response.status, 0, response.stderr);
    const actual = JSON.parse(response.stdout);
    for (const key of Object.keys(excerpt)) assert.deepEqual(actual[key], excerpt[key], `${directory}: ${key}`);
  }
});

function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'everything-skill-assets-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const write = (relative, value) => {
    const file = path.join(root, relative);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, value);
  };
  write(`${skillPath}/SKILL.md`, '---\nname: demo-skill\n---\nDemo\n');
  write(`${skillPath}/scripts/tool.py`, "print('demo')\n");
  write(`${skillPath}/UPSTREAM-LICENSE.txt`, 'MIT License\n');
  const manifest = {
    schema_version: 1,
    skills: [{
      name: 'demo-skill',
      skill_path: skillPath,
      resolution: 'bundle',
      source: {
        repository: 'example/skills',
        commit,
        path: 'skills/demo',
        url: `${sourceBase}skills/demo/SKILL.md`,
        role: 'resource-restoration-snapshot',
      },
      resources: [{
        path: `${skillPath}/scripts/tool.py`,
        sha256: sha256("print('demo')\n"),
        source_url: `${sourceBase}skills/demo/scripts/tool.py`,
        license: 'MIT',
        license_path: `${skillPath}/UPSTREAM-LICENSE.txt`,
      }, {
        path: `${skillPath}/UPSTREAM-LICENSE.txt`,
        sha256: sha256('MIT License\n'),
        source_url: `${sourceBase}LICENSE`,
        license: 'MIT',
        license_path: `${skillPath}/UPSTREAM-LICENSE.txt`,
      }],
      dependencies: [],
      notes: [],
    }],
  };
  const run = () => {
    write('data/skill-resources.json', `${JSON.stringify(manifest, null, 2)}\n`);
    return spawnSync(process.execPath, [checker, '--root', root], { encoding: 'utf8' });
  };
  return { root, write, manifest, skill: manifest.skills[0], run };
}

function rejects(result, code) {
  assert.notEqual(result.status, 0, 'invalid resource manifest must fail');
  assert.match(`${result.stdout}\n${result.stderr}`, new RegExp(`\\[${code}\\]`));
}

test('asset checker validates real bytes without running a bundled executable', t => {
  const f = fixture(t);
  f.write(`${skillPath}/scripts/tool.py`, "raise RuntimeError('must never run')\n");
  f.skill.resources[0].sha256 = sha256("raise RuntimeError('must never run')\n");
  const result = f.run();
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /1 skills.*2 resources/);
});

test('asset checker accepts inline and native rewrites with a real skill body', t => {
  const f = fixture(t);
  f.skill.resolution = 'inline';
  f.skill.resources = [];
  assert.equal(f.run().status, 0);
  f.skill.resolution = 'native-rewrite';
  f.skill.source = null;
  assert.equal(f.run().status, 0);
});

test('asset checker rejects missing skill bodies even for a native rewrite', t => {
  const f = fixture(t);
  f.skill.resolution = 'native-rewrite';
  f.skill.source = null;
  f.skill.resources = [];
  fs.unlinkSync(path.join(f.root, skillPath, 'SKILL.md'));
  rejects(f.run(), 'ASSET_SKILL');
});

test('asset checker rejects a path escaping its skill through dot segments', t => {
  const f = fixture(t);
  f.skill.resources[0].path = `${skillPath}/../another/tool.py`;
  rejects(f.run(), 'ASSET_PATH');
});

test('asset checker rejects resources in a different skill', t => {
  const f = fixture(t);
  f.skill.resources[0].path = '02-engineering/another-skill/tool.py';
  rejects(f.run(), 'ASSET_SCOPE');
});

test('asset checker rejects absolute paths and Windows path syntax', t => {
  for (const invalid of ['C:/outside/tool.py', '/outside/tool.py', `${skillPath}\\tool.py`]) {
    const f = fixture(t);
    f.skill.resources[0].path = invalid;
    rejects(f.run(), 'ASSET_PATH');
  }
});

test('asset checker rejects resource directory junctions escaping the skill', t => {
  const f = fixture(t);
  f.write('outside/tool.py', "print('demo')\n");
  fs.rmSync(path.join(f.root, skillPath, 'scripts'), { recursive: true });
  fs.symlinkSync(path.join(f.root, 'outside'), path.join(f.root, skillPath, 'scripts'), process.platform === 'win32' ? 'junction' : 'dir');
  rejects(f.run(), 'ASSET_SCOPE');
});

test('asset checker rejects a skill directory junction outside the workspace', t => {
  const f = fixture(t);
  const outside = fs.mkdtempSync(path.join(os.tmpdir(), 'everything-skill-outside-'));
  t.after(() => fs.rmSync(outside, { recursive: true, force: true }));
  fs.writeFileSync(path.join(outside, 'SKILL.md'), 'Outside\n');
  fs.rmSync(path.join(f.root, skillPath), { recursive: true });
  fs.symlinkSync(outside, path.join(f.root, skillPath), process.platform === 'win32' ? 'junction' : 'dir');
  rejects(f.run(), 'ASSET_SCOPE');
});

test('asset checker rejects a skill directory junction into a different skill in the workspace', t => {
  const f = fixture(t);
  const other = path.join(f.root, '03-data/another-skill');
  fs.cpSync(path.join(f.root, skillPath), other, { recursive: true });
  fs.rmSync(path.join(f.root, skillPath), { recursive: true });
  fs.symlinkSync(other, path.join(f.root, skillPath), process.platform === 'win32' ? 'junction' : 'dir');
  rejects(f.run(), 'ASSET_SCOPE');
});

test('asset checker rejects absent resources and hash mismatches', t => {
  const missing = fixture(t);
  fs.unlinkSync(path.join(missing.root, skillPath, 'scripts/tool.py'));
  rejects(missing.run(), 'ASSET_MISSING');
  const changed = fixture(t);
  changed.write(`${skillPath}/scripts/tool.py`, 'changed\n');
  rejects(changed.run(), 'ASSET_HASH');
});

test('asset checker rejects duplicate skill names and resource paths', t => {
  const duplicateSkill = fixture(t);
  duplicateSkill.manifest.skills.push(structuredClone(duplicateSkill.skill));
  rejects(duplicateSkill.run(), 'ASSET_DUPLICATE');
  const duplicateResource = fixture(t);
  duplicateResource.skill.resources.push(structuredClone(duplicateResource.skill.resources[0]));
  rejects(duplicateResource.run(), 'ASSET_DUPLICATE');
});

test('asset checker requires immutable source commits and matching source URLs', t => {
  const floating = fixture(t);
  floating.skill.source.commit = 'main';
  rejects(floating.run(), 'ASSET_SOURCE');
  const differentCommit = fixture(t);
  differentCommit.skill.resources[0].source_url = `https://github.com/example/skills/blob/${'b'.repeat(40)}/tool.py`;
  rejects(differentCommit.run(), 'ASSET_SOURCE');
  const otherRepository = fixture(t);
  otherRepository.skill.source.url = `https://github.com/other/skills/blob/${commit}/skills/demo/SKILL.md`;
  rejects(otherRepository.run(), 'ASSET_SOURCE');
});

test('asset checker rejects encoded dot segments in otherwise fixed source URLs', t => {
  const f = fixture(t);
  f.skill.resources[0].source_url = `${sourceBase}skills/demo/%2e%2e/tool.py`;
  rejects(f.run(), 'ASSET_SOURCE');
});

test('asset checker requires a declared, existing license within the same skill', t => {
  const absent = fixture(t);
  fs.unlinkSync(path.join(absent.root, skillPath, 'UPSTREAM-LICENSE.txt'));
  rejects(absent.run(), 'ASSET_LICENSE');
  const outside = fixture(t);
  outside.write('LICENSE', 'MIT License\n');
  outside.skill.resources[0].license_path = 'LICENSE';
  rejects(outside.run(), 'ASSET_SCOPE');
  const undeclared = fixture(t);
  undeclared.write(`${skillPath}/OTHER-LICENSE.txt`, 'MIT License\n');
  undeclared.skill.resources[0].license_path = `${skillPath}/OTHER-LICENSE.txt`;
  rejects(undeclared.run(), 'ASSET_LICENSE');
});

test('asset checker rejects conflicting licenses sharing one license file', t => {
  const f = fixture(t);
  f.skill.resources[0].license = 'Apache-2.0';
  rejects(f.run(), 'ASSET_LICENSE');
});

test('asset checker requires a supported manifest schema and a bundle resource', t => {
  const schema = fixture(t);
  schema.manifest.schema_version = 99;
  rejects(schema.run(), 'ASSET_SCHEMA');
  const empty = fixture(t);
  empty.skill.resources = [];
  rejects(empty.run(), 'ASSET_SCHEMA');
});
