// Task recommendations are editorial scope choices, separate from lexical scores.
export const normalizeTask = value => String(value || '').trim().toLowerCase()
  .replace(/\s+/g, ' ').replace(/(?<=\p{Script=Han}) | (?=\p{Script=Han})/gu, '');

// Keep Han phrases and bigrams separate from adjacent terms (做PPT, Docker部署).
// Preserve punctuation inside identifiers such as C++, C#, node.js and skill IDs.
const WORD = /\p{Script=Han}+|[\p{L}\p{N}](?:(?!\p{Script=Han})[\p{L}\p{M}\p{N}_+.#-])*/gu;
export function tokenize(value) {
  const tokens = [];
  for (const word of String(value || '').toLowerCase().match(WORD) || []) {
    tokens.push(word);
    if (/^\p{Script=Han}/u.test(word)) {
      const chars = [...word];
      for (let i = 1; i < chars.length; i++) tokens.push(chars[i - 1] + chars[i]);
    }
  }
  return tokens;
}

export const isRepositoryName = value => typeof value === 'string' && /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(value)
  && value.split('/').every(part => part !== '.' && part !== '..');

export function repositoryIdentityMatch(row, query) {
  const normalized = String(query || '').trim().toLowerCase();
  if (!normalized) return 0;
  if (String(row.full_name || '').toLowerCase() === normalized) return 2;
  return Array.isArray(row.previous_names) && row.previous_names.some(name => String(name).toLowerCase() === normalized) ? 1 : 0;
}

export function rankedResult(row, score, query) {
  const normalized = normalizeTask(query);
  const recommendation = normalized && (row.task_rankings || []).find(group =>
    group.task === normalized || group.triggers.some(trigger => normalizeTask(trigger) === normalized));
  return { row, score, exact: Boolean(normalized && normalizeTask(row.name || row.full_name) === normalized),
    ...(recommendation ? { recommendation } : {}) };
}

export function compareResults(a, b) {
  return Number(b.exact) - Number(a.exact)
    || (a.recommendation?.rank ?? Infinity) - (b.recommendation?.rank ?? Infinity)
    || b.score - a.score
    || String(a.row.name || a.row.full_name).localeCompare(String(b.row.name || b.row.full_name));
}
