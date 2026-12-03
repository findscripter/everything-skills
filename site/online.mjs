import { createClient, API_BASE, normalizeApiBase, quoteShellArgument } from '../client/skills-client.mjs';
export { API_BASE };
export const CLI_PACKAGE = 'https://findscripter.github.io/everything-skills/everything-skills-remote-0.1.4.tgz';
export const MAX_SELECTED_SKILLS = 10;
const SELECTION_KEY = 'everything-skills:selected-v1';

const skillId = value => typeof value === 'string' && value.length <= 120 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
const fail = code => { throw Object.assign(new Error(code), { code }); };

export function selectedSkillIds(values) {
  if (!Array.isArray(values) || !values.length || values.length > MAX_SELECTED_SKILLS) fail('selection');
  if (!values.every(skillId)) fail('invalid_id');
  return [...new Set(values)];
}

export function toggleSkillSelection(selected, id) {
  if (!skillId(id) || !Array.isArray(selected) || !selected.every(skillId)) fail('invalid_id');
  if (selected.includes(id)) return selected.filter(value => value !== id);
  if (selected.length >= MAX_SELECTED_SKILLS) fail('selection');
  return [...selected, id];
}

export function readSavedSelection(storage) {
  try {
    const values = JSON.parse(storage?.getItem(SELECTION_KEY) || '[]');
    return Array.isArray(values) && values.length <= MAX_SELECTED_SKILLS && values.every(skillId) ? [...new Set(values)] : [];
  } catch { return []; }
}

export function onlineUrl(kind, value, baseUrl = API_BASE) {
  const directory = { skill: 'skills', workflow: 'workflows', bundle: 'bundles' }[kind];
  if (!directory) fail('request');
  return new URL(`${directory}/${selectedSkillIds([value])[0]}.json`, normalizeApiBase(baseUrl)).href;
}

export function safeOnlineUrl(value, baseUrl = API_BASE) {
  if (typeof value !== 'string' || !value) fail('invalid_link');
  let url;
  try { url = new URL(value, baseUrl); } catch { fail('invalid_link'); }
  const base = new URL(baseUrl);
  if (url.origin !== base.origin || url.username || url.password || url.hash || !url.pathname.startsWith(base.pathname) || url.pathname === base.pathname) fail('invalid_link');
  return url.href;
}

export function selectionCommands(ids, baseUrl = API_BASE, shell = /^Win/i.test(globalThis.navigator?.platform || '') ? 'powershell' : 'posix') {
  const selected = selectedSkillIds(ids);
  const base = normalizeApiBase(baseUrl);
  const urls = selected.map(id => onlineUrl('skill', id, base));
  return {
    api: urls.join('\n'),
    curl: urls.map(url => `${shell === 'powershell' ? 'curl.exe' : 'curl'} --fail --silent --show-error ${quoteShellArgument(url, shell)}`).join('\n'),
    cli: `npx --yes --package=${CLI_PACKAGE} everything-skills --api-base ${quoteShellArgument(base, shell)} bundle ${selected.join(' ')}`,
  };
}

export function planSkillIds(plan) {
  const ids = plan?.bundle_ids || (plan?.kind === 'workflow' && Array.isArray(plan.steps) ? plan.steps.map(step => step.skill?.name) : []);
  if (!Array.isArray(ids) || !ids.length || !ids.every(skillId)) fail('invalid_id');
  return [...new Set(ids)];
}

export function planSkillBatches(plan) {
  const ids = planSkillIds(plan);
  return Array.from({ length: Math.ceil(ids.length / MAX_SELECTED_SKILLS) }, (_, index) => ids.slice(index * MAX_SELECTED_SKILLS, (index + 1) * MAX_SELECTED_SKILLS));
}

