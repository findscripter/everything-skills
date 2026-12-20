import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { search, githubPath, commands, popularRepositories, popularSkills, taskComparisons, searchComparisons } from '../site/search.mjs';
import { searchRows } from '../scripts/everything-skills.mjs';
import { loadSkillRepos } from '../scripts/load-skill-repos.mjs';
import * as onlineControls from '../site/online.mjs';
import { API_BASE, MAX_SELECTED_SKILLS, selectedSkillIds, toggleSkillSelection, readSavedSelection, onlineUrl, safeOnlineUrl, selectionCommands, planSkillIds, fetchOnline, resourcePreview } from '../site/online.mjs';

const rows = JSON.parse(await readFile(new URL('../INDEX/search.json', import.meta.url), 'utf8'));

test('site task recommendations preserve filters, exact IDs and unrelated searches', () => {
  const fixtures = ['alpha', 'beta', 'retired'].map((name, index) => ({ name, description: 'fixture task', vol: index === 0 ? '00-meta' : '01-documents', status: name === 'retired' ? 'deprecated' : 'stable', task_rankings: [{ task:'fixture-task', title:'任务', title_en:'Task', triggers:['fixture task'], rank:index === 0 ? 2 : 1, reason:'范围', reason_en:'Scope' }] }));
  assert.deepEqual(search(fixtures, 'fixture task').map(row => row.name), ['beta', 'alpha']);
  assert.equal(search(fixtures, 'fixture task')[0].recommendation.rank, 1);
  assert.deepEqual(search(fixtures, 'fixture task', {category:'00-meta'}).map(row => row.name), ['alpha']);
  assert.equal(search(fixtures, 'alpha')[0].name, 'alpha');
  assert.ok(search(fixtures, 'fixture').every(row => !row.recommendation));
});

test('PPT search preserves file recommendations and the independent Python-script deliverable', async () => {
  const build = spawnSync(process.execPath, ['scripts/build-site.mjs'], {cwd:new URL('..', import.meta.url), encoding:'utf8', windowsHide:true});
  assert.equal(build.status, 0, build.stderr);
  const published = JSON.parse(await readFile(new URL('../_site/catalog.json', import.meta.url), 'utf8')).skills;
  for (const [query, expected] of [['做PPT','pptx-document-processing'], ['用Python生成PPT','python-pptx-deck-generator'], ['投行模板填充','ib-pitch-deck-builder']]) {
    const cli = searchRows(rows, query, 2), site = search(published, query).slice(0, 2);
    assert.equal(cli[0].row.name, expected);
    assert.equal(site[0].name, expected);
    if (query === '用Python生成PPT') {
      assert.ok(!site[0].recommendation && !cli[0].recommendation);
    } else {
      assert.deepEqual(site.map(row => row.name), cli.map(item => item.row.name));
      assert.equal(site[0].recommendation.rank, 1);
    }
  }
  const html = search(published, 'HTML幻灯片')[0];
  assert.equal(html.name, 'html-animated-slides');
  assert.ok(!html.recommendation);
  assert.equal(search(published, '做 PPT')[0].recommendation?.rank, 1);
  assert.equal(searchRows(rows, 'pitch-deck-refresh', 1)[0].row.name, 'pitch-deck-refresh');
});

test('every registered task group reaches its declared first choice in both search consumers', async () => {
  const groups = JSON.parse(await readFile(new URL('../data/skill-rankings.json', import.meta.url), 'utf8'));
  const review = JSON.parse(await readFile(new URL('../data/skill-ranking-review.json', import.meta.url), 'utf8'));
  const current = rows.filter(row => row.status !== 'deprecated');
  assert.deepEqual(review.skills.map(row => row.name).sort(), current.map(row => row.name).sort());
  for (const group of groups) {
    const query = group.triggers[0];
    const exact = current.find(row => row.name.toLowerCase() === query.trim().toLowerCase());
    const expected = exact?.name || group.entries[0].skill;
    const cli = searchRows(rows, query, 1)[0];
    const site = search(rows, query)[0];
    assert.equal(cli.row.name, expected, `${group.id}: CLI`);
    assert.equal(site.name, expected, `${group.id}: site`);
    assert.equal(cli.recommendation.task, group.id);
    assert.equal(site.recommendation.task, group.id);
    for (const entry of group.entries) assert.ok(review.skills.some(row => row.name === entry.skill && row.decision === 'ranked' && row.review_scope === 'full-body-comparison'));
  }
});

