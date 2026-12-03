// Shared skill retrieval and composition. No filesystem, network or skill execution.
import { rankedResult, compareResults, repositoryIdentityMatch, isRepositoryName } from './skill-ranking.mjs';
export { isRepositoryName };

function tokenize(value) {
  // Keep contiguous CJK phrases and their bigrams so short user wording
  // still matches a skill that uses a nearby synonym or inflection.
  const tokens = [];
  for (const part of String(value || '').toLocaleLowerCase().match(/[a-z0-9][a-z0-9_+.#-]*|[\u3400-\u9fff]+/g) || []) {
    tokens.push(part);
    if (/^[\u3400-\u9fff]+$/.test(part)) {
      for (let i = 0; i + 1 < part.length; i += 1) tokens.push(part.slice(i, i + 2));
    }
  }
  return tokens;
}

function score(row, queryTokens) {
  const name = tokenize(row.name).join(' ');
  const title = tokenize(row.title).join(' ');
  const domain = tokenize(row.domain).join(' ');
  const tags = tokenize((row.tags || []).join(' ')).join(' ');
  const triggers = tokenize((row.triggers || []).join(' ')).join(' ');
  const desc = tokenize(row.description).join(' ');
  let value = 0;
  for (const token of queryTokens) {
    if (name.includes(token)) value += 10;
    if (title.includes(token)) value += 8;
    if (domain.includes(token)) value += 6;
    if (tags.includes(token)) value += 4;
    // Explicit triggers are the strongest signal: they represent phrases
    // written for retrieval, while names/titles often contain broad terms.
    if (triggers.includes(token)) value += 12;
    if (desc.includes(token)) value += 2;
  }
  return value;
}

export function searchRows(rows, query, limit = 10, { includeDeprecated = false } = {}) {
  const queryTokens = tokenize(query);
  if (!queryTokens.length) return [];
  const normalizedQuery = String(query).trim().toLocaleLowerCase();
  return rows.filter(row => includeDeprecated || row.status !== 'deprecated').map(row => {
    let value = score(row, queryTokens);
    // An authored trigger phrase is stronger evidence than a broad token
    // match (for example, "React" in ReactFlow). Give exact trigger phrases
    // a small deterministic boost for task-oriented queries.
    if ((row.triggers || []).some(trigger => String(trigger).trim().toLocaleLowerCase() === normalizedQuery)) value += 24;
    return rankedResult(row, value, query);
  })
    .filter(item => item.score > 0 || item.recommendation)
    .sort(compareResults)
    .slice(0, limit);
}

export function searchRepositories(rows, query) {
  return searchRows(rows.map(row => ({ name: row.full_name,
    description: [row.summary, row.summary_zh, ...(row.previous_names || [])].filter(Boolean).join(' '), original: row })), query, rows.length)
    .sort((a, b) => repositoryIdentityMatch(b.row.original, query) - repositoryIdentityMatch(a.row.original, query))
    .map(({ row }) => row.original);
}

export function composePlan(catalog, query, limit = 3) {
  if (!query.trim()) throw new Error('compose 需要任务、技能名或工作流 id');
  const index = catalog.rows;
  const rows = index.filter(row => row.status !== 'deprecated');
  const recipes = catalog.workflows;
  const normalized = query.trim().toLocaleLowerCase();
  let recipe = recipes.find(item => item.id === normalized || item.triggers.some(trigger => trigger.toLocaleLowerCase() === normalized));
  const main = rows.find(row => row.name === query) || searchRows(rows, query, 1)[0]?.row;
  recipe ||= recipes.find(item => item.steps[0].skill === main?.name);
  if (recipe) {
    const { steps, ...metadata } = recipe;
    return { kind: 'workflow', execution: 'plan-only', ordered: true, query, recipe: metadata,
      steps: steps.map(step => ({ ...step, skill: rows.find(row => row.name === step.skill) })) };
  }
  if (!main) throw new Error(`没有匹配的主技能: ${query}`);
  const graph = catalog.graph;
  if (!Array.isArray(graph.edges)) throw new Error('graph.edges 须为数组');
  const neighbors = type => {
    const names = new Set(graph.edges.filter(edge => edge.type === type && (edge.from === main.name || (type === 'combines_with' && edge.to === main.name)))
      .map(edge => edge.from === main.name ? edge.to : edge.from).filter(name => name !== main.name));
    for (const name of names) if (!index.some(row => row.name === name)) throw new Error(`图谱引用未知技能: ${name}`);
    const matches = rows.filter(row => names.has(row.name)).sort((a, b) => a.name.localeCompare(b.name));
    return (type === 'combines_with' ? matches.slice(0, limit) : matches);
  };
  return { kind: 'suggestions', execution: 'plan-only', ordered: false, query, main,
    prerequisites: neighbors('requires'), combinations: neighbors('combines_with'),
    limits: ['组合边是搭配建议，不声明执行顺序或输入输出兼容性。', 'requires 是前置技能声明，不是系统软件包依赖。', '执行前阅读技能正文、工具依赖与质量状态；本命令不执行步骤。'] };
}
