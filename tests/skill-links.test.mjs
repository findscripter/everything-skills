import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { marked } from 'marked';
import GithubSlugger from 'github-slugger';
import { buildApiSnapshot } from '../scripts/build-api.mjs';

const root = path.resolve(import.meta.dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const skills = JSON.parse(read('INDEX/search.json'));

// Parse rendered Markdown links, skipping examples in code spans and fenced blocks.
function linksIn(files) {
  const pages = new Map(), problems = [];
  for (const [file, text] of files) {
    if (!file.endsWith('.md')) continue;
    const slugger = new GithubSlugger(), ids = new Set(), links = [];
    marked.walkTokens(marked.lexer(text), token => {
      if (token.type === 'heading') ids.add(slugger.slug(token.text.replace(/[*\x60]/g, '')));
      if (token.type === 'link' || token.type === 'image') links.push(token.href);
    });
    pages.set(file, { ids, links });
  }
  for (const [file, { links }] of pages) {
    for (const href of links) {
      if (/^(?:https?:|mailto:|\/\/)/i.test(href)) continue;
      const [address, fragment] = href.split('#', 2);
      const relative = decodeURIComponent(address.split('?')[0]);
      const target = relative ? path.posix.join(path.posix.dirname(file), relative) : file;
      if (relative.startsWith('/') || !files.has(target))
        problems.push(`${file} → ${href} (not in package)`);
      else if (fragment && pages.has(target) && !pages.get(target).ids.has(decodeURIComponent(fragment)))
        problems.push(`${file} → ${href} (missing heading)`);
    }
  }
  return problems;
}

test('Markdown link checks distinguish real dependencies, fragments and code samples', () => {
  const files = new Map([
    ['SKILL.md', '[file](refs/guide.md#1-setup) \x60[demo](missing.md)\x60\n\n~~~\n[x](no.md)\n~~~'],
    ['refs/guide.md', '## 1. Setup\n\n[back](../SKILL.md)'],
  ]);
  assert.deepEqual(linksIn(files), []);
  files.set('refs/guide.md', '# New\n\n[remote](/docs/api/)');
  assert.equal(linksIn(files).length, 2);
  files.delete('refs/guide.md');
  assert.match(linksIn(files)[0], /not in package/);
});

test('each active skill has a single metadata header', () => {
  const repeated = skills.filter(row => row.status !== 'deprecated' &&
    /^---\r?\n[\s\S]*?\r?\n---\r?\n---\r?\nname:\s*\S+/.test(read(row.path)));
  assert.deepEqual(repeated.map(row => row.name), []);
});

test('active Markdown links resolve inside each published skill and its declared resources', async () => {
  const errors = [];
  for (const row of (await buildApiSnapshot(root)).skills) {
    const files = new Map([['SKILL.md', row.content]]);
    for (const resource of row.resources) {
      files.set(resource.path, resource.path.endsWith('.md') ? Buffer.from(resource.content, 'base64').toString() : null);
    }
    for (const problem of linksIn(files)) errors.push(`${row.name}: ${problem}`);
  }
  assert.equal(errors.length, 0, [errors.length + ' broken links', ...new Set(errors)].slice(0, 20).join('\n'));
});
