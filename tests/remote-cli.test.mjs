import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { mkdtemp, readdir, rm, symlink } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { apiBase } from '../cli/everything-skills.mjs';
import { createClient } from '../client/skills-client.mjs';

const exec = promisify(execFile);
const root = fileURLToPath(new URL('../', import.meta.url));
const client = path.join(root, 'cli/everything-skills.mjs');
const meta = { revision: 'a'.repeat(64), source_commit: null };
const envelope = data => ({ data, meta });
function skill(name, content) {
  return { name, title: name, description: name, status: 'stable', vol: '00-meta', path: `00-meta/${name}/SKILL.md`, tags: [], triggers: [], content,
    sha256: createHash('sha256').update(content).digest('hex'), resources: [], source: { declared_license: 'MIT' } };
}

test('standalone and existing CLI use only static files from an empty consumer directory', async t => {
  const received = [];
  const rows = [skill('remote-only-skill', '# Remote instructions\n'), skill('second-skill', '# Second\n')];
  const server = http.createServer((req, res) => {
    received.push(req.url);
    res.setHeader('content-type', 'application/json');
    if (req.url === '/prefix/api/v1/index.json') return res.end(JSON.stringify(envelope({ skills: rows.map(({content, ...row}) => row), graph: { edges: [] }, workflows: [] })));
    const row = rows.find(row => req.url === `/prefix/api/v1/skills/${row.name}.json`);
    if (row) return res.end(JSON.stringify(envelope(row)));
    res.writeHead(404); res.end('{}');
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => server.close(resolve)));
  const cwd = await mkdtemp(path.join(os.tmpdir(), 'es-remote-cli-'));
  t.after(() => { assert.equal(path.dirname(cwd), path.resolve(os.tmpdir())); return rm(cwd, { recursive: true, force: true }); });
  const alias = await mkdtemp(path.join(os.tmpdir(), 'es-cli-alias-'));
  t.after(() => { assert.equal(path.dirname(alias), path.resolve(os.tmpdir())); return rm(alias, { recursive: true, force: true }); });
  await symlink(path.dirname(client), path.join(alias, 'bin'), 'junction');
  const linkedClient = path.join(alias, 'bin', 'everything-skills.mjs');
  const base = `http://127.0.0.1:${server.address().port}/prefix/api/v1/`;
  const installed = path.join(root, 'bin/everything-skills.mjs');
  for (const entry of [client, installed, linkedClient]) {
    const { stdout } = await exec(process.execPath, [entry, 'search', 'remote-only-skill', ...(entry === installed ? ['--remote'] : []), '--api-base', base, '--json'], { cwd });
    assert.equal(JSON.parse(stdout).data[0].name, 'remote-only-skill');
  }
  assert.deepEqual(received, Array(3).fill('/prefix/api/v1/index.json'));
  const shown = await exec(process.execPath, [client, 'show', 'remote-only-skill', '--api-base', base], { cwd });
  assert.equal(shown.stdout, rows[0].content);
  const bundled = await exec(process.execPath, [client, 'bundle', 'remote-only-skill', 'second-skill', '--api-base', base], { cwd });
  assert.equal(JSON.parse(bundled.stdout).data.length, 2);
  assert.deepEqual(await readdir(cwd), []);
  assert.ok(received.every(url => !url.includes('?') && /(?:index|skills\/(?:remote-only-skill|second-skill))\.json$/.test(url)));
});

test('remote CLI rejects HTTP failures, HTML catch-alls, invalid JSON and oversized metadata', async t => {
  let mode = 'rate';
  const server = http.createServer((req, res) => {
    if (mode === 'html') { res.setHeader('content-type', 'text/html'); return res.end('<h1>Wrong service</h1>'); }
    res.setHeader('content-type', 'application/json');
    if (mode === 'rate') { res.writeHead(429); return res.end('{}'); }
    if (mode === 'large') { res.setHeader('content-length', 17 * 1024 * 1024); return res.end(''); }
    res.end('{broken');
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => server.close(resolve)));
  const base = `http://127.0.0.1:${server.address().port}/api/v1/`;
  for (const [value, expected] of [['rate', /HTTP 429/], ['html', /JSON|HTML/], ['json', /invalid JSON/], ['large', /size limit/]]) {
    mode = value;
    await assert.rejects(exec(process.execPath, [client, 'search', 'a', '--api-base', base]), error => error.code === 1 && expected.test(error.stderr));
  }
});