test('on-site comparisons preserve every reviewed choice and resolve task aliases or skill IDs', async () => {
  const source = JSON.parse(await readFile(new URL('../data/skill-rankings.json', import.meta.url), 'utf8'));
  const groups = taskComparisons(rows);
  assert.equal(groups.length, source.length);
  for (const expected of source) {
    const group = searchComparisons(groups, expected.id)[0];
    assert.equal(group.task, expected.id);
    assert.equal(group.reviewed_at, expected.reviewed_at);
    assert.deepEqual(group.entries.map(({ name, rank, reason, reason_en }) => ({ name, rank, reason, reason_en })),
      expected.entries.map((entry, index) => ({ name: entry.skill, rank: index + 1, reason: entry.reason, reason_en: entry.reason_en })));
    assert.ok(group.entries.every(entry => entry.path.endsWith('/SKILL.md')));
  }
  for (const query of ['做 PPT', 'create powerpoint', 'pptx-document-processing']) {
    assert.equal(searchComparisons(groups, query, 'zh')[0].task, 'create-pptx');
  }
  const experiments = searchComparisons(groups, 'A/B');
  assert.equal(experiments[0].task, 'ab-experiment-plan');
  assert.ok(experiments.length < groups.length);
  assert.deepEqual(searchComparisons(groups, 'company-culture-system')[0].entries.map(entry => entry.path.slice(0, 2)), ['07', '05', '07']);
  assert.deepEqual(searchComparisons(groups, 'zzzx-unmatched'), []);
  assert.deepEqual(taskComparisons([{ ...rows.find(row => row.task_rankings?.length), status: 'deprecated' }]), []);
});
test('switching from task comparisons to skills retains the ranked members for every task ID', () => {
  for (const group of taskComparisons(rows)) {
    const expected = group.entries.map(entry => entry.name);
    const found = search(rows, group.task).filter(row => row.recommendation?.task === group.task);
    assert.deepEqual(found.map(row => row.name), expected, group.task);
  }
  const ppt = searchRows(rows, 'CREATE-PPTX', 1);
  assert.equal(ppt[0]?.row.name, 'pptx-document-processing');
  assert.equal(ppt[0].recommendation.task, 'create-pptx');
});

test('Unicode words filter results and only blank queries browse the entire catalog', () => {
  const repo = { full_name: 'example/writing', summary: '한국어 カタカナ Москва café' };
  const catalog = [repo, { full_name: 'example/unrelated' }];
  for (const query of ['한국어', 'カタカナ', 'МОСКВА', 'café']) {
    assert.deepEqual(search(catalog, query, { mode: 'repos' }), [repo], query);
  }
  assert.deepEqual(search(catalog, '???', { mode: 'repos', sort: 'stars' }), []);
  assert.deepEqual(search(rows, '!!!'), []);
  assert.equal(search(catalog, '  ', { mode: 'repos' }).length, 2);
});

test('site search finds the actual API review skill from English and Chinese tasks', () => {
  for (const query of ['api review', 'API 设计评审']) assert.equal(search(rows, query)[0].name, 'api-design-reviewer');
});
test('volume filters intersect task search and archived entries stay out of discovery', () => {
  const results = search(rows, '论文', { category: '09-verticals' });
  assert.ok(results.length > 0);
  assert.ok(results.every(row => row.vol === '09-verticals' && row.status !== 'deprecated'));
  assert.ok(search(rows, '').every(row => row.status !== 'deprecated'));
  const archived = rows.find(row => row.status === 'deprecated');
  assert.ok(archived);
  assert.ok(!search(rows, archived.name).some(row => row.name === archived.name));
});
test('repository discovery searches both native and translated summaries within a category', () => {
  const fixtures = [{ full_name:'example/papers', summary:'Read scientific papers', summary_zh:'科研论文', section:'vertical' }, { full_name:'example/editor', summary:'An editor', section:'infra' }];
  assert.equal(search(fixtures, '论文', { mode:'repos', category:'vertical' })[0].full_name, 'example/papers');
  assert.deepEqual(search(fixtures, 'papers', { mode:'repos', category:'infra' }), []);
});
test('repository discovery puts a complete owner/repo match first by relevance', () => {
  const fixtures = [
    { full_name: 'example/papers-tools', summary: 'Example papers', summary_zh: 'Example papers' },
    { full_name: 'example/papers' },
  ];
  assert.equal(search(fixtures, 'EXAMPLE/papers', { mode: 'repos' })[0].full_name, 'example/papers');
});
test('repository Stars sorting keeps query and category filters and puts unknown counts last', () => {
  const fixtures = [
    { full_name: 'example/unknown', stars: null },
    { full_name: 'example/zero', stars: 0 },
    { full_name: 'example/zeta', stars: 10 },
    { full_name: 'example/alpha', stars: 10 },
    { full_name: 'example/archive', stars: 20, upstream_state: 'archived' },
    { full_name: 'example/missing', stars: 99, upstream_state: 'unavailable' },
    { full_name: 'example/history', stars: 98, recommendation: 'historical-only' },
    { full_name: 'example/other-volume', stars: 97, section: 'infra' },
    { full_name: 'unrelated/repo', stars: 96 },
  ].map(row => ({ section: 'vertical', upstream_state: 'active', ...row }));
  assert.deepEqual(search(fixtures, 'example', { mode: 'repos', category: 'vertical', sort: 'stars' }).map(row => row.full_name),
    ['example/archive', 'example/alpha', 'example/zeta', 'example/zero', 'example/unknown']);
  assert.deepEqual(popularRepositories(fixtures, { category: 'vertical' }).map(row => row.full_name),
    ['unrelated/repo', 'example/alpha', 'example/zeta']);
});

