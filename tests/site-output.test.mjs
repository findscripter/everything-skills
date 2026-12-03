import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const ROOT = path.resolve(import.meta.dirname, '..');
const run = promisify(execFile);

async function fixture(t) {
  const temporary = await fs.mkdtemp(path.join(os.tmpdir(), 'everything-site-output-test-'));
  t.after(async () => {
    assert.equal(path.dirname(temporary), path.resolve(os.tmpdir()));
    assert.ok(path.basename(temporary).startsWith('everything-site-output-test-'));
    await fs.rm(temporary, { recursive: true, force: true });
  });
  const root = path.join(temporary, 'checkout'), outside = path.join(temporary, 'outside');
  await fs.mkdir(root); await fs.mkdir(outside);
  for (const name of ['scripts', 'site', 'client', 'cli', 'examples/nix-discovery'])
    await fs.cp(path.join(ROOT, name), path.join(root, name), { recursive: true });
  await fs.symlink(path.join(ROOT, 'node_modules'), path.join(root, 'node_modules'), process.platform === 'win32' ? 'junction' : 'dir');
  const write = async (relative, value) => {
    await fs.mkdir(path.dirname(path.join(root, relative)), { recursive: true });
    await fs.writeFile(path.join(root, relative), value);
  };
  await write('assets/brand/logo-static.svg', '<svg xmlns="http://www.w3.org/2000/svg"/>');
  for (const name of [
    'task-guides-captioned-1080p-20261202.mp4', 'task-guides-captioned-1080p-20261202-poster.png',
    'task-guides-captioned-1080p-20261202.zh.vtt', 'task-guides-captioned-1080p-20261202.json',
    'task-guides-walkthrough-20261202.webm', 'task-guides-narrated-20261202.mp4',
    'task-guides-narrated-20261202-poster.jpg', 'task-guides-narrated-20261202.zh.vtt', 'task-guides-narrated-20261202.json',
  ]) await write(`assets/demos/${name}`, 'Inert fixture media; no playback is tested.');
  await write('INDEX/search.json', '[]'); await write('INDEX/graph.json', '{"edges":[]}');
  await write('data/skill-repos.jsonl', ''); await write('data/workflows.json', '[]');
  await write('data/skill-resources.json', '{"schema_version":1,"skills":[]}');
  await write('data/skill-provenance.json', '{"schema_version":1,"skills":[]}');
  await write('taxonomy.json', '{"vols":{"00-meta":{}}}'); await fs.mkdir(path.join(root, '00-meta'));
  await write('LICENSE', 'Fixture license'); await write('NOTICE', 'Fixture notice');
  await fs.writeFile(path.join(outside, 'index.html'), 'Preserve unrelated index');
  return { root, outside, write, build: () => run(process.execPath, [path.join(root, 'scripts/build-site.mjs')], { cwd: root, timeout: 60000 }) };
}

test('site build rejects output-root and nested junctions before any write', async t => {
  for (const nested of [false, true]) await t.test(nested ? 'nested output' : 'output root', async t => {
    const f = await fixture(t);
    if (nested) await f.write('_site/index.html', 'Preserve previous site');
    const destination = path.join(f.root, '_site', ...(nested ? ['developers'] : []));
    await fs.symlink(f.outside, destination, process.platform === 'win32' ? 'junction' : 'dir');
    await assert.rejects(f.build());
    assert.equal(await fs.readFile(path.join(f.outside, 'index.html'), 'utf8'), 'Preserve unrelated index');
    assert.deepEqual(await fs.readdir(f.outside), ['index.html']);
    if (nested) assert.equal(await fs.readFile(path.join(f.root, '_site/index.html'), 'utf8'), 'Preserve previous site');
  });
});

test('site build rejects linked output files without changing either target', async t => {
  for (const kind of ['hard link', 'symbolic link']) await t.test(kind, async t => {
    const f = await fixture(t); await fs.mkdir(path.join(f.root, '_site'));
    const destination = path.join(f.root, '_site/index.html');
    if (kind === 'hard link') await fs.link(path.join(f.outside, 'index.html'), destination);
    else {
      try { await fs.symlink(path.join(f.outside, 'index.html'), destination); }
      catch (error) { if (error.code === 'EPERM') { t.skip('File symlinks require Windows privilege'); return; } throw error; }
    }
    await assert.rejects(f.build());
    assert.equal(await fs.readFile(path.join(f.outside, 'index.html'), 'utf8'), 'Preserve unrelated index');
    assert.equal(await fs.readFile(destination, 'utf8'), 'Preserve unrelated index');
  });
});

test('ordinary site builds and rebuilds preserve unrelated regular output files', async t => {
  const f = await fixture(t);
  await f.write('_site/notes.txt', 'Keep these local notes');
  await f.build();
  assert.match(await fs.readFile(path.join(f.root, '_site/index.html'), 'utf8'), /Everything Skills/);
  await f.build();
  assert.equal(await fs.readFile(path.join(f.root, '_site/notes.txt'), 'utf8'), 'Keep these local notes');
});
