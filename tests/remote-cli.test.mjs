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
import { selectionCommands } from '../site/online.mjs';

const exec = promisify(execFile);
const root = fileURLToPath(new URL('../', import.meta.url));
const client = path.join(root, 'cli/everything-skills.mjs');
const meta = { revision: 'a'.repeat(64), source_commit: null };
const envelope = data => ({ data, meta });
function skill(name, content) {
  return { name, title: name, description: name, status: 'stable', vol: '00-meta', path: `00-meta/${name}/SKILL.md`, tags: [], triggers: [], content,
    sha256: createHash('sha256').update(content).digest('hex'), resources: [], source: { declared_license: 'MIT' } };
}

async function runFollowup(command, options, entry = client) {
  assert.ok(command.startsWith('everything-skills '));
  const powershell = process.platform === 'win32';
  const quote = value => `'${value.replace(/'/g, powershell ? "''" : "'\\''")}'`;
  const invocation = `${quote(process.execPath)} ${quote(entry)} ${command.slice('everything-skills '.length)}`;
  return powershell
    ? exec('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', `& ${invocation}; exit $LASTEXITCODE`], { windowsHide: true, ...options })
    : exec('/bin/sh', ['-c', `exec ${invocation}`], options);
}

test('compose and copied website commands keep the selected API base through the real shell', async t => {
  const prefixes = ['/default/api/v1/', '/chosen/api/v1/', "/quote'and$ES_COMMAND_LITERAL;scope(api)/api/v1/"];
  const received = [];
  const server = http.createServer((request, response) => {
    received.push(request.url);
    const pathname = new URL(request.url, 'http://localhost').pathname;
    const prefix = prefixes.find(value => pathname.startsWith(value));
    if (!prefix) { response.writeHead(404); response.end(); return; }
    const row = skill('alpha', `# Instructions from ${prefix}\n`);
    const data = pathname === `${prefix}index.json`
      ? { skills: [(({ content, ...value }) => value)(row)], graph: { edges: [] }, workflows: [] }
      : pathname === `${prefix}skills/alpha.json` ? row : null;
    if (!data) { response.writeHead(404); response.end(); return; }
    response.setHeader('content-type', 'application/json'); response.end(JSON.stringify(envelope(data)));
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => { server.closeAllConnections(); server.close(resolve); }));
  const origin = `http://127.0.0.1:${server.address().port}`;
  const env = { ...process.env, EVERYTHING_SKILLS_API_URL: origin + prefixes[0], ES_COMMAND_LITERAL: 'MUST_NOT_EXPAND' };
  for (const prefix of prefixes.slice(1)) {
    const base = origin + prefix;
    const { stdout } = await exec(process.execPath, [client, 'compose', 'alpha', '--api-base', base], { env });
    const followup = stdout.match(/^Read selected skills: (everything-skills .+)$/m)?.[1];
    assert.ok(followup);
    const result = JSON.parse((await runFollowup(followup, { env })).stdout);
    assert.equal(result.data[0].content, `# Instructions from ${prefix}\n`);
    const copied = selectionCommands(['alpha'], base, process.platform === 'win32' ? 'powershell' : 'posix');
    assert.equal((await (await fetch(copied.api)).json()).data.content, result.data[0].content);
    const copiedInvocation = copied.cli.slice(copied.cli.indexOf('everything-skills '));
    assert.equal(JSON.parse((await runFollowup(copiedInvocation, { env })).stdout).data[0].content, result.data[0].content);
    if (process.platform === 'win32') {
      // Isolate curl configuration without changing the generated URL or shell quoting.
      const curlCommand = copied.curl.replace(/^curl\.exe /, 'curl.exe --disable ');
      const readWithCurl = await exec('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', `${curlCommand}; exit $LASTEXITCODE`], { env, windowsHide: true });
      assert.equal(JSON.parse(readWithCurl.stdout).data.content, result.data[0].content);
    }
  }
  const readsBeforeInvalidBases = received.length;
  for (const suffix of ['/space here/', '/"quoted"/', '/`quoted`/'])
    await assert.rejects(exec(process.execPath, [client, 'compose', 'alpha', '--api-base', origin + suffix], { env }), cause => cause.code === 1 && /Invalid API base|normalized/.test(cause.stderr));
  assert.equal(received.length, readsBeforeInvalidBases, 'Unsupported base spellings fail before any request.');
  assert.ok(received.every(url => !url.startsWith(prefixes[0]) && !url.includes('MUST_NOT_EXPAND')));
});

test('repository and system entry follow-ups retain remote mode and the selected API', async t => {
  const row = skill('remote-entry-only', '# Selected remote entry instructions\n');
  const received = [];
  const prefix = "/selected'catalog/api/v1/";
  const server = http.createServer((request, response) => {
    received.push(request.url);
    const data = request.url === `${prefix}index.json`
      ? { skills: [(({ content, ...value }) => value)(row)], graph: { edges: [] }, workflows: [] }
      : request.url === `${prefix}skills/${row.name}.json` ? row : null;
    if (!data) { response.writeHead(404); response.end(); return; }
    response.setHeader('content-type', 'application/json'); response.end(JSON.stringify(envelope(data)));
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => { server.closeAllConnections(); server.close(resolve); }));
  const base = `http://127.0.0.1:${server.address().port}${prefix}`;
  const cwd = await mkdtemp(path.join(os.tmpdir(), 'es-system-followup-'));
  t.after(() => { assert.equal(path.dirname(cwd), path.resolve(os.tmpdir())); return rm(cwd, { recursive: true, force: true }); });
  const env = { ...process.env, EVERYTHING_SKILLS_API_URL: 'http://127.0.0.1:1/wrong/' };
  for (const entry of [path.join(root, 'scripts/everything-skills.mjs'), path.join(root, 'bin/everything-skills.mjs')]) {
    const composed = await exec(process.execPath, [entry, 'compose', row.name, '--remote', '--api-base', base], { cwd, env });
    const command = composed.stdout.match(/^Read selected skills: (everything-skills .+)$/m)?.[1];
    assert.ok(command);
    const response = JSON.parse((await runFollowup(command, { cwd, env }, entry)).stdout);
    assert.equal(response.data[0].content, row.content);
  }
  assert.deepEqual(await readdir(cwd), []);
  assert.ok(received.every(url => url.startsWith(prefix)));
});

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
  for (const args of [['show', '../private'], ['bundle', 'a', 'a'], ['show', 'a', '--offset', '2'], ['search', 'a', '--api-base'], ['search', 'a', '--json', '--json'], ['search', 'a', '--remote']])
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
  const commands = [...composed.stdout.matchAll(/^Read selected skills: (everything-skills .+)$/gm)].map(match => match[1]);
  assert.ok(commands.length, 'The CLI must print follow-up retrieval commands.');
  const read = [];
  for (const command of commands) {
    // Execute the suggested command rather than merely counting IDs in its text.
    const { stdout } = await runFollowup(command, { cwd, env });
    const result = JSON.parse(stdout);
    assert.deepEqual(result.meta, meta);
    assert.ok(result.data.length >= 1 && result.data.length <= 10);
    for (const row of result.data) {
      assert.equal(row.content, rows.find(original => original.name === row.name).content);
      read.push(row.name);
    }
  }
  assert.deepEqual(read, ids);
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