test('repository aliases rank behind exact current names and preserve explicit Stars sorting', () => {
  const fixtures = [
    { full_name: 'example/related', summary: 'old/papers', section: 'vertical', stars: 10 },
    { full_name: 'example/renamed', previous_names: ['old/papers'], section: 'vertical', stars: 5 },
    { full_name: 'old/papers', section: 'infra', stars: 1 },
    { full_name: 'example/history', previous_names: ['old/papers'], recommendation: 'historical-only', stars: 30 },
    { full_name: 'example/missing', previous_names: ['old/papers'], upstream_state: 'unavailable', stars: 40 },
  ];
  assert.deepEqual(search(fixtures, ' OLD/PAPERS ', { mode: 'repos' }).map(row => row.full_name),
    ['old/papers', 'example/renamed', 'example/related']);
  assert.equal(search(fixtures, 'old/papers', { mode: 'repos', category: 'vertical' })[0].full_name, 'example/renamed');
  assert.deepEqual(search(fixtures, 'old/papers', { mode: 'repos', sort: 'stars' }).map(row => row.full_name),
    ['example/related', 'example/renamed', 'old/papers']);
});

test('skill install rankings show only measured current skills and respect search and volume filters', () => {
  const fixtures = [
    { name: 'archive', installs: 50, status: 'deprecated' },
    { name: 'unknown', installs: null },
    { name: 'zeta', installs: 2 },
    { name: 'alpha', installs: 2 },
    { name: 'beta', installs: 3 },
    { name: 'other', installs: 6, vol: '02-engineering' },
  ].map(row => ({ vol: '01-documents', description: 'example', ...row }));
  const options = { category: '01-documents', sort: 'installs' };
  assert.deepEqual(search(fixtures, 'example', options).map(row => row.name), ['beta', 'alpha', 'zeta']);
  assert.deepEqual(search(fixtures, 'zeta', options).map(row => row.name), ['zeta']);
  assert.ok(search(fixtures, '').some(row => row.name === 'unknown'));
  assert.deepEqual(popularSkills(fixtures).map(row => row.name), ['other', 'beta', 'alpha', 'zeta']);
});
test('published catalog preserves upstream status and keeps historical/unavailable repos out of default search', async () => {
  const build = spawnSync(process.execPath, ['scripts/build-site.mjs'], { cwd:new URL('..', import.meta.url), encoding:'utf8', windowsHide:true });
  assert.equal(build.status, 0, build.stderr);
  const published = JSON.parse(await readFile(new URL('../_site/catalog.json', import.meta.url), 'utf8'));
  for (const [previous, canonical] of [['oila-gmbh/skill-bill', 'Sermilion/SkillBill'], ['microsoft/agent-skills', 'microsoft/skills']]) {
    const match = search(published.repositories, previous, { mode: 'repos' })[0];
    assert.equal(match?.full_name, canonical);
    assert.ok(match.previous_names.includes(previous));
  }
  const knownHistorical = published.repositories.find(row => row.full_name === 'KieranGao/general-readme-skill');
  assert.equal(knownHistorical.recommendation, 'historical-only');
  assert.equal(knownHistorical.upstream_state, 'unavailable');
  assert.deepEqual(search([knownHistorical], 'general-readme', { mode:'repos' }), []);
  assert.deepEqual(search([{ full_name:'example/missing', upstream_state:'unavailable' }], '', { mode:'repos' }), []);
  assert.equal(published.stats.repositories, published.repositories.length);
  const installSnapshot = JSON.parse(await readFile(new URL('../site/skill-installs.json', import.meta.url), 'utf8'));
  assert.equal(published.installs_checked_at, installSnapshot.checked_at);
  assert.match(published.installs_checked_at, /^\d{4}-\d{2}-\d{2}$/);
  const publishedInstalls = popularSkills(published.skills);
  const currentIds = new Set(published.skills.filter(row => row.status !== 'deprecated').map(row => row.name));
  const matchedSnapshot = Object.fromEntries(Object.entries(installSnapshot.installs).filter(([name]) => currentIds.has(name)));
  assert.deepEqual(Object.fromEntries(publishedInstalls.map(row => [row.name, row.installs])), matchedSnapshot);
  const original = await loadSkillRepos();
  const dated = original.find(row => row.upstream_snapshot?.stars > 0 && row.upstream_snapshot.stars !== row.stars);
  assert.ok(dated, 'Fixture needs a measured snapshot different from the recorded batch count');
  const publishedDated = published.repositories.find(row => row.full_name === dated.full_name);
  assert.equal(publishedDated.stars, dated.upstream_snapshot.stars);
  assert.equal(publishedDated.stars_checked_at, dated.upstream_snapshot.checked_at);
  assert.equal(knownHistorical.stars, null);
  assert.equal(knownHistorical.stars_checked_at, null);
  assert.equal(published.outcome.after, published.outcome.active + published.outcome.archived + published.outcome.templates);
  const html = await readFile(new URL('../_site/index.html', import.meta.url), 'utf8');
  const app = await readFile(new URL('../_site/app.mjs', import.meta.url), 'utf8');
  // Every cached dependency URL must identify the bytes served by this build.
  const searchSource = await readFile(new URL('../_site/search.mjs', import.meta.url), 'utf8');
  const onlineSource = await readFile(new URL('../_site/online.mjs', import.meta.url), 'utf8');
  const clientSource = await readFile(new URL('../_site/api/v1/client.mjs', import.meta.url), 'utf8');
  const querySource = await readFile(new URL('../_site/api/v1/skill-query.mjs', import.meta.url), 'utf8');
  for (const [parent, filename, reference = filename] of [[html, 'app.mjs'], [html, 'styles.css'], [app, 'search.mjs'], [app, 'online.mjs'], [app, 'catalog.json'], [searchSource, 'skill-ranking.mjs'],
    [onlineSource, 'api/v1/client.mjs'], [clientSource, 'api/v1/skill-query.mjs', 'skill-query.mjs'], [querySource, 'api/v1/skill-ranking.mjs', 'skill-ranking.mjs']]) {
    const bytes = await readFile(new URL(`../_site/${filename}`, import.meta.url));
    const fingerprint = createHash('sha256').update(bytes).digest('hex').slice(0, 12);
    assert.ok(parent.includes(`${reference}?v=${fingerprint}`), `Unversioned or stale ${filename}`);
  }
});