export async function fetchOnline(kind, value, { fetchImpl = globalThis.fetch, signal, client = createClient({ fetchImpl }) } = {}) {
  let payload;
  if (kind === 'skill') payload = await client.getSkill(selectedSkillIds([value])[0], { signal });
  else if (kind === 'bundle') payload = await client.bundle(selectedSkillIds(value), { signal });
  else if (kind === 'resource') payload = await client.getResource(selectedSkillIds([value?.id])[0], value.path, { signal });
  else if (['search', 'compose'].includes(kind)) {
    const query = typeof value === 'string' ? value.trim() : '';
    if (!query || query.length > 256 || /[\u0000-\u001f]/.test(query)) fail('query');
    payload = kind === 'search' ? await client.search(query, { limit: 5, offset: 0, signal }) : await client.compose(query, { limit: 3, signal });
  } else fail('request');
  if (!payload || !payload.meta || typeof payload.meta !== 'object' || Array.isArray(payload.meta) || !Object.hasOwn(payload, 'data')) fail('invalid_response');
  if (['search', 'bundle'].includes(kind) && !Array.isArray(payload.data)) fail('invalid_response');
  if (kind === 'skill' || kind === 'bundle') {
    const skills = kind === 'skill' ? [payload.data] : payload.data;
    if (!skills.length || skills.some(row => !row || !skillId(row.name) || typeof row.content !== 'string')) fail('invalid_response');
    if (kind === 'skill' && skills[0].name !== value) fail('invalid_response');
    if (kind === 'bundle' && skills.length > MAX_SELECTED_SKILLS) fail('invalid_response');
  }
  if (kind === 'compose' && (!['workflow', 'suggestions'].includes(payload.data?.kind) || payload.data.execution !== 'plan-only')) fail('invalid_response');
  if (kind === 'resource' && (payload.data?.encoding !== 'base64' || typeof payload.data.content !== 'string' || typeof payload.data.path !== 'string')) fail('invalid_response');
  return payload;
}

export function resourcePreview(resource) {
  if (!resource || resource.encoding !== 'base64' || typeof resource.content !== 'string' || typeof resource.path !== 'string') fail('invalid_response');
  const { content, ...metadata } = resource;
  let bytes;
  try { bytes = Uint8Array.from(atob(content), character => character.charCodeAt(0)); } catch { fail('invalid_response'); }
  if (bytes.length !== resource.bytes) fail('invalid_response');
  let text = null;
  if (/\.(?:md|txt|json|ya?ml|py|js|mjs|cjs|sh|css|html|csv|ts|toml|xml|svg)$/i.test(resource.path) || /(?:LICENSE|NOTICE|COPYING)$/.test(resource.path)) {
    try { text = new TextDecoder('utf-8', { fatal: true }).decode(bytes); } catch { /* Non-UTF-8 resources remain metadata-only previews. */ }
  }
  return { text, metadata };
}

