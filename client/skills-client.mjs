import { searchRows, searchRepositories, composePlan, isRepositoryName } from '../scripts/skill-query.mjs';

export const API_BASE = 'https://findscripter.github.io/everything-skills/api/v1/';
const MIB = 1024 * 1024;
const HASH = /^[a-f0-9]{64}$/;
const COMMIT = /^[a-f0-9]{40}$/;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const VOLUMES = new Set(['00-meta', '01-documents', '02-engineering', '03-data', '04-ai', '05-business', '06-creative', '07-productivity', '08-security', '09-verticals', '10-platform']);
const RAW = 'https://raw.githubusercontent.com/findscripter/everything-skills/';
const strings = value => Array.isArray(value) && value.every(item => typeof item === 'string');
const copy = value => JSON.parse(JSON.stringify(value));
const encodePath = value => value.split('/').map(encodeURIComponent).join('/');

function error(code, message, status) { return Object.assign(new Error(message), { code, ...(status === undefined ? {} : { status }) }); }
function requireValue(value, code, message, status) { if (!value) throw error(code, message, status); }
function id(value) { requireValue(typeof value === 'string' && value.length <= 120 && SLUG.test(value), 'invalid_argument', 'Invalid skill ID.'); return value; }
function relativePath(value) {
  return typeof value === 'string' && value.length > 0 && value.length <= 512 && !/[\\\u0000-\u001f:%?#]/.test(value) && !value.startsWith('/') &&
    value.split('/').every(part => part && part !== '.' && part !== '..' && !part.startsWith('.'));
}
function query(value) {
  requireValue(typeof value === 'string' && value.length <= 256 && !/[\u0000-\u001f]/.test(value), 'invalid_argument', 'Query must be a string of at most 256 characters.');
  return value.trim();
}
function options(value, allowed) {
  requireValue(value && typeof value === 'object' && !Array.isArray(value), 'invalid_argument', 'Options must be an object.');
  for (const key of Object.keys(value)) requireValue(allowed.includes(key), 'invalid_argument', `Unknown option: ${key}.`);
  if (value.signal != null) requireValue(typeof value.signal.aborted === 'boolean' && typeof value.signal.addEventListener === 'function' && typeof value.signal.removeEventListener === 'function', 'invalid_argument', 'Invalid abort signal.');
  return value;
}
function number(value, fallback, min, max, label) {
  if (value === undefined) return fallback;
  requireValue(Number.isSafeInteger(value) && value >= min && value <= max, 'invalid_argument', `${label} must be an integer from ${min} to ${max}.`);
  return value;
}
function metadata(value) {
  requireValue(value && HASH.test(value.revision || '') && (value.source_commit === null || COMMIT.test(value.source_commit || '')), 'invalid_json', 'Static API revision metadata is missing or invalid.');
  return { revision: value.revision, source_commit: value.source_commit };
}
function sameRevision(actual, expected) {
  requireValue(actual.revision === expected.revision && actual.source_commit === expected.source_commit, 'revision_mismatch', 'Static files belong to different revisions; create a fresh client and retry.');
}

export function normalizeApiBase(value = API_BASE) {
  requireValue(typeof value === 'string' && value.length <= 2048 && !/[\\?#\u0000-\u0020]/.test(value), 'invalid_url', 'Invalid API base URL.');
  const rawPath = value.match(/^https?:\/\/[^/]+(\/[^?#]*)?/i)?.[1] || '/';
  requireValue(!/%|(?:^|\/)\.{1,2}(?:\/|$)/.test(rawPath), 'invalid_url', 'API base path must be normalized.');
  let url;
  try { url = new URL(value); } catch { throw error('invalid_url', 'Invalid API base URL.'); }
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
  requireValue((url.protocol === 'https:' || (url.protocol === 'http:' && local)) && !url.username && !url.password && !url.search && !url.hash, 'invalid_url', 'Use HTTPS (or local HTTP) without credentials, query or fragment.');
  if (!url.pathname.endsWith('/')) url.pathname += '/';
  return url.href;
}

export function quoteShellArgument(value, shell = 'posix') {
  requireValue(typeof value === 'string' && !/[\u0000-\u001f\u007f]/.test(value), 'invalid_argument', 'Invalid command argument.');
  requireValue(shell === 'posix' || shell === 'powershell', 'invalid_argument', 'Use POSIX shell or PowerShell quoting.');
  return `'${value.replace(/'/g, shell === 'powershell' ? "''" : "'\\''")}'`;
}

async function sha256(bytes) {
  requireValue(globalThis.crypto?.subtle, 'crypto_unavailable', 'SHA-256 requires Web Crypto in a secure browser context or Node 22+.');
  return [...new Uint8Array(await globalThis.crypto.subtle.digest('SHA-256', bytes))].map(byte => byte.toString(16).padStart(2, '0')).join('');
}
function text(bytes) {
  try { return new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes); }
  catch { throw error('invalid_json', 'Response contains invalid UTF-8.'); }
}

export function createClient({ baseUrl = API_BASE, fetchImpl, timeoutMs = 60_000 } = {}) {
  const base = normalizeApiBase(baseUrl);
  const fetcher = fetchImpl || globalThis.fetch?.bind(globalThis);
  requireValue(typeof fetcher === 'function', 'invalid_argument', 'A fetch implementation is required.');
  number(timeoutMs, 60_000, 1, 60_000, 'timeoutMs');
  let indexCache, repositoryCache, pinnedMeta;
  const skillCache = new Map(), bodyCache = new Map(), resourceCache = new Map();
  const acceptRevision = meta => {
    // Commit the first validated response synchronously: concurrent initial reads cannot both select different versions.
    if (pinnedMeta) sameRevision(meta, pinnedMeta);
    else pinnedMeta = Object.freeze({ ...meta });
  };
  const localUrl = relative => new URL(relative, base).href;
  const rawUrl = (row, commit) => `${RAW}${commit}/${encodePath(row.path)}`;
  function resourceUrl(skillId, resource) {
    const expected = localUrl(`skills/${skillId}/files/${encodePath(resource.path)}.json`);
    requireValue(typeof resource.url === 'string' && !resource.url.includes('\\'), 'invalid_url', 'Resource URL is invalid.');
    let url;
    try { url = new URL(resource.url, base); } catch { throw error('invalid_url', 'Resource URL is invalid.'); }
    requireValue(url.href === expected, 'invalid_url', 'Resource URL must stay within the selected skill and API origin.');
    return expected;
  }
  async function bytes(url, limit, type, signal) {
    if (signal?.aborted) throw error('aborted', 'Request aborted.');
    const controller = new AbortController(); let timedOut = false;
    const abort = () => controller.abort();
    signal?.addEventListener('abort', abort, { once: true });
    const timer = setTimeout(() => { timedOut = true; controller.abort(); }, timeoutMs);
    let reader;
    try {
      const response = await fetcher(url, { method: 'GET', headers: { Accept: type === 'json' ? 'application/json' : 'text/plain' }, redirect: 'error', credentials: 'omit', signal: controller.signal });
      requireValue(!response.redirected, 'invalid_url', 'Redirected static API responses are not accepted.');
      requireValue(response.ok, 'http_error', `Static API HTTP ${response.status}.`, response.status);
      const mime = response.headers.get('content-type') || '';
      requireValue(type === 'json' ? /^application\/(?:[a-z0-9.+-]+\+)?json(?:;|$)/i.test(mime) : /^text\/(?:plain|markdown)(?:;|$)/i.test(mime), 'invalid_content_type', type === 'json' ? 'Static endpoint did not return JSON; it may be an HTML catch-all.' : 'Skill source did not return plain text.');
      const length = response.headers.get('content-length');
      requireValue(length === null || (/^\d+$/.test(length) && Number(length) <= limit), 'response_too_large', 'Response exceeds the size limit.');
      const chunks = []; let size = 0;
      if (response.body) {
        reader = response.body.getReader();
        while (true) {
          const item = await reader.read(); if (item.done) break;
          size += item.value.byteLength;
          requireValue(size <= limit, 'response_too_large', 'Response exceeds the size limit.'); chunks.push(item.value);
        }
      } else {
        const value = new Uint8Array(await response.arrayBuffer()); size = value.byteLength;
        requireValue(size <= limit, 'response_too_large', 'Response exceeds the size limit.'); chunks.push(value);
      }
      const result = new Uint8Array(size); let offset = 0;
      for (const chunk of chunks) { result.set(chunk, offset); offset += chunk.byteLength; }
      return result;
    } catch (cause) {
      controller.abort();
      if (typeof cause?.code === 'string') throw cause;
      if (timedOut) throw error('timeout', 'Static API request timed out.');
      if (signal?.aborted || cause?.name === 'AbortError') throw error('aborted', 'Request aborted.');
      throw error('network_error', 'Static API request failed.');
    } finally { clearTimeout(timer); signal?.removeEventListener('abort', abort); reader?.releaseLock(); }
  }
  async function json(relative, limit, signal) {
    const raw = await bytes(localUrl(relative), limit, 'json', signal); let value;
    try { value = JSON.parse(text(raw)); } catch (cause) { if (cause?.code) throw cause; throw error('invalid_json', 'Static endpoint returned invalid JSON.'); }
    requireValue(value && Object.hasOwn(value, 'data'), 'invalid_json', 'Static API envelope is missing data.');
    return { data: value.data, meta: metadata(value.meta) };
  }
  function skillMetadata(row, expectedId) {
    requireValue(row && typeof row === 'object' && row.name === expectedId, 'invalid_json', 'Skill metadata has an unexpected ID.'); id(row.name);
    requireValue(relativePath(row.path) && VOLUMES.has(row.path.split('/')[0]) && row.path.endsWith(`/${row.name}/SKILL.md`), 'invalid_json', 'Skill source path is outside the controlled library.');
    requireValue(typeof row.title === 'string' && typeof row.description === 'string' && strings(row.tags || []) && strings(row.triggers || []) && HASH.test(row.sha256 || '') && ['stable', 'draft', 'deprecated'].includes(row.status), 'invalid_json', 'Invalid skill metadata.');
    requireValue(Array.isArray(row.resources), 'invalid_json', 'Skill resource metadata is missing.');
    const seen = new Set();
    for (const resource of row.resources) {
      requireValue(relativePath(resource.path) && !seen.has(resource.path) && HASH.test(resource.sha256 || '') && Number.isSafeInteger(resource.bytes) && resource.bytes >= 0 && resource.bytes <= MIB && resource.content === undefined, 'invalid_json', 'Invalid resource metadata or resource size.');
      seen.add(resource.path); resourceUrl(row.name, resource);
    }
    requireValue(Array.isArray(row.task_rankings || []), 'invalid_json', 'Invalid task rankings.');
    for (const rank of row.task_rankings || []) requireValue(strings(rank.triggers) && Number.isSafeInteger(rank.rank) && rank.rank > 0, 'invalid_json', 'Invalid task ranking.');
    return row;
  }
  async function index(signal) {
    if (signal?.aborted) throw error('aborted', 'Request aborted.');
    if (indexCache) { acceptRevision(indexCache.meta); return indexCache; }
    const result = await json('index.json', 16 * MIB, signal), data = result.data;
    requireValue(data && Array.isArray(data.skills) && data.graph && Array.isArray(data.graph.edges) && Array.isArray(data.workflows), 'invalid_json', 'Invalid static skill index.');
    const names = new Set();
    for (const row of data.skills) { skillMetadata(row, row.name); requireValue(!names.has(row.name) && row.content === undefined, 'invalid_json', 'Index must contain unique metadata only.'); names.add(row.name); }
    for (const edge of data.graph.edges) requireValue(names.has(edge.from) && names.has(edge.to) && typeof edge.type === 'string', 'invalid_json', 'Invalid graph edge.');
    const recipes = new Set(), active = new Set(data.skills.filter(row => row.status !== 'deprecated').map(row => row.name));
    for (const recipe of data.workflows) {
      id(recipe.id); requireValue(!recipes.has(recipe.id) && typeof recipe.title === 'string' && relativePath(recipe.source) && strings(recipe.triggers) && ['inputs', 'outputs', 'limits'].every(key => strings(recipe[key])) && Array.isArray(recipe.steps) && recipe.steps.length, 'invalid_json', 'Invalid workflow.'); recipes.add(recipe.id);
      for (const step of recipe.steps) requireValue(active.has(step.skill) && strings(step.inputs) && strings(step.outputs) && typeof step.check === 'string', 'invalid_json', 'Invalid workflow step.');
    }
    acceptRevision(result.meta); indexCache = result; return result;
  }
  async function getSkillInternal(skillId, signal, expected) {
    id(skillId); if (signal?.aborted) throw error('aborted', 'Request aborted.');
    let result = skillCache.get(skillId);
    if (!result) {
      result = await json(`skills/${skillId}.json`, 2 * MIB, signal); const row = skillMetadata(result.data, skillId);
      requireValue(row.status !== 'deprecated', 'not_found', 'Skill is not in the current catalog.');
      requireValue(typeof row.content === 'string', 'invalid_json', 'Skill content is missing.');
      requireValue(await sha256(new TextEncoder().encode(row.content)) === row.sha256, 'hash_mismatch', 'Skill SHA-256 does not match its content.');
    }
    if (expected) {
      sameRevision(result.meta, expected.meta);
      requireValue(result.data.sha256 === expected.sha256, 'hash_mismatch', 'Skill content hash differs from the metadata index.');
    }
    acceptRevision(result.meta); skillCache.set(skillId, result); return result;
  }
  function paginate(rows, opts, meta) {
    const limit = number(opts.limit, 10, 1, 50, 'limit'), offset = number(opts.offset, 0, 0, 1_000_000, 'offset');
    return copy({ data: rows.slice(offset, offset + limit), meta: { ...meta, total: rows.length, limit, offset } });
  }
  function pageOptions(opts, extra = []) {
    options(opts, ['limit', 'offset', 'signal', ...extra]); number(opts.limit, 10, 1, 50, 'limit'); number(opts.offset, 0, 0, 1_000_000, 'offset');
  }
  return {
    async search(q = '', opts = {}) {
      q = query(q); pageOptions(opts, ['vol', 'tag']);
      requireValue(opts.vol === undefined || opts.vol === '' || VOLUMES.has(opts.vol), 'invalid_argument', 'Invalid volume.');
      requireValue(opts.tag === undefined || (typeof opts.tag === 'string' && opts.tag.length <= 64 && !/[\u0000-\u001f]/.test(opts.tag)), 'invalid_argument', 'Invalid tag.');
      const result = await index(opts.signal);
      const rows = result.data.skills.filter(row => row.status !== 'deprecated' && (!opts.vol || row.vol === opts.vol) && (!opts.tag || (row.tags || []).some(tag => tag.toLowerCase().includes(opts.tag.toLowerCase()))));
      const found = q ? searchRows(rows, q, rows.length).map(({ row, score, recommendation }) => ({ ...row, score, ...(recommendation ? { recommendation } : {}) })) : rows;
      return paginate(found, opts, result.meta);
    },
    async getSkill(skillId, opts = {}) { options(opts, ['signal']); return copy(await getSkillInternal(id(skillId), opts.signal)); },
    async bundle(ids, opts = {}) {
      options(opts, ['signal']); requireValue(Array.isArray(ids) && ids.length > 0 && ids.length <= 10 && new Set(ids).size === ids.length, 'invalid_argument', 'Bundle requires one to ten unique skill IDs.'); ids.forEach(id);
      const result = await index(opts.signal); const selected = ids.map(name => result.data.skills.find(row => row.name === name && row.status !== 'deprecated'));
      requireValue(selected.every(Boolean), 'not_found', 'A requested skill is absent from the current index.');
      const data = await Promise.all(selected.map(async row => {
        if (result.meta.source_commit === null) {
          return (await getSkillInternal(row.name, opts.signal, { meta: result.meta, sha256: row.sha256 })).data;
        }
        const key = `${result.meta.revision}:${row.name}`; let content = bodyCache.get(key);
        if (content === undefined) {
          let raw;
          try { raw = await bytes(rawUrl(row, result.meta.source_commit), 2 * MIB, 'text', opts.signal); }
          catch (cause) {
            if (!['network_error', 'timeout'].includes(cause?.code)) throw cause;
            // Pages is a recovery source only while its detail still matches the pinned index.
            content = (await getSkillInternal(row.name, opts.signal, { meta: result.meta, sha256: row.sha256 })).data.content;
          }
          if (raw !== undefined) {
            requireValue(await sha256(raw) === row.sha256, 'hash_mismatch', 'Pinned skill SHA-256 does not match the metadata index.');
            content = text(raw);
          }
          bodyCache.set(key, content);
        }
        return { ...row, content };
      }));
      acceptRevision(result.meta); return copy({ data, meta: result.meta });
    },
    async compose(q, opts = {}) {
      q = query(q); requireValue(q, 'invalid_argument', 'Composition requires a nonempty query.'); options(opts, ['limit', 'signal']); const limit = number(opts.limit, 3, 1, 50, 'limit');
      const result = await index(opts.signal); let plan;
      try { plan = composePlan({ rows: result.data.skills, graph: result.data.graph, workflows: result.data.workflows }, q, limit); }
      catch { throw error('not_found', 'No current skill or workflow matches the composition query.'); }
      const plannedSkills = plan.kind === 'workflow' ? plan.steps.map(step => step.skill) : [plan.main, ...plan.prerequisites, ...plan.combinations];
      plan.bundle_ids = [...new Set(plannedSkills.map(row => row.name))];
      plan.bundle_batches = Array.from({ length: Math.ceil(plan.bundle_ids.length / 10) }, (_, index) => plan.bundle_ids.slice(index * 10, (index + 1) * 10));
      if (plan.kind === 'workflow') plan.bundle_url = localUrl(`bundles/${plan.recipe.id}.json`);
      return copy({ data: plan, meta: result.meta });
    },
    async repositories(q = '', opts = {}) {
      q = query(q); pageOptions(opts);
      if (opts.signal?.aborted) throw error('aborted', 'Request aborted.');
      if (!repositoryCache) {
        const result = await json('repositories.json', 16 * MIB, opts.signal); requireValue(Array.isArray(result.data), 'invalid_json', 'Invalid repository metadata.');
        for (const row of result.data) {
          const names = [row.full_name, ...(Array.isArray(row.previous_names) ? row.previous_names : [])];
          requireValue((row.previous_names === undefined || Array.isArray(row.previous_names)) && names.every(isRepositoryName), 'invalid_json', 'Invalid repository identity.');
        }
        acceptRevision(result.meta); repositoryCache = result;
      }
      acceptRevision(repositoryCache.meta);
      const rows = repositoryCache.data.filter(row => row.status !== 'deprecated' && row.recommendation !== 'historical-only' && row.upstream_state !== 'unavailable');
      const found = q ? searchRepositories(rows, q) : rows;
      return paginate(found, opts, repositoryCache.meta);
    },
    async getResource(skillId, path, opts = {}) {
      id(skillId); requireValue(relativePath(path), 'invalid_argument', 'Invalid resource path.'); options(opts, ['signal']);
      const detail = await getSkillInternal(skillId, opts.signal); const declared = detail.data.resources.find(resource => resource.path === path);
      requireValue(declared, 'not_found', 'Resource is absent from the selected skill.');
      const key = `${detail.meta.revision}:${skillId}:${path}`;
      if (resourceCache.has(key)) { const cached = resourceCache.get(key); acceptRevision(cached.meta); return copy(cached); }
      const url = resourceUrl(skillId, declared), relative = url.slice(base.length);
      const result = await json(relative, 2 * MIB, opts.signal); sameRevision(result.meta, detail.meta); const resource = result.data;
      requireValue(resource && resource.path === path && resource.encoding === 'base64' && typeof resource.content === 'string' && /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(resource.content), 'invalid_json', 'Invalid base64 resource.');
      const decodedSize = resource.content.length / 4 * 3 - (resource.content.endsWith('==') ? 2 : resource.content.endsWith('=') ? 1 : 0);
      requireValue(decodedSize <= MIB && resource.bytes === decodedSize && declared.bytes === decodedSize, 'response_too_large', 'Resource exceeds the decoded size limit or declared length.');
      const decoded = Uint8Array.from(atob(resource.content), value => value.charCodeAt(0));
      requireValue(resource.sha256 === declared.sha256 && await sha256(decoded) === declared.sha256, 'hash_mismatch', 'Resource SHA-256 does not match its declaration.');
      acceptRevision(result.meta); resourceCache.set(key, result); return copy(result);
    },
  };
}