test('online selection persists independently of search results and has a removable ten-skill limit', () => {
  let selected = [];
  const firstSearch = ['alpha', 'beta'];
  selected = toggleSkillSelection(selected, firstSearch[0]);
  const previous = selected;
  selected = toggleSkillSelection(selected, 'gamma');
  assert.deepEqual(previous, ['alpha']);
  assert.deepEqual(selected, ['alpha', 'gamma']);
  for (let index = 0; index < 8; index++) selected = toggleSkillSelection(selected, `skill-${index}`);
  assert.equal(selected.length, MAX_SELECTED_SKILLS);
  assert.throws(() => toggleSkillSelection(selected, 'eleventh'), { code: 'selection' });
  selected = toggleSkillSelection(selected, 'alpha');
  assert.ok(!selected.includes('alpha'));
  assert.equal(toggleSkillSelection(selected, 'replacement').length, MAX_SELECTED_SKILLS);
  assert.deepEqual(selectedSkillIds(['alpha', 'alpha']), ['alpha']);
});

test('online commands expose static per-skill files and a single client-side bundle command', () => {
  const ids = ['api-design-reviewer', 'api-security-best-practices'];
  const commands = selectionCommands(ids, API_BASE, 'posix');
  const urls = ids.map(id => new URL(`skills/${id}.json`, API_BASE).href);
  assert.deepEqual(commands.api.split('\n'), urls);
  assert.equal(commands.curl, urls.map(url => `curl --fail --silent --show-error '${url}'`).join('\n'));
  assert.ok(selectionCommands(ids, API_BASE, 'powershell').curl.startsWith('curl.exe --fail '));
  assert.ok(urls.every(url => !new URL(url).search));
  assert.ok(commands.cli.endsWith(`bundle ${ids.join(' ')}`));
  assert.ok(commands.cli.includes(`--api-base '${API_BASE}'`));
  assert.match(commands.cli, /--package=https:\/\/findscripter\.github\.io\/everything-skills\/everything-skills-remote-\d+\.\d+\.\d+\.tgz/);
  for (const bad of ['a\n', 'x;curl', '../private', '-help', '$(whoami)', 'a/b', 'a b', '']) {
    assert.throws(() => selectionCommands([bad]));
    assert.throws(() => onlineUrl('skill', bad));
  }
  assert.throws(() => selectionCommands([]));
  assert.throws(() => onlineUrl('skill', 'a'.repeat(121)), { code: 'invalid_id' });
  assert.equal(onlineUrl('workflow', 'api-review'), new URL('workflows/api-review.json', API_BASE).href);
  assert.equal(onlineUrl('bundle', 'api-review'), new URL('bundles/api-review.json', API_BASE).href);
  assert.throws(() => onlineUrl('search', '评审 API'), { code: 'request' });
  assert.throws(() => onlineUrl('bundle', ids));
});