const words = {
  en: {
    nav: 'Online access', eyebrow: 'FOR YOUR AGENT', title: 'Fetch the skills you need.', docs: 'API & CLI guide →',
    intro: 'GitHub serves static files. Search and composition run in your browser or client; skill instructions are read only when requested.',
    taskLabel: 'Describe a task', placeholder: 'Review an API before release', search: 'Search the catalog', compose: 'Get a skill combination',
    taskNote: 'Your client matches a reviewed workflow or related skills from the published index. The result is a plan; no cloud tools are executed.',
    selectionTitle: 'Your selected skills', selectionEmpty: 'Add skills from search results. Your selection stays while you change searches.',
    selectionLabel: 'Selected skills', fetch: 'Read selected skills', clear: 'Clear selection', commandLabel: 'Call it from your project', commandAria: 'API or CLI command', copyCommand: 'Copy command',
    clientNote: 'Each API URL is a static JSON file; curl reads each selected skill separately. The npx command caches a small client and combines on-demand responses without downloading the repository.',
    read: 'Read online', add: 'Add to selection', selected: 'Selected', remove: 'Remove', close: 'Close', retry: 'Retry request', copyResponse: 'Copy JSON response',
    copied: 'Copied.', copyFailed: 'Copy failed. Select and copy the displayed text manually.', loading: 'Reading GitHub Pages files…', ready: 'Read from GitHub Pages. No scripts or tools were executed.',
    response: 'Online response', skill: 'Skill instructions', bundle: 'Selected skill instructions', searchTitle: 'Online search results', composeTitle: 'Skill combination', resource: 'Skill resource', backSkill: 'Back to the skill', binaryResource: 'This resource has no UTF-8 text preview. Its metadata and base64 JSON remain available below.',
    source: 'Source, license and resource metadata', resources: 'Read a resource', json: 'Full JSON response', planRead: 'Read this plan’s skills', planReadBatch: (index, total) => `Read plan skills · batch ${index} of ${total}`, backPlan: 'Back to the plan', noMatches: 'No matches. Try a shorter task or an exact skill ID.',
    ordered: 'A workflow with an explicit order and handoffs.', unordered: 'Related skills to consider. Their order and compatibility are not guaranteed.', main: 'Main skill', prerequisite: 'Prerequisite', combination: 'Suggested companion', inputs: 'Inputs', outputs: 'Outputs', check: 'Check',
    selection: 'Select between 1 and 10 skills.', query: 'Enter a task of up to 256 characters.', invalid_id: 'This skill ID is not supported.', invalid_link: 'The API returned an unsupported link.',
    invalid_response: 'Published data did not match the static API format.', timeout: 'The request timed out. Please retry.', network: 'Could not read the Pages files. Check your connection and retry.',
    invalid_json: 'The published file is not valid JSON. Retry to read the current files.', invalid_content_type: 'The requested static JSON file is not available at this address.', hash_mismatch: 'The file did not match its published hash. Retry to refresh the snapshot.', revision_mismatch: 'The published files changed during this request. Retry with the current snapshot.', response_too_large: 'This response is too large. Request fewer skills or one resource at a time.', aborted: 'The request was cancelled. Retry when ready.', not_found: 'This skill or resource is not in the current snapshot.', invalid_argument: 'Check the selected skill IDs or task and try again.',
    http: 'The API could not complete this request', selectedCount: count => `${count} selected · maximum 10`,
  },
  zh: {
    nav: '在线调用', eyebrow: '给你的 AGENT', title: '需要几个技能，就取几个。', docs: 'API 与 CLI 接入指南 →',
    intro: 'GitHub 提供静态文件，搜索和组合在浏览器或客户端完成；技能正文只在需要时读取。',
    taskLabel: '描述一个任务', placeholder: '发布前评审一个 API', search: '检索在线目录', compose: '获取组合方案',
    taskNote: '客户端从已发布索引匹配工作流或关联技能，返回步骤交接与验收要求，不在云端执行工具。',
    selectionTitle: '已选技能', selectionEmpty: '从检索结果中加入技能。切换搜索时，已选列表会保留。',
    selectionLabel: '已选技能列表', fetch: '读取已选技能', clear: '清空已选', commandLabel: '在你的项目中调用', commandAria: 'API 或 CLI 调用命令', copyCommand: '复制命令',
    clientNote: '每个 API 地址都是静态 JSON 文件，curl 逐项读取已选技能；npx 只缓存一个小客户端，按需取回并组合响应，不下载整个仓库。',
    read: '在线读取', add: '加入已选', selected: '已加入', remove: '移除', close: '关闭', retry: '重试请求', copyResponse: '复制 JSON 响应',
    copied: '已复制。', copyFailed: '复制失败，请选中显示的文本后手动复制。', loading: '正在读取 GitHub Pages 文件…', ready: '已从 GitHub Pages 读取，没有运行脚本或工具。',
    response: '在线响应', skill: '技能指令', bundle: '已选技能指令', searchTitle: '在线搜索结果', composeTitle: '技能组合方案', resource: '技能资源', backSkill: '返回技能正文', binaryResource: '这个资源没有 UTF-8 文本预览。可在下方查看元数据和 base64 JSON。',
    source: '来源、许可与资源说明', resources: '单独读取资源', json: '完整 JSON 响应', planRead: '读取方案中的技能', planReadBatch: (index, total) => `读取方案技能 · 第 ${index} / ${total} 批`, backPlan: '返回组合方案', noMatches: '没有找到匹配项，请缩短任务描述或输入准确的技能 ID。',
    ordered: '已定义执行顺序和步骤交接的工作流。', unordered: '以下是关联技能建议，不代表已有执行顺序或兼容性保证。', main: '主技能', prerequisite: '前置技能', combination: '搭配建议', inputs: '输入', outputs: '输出', check: '验收',
    selection: '请选择 1 至 10 个技能。', query: '请输入不超过 256 个字符的任务。', invalid_id: '暂不支持这个技能 ID。', invalid_link: '接口返回了不受支持的链接。',
    invalid_response: '发布数据不符合静态接口格式。', timeout: '请求超时，请重试。', network: '无法读取 Pages 文件，请检查网络后重试。',
    invalid_json: '发布文件不是有效的 JSON，请重试读取最新文件。', invalid_content_type: '这个地址没有返回需要的静态 JSON 文件。', hash_mismatch: '文件与发布时的哈希不一致，请重试刷新快照。', revision_mismatch: '请求期间发布文件已更新，请按当前快照重试。', response_too_large: '响应过大，请减少选中技能或单独读取一个资源。', aborted: '请求已取消，可以重新发起。', not_found: '当前快照中没有这个技能或资源。', invalid_argument: '请检查已选技能 ID 或任务描述后重试。',
    http: '接口暂时无法完成请求', selectedCount: count => `已选 ${count} 个 · 最多 10 个`,
  },
};

