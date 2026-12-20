#!/usr/bin/env node
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { loadSkillRepos } from './load-skill-repos.mjs';
import { check as checkOutcome } from '../examples/nix-discovery/check.mjs';
import { buildStaticApi } from './build-api.mjs';
import { buildRemoteCli, buildBrowserClient } from './build-remote-cli.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, '_site');
const siteUrl = 'https://findscripter.github.io/everything-skills/';
const guideRoutes = ['rest-api-review', 'create-pptx', 'repository-onboarding']
  .flatMap(task => [`guides/${task}/`, `zh/guides/${task}/`]);
async function checkOutputDirectory(directory) {
  let stat;
  try { stat = await fs.lstat(directory); }
  catch (error) { if (error.code === 'ENOENT') return; throw error; }
  if (!stat.isDirectory() || stat.isSymbolicLink() || path.relative(directory, await fs.realpath(directory)) !== '')
    throw new Error(`Site output must be a regular directory inside the checkout: ${directory}`);
  for (const name of await fs.readdir(directory)) {
    const target = path.join(directory, name), entry = await fs.lstat(target);
    if (entry.isDirectory() && !entry.isSymbolicLink()) await checkOutputDirectory(target);
    else if (!entry.isFile() || entry.isSymbolicLink() || entry.nlink > 1)
      throw new Error(`Site output contains a linked or non-regular file: ${target}`);
  }
}
// Validate the whole existing tree before any copy can follow a junction or shared file.
await checkOutputDirectory(OUT);
// Output stays inside this checkout. Rebuilds overwrite known files; they never delete a tree.
await fs.mkdir(OUT, { recursive: true });
for (const filename of ['index.html', 'styles.css', 'app.mjs', 'search.mjs', 'online.mjs', 'googlee4f871bd0d1a3014.html']) await fs.copyFile(path.join(ROOT, 'site', filename), path.join(OUT, filename));
await fs.copyFile(path.join(ROOT, 'assets/brand/logo-static.svg'), path.join(OUT, 'logo.svg'));
for (const filename of [
  'task-guides-captioned-1080p-20261202.mp4', 'task-guides-captioned-1080p-20261202-poster.png',
  'task-guides-captioned-1080p-20261202.zh.vtt', 'task-guides-captioned-1080p-20261202.json',
  'task-guides-walkthrough-20261202.webm', 'task-guides-narrated-20261202.mp4',
  'task-guides-narrated-20261202-poster.jpg', 'task-guides-narrated-20261202.zh.vtt', 'task-guides-narrated-20261202.json',
]) {
  await fs.copyFile(path.join(ROOT, 'assets/demos', filename), path.join(OUT, filename));
}
await fs.copyFile(path.join(ROOT, 'scripts/skill-ranking.mjs'), path.join(OUT, 'skill-ranking.mjs'));
const rankingSource = await fs.readFile(path.join(OUT, 'skill-ranking.mjs'), 'utf8');
const rows = JSON.parse(await fs.readFile(path.join(ROOT, 'INDEX/search.json'), 'utf8'));
const repos = await loadSkillRepos();
const installSource = 'findscripter/everything-skills';
const activeIds = new Set(rows.filter(row => row.status !== 'deprecated').map(row => row.name));
const measuredCount = count => Number.isSafeInteger(count) && count > 0;
const installFile = path.join(ROOT, 'site/skill-installs.json');
let installSnapshot = JSON.parse(await fs.readFile(installFile, 'utf8'));
if (process.argv.includes('--refresh-installs')) {
  // shortcut: the public search feed returns a bounded sample, use a complete source feed if one becomes available.
  const url = new URL('https://skills.sh/api/search');
  url.search = new URLSearchParams({ q: installSource, limit: '100' });
  const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error(`Skills.sh HTTP ${response.status}`);
  const data = await response.json();
  const entries = data.skills.filter(row => row.source === installSource && row.id === `${installSource}/${row.skillId}`
    && activeIds.has(row.skillId) && measuredCount(row.installs));
  if (!entries.length) throw new Error('No matching Skills.sh install records');
  entries.sort((a, b) => a.skillId.localeCompare(b.skillId, 'en'));
  installSnapshot = {
    checked_at: new Date().toISOString().slice(0, 10),
    installs: Object.fromEntries(entries.map(row => [row.skillId, row.installs])),
  };
  await fs.writeFile(installFile, JSON.stringify(installSnapshot, null, 2) + '\n');
}
if (!/^\d{4}-\d{2}-\d{2}$/.test(installSnapshot.checked_at)) throw new Error('Invalid Skills.sh snapshot date');
const skills = rows.map(row => ({
  name: row.name, title: row.title, description: row.description, tags: row.tags, triggers: row.triggers,
  task_rankings: row.task_rankings, path: row.path, vol: row.vol, status: row.status,
  review_status: row.quality?.review_status || 'unreviewed',
  installs: activeIds.has(row.name) && measuredCount(installSnapshot.installs[row.name]) ? installSnapshot.installs[row.name] : null,
}));
const catalog = {
  outcome: checkOutcome(),
  installs_checked_at: installSnapshot.checked_at,
  stats: { total: rows.length, active: rows.filter(row => row.status !== 'deprecated').length, archived: rows.filter(row => row.status === 'deprecated').length, volumes: new Set(rows.map(row => row.vol)).size, repositories: repos.length },
  skills,
  repositories: repos.map(row => {
    const snapshot = row.upstream_snapshot;
    const hasStars = Number.isSafeInteger(snapshot?.stars) && snapshot.stars >= 0 && /^\d{4}-\d{2}-\d{2}$/.test(snapshot.checked_at);
    return {
      full_name: row.full_name, previous_names: row.previous_names, section: row.section || 'unnamed', summary: row.summary, summary_zh: row.summary_zh,
      recommendation: row.recommendation || 'unreviewed', upstream_state: row.availability?.state ?? snapshot?.state ?? 'unknown',
      stars: hasStars ? snapshot.stars : null, stars_checked_at: hasStars ? snapshot.checked_at : null,
    };
  }),
};
const catalogJson = JSON.stringify(catalog) + '\n';
await fs.writeFile(path.join(OUT, 'catalog.json'), catalogJson);
// GitHub Pages serves static resources; query/composition code runs in the small client.
await buildStaticApi(ROOT, path.join(OUT, 'api/v1'));
const clientVersion = await buildBrowserClient(ROOT, path.join(OUT, 'api/v1'));
await buildRemoteCli(ROOT, OUT);
// Keep cached scripts, styles and data from mixing across a Pages deployment.
const version = text => createHash('sha256').update(text).digest('hex').slice(0, 12);
const searchSource = (await fs.readFile(path.join(OUT, 'search.mjs'), 'utf8')).replace("'../scripts/skill-ranking.mjs'", `'./skill-ranking.mjs?v=${version(rankingSource)}'`);
await fs.writeFile(path.join(OUT, 'search.mjs'), searchSource);
let appSource = await fs.readFile(path.join(OUT, 'app.mjs'), 'utf8');
const onlineSource = (await fs.readFile(path.join(OUT, 'online.mjs'), 'utf8'))
  .replace("'../client/skills-client.mjs'", `'./api/v1/client.mjs?v=${clientVersion}'`);