test('online selection survives same-tab search navigation without trusting malformed browser storage', () => {
  const saved = ['api-design-reviewer', 'api-security-best-practices'];
  assert.deepEqual(readSavedSelection({ getItem: () => JSON.stringify(saved) }), saved);
  assert.deepEqual(readSavedSelection({ getItem: () => '["alpha","alpha"]' }), ['alpha']);
  for (const raw of ['not json', '{}', '["../private"]', JSON.stringify(Array.from({ length: 11 }, (_, i) => `skill-${i}`))]) assert.deepEqual(readSavedSelection({ getItem: () => raw }), []);
  assert.deepEqual(readSavedSelection({ getItem: () => { throw new Error('Storage disabled'); } }), []);
  assert.deepEqual(readSavedSelection(undefined), []);
});

test('online resource URLs stay under Pages and resource previews are plain decoded text or metadata', () => {
  const base = new URL(API_BASE);
  const relative = `${base.pathname}skills/alpha/files/readme.md.json`;
  assert.equal(safeOnlineUrl(relative), base.origin + relative);
  assert.equal(safeOnlineUrl('skills/alpha/files/readme.md.json'), base.origin + relative);
  assert.equal(safeOnlineUrl('skills/alpha/files/readme.md.json', 'http://127.0.0.1:8123/api/v1/'), 'http://127.0.0.1:8123/api/v1/skills/alpha/files/readme.md.json');
  assert.throws(() => safeOnlineUrl('https://elsewhere.example/api/v1/a.json', 'http://127.0.0.1:8123/api/v1/'), { code: 'invalid_link' });
  for (const bad of ['javascript:alert(1)', '//elsewhere.example/x', `${API_BASE}/../../private`, `${API_BASE.replace(/\/$/, '')}-other/x`, `https://user:pass@${base.host}${relative}`]) {
    assert.throws(() => safeOnlineUrl(bad), { code: 'invalid_link' });
  }
  const body = '<script>throw new Error("must remain text")</script>\n资源正文';
  const bytes = Buffer.from(body);
  const resource = { path: 'example.html', content: bytes.toString('base64'), encoding: 'base64', bytes: bytes.length, license: 'MIT' };
  const preview = resourcePreview(resource);
  assert.equal(preview.text, body);
  assert.equal(preview.metadata.license, 'MIT');
  assert.ok(!Object.hasOwn(preview.metadata, 'content'));
  assert.equal(resourcePreview({ ...resource, path: 'example.png' }).text, null);
  assert.throws(() => resourcePreview({ ...resource, bytes: 1 }), { code: 'invalid_response' });
});