export function createOnlineControls({ document: doc = globalThis.document, fetchImpl = globalThis.fetch, clipboard = globalThis.navigator?.clipboard, storage } = {}) {
  const $ = selector => doc.querySelector(selector);
  const dialog = $('#online-dialog');
  let clientBase = API_BASE;
  try {
    const page = new URL(doc.baseURI);
    if (['http:', 'https:'].includes(page.protocol)) clientBase = new URL('api/v1/', page).href;
  } catch { /* A file preview can still read the public Pages files. */ }
  let client = createClient({ baseUrl: clientBase, fetchImpl });
  let lang = 'en';
  try { storage ??= globalThis.sessionStorage; } catch { /* Selection still works when browser storage is unavailable. */ }
  let selected = readSavedSelection(storage);
  let request = null;
  let payload = null;
  let requestError = null;
  let controller;
  let requestNumber = 0;
  const w = () => words[lang];
  const node = (tag, className, text) => {
    const result = doc.createElement(tag);
    if (className) result.className = className;
    if (text !== undefined) result.textContent = text;
    if (tag === 'pre') result.tabIndex = 0;
    return result;
  };
  const button = (text, action, className = 'button secondary') => {
    const result = node('button', className, text);
    result.type = 'button'; result.addEventListener('click', action);
    return result;
  };
  const errorMessage = error => Number.isInteger(error?.status) ? `${w().http} (HTTP ${error.status}).` : w()[error?.code] || w().network;

  function updateCommands() {
    $('#online-command-panel').hidden = !selected.length;
    $('#online-command').value = selected.length ? selectionCommands(selected, clientBase)[$('#online-command-kind').value] : '';
    $('#online-copy-status').textContent = '';
  }

  function syncCards() {
    for (const control of doc.querySelectorAll('[data-online-select]')) {
      const active = selected.includes(control.dataset.onlineSelect);
      control.setAttribute('aria-pressed', String(active));
      control.textContent = active ? w().selected : w().add;
      control.setAttribute('aria-label', `${active ? w().selected : w().add}: ${control.dataset.onlineSelect}${active ? ` (${w().remove})` : ''}`);
      control.disabled = !active && selected.length === MAX_SELECTED_SKILLS;
    }
  }

  function renderSelection() {
    try { storage?.setItem(SELECTION_KEY, JSON.stringify(selected)); } catch { /* Keep selection in memory if storage is blocked. */ }
    const list = $('#online-selection');
    list.replaceChildren(...selected.map((id, index) => {
      const item = node('li');
      const remove = button('×', () => {
        toggle(id);
        const remaining = list.querySelectorAll('button');
        (remaining[Math.min(index, remaining.length - 1)] || $('#online-query')).focus();
      }, 'online-remove');
      remove.setAttribute('aria-label', `${w().remove}: ${id}`);
      item.append(node('span', '', id), remove);
      return item;
    }));
    list.setAttribute('aria-label', w().selectionLabel);
    $('#online-selection-count').textContent = `${selected.length} / ${MAX_SELECTED_SKILLS}`;
    $('#online-selection-empty').hidden = selected.length > 0;
    $('#online-fetch').disabled = $('#online-clear').disabled = !selected.length;
    syncCards(); updateCommands();
  }

  function toggle(id) {
    try { selected = toggleSkillSelection(selected, id); renderSelection(); $('#online-selection-status').textContent = w().selectedCount(selected.length); }
    catch (error) { $('#online-selection-status').textContent = errorMessage(error); }
  }

  function addSkillActions(container, row) {
    if (!skillId(row.name) || row.status === 'deprecated') return;
    const read = button(w().read, () => openRequest('skill', row.name), 'online-read');
    read.setAttribute('aria-label', `${w().read}: ${row.name}`);
    const choose = button(w().add, () => toggle(row.name), 'online-select');
    choose.dataset.onlineSelect = row.name;
    choose.setAttribute('aria-pressed', String(selected.includes(row.name)));
    choose.setAttribute('aria-label', `${selected.includes(row.name) ? w().selected : w().add}: ${row.name}${selected.includes(row.name) ? ` (${w().remove})` : ''}`);
    choose.textContent = selected.includes(row.name) ? w().selected : w().add;
    choose.disabled = !selected.includes(row.name) && selected.length === MAX_SELECTED_SKILLS;
    container.append(read, choose);
  }

  function renderSkill(row) {
    const article = node('article', 'online-skill');
    article.append(node('h3', '', row.name), node('pre', 'online-body', row.content));
    const metadata = node('details', 'online-metadata');
    metadata.append(node('summary', '', w().source), node('pre', '', JSON.stringify({ source: row.source, resources: row.resources }, null, 2)));
    article.append(metadata);
    if (Array.isArray(row.resources) && row.resources.length) {
      article.append(node('h4', '', w().resources));
      const list = node('ul', 'online-resources');
      for (const resource of row.resources) {
        const item = node('li');
        try {
          safeOnlineUrl(resource.url, clientBase);
          item.append(button(resource.path, () => openRequest('resource', { id: row.name, path: resource.path }, request.returnTo), 'online-read'));
        } catch { item.textContent = `${resource.path || resource.name || ''} · ${w().invalid_link}`; }
        list.append(item);
      }
      article.append(list);
    }
    return article;
  }

  function renderResponse() {
    const result = $('#online-response'); result.replaceChildren();
    if (!payload) return;
    if (request.kind === 'search') {
      if (!payload.data.length) result.append(node('p', '', w().noMatches));
      for (const row of payload.data) {
        const article = node('article', 'online-search-result');
        article.append(node('h3', '', row.name), node('p', '', row.description || ''));
        const actions = node('div', 'online-actions'); addSkillActions(actions, row); article.append(actions); result.append(article);
      }
    } else if (['skill', 'bundle'].includes(request.kind)) {
      for (const row of request.kind === 'skill' ? [payload.data] : payload.data) result.append(renderSkill(row));
    } else if (request.kind === 'resource') {
      const preview = resourcePreview(payload.data);
      result.append(node('h3', '', payload.data.path));
      if (preview.text !== null) result.append(node('pre', 'online-body', preview.text));
      else result.append(node('p', '', w().binaryResource));
      result.append(node('pre', '', JSON.stringify(preview.metadata, null, 2)), button(w().backSkill, () => openRequest('skill', request.value.id, request.returnTo)));
    } else {
      const plan = payload.data;
      const ordered = plan.kind === 'workflow';
      if (plan.recipe?.title) result.append(node('h3', '', plan.recipe.title));
      result.append(node('p', '', ordered ? w().ordered : w().unordered));
      const entries = ordered ? plan.steps || [] : [
        { skill: plan.main, label: w().main },
        ...(plan.prerequisites || []).map(skill => ({ skill, label: w().prerequisite })),
        ...(plan.combinations || []).map(skill => ({ skill, label: w().combination })),
      ];
      const list = node(ordered ? 'ol' : 'ul', 'online-plan');
      for (const entry of entries) {
        if (!entry?.skill || !skillId(entry.skill.name)) continue;
        const item = node('li');
        item.append(node('h3', '', `${entry.label ? `${entry.label} · ` : ''}${entry.skill.name}`));
        if (entry.skill.description) item.append(node('p', '', entry.skill.description));
        for (const key of ['inputs', 'outputs', 'check']) {
          const value = Array.isArray(entry[key]) ? entry[key].join(' · ') : entry[key];
          if (value) item.append(node('p', '', `${w()[key]}: ${value}`));
        }
        const actions = node('div', 'online-actions'); addSkillActions(actions, entry.skill); item.append(actions); list.append(item);
      }
      result.append(list);
      try {
        const batches = planSkillBatches(payload.data);
        const returnTo = { kind: request.kind, value: request.value };
        for (const [index, ids] of batches.entries()) {
          const label = batches.length === 1 ? w().planRead : w().planReadBatch(index + 1, batches.length);
          result.append(button(label, () => openRequest('bundle', ids, batches.length > 1 ? returnTo : null), 'button primary'));
        }
      } catch (error) { result.append(node('p', 'online-note', errorMessage(error))); }
    }
    if (request.returnTo) result.append(button(w().backPlan, () => openRequest(request.returnTo.kind, request.returnTo.value)));
    const full = node('details', 'online-metadata');
    full.append(node('summary', '', w().json), node('pre', '', JSON.stringify(payload, null, 2))); result.append(full);
  }

  async function copyText(text, status) {
    try { await clipboard.writeText(text); status.textContent = w().copied; }
    catch { status.textContent = w().copyFailed; }
  }

  async function openRequest(kind, value, returnTo = null) {
    controller?.abort();
    const current = ++requestNumber;
    const requestController = new AbortController(); controller = requestController;
    request = { kind, value: Array.isArray(value) ? [...value] : value, returnTo }; payload = null; requestError = null;
    $('#online-dialog-title').textContent = w()[{ skill: 'skill', bundle: 'bundle', search: 'searchTitle', compose: 'composeTitle', resource: 'resource' }[kind]] || w().response;
    $('#online-request-status').textContent = w().loading;
    $('#online-request-error').hidden = $('#online-retry').hidden = $('#online-copy-response').hidden = true;
    $('#online-response-copy-status').textContent = '';
    $('#online-response').replaceChildren(); $('#online-response').setAttribute('aria-busy', 'true');
    if (!dialog.open) { dialog.showModal(); $('#online-dialog-title').focus(); }
    // The SDK bounds each request; a bundle may need both the index and selected bodies.
    try {
      const result = await fetchOnline(kind, value, { client, signal: requestController.signal });
      if (current !== requestNumber) return;
      payload = result; renderResponse(); $('#online-request-status').textContent = w().ready; $('#online-copy-response').hidden = false;
    } catch (error) {
      if (current !== requestNumber) return;
      requestError = error;
      $('#online-request-status').textContent = '';
      $('#online-request-error').textContent = errorMessage(requestError);
      $('#online-request-error').hidden = $('#online-retry').hidden = false;
    } finally {
      if (current === requestNumber) $('#online-response').setAttribute('aria-busy', 'false');
    }
  }

  function setLanguage(value) {
    lang = value === 'zh' ? 'zh' : 'en';
    for (const el of doc.querySelectorAll('[data-online-i18n]')) el.textContent = w()[el.dataset.onlineI18n];
    $('#online-query').placeholder = w().placeholder;
    $('#online-command').setAttribute('aria-label', w().commandAria);
    $('#online-close').setAttribute('aria-label', w().close);
    $('#online-docs').href = lang === 'zh' ? 'developers/?lang=zh' : 'developers/';
    if ($('#online-selection-status').textContent) $('#online-selection-status').textContent = w().selectedCount(selected.length);
    renderSelection();
    if (payload) renderResponse();
    if (requestError) $('#online-request-error').textContent = errorMessage(requestError);
  }

  $('#online-task-form').addEventListener('submit', event => { event.preventDefault(); openRequest(event.submitter?.value === 'compose' ? 'compose' : 'search', $('#online-query').value); });
  $('#online-fetch').addEventListener('click', () => openRequest('bundle', selected));
  $('#online-clear').addEventListener('click', () => { selected = []; renderSelection(); $('#online-selection-status').textContent = w().selectedCount(0); $('#online-query').focus(); });
  $('#online-command-kind').addEventListener('change', updateCommands);
  $('#online-copy-command').addEventListener('click', () => copyText($('#online-command').value, $('#online-copy-status')));
  $('#online-copy-response').addEventListener('click', () => copyText(JSON.stringify(payload, null, 2), $('#online-response-copy-status')));
  $('#online-retry').addEventListener('click', () => {
    if (!request) return;
    // A deployment may have changed the index while a skill file was loading.
    client = createClient({ baseUrl: clientBase, fetchImpl });
    openRequest(request.kind, request.value, request.returnTo);
  });
  dialog.addEventListener('close', () => { ++requestNumber; controller?.abort(); $('#online-response').setAttribute('aria-busy', 'false'); });
  setLanguage('en');
  return { setLanguage, addSkillActions };
}