test('CLI rejects credentials, nonlocal HTTP and malformed or irrelevant options before reading skills', async () => {
  for (const value of ['https://user:secret@example.com/api', 'http://example.com/api', 'https://example.com/api?key=x', 'file:///etc/passwd']) assert.throws(() => apiBase(value));
  for (const args of [['show', '../private'], ['bundle', 'a', 'a'], ['show', 'a', '--offset', '2'], ['search', 'a', '--api-base'], ['search', 'a', '--json', '--json']])
    await assert.rejects(exec(process.execPath, [client, ...args]), error => error.code === 1);
});


test('large composition follow-up commands read every skill within the bundle limit', async t => {
  const ids = ['doc-main', 'doc-required', ...Array.from({ length: 10 }, (_, i) => `doc-companion-${i}`)];
  const rows = ids.map(name => skill(name, `# ${name}\nInstructions for ${name}.\n`));
  const graph = { edges: [{ from: ids[0], to: ids[1], type: 'requires' },
    ...ids.slice(2).map(to => ({ from: ids[0], to, type: 'combines_with' }))] };
  let publishedMeta = { ...meta };
  const received = [];
  const server = http.createServer((req, res) => {
    received.push(req.url);
    res.setHeader('content-type', 'application/json');
    const data = req.url === '/api/v1/index.json'
      ? { skills: rows.map(({ content, ...row }) => row), graph, workflows: [] }
      : rows.find(row => req.url === `/api/v1/skills/${row.name}.json`);
    if (!data) { res.writeHead(404); res.end('{}'); return; }
    res.end(JSON.stringify({ data, meta: publishedMeta }));
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => { server.close(resolve); server.closeAllConnections(); }));
  const baseUrl = `http://127.0.0.1:${server.address().port}/api/v1/`;
  const cwd = await mkdtemp(path.join(os.tmpdir(), 'es-compose-batches-'));
  t.after(() => { assert.equal(path.dirname(cwd), path.resolve(os.tmpdir())); return rm(cwd, { recursive: true, force: true }); });
  const env = { ...process.env, EVERYTHING_SKILLS_API_URL: baseUrl };
  const composed = await exec(process.execPath, [client, 'compose', ids[0], '--limit', '50'], { cwd, env });
  const commands = [...composed.stdout.matchAll(/^Read selected skills: everything-skills (bundle .+)$/gm)].map(match => match[1].trim().split(' '));
  assert.ok(commands.length, 'The CLI must print follow-up retrieval commands.');
  const read = [];
  for (const command of commands) {
    // Execute the suggested command rather than merely counting IDs in its text.
    const { stdout } = await exec(process.execPath, [client, ...command], { cwd, env });
    const result = JSON.parse(stdout);
    assert.deepEqual(result.meta, meta);
    for (const row of result.data) {
      assert.equal(row.content, rows.find(original => original.name === row.name).content);
      read.push(row.name);
    }
  }
  assert.deepEqual(read, ids);
  assert.ok(commands.every(command => command.length > 1 && command.length <= 11));
  assert.deepEqual(await readdir(cwd), []);

  const sdk = createClient({ baseUrl });
  const plan = await sdk.compose(ids[0], { limit: 50 });
  assert.deepEqual(plan.data.bundle_ids, ids);
  assert.deepEqual(plan.data.bundle_batches.map(batch => batch.length), [10, 2]);
  const bodies = [];
  for (const batch of plan.data.bundle_batches) bodies.push(...(await sdk.bundle(batch)).data);
  assert.deepEqual(bodies.map(row => row.name), ids);
  await assert.rejects(sdk.bundle(ids), cause => cause.code === 'invalid_argument');
  const defaultPlan = await sdk.compose(ids[0]);
  assert.deepEqual(defaultPlan.data.bundle_batches.flat(), defaultPlan.data.bundle_ids);
  assert.equal(defaultPlan.data.bundle_batches.length, 1);
  const controller = new AbortController(); controller.abort();
  await assert.rejects(sdk.bundle(plan.data.bundle_batches[1], { signal: controller.signal }), cause => cause.code === 'aborted');

  // A deployment between batches must not silently combine different revisions.
  const pinned = createClient({ baseUrl });
  const before = await pinned.compose(ids[0], { limit: 50 });
  await pinned.bundle(before.data.bundle_batches[0]);
  publishedMeta = { ...meta, revision: 'b'.repeat(64) };
  await assert.rejects(pinned.bundle(before.data.bundle_batches[1]), cause => cause.code === 'revision_mismatch');
  assert.ok(received.every(url => !url.includes('?')));
});