test('online SDK calls preserve cancellation and client-side queries while rejecting invalid response shapes', async () => {
  const signal = new AbortController().signal;
  const skill = { name: 'alpha', content: '# Alpha\nUseful instructions', source: {}, resources: [] };
  const payload = { data: skill, meta: { snapshot: 'fixture' } };
  const calls = [];
  const plan = { data: { kind: 'suggestions', execution: 'plan-only', bundle_ids: ['alpha'], main: skill, prerequisites: [], combinations: [] }, meta: {} };
  const resource = { data: { path: 'readme.md', encoding: 'base64', content: '', bytes: 0 }, meta: {} };
  const client = {
    getSkill: async (...args) => { calls.push(['skill', ...args]); return payload; },
    bundle: async (...args) => { calls.push(['bundle', ...args]); return { data: [skill], meta: {} }; },
    search: async (...args) => { calls.push(['search', ...args]); return { data: [], meta: {} }; },
    compose: async (...args) => { calls.push(['compose', ...args]); return plan; },
    getResource: async (...args) => { calls.push(['resource', ...args]); return resource; },
  };
  const result = await fetchOnline('skill', 'alpha', { signal, client });
  assert.deepEqual(result, payload);
  await fetchOnline('bundle', ['alpha'], { signal, client });
  const query = '评审 API & "release"';
  await fetchOnline('search', query, { signal, client });
  assert.deepEqual(await fetchOnline('compose', query, { signal, client }), plan);
  assert.deepEqual(planSkillIds(plan.data), ['alpha']);
  assert.deepEqual(planSkillIds({ kind: 'workflow', steps: [{ skill }, { skill }] }), ['alpha']);
  assert.throws(() => planSkillIds({ kind: 'workflow', steps: [{ skill: { name: '../bad' } }] }));
  assert.deepEqual(await fetchOnline('resource', { id: 'alpha', path: 'readme.md' }, { signal, client }), resource);
  assert.deepEqual(calls.map(call => call[0]), ['skill', 'bundle', 'search', 'compose', 'resource']);
  assert.ok(calls.every(call => call.at(-1).signal === signal));
  assert.equal(calls[2][1], query);
  assert.deepEqual(calls[2][2], { limit: 5, offset: 0, signal });
  for (const data of [{ data: { ...skill, name: 'different' }, meta: {} }, { data: skill, meta: null }]) {
    await assert.rejects(fetchOnline('skill', 'alpha', { client: { getSkill: async () => data } }), { code: 'invalid_response' });
  }
  await assert.rejects(fetchOnline('compose', 'review', { client: { compose: async () => ({ data: { kind: 'workflow', execution: 'run' }, meta: {} }) } }), { code: 'invalid_response' });
  await assert.rejects(fetchOnline('search', 'x'.repeat(257), { client }), { code: 'query' });
  await assert.rejects(fetchOnline('search', 'task\nother', { client }), { code: 'query' });
  const error = Object.assign(new Error('Invalid static file'), { code: 'invalid_response' });
  await assert.rejects(fetchOnline('skill', 'alpha', { client: { getSkill: async () => { throw error; } } }), error);
});

test('online access has labelled native controls and renders API text without HTML execution', async () => {
  const html = await readFile(new URL('../site/index.html', import.meta.url), 'utf8');
  const online = await readFile(new URL('../site/online.mjs', import.meta.url), 'utf8');
  assert.match(html, /<dialog id="online-dialog"[^>]+aria-labelledby="online-dialog-title"/);
  assert.match(html, /<label id="online-task-label" for="online-query"/);
  assert.match(html, /<textarea id="online-command"[^>]+readonly/);
  assert.ok(!online.includes('.innerHTML') && !online.includes('eval('));
  assert.ok(online.includes('clipboard.writeText'));
  assert.ok(online.includes('复制失败'));
});
test('links and install commands reject traversal and command injection', () => {
  assert.equal(githubPath('02-engineering/api-design-reviewer/SKILL.md'), 'https://github.com/findscripter/everything-skills/blob/main/02-engineering/api-design-reviewer/SKILL.md');
  for (const path of ['../secret', '/secret', 'file\\secret', 'a/../b', 'a//b']) assert.throws(() => githubPath(path));
  assert.match(commands('02-engineering'), /02-engineering@everything-skills$/);
  for (const volume of ['02-engineering\nrun bad', '../../x', '$(bad)']) assert.throws(() => commands(volume));
});
test('page links to the real outcome and teaching cases without HTML injection', async () => {
  const html = await readFile(new URL('../site/index.html', import.meta.url), 'utf8');
  const app = await readFile(new URL('../site/app.mjs', import.meta.url), 'utf8');
  assert.ok(html.includes('/examples/nix-discovery'));
  for (const name of ['create-pptx', 'repository-onboarding', 'rest-api-review']) assert.ok(html.includes(`guides/${name}/`));
  assert.ok(html.includes('role="search"'));
  assert.ok(html.includes('aria-live="polite"'));
  assert.ok(!app.includes('.innerHTML'));
});