await fs.writeFile(path.join(OUT, 'online.mjs'), onlineSource);
appSource = appSource.replace("'./search.mjs'", `'./search.mjs?v=${version(searchSource)}'`).replace("'./online.mjs'", `'./online.mjs?v=${version(onlineSource)}'`).replace("'./catalog.json'", `'./catalog.json?v=${version(catalogJson)}'`);
await fs.writeFile(path.join(OUT, 'app.mjs'), appSource);
const cssSource = await fs.readFile(path.join(OUT, 'styles.css'), 'utf8');
const html = (await fs.readFile(path.join(OUT, 'index.html'), 'utf8')).replace('href="styles.css"', `href="styles.css?v=${version(cssSource)}"`).replace('src="app.mjs"', `src="app.mjs?v=${version(appSource)}"`);
await fs.writeFile(path.join(OUT, 'index.html'), html);
await fs.mkdir(path.join(OUT, 'developers'), { recursive: true });
const developerScript = await fs.readFile(path.join(ROOT, 'site/developers/developers.mjs'), 'utf8');
await fs.writeFile(path.join(OUT, 'developers/developers.mjs'), developerScript);
const developerPage = (await fs.readFile(path.join(ROOT, 'site/developers/index.html'), 'utf8'))
  .replace('../styles.css"', `../styles.css?v=${version(cssSource)}"`).replace('src="developers.mjs"', `src="developers.mjs?v=${version(developerScript)}"`);
await fs.writeFile(path.join(OUT, 'developers/index.html'), developerPage);
for (const route of guideRoutes) {
  const guide = await fs.readFile(path.join(ROOT, 'site', route, 'index.html'), 'utf8');
  await fs.mkdir(path.join(OUT, route), { recursive: true });
  await fs.writeFile(path.join(OUT, route, 'index.html'), guide.replace('styles.css"', `styles.css?v=${version(cssSource)}"`));
}
await fs.writeFile(path.join(OUT, '.nojekyll'), '');
await fs.writeFile(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${siteUrl}sitemap.xml\n`);
const sitemap = ['', 'developers/', ...guideRoutes].map(route => `  <url><loc>${siteUrl + route}</loc></url>`).join('\n');
await fs.writeFile(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap}\n</urlset>\n`);
try { await fs.copyFile(path.join(ROOT, 'site/social-card.png'), path.join(OUT, 'social-card.png')); }
catch (error) { if (error.code !== 'ENOENT') throw error; }
console.log(`Built _site: ${catalog.stats.active} current skills, ${catalog.stats.archived} archived, ${catalog.stats.repositories} external records.`);
