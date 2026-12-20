import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createHash } from 'node:crypto';
import { API_BASE, normalizeApiBase, createClient } from '../client/skills-client.mjs';

const digest = value => createHash('sha256').update(value).digest('hex');
const commit = 'a'.repeat(40);
const revision = 'b'.repeat(64);
const meta = sourceCommit => ({ revision, source_commit: sourceCommit });

test('default client accepts a metadata response slower than thirty seconds', async t => {
  const timers = new Set();
  const data = fixture(null).files.get('index.json');
  const server = http.createServer((request, response) => {
    const timer = setTimeout(() => {
      timers.delete(timer);
      if (!response.destroyed) {
        response.setHeader('content-type', 'application/json');
        response.end(JSON.stringify(data));
      }
    }, 31_100);
    timers.add(timer);
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => {
    for (const timer of timers) clearTimeout(timer);
    server.closeAllConnections();
    return new Promise(resolve => server.close(resolve));
  });
  const client = createClient({ baseUrl: `http://127.0.0.1:${server.address().port}/api/v1/` });
  assert.equal((await client.search('alpha', { limit: 1 })).data[0].name, 'alpha');
});

function fixture(sourceCommit = commit) {
  const contents = Object.fromEntries(['alpha', 'beta', 'gamma', 'retired'].map(name => [name, `# ${name}\n技能正文。\n`]));
  const bytes = Buffer.from('Reference bytes\n资源。\n');
  const skills = Object.keys(contents).map(name => ({ name, title: name, description: name === 'gamma' ? 'Other purpose' : 'fixture task', vol: '00-meta', domain: 'testing',
    status: name === 'retired' ? 'deprecated' : 'stable', path: `00-meta/${name}/SKILL.md`, tags: name === 'alpha' ? ['audit'] : ['reference'], triggers: [],
    sha256: digest(contents[name]), source: { declared_license: 'MIT', repository: 'findscripter/everything-skills', path: `00-meta/${name}/SKILL.md` },
    content_url: sourceCommit ? `https://raw.githubusercontent.com/findscripter/everything-skills/${sourceCommit}/00-meta/${name}/SKILL.md` : `skills/${name}.md`,
    task_rankings: ['alpha', 'beta'].includes(name) ? [{ task: 'fixture-task', title: 'Fixture task', title_en: 'Fixture task', triggers: ['fixture task', 'alpha'], rank: name === 'alpha' ? 2 : 1, reason: 'Reviewed scope', reason_en: 'Reviewed scope' }] : [],
    resources: name === 'alpha' ? [{ path: 'references/note.txt', sha256: digest(bytes), bytes: bytes.length, license: 'MIT', url: 'skills/alpha/files/references/note.txt.json' }] : [],
    ...(name === 'alpha' ? { resource_resolution: { resolution: 'bundle', dependencies: ['Python 3'], notes: ['Not executed by the SDK.'] } } : {}),
  }));
  const graph = { edges: [{ from: 'alpha', to: 'beta', type: 'requires' }, { from: 'alpha', to: 'gamma', type: 'requires' }, { from: 'alpha', to: 'gamma', type: 'combines_with' }] };
  const workflows = [{ id: 'fixture-review', title: 'Fixture review', triggers: ['review fixture'], source: 'examples/fixture-review/README.md', inputs: ['input'], outputs: ['review'], limits: ['Plan only'],
    steps: [{ skill: 'beta', inputs: ['input'], outputs: ['evidence'], check: 'Check input.' }, { skill: 'gamma', inputs: ['evidence'], outputs: ['review'], check: 'Check findings.' }] }];
  const files = new Map();
  files.set('index.json', { meta: meta(sourceCommit), data: { skills, graph, workflows } });
  files.set('repositories.json', { meta: meta(sourceCommit), data: [
    { full_name: 'example/alpha-skills', repository_id: 101, summary: 'Fixture audit tools', summary_zh: '审计工具', upstream_state: 'active' },
    { full_name: 'example/beta-skills', repository_id: 102, summary: 'Fixture references', upstream_state: 'active' },
    { full_name: 'example/history', repository_id: 103, summary: 'Fixture history', recommendation: 'historical-only' },
  ] });
  for (const row of skills) {
    files.set(`skills/${row.name}.json`, { meta: meta(sourceCommit), data: { ...row, content: contents[row.name] } });
    files.set(`raw/${sourceCommit}/${row.path}`, contents[row.name]);
  }
  files.set('skills/alpha/files/references/note.txt.json', { meta: meta(sourceCommit), data: { ...skills[0].resources[0], encoding: 'base64', content: bytes.toString('base64') } });
  return { files, skills, contents, bytes };
}

async function serve(t, sourceCommit = commit) {
  const data = fixture(sourceCommit); const received = [], requested = [];
  const server = http.createServer((request, response) => {
    const url = new URL(request.url, 'http://localhost'); received.push(request.url);
    if (url.search || !url.pathname.startsWith('/api/v1/')) { response.writeHead(404); response.end('Static files only'); return; }
    const item = data.files.get(url.pathname.slice('/api/v1/'.length));
    if (item === undefined) { response.writeHead(404); response.end('Missing static file'); return; }
    if (item?.disconnect) { response.destroy(); return; }
    if (item?.hang) return;
    response.setHeader('content-type', item?.mime || (typeof item === 'string' ? 'text/plain' : 'application/json'));
    response.end(item?.raw ?? (typeof item === 'string' ? item : JSON.stringify(item)));
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => { server.close(resolve); server.closeAllConnections(); }));
  const baseUrl = `http://127.0.0.1:${server.address().port}/api/v1/`;
  const fetchImpl = (value, options) => {
    const url = new URL(value); requested.push(url.href);
    if (url.origin === 'https://raw.githubusercontent.com') {
      assert.match(url.pathname, /^\/findscripter\/everything-skills\/[a-f0-9]{40}\/00-meta\/[a-z-]+\/SKILL.md$/);
      return fetch(new URL(`raw/${url.pathname.slice('/findscripter/everything-skills/'.length)}`, baseUrl), options);
    }
    assert.equal(url.origin, new URL(baseUrl).origin, 'No external service requests in these tests');
    return fetch(value, options);
  };
  const client = createClient({ baseUrl, fetchImpl });
  return { ...data, received, requested, baseUrl, fetchImpl, client };
}

function versionB() {
  const next = fixture('d'.repeat(40));
  for (const value of next.files.values()) if (value && typeof value === 'object' && value.meta) value.meta.revision = 'c'.repeat(64);
  for (const row of next.skills) {
    const body = `${next.contents[row.name]}Version B\n`;
    row.sha256 = digest(body); next.contents[row.name] = body;
    Object.assign(next.files.get(`skills/${row.name}.json`).data, { sha256: row.sha256, content: body });
    next.files.set(`raw/${'d'.repeat(40)}/${row.path}`, body);
  }
  next.bytes = Buffer.from('Version B helper\n资源。\n');
  const resource = next.skills[0].resources[0];
  Object.assign(resource, { bytes: next.bytes.length, sha256: digest(next.bytes) });
  Object.assign(next.files.get('skills/alpha/files/references/note.txt.json').data,
    { bytes: next.bytes.length, sha256: resource.sha256, content: next.bytes.toString('base64') });
  return next;
}

function replaceVersion(api, next) {
  // Pages changes, while GitHub's immutable commit URLs remain available.
  const history = [...api.files].filter(([name]) => name.startsWith('raw/'));
  api.files.clear();
  for (const [name, value] of [...history, ...next.files]) api.files.set(name, value);
}

test('static search and compose share one metadata index, preserving rankings and plan semantics', async t => {
  const api = await serve(t);
  const ranked = await api.client.search('fixture task', { limit: 1 });
  assert.deepEqual(ranked.data.map(row => row.name), ['beta']);
  assert.equal(ranked.data[0].recommendation.rank, 1);
  assert.equal(ranked.meta.total, 2);
  assert.equal((await api.client.search('alpha')).data[0].name, 'alpha');
  assert.deepEqual((await api.client.search('', { tag: 'audit', vol: '00-meta' })).data.map(row => row.name), ['alpha']);
  const plan = await api.client.compose('fixture-review');
  assert.equal(plan.data.kind, 'workflow'); assert.equal(plan.data.ordered, true); assert.equal(plan.data.execution, 'plan-only');
  assert.deepEqual(plan.data.steps.map(step => step.skill.name), ['beta', 'gamma']);
  assert.equal(plan.data.bundle_url, new URL('bundles/fixture-review.json', api.baseUrl).href);
  const suggestions = await api.client.compose('alpha', { limit: 1 });
  assert.equal(suggestions.data.ordered, false);
  assert.deepEqual(suggestions.data.prerequisites.map(row => row.name), ['beta', 'gamma']);
  assert.deepEqual(new Set(suggestions.data.bundle_ids), new Set(['alpha', 'beta', 'gamma']));
  assert.equal(suggestions.data.bundle_url, undefined);
  assert.equal(api.received.filter(path => path === '/api/v1/index.json').length, 1);
  assert.ok(api.received.every(path => !path.includes('?')));
  assert.ok(ranked.data.every(row => !Object.hasOwn(row, 'content')));
});

test('single skills and resources read only their static JSON and verify byte hashes', async t => {
  const api = await serve(t);
  const skill = await api.client.getSkill('alpha');
  assert.equal(skill.data.content, api.contents.alpha); assert.equal(skill.meta.revision, revision);
  const resource = await api.client.getResource('alpha', 'references/note.txt');
  assert.deepEqual(Buffer.from(resource.data.content, 'base64'), api.bytes);
  assert.equal(resource.data.sha256, digest(api.bytes));
  assert.deepEqual(api.received, ['/api/v1/skills/alpha.json', '/api/v1/skills/alpha/files/references/note.txt.json']);
  await assert.rejects(api.client.getSkill('retired'));
  await assert.rejects(api.client.getSkill('missing'), cause => cause.code === 'http_error' && cause.status === 404);
  await assert.rejects(api.client.getResource('alpha', 'missing.txt'));
});

test('a selected bundle pins bodies to the same repository commit without downloading the repository', async t => {
  const api = await serve(t);
  const bundle = await api.client.bundle(['beta', 'alpha']);
  assert.deepEqual(bundle.data.map(row => row.name), ['beta', 'alpha']);
  assert.deepEqual(bundle.data.map(row => row.content), [api.contents.beta, api.contents.alpha]);
  assert.equal(bundle.meta.source_commit, commit);
  assert.deepEqual(api.requested, [new URL('index.json', api.baseUrl).href,
    `https://raw.githubusercontent.com/findscripter/everything-skills/${commit}/00-meta/beta/SKILL.md`,
    `https://raw.githubusercontent.com/findscripter/everything-skills/${commit}/00-meta/alpha/SKILL.md`]);
  await assert.rejects(api.client.bundle(['alpha', 'alpha']));
  await assert.rejects(api.client.bundle(['alpha', 'missing']));
  await assert.rejects(api.client.bundle(Array(11).fill('alpha')));
});

test('raw network failure or timeout recovers only through the pinned Pages detail', async t => {
  for (const failure of ['disconnect', 'hang']) await t.test(failure, async t => {
    const api = await serve(t);
    api.files.set(`raw/${commit}/00-meta/alpha/SKILL.md`, { [failure]: true });
    const client = createClient({ baseUrl: api.baseUrl, fetchImpl: api.fetchImpl, timeoutMs: 200 });
    const bundle = await client.bundle(['alpha']);
    assert.deepEqual(bundle.meta, meta(commit));
    assert.equal(bundle.data[0].content, api.contents.alpha);
    assert.equal(bundle.data[0].sha256, digest(api.contents.alpha));
    assert.deepEqual(api.received, ['/api/v1/index.json', `/api/v1/raw/${commit}/00-meta/alpha/SKILL.md`, '/api/v1/skills/alpha.json']);
    assert.deepEqual(await client.bundle(['alpha']), bundle);
    assert.equal(api.received.length, 3, 'Only the validated recovery body is cached.');
  });
});

test('Pages recovery rejects changed revision, source commit and hashes without caching rejected content', async t => {
  for (const failure of ['revision', 'commit', 'body-hash', 'index-hash']) await t.test(failure, async t => {
    const api = await serve(t);
    api.files.set(`raw/${commit}/00-meta/alpha/SKILL.md`, { disconnect: true });
    const original = structuredClone(api.files.get('skills/alpha.json'));
    const detail = api.files.get('skills/alpha.json');
    if (failure === 'revision') detail.meta.revision = 'c'.repeat(64);
    if (failure === 'commit') detail.meta.source_commit = 'd'.repeat(40);
    if (failure.endsWith('hash')) detail.data.content += 'Changed content';
    if (failure === 'index-hash') detail.data.sha256 = digest(detail.data.content);
    const expected = ['revision', 'commit'].includes(failure) ? 'revision_mismatch' : 'hash_mismatch';
    await assert.rejects(api.client.bundle(['alpha']), cause => cause.code === expected);
    assert.ok(api.received.includes('/api/v1/skills/alpha.json'));
    api.files.set('skills/alpha.json', original);
    assert.equal((await api.client.bundle(['alpha'])).data[0].content, api.contents.alpha);
  });
});

test('raw integrity and HTTP failures never fall back to Pages', async t => {
  for (const failure of ['hash_mismatch', 'http_error', 'invalid_content_type']) await t.test(failure, async t => {
    const api = await serve(t), raw = `raw/${commit}/00-meta/alpha/SKILL.md`;
    if (failure === 'hash_mismatch') api.files.set(raw, 'Different raw bytes');
    if (failure === 'http_error') api.files.delete(raw);
    if (failure === 'invalid_content_type') api.files.set(raw, { mime: 'text/html', raw: '<h1>Not a skill</h1>' });
    await assert.rejects(api.client.bundle(['alpha']), cause => cause.code === failure);
    assert.ok(!api.received.includes('/api/v1/skills/alpha.json'));
  });
});

test('cancelling an in-flight raw request never starts Pages recovery', async t => {
  const api = await serve(t);
  await api.client.search('alpha');
  const raw = `/api/v1/raw/${commit}/00-meta/alpha/SKILL.md`;
  api.files.set(raw.slice('/api/v1/'.length), { hang: true });
  const controller = new AbortController();
  const pending = api.client.bundle(['alpha'], { signal: controller.signal });
  const rejected = assert.rejects(pending, cause => cause.code === 'aborted');
  const timer = setTimeout(() => controller.abort(), 50);
  t.after(() => clearTimeout(timer));
  await rejected;
  assert.ok(api.received.includes(raw));
  assert.ok(!api.received.includes('/api/v1/skills/alpha.json'));
});

test('development bundles fail closed when detail or resource revision differs from the metadata', async t => {
  const api = await serve(t, null);
  api.files.get('skills/beta.json').meta.revision = 'c'.repeat(64);
  await assert.rejects(api.client.bundle(['alpha', 'beta']), /revision|version/i);
  const resourceApi = await serve(t, null);
  resourceApi.files.get('skills/alpha/files/references/note.txt.json').meta.revision = 'c'.repeat(64);
  await assert.rejects(resourceApi.client.getResource('alpha', 'references/note.txt'), /revision|version/i);
});

test('static client matches comparison IDs and Unicode repository summaries', async t => {
  const api = await serve(t);
  api.files.get('repositories.json').data[0].summary = '한국어 カタカナ Москва café';
  const ranked = await api.client.search('fixture-task');
  assert.deepEqual(ranked.data.map(row => row.name), ['beta', 'alpha']);
  for (const query of ['한국어', 'カタカナ', 'МОСКВА', 'café']) {
    const result = await api.client.repositories(query);
    assert.deepEqual(result.data.map(row => row.repository_id), [101], query);
  }
  assert.deepEqual((await api.client.repositories('???')).data, []);
});

test('repositories load a separate metadata file and preserve stable IDs and pagination', async t => {
  const api = await serve(t);
  const rows = await api.client.repositories('fixture', { limit: 1, offset: 1 });
  assert.equal(rows.data.length, 1); assert.equal(rows.meta.total, 2);
  assert.ok(rows.data[0].repository_id);
  assert.equal((await api.client.repositories('example/alpha-skills')).data[0].repository_id, 101);
  assert.deepEqual(api.received, ['/api/v1/repositories.json']);
});

test('repository aliases preserve exact identity precedence, filtering and pagination', async t => {
  const api = await serve(t);
  const repositories = [
    { full_name: 'example/related', repository_id: 1, summary: 'old/alias old alias' },
    { full_name: 'example/renamed', repository_id: 2, previous_names: ['old/alias'] },
    { full_name: 'old/alias', repository_id: 3 },
    { full_name: 'example/history', previous_names: ['old/alias'], recommendation: 'historical-only' },
    { full_name: 'example/unavailable', previous_names: ['old/alias'], upstream_state: 'unavailable' },
    { full_name: 'example/deprecated', previous_names: ['old/alias'], status: 'deprecated' },
  ];
  api.files.get('repositories.json').data = repositories;
  const found = await api.client.repositories(' OLD/ALIAS ');
  assert.deepEqual(found.data.map(row => row.repository_id), [3, 2, 1]);
  assert.equal(found.meta.total, 3);
  const page = await api.client.repositories('old/alias', { limit: 1, offset: 1 });
  assert.deepEqual(page.data.map(row => row.repository_id), [2]);
  assert.equal(page.meta.total, 3);
  assert.ok((await api.client.repositories('alias')).data.some(row => row.repository_id === 2));
  assert.deepEqual(api.received, ['/api/v1/repositories.json']);
});

test('malformed repository aliases are rejected before metadata is cached', async t => {
  const api = await serve(t);
  const row = api.files.get('repositories.json').data[0];
  for (const previousNames of ['old/name', ['invalid/name/extra'], [123], ['../outside'], ['owner/..']]) {
    row.previous_names = previousNames;
    await assert.rejects(api.client.repositories('old/name'), { code: 'invalid_json' });
  }
  row.previous_names = ['old/name'];
  assert.equal((await api.client.repositories('old/name')).data[0].repository_id, 101);
  assert.equal(api.received.length, 6);
});

test('invalid inputs and cross-origin or traversal resource URLs fail without unsafe fetches', async t => {
  assert.equal(API_BASE, 'https://findscripter.github.io/everything-skills/api/v1/');
  for (const value of ['https://user:secret@example.com/api/', 'http://example.com/api/', 'file:///tmp/api/', 'https://example.com/api/?q=a', 'https://example.com/api/#x', 'https://example.com/api/?', 'https://example.com/api/#', 'https://example.com/api/../other/']) assert.throws(() => normalizeApiBase(value));
  const api = await serve(t);
  for (const [q, options] of [['a'.repeat(257), {}], ['a', { limit: 0 }], ['a', { limit: 51 }], ['a', { offset: -1 }], ['a', { limit: 1.5 }], ['a', { root: '/tmp' }]]) await assert.rejects(api.client.search(q, options));
  for (const id of ['../alpha', 'alpha/beta', 'ALPHA', 'alpha%2Fbeta']) await assert.rejects(api.client.getSkill(id));
  for (const value of ['../note.txt', '/etc/passwd', 'C:\\private', 'references%2Fnote.txt']) await assert.rejects(api.client.getResource('alpha', value));
  assert.equal(api.received.length, 0);
  api.files.get('skills/alpha.json').data.resources[0].url = 'https://example.invalid/stolen.json';
  await assert.rejects(api.client.getResource('alpha', 'references/note.txt'), /resource|URL|origin|path/i);
  assert.ok(api.requested.every(url => new URL(url).origin === new URL(api.baseUrl).origin));
});

test('HTML, oversized responses, corrupted bodies and malformed static data are rejected', async t => {
  const api = await serve(t);
  api.files.set('index.json', { mime: 'text/html', raw: '<h1>Catch-all page</h1>' });
  await assert.rejects(api.client.search('a'), /JSON|HTML|content.type/i);
  api.files.set('index.json', { mime: 'application/json', raw: ' '.repeat(16 * 1024 * 1024 + 1) });
  await assert.rejects(api.client.search('a'), /limit|large|MiB|size/i);
  const corrupt = await serve(t);
  corrupt.files.get('skills/alpha.json').data.content += 'tampered';
  await assert.rejects(corrupt.client.getSkill('alpha'), /hash|SHA/i);
  const rawCorrupt = await serve(t);
  rawCorrupt.files.set(`raw/${commit}/00-meta/alpha/SKILL.md`, '# wrong raw bytes');
  await assert.rejects(rawCorrupt.client.bundle(['alpha']), /hash|SHA/i);
});

test('timeouts and caller cancellation abort static requests rather than caching failures', async t => {
  const api = await serve(t); api.files.set('index.json', { hang: true });
  const timed = createClient({ baseUrl: api.baseUrl, fetchImpl: api.fetchImpl, timeoutMs: 200 });
  await assert.rejects(timed.search('a'), cause => cause.code === 'timeout');
  const controller = new AbortController(); controller.abort();
  await assert.rejects(api.client.search('a', { signal: controller.signal }), cause => cause.code === 'aborted');
  api.files.set('index.json', fixture().files.get('index.json'));
  assert.equal((await timed.search('alpha')).data[0].name, 'alpha');
});

test('resource data cannot exceed decoded limits or disagree with its declared hash', async t => {
  const corrupt = await serve(t);
  const data = corrupt.files.get('skills/alpha/files/references/note.txt.json').data;
  data.content = Buffer.alloc(corrupt.bytes.length, 97).toString('base64');
  await assert.rejects(corrupt.client.getResource('alpha', 'references/note.txt'), cause => cause.code === 'hash_mismatch');
  const oversized = await serve(t);
  const large = Buffer.alloc(1024 * 1024 + 1, 97);
  Object.assign(oversized.files.get('skills/alpha/files/references/note.txt.json').data, { content: large.toString('base64'), bytes: large.length, sha256: digest(large) });
  await assert.rejects(oversized.client.getResource('alpha', 'references/note.txt'), cause => cause.code === 'response_too_large');
  const unsafe = await serve(t);
  unsafe.files.get('index.json').data.skills[0].path = '../private/SKILL.md';
  await assert.rejects(unsafe.client.bundle(['alpha']), cause => cause.code === 'invalid_json');
  assert.ok(unsafe.requested.every(url => !url.includes('raw.githubusercontent.com')));
});

test('a pinned bundle cannot later combine its old instructions with newly published helpers', async t => {
  const api = await serve(t); const first = await api.client.bundle(['alpha']);
  const next = versionB(); replaceVersion(api, next);
  await assert.rejects(api.client.getResource('alpha', 'references/note.txt'), cause => cause.code === 'revision_mismatch');
  assert.equal((await api.client.bundle(['alpha'])).data[0].content, first.data[0].content);
  const fresh = createClient({ baseUrl: api.baseUrl, fetchImpl: api.fetchImpl });
  const resourceB = await fresh.getResource('alpha', 'references/note.txt');
  assert.equal(resourceB.meta.revision, 'c'.repeat(64));
  assert.deepEqual(Buffer.from(resourceB.data.content, 'base64'), next.bytes);
  replaceVersion(api, fixture());
  assert.equal((await api.client.getResource('alpha', 'references/note.txt')).meta.revision, revision);
});

test('search pins detail reads and a failed new-version detail cannot poison the cache or pin', async t => {
  const api = await serve(t); await api.client.search('alpha');
  replaceVersion(api, versionB());
  await assert.rejects(api.client.getSkill('alpha'), cause => cause.code === 'revision_mismatch');
  replaceVersion(api, fixture());
  const recovered = await api.client.getSkill('alpha');
  assert.equal(recovered.meta.revision, revision); assert.equal(recovered.data.content, api.contents.alpha);
  replaceVersion(api, versionB());
  const fresh = createClient({ baseUrl: api.baseUrl, fetchImpl: api.fetchImpl });
  assert.equal((await fresh.getSkill('alpha')).meta.revision, 'c'.repeat(64));
});

test('an initial detail or repository read pins subsequent index reads too', async t => {
  for (const first of ['getSkill', 'repositories']) {
    const api = await serve(t);
    if (first === 'getSkill') await api.client.getSkill('alpha'); else await api.client.repositories('fixture');
    replaceVersion(api, versionB());
    await assert.rejects(api.client.search('alpha'), cause => cause.code === 'revision_mismatch');
    replaceVersion(api, fixture());
    assert.equal((await api.client.search('alpha')).meta.revision, revision);
  }
});

test('concurrent first responses from different versions establish exactly one client pin', { timeout: 5000 }, async t => {
  const api = await serve(t);
  let markLoaded, release;
  const loaded = new Promise(resolve => { markLoaded = resolve; });
  const released = new Promise(resolve => { release = resolve; });
  const fetchImpl = async (url, opts) => {
    if (new URL(url).pathname.endsWith('/index.json')) {
      const response = await api.fetchImpl(url, opts); markLoaded(); await released; return response;
    }
    replaceVersion(api, versionB());
    const response = await api.fetchImpl(url, opts); release(); return response;
  };
  const client = createClient({ baseUrl: api.baseUrl, fetchImpl });
  const readingIndex = client.search('alpha'); await loaded;
  const settled = await Promise.allSettled([readingIndex, client.getSkill('alpha')]);
  const successes = settled.filter(value => value.status === 'fulfilled');
  const failures = settled.filter(value => value.status === 'rejected');
  assert.equal(successes.length, 1); assert.equal(failures.length, 1);
  assert.equal(failures[0].reason.code, 'revision_mismatch');
  const winningRevision = successes[0].value.meta.revision;
  replaceVersion(api, winningRevision === revision ? fixture() : versionB());
  // The successful response must remain reusable from its cache without changing the winning pin.
  if (winningRevision === revision) assert.equal((await client.search('alpha')).meta.revision, revision);
  else assert.equal((await client.getSkill('alpha')).meta.revision, winningRevision);
});