test('task guide landing pages publish both languages, real skill links and sitemap entries', async () => {
  const build = spawnSync(process.execPath, ['scripts/build-site.mjs'], { cwd: new URL('..', import.meta.url), encoding: 'utf8', windowsHide: true });
  assert.equal(build.status, 0, build.stderr);
  for (const demo of ['task-guides-walkthrough-20261202.webm', 'task-guides-narrated-20261202.mp4', 'task-guides-narrated-20261202-poster.jpg', 'task-guides-narrated-20261202.zh.vtt', 'task-guides-narrated-20261202.json', 'task-guides-captioned-1080p-20261202.mp4', 'task-guides-captioned-1080p-20261202-poster.png', 'task-guides-captioned-1080p-20261202.zh.vtt', 'task-guides-captioned-1080p-20261202.json']) {
    assert.deepEqual(await readFile(new URL(`../_site/${demo}`, import.meta.url)),
      await readFile(new URL(`../assets/demos/${demo}`, import.meta.url)));
  }
  const walkthrough = JSON.parse(await readFile(new URL('../_site/task-guides-captioned-1080p-20261202.json', import.meta.url), 'utf8'));
  const captions = await readFile(new URL('../_site/task-guides-captioned-1080p-20261202.zh.vtt', import.meta.url), 'utf8');
  assert.deepEqual([walkthrough.format.width, walkthrough.format.height, walkthrough.format.audio], [1920, 1080, 'none']);
  assert.ok(captions.startsWith('WEBVTT\n'));
  assert.ok(walkthrough.captions.length > 0);
  let lastEnd = 0;
  for (const cue of walkthrough.captions) {
    assert.ok(cue.start >= lastEnd && cue.end > cue.start && cue.end <= walkthrough.format.duration_seconds);
    assert.ok(captions.includes(cue.text));
    lastEnd = cue.end;
  }
  const base = 'https://findscripter.github.io/everything-skills/';
  const sitemap = await readFile(new URL('../_site/sitemap.xml', import.meta.url), 'utf8');
  for (const [task, skill] of [['create-pptx', 'pptx-document-processing'], ['repository-onboarding', 'codebase-onboarding-doc']]) {
    for (const [prefix, locale] of [['', 'en'], ['zh/', 'zh-CN']]) {
      const route = `${prefix}guides/${task}/`;
      const html = await readFile(new URL(`../_site/${route}index.html`, import.meta.url), 'utf8');
      assert.ok(html.includes(`<html lang="${locale}">`));
      assert.ok(html.includes(`rel="canonical" href="${base + route}"`));
      assert.ok(html.includes(`hreflang="en" href="${base}guides/${task}/"`));
      assert.ok(html.includes(`hreflang="zh-CN" href="${base}zh/guides/${task}/"`));
      assert.ok(sitemap.includes(`<loc>${base + route}</loc>`));
      assert.equal((html.match(/<h1\b/g) || []).length, 1);
      assert.ok(html.includes(`--skill ${skill} --agent codex --copy`));
      for (const [, target] of html.matchAll(/href="https:\/\/github.com\/findscripter\/everything-skills\/blob\/main\/([^"]+\/SKILL.md)"/g)) {
        assert.ok(rows.some(row => row.path === target && row.status !== 'deprecated'), target);
      }
    }
  }
});

test('the homepage links to a shareable on-site comparison catalog', async () => {
  const html = await readFile(new URL('../site/index.html', import.meta.url), 'utf8');
  assert.match(html, /id="all-comparisons"[^>]+href="\?kind=tasks#catalog-results"/);
});

test('REST API review guides and Search Console ownership file are published under the project path', async () => {
  const build = spawnSync(process.execPath, ['scripts/build-site.mjs'], { cwd: new URL('..', import.meta.url), encoding: 'utf8', windowsHide: true });
  assert.equal(build.status, 0, build.stderr);
  const root = 'https://findscripter.github.io/everything-skills/';
  const routes = { en: 'guides/rest-api-review/', 'zh-CN': 'zh/guides/rest-api-review/' };
  const published = file => readFile(new URL(`../_site/${file}`, import.meta.url), 'utf8');
  const [home, sitemap, stylesheet] = await Promise.all(['index.html', 'sitemap.xml', 'styles.css'].map(published));
  assert.ok(home.includes(`href="${routes.en}"`));
  const cssVersion = createHash('sha256').update(stylesheet).digest('hex').slice(0, 12);
  for (const [locale, route] of Object.entries(routes)) {
    const html = await published(route + 'index.html');
    assert.ok(html.includes(`<html lang="${locale}">`));
    assert.ok(html.includes(`rel="canonical" href="${root + route}"`));
    assert.ok((html.match(/<h1\b/g) || []).length === 1);
    assert.ok(!html.includes('<script'));
    for (const [language, alternate] of Object.entries(routes)) {
      assert.ok(html.includes(`rel="alternate" hreflang="${language}" href="${root + alternate}"`));
    }
    for (const value of ['api-design-principles', 'api-design-reviewer', '/examples/api-review/', 'node examples/api-review/reproduce.mjs', `styles.css?v=${cssVersion}`]) {
      assert.ok(html.includes(value), `${route} is missing ${value}`);
    }
    assert.ok(sitemap.includes(`<loc>${root + route}</loc>`));
  }
  const proof = 'googlee4f871bd0d1a3014.html';
  assert.equal(await published(proof), await readFile(new URL(`../site/${proof}`, import.meta.url), 'utf8'));
});


test('online plans retain every skill and expose readable batches beyond ten IDs', () => {
  const ids = ['main-skill', 'required-skill', ...Array.from({ length: 10 }, (_, index) => `companion-${index}`)];
  const plan = { kind: 'suggestions', bundle_ids: ids };
  assert.deepEqual(planSkillIds(plan), ids);
  const batches = onlineControls.planSkillBatches(plan);
  assert.deepEqual(batches.map(batch => batch.length), [10, 2]);
  assert.deepEqual(batches.flat(), ids);
  for (const batch of batches) assert.ok(selectionCommands(batch).cli.endsWith(`bundle ${batch.join(' ')}`));
  const workflow = { kind: 'workflow', steps: ids.map(name => ({ skill: { name } })) };
  assert.deepEqual(onlineControls.planSkillBatches(workflow), batches);
  assert.throws(() => planSkillIds({ bundle_ids: ['../bad'] }));
  assert.throws(() => selectedSkillIds(ids), { code: 'selection' }, 'Manual selections keep their ten-skill limit.');
});


test('online resource round trips preserve the parent composition and its remaining batches', async () => {
  // Minimal event/element surface for exercising the real controls; visual behavior is checked in a browser.
  class Element {
    constructor(tag = 'div') { this.tag = tag; this.children = []; this.events = new Map(); this.dataset = {}; this.value = ''; this.text = ''; }
    set textContent(value) { this.text = value; this.children = []; }
    get textContent() { return this.text + this.children.map(child => child.textContent).join(''); }
    append(...children) { this.children.push(...children); }
    replaceChildren(...children) { this.text = ''; this.children = children; }
    setAttribute() {}
    focus() {}
    showModal() { this.open = true; }
    addEventListener(name, callback) { this.events.set(name, callback); }
    async fire(name, event = {}) { await this.events.get(name)?.(event); }
    find(text) { return this.tag === 'button' && this.textContent === text ? this : this.children.map(child => child.find(text)).find(Boolean); }
  }
  const elements = new Map();
  const doc = { baseURI: 'http://localhost/custom/', createElement: tag => new Element(tag), querySelectorAll: () => [],
    querySelector: selector => { if (!elements.has(selector)) elements.set(selector, new Element()); return elements.get(selector); } };
  const ids = ['fixture-main', ...Array.from({ length: 11 }, (_, i) => `fixture-required-${String(i).padStart(2, '0')}`)];
  const content = '# Fixture instructions\n'; const resourceContent = 'Reference only\n';
  const resource = { path: 'references/note.txt', sha256: createHash('sha256').update(resourceContent).digest('hex'), bytes: Buffer.byteLength(resourceContent), license: 'MIT', url: 'skills/fixture-main/files/references/note.txt.json' };
  const skills = ids.map(name => ({ name, title: name, description: 'fixture', status: 'stable', vol: '00-meta', path: `00-meta/${name}/SKILL.md`, tags: [], triggers: [],
    sha256: createHash('sha256').update(content).digest('hex'), resources: name === ids[0] ? [resource] : [], source: { declared_license: 'MIT' } }));
  const meta = { revision: 'd'.repeat(64), source_commit: null };
  const index = { skills, graph: { edges: ids.slice(1).map(to => ({ from: ids[0], to, type: 'requires' })) }, workflows: [] };
  const fetchImpl = async url => {
    const relative = new URL(url).pathname.slice('/custom/api/v1/'.length);
    const data = relative === 'index.json' ? index : relative === resource.url
      ? { ...resource, encoding: 'base64', content: Buffer.from(resourceContent).toString('base64') }
      : { ...skills.find(row => relative === `skills/${row.name}.json`), content };
    return new Response(JSON.stringify({ data, meta }), { headers: { 'content-type': 'application/json' } });
  };
  doc.querySelector('#online-command-kind').value = 'cli';
  onlineControls.createOnlineControls({ document: doc, fetchImpl, storage: { getItem: () => null, setItem() {} } });
  doc.querySelector('#online-query').value = ids[0];
  await doc.querySelector('#online-task-form').fire('submit', { preventDefault() {}, submitter: { value: 'compose' } });
  const response = doc.querySelector('#online-response');
  for (let i = 0; i < 100 && !response.find('Read plan skills · batch 1 of 2'); i++) await new Promise(resolve => setImmediate(resolve));
  assert.ok(response.find('Read plan skills · batch 1 of 2'));
  await response.find('Add to selection').fire('click');
  assert.ok(doc.querySelector('#online-command').value.includes("--api-base 'http://localhost/custom/api/v1/'"));
  await response.find('Read plan skills · batch 1 of 2').fire('click');
  await response.find(resource.path).fire('click');
  await response.find('Back to the skill').fire('click');
  assert.ok(response.find('Back to the plan'), 'Reading a resource must not discard the composition route.');
  await response.find('Back to the plan').fire('click');
  await response.find('Read plan skills · batch 2 of 2').fire('click');
  assert.ok(response.textContent.includes(ids.at(-1)), 'The remaining batch is still reachable.');
});
