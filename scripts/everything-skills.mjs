// everything-skills CLI: local discovery and search helpers.
// Reads generated INDEX/search.json and INDEX/graph.json plus data/skill-repos*.jsonl.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadSkillRepos, upstreamStatus } from './load-skill-repos.mjs';
import { searchRows, composePlan } from './skill-query.mjs';
import { repositoryIdentityMatch } from './skill-ranking.mjs';
export { searchRows } from './skill-query.mjs';

const BOOLEAN_OPTIONS = new Set(['json', 'include-deprecated', 'help', 'remote']);

function parseArgs(argv) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--') { out._.push(...argv.slice(i + 1)); break; }
    if (arg.startsWith('--')) {
      const eq = arg.indexOf('=');
      if (eq > 2) out[arg.slice(2, eq)] = arg.slice(eq + 1);
      else {
        const key = arg.slice(2);
        const next = argv[i + 1];
        if (BOOLEAN_OPTIONS.has(key)) out[key] = true;
        else if (next && !next.startsWith('-')) { out[key] = next; i += 1; }
        else out[key] = true;
      }
    } else if (arg.startsWith('-') && arg.length > 1) {
      out[arg.slice(1)] = true;
    } else out._.push(arg);
  }
  return out;
}

function readJson(file, fallback = null) {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); }
  catch (error) {
    if (fallback !== null) return fallback;
    throw new Error(`无法读取 ${file}: ${error.message}`);
  }
}

function rootFrom(args) {
  return path.resolve(String(args.root || process.cwd()));
}

function loadIndex(root) {
  const file = path.join(root, 'INDEX', 'search.json');
  const rows = readJson(file);
  if (!Array.isArray(rows)) throw new Error(`${file} 不是数组索引`);
  return rows;
}

function loadGraph(root) {
  return readJson(path.join(root, 'INDEX', 'graph.json'), { nodes: [], edges: [] });
}

function catalogPath(root, relativePath) {
  const base = fs.realpathSync(root);
  const inside = target => {
    const relative = path.relative(base, target);
    if (path.isAbsolute(relative) || relative === '..' || relative.startsWith(`..${path.sep}`)) throw new Error(`目录路径越界: ${relativePath}`);
    return target;
  };
  if (typeof relativePath !== 'string' || !relativePath.trim()) throw new Error('无效目录文件路径');
  const target = inside(path.resolve(base, relativePath));
  inside(fs.realpathSync(path.dirname(target)));
  const absolute = inside(fs.realpathSync(target));
  if (!fs.statSync(absolute).isFile()) throw new Error(`目录条目不是普通文件: ${relativePath}`);
  return absolute;
}

function skillLocation(root, row) {
  if (typeof row.path !== 'string' || path.basename(row.path) !== 'SKILL.md') throw new Error(`无效技能路径: ${row.name}`);
  const absolute = catalogPath(root, row.path);
  return { ...row, absolute_path: absolute, skill_dir: path.dirname(absolute) };
}

function loadWorkflows(root, rows) {
  const recipes = readJson(path.join(root, 'data', 'workflows.json'));
  if (!Array.isArray(recipes)) throw new Error('workflows 须为数组');
  const strings = value => Array.isArray(value) && value.every(item => typeof item === 'string' && item.trim());
  const seen = new Set();
  for (const recipe of recipes) {
    if (!recipe || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(recipe.id || '') || seen.has(recipe.id)) throw new Error('workflows 含无效或重复 id');
    seen.add(recipe.id);
    if (typeof recipe.title !== 'string' || !recipe.title.trim() || typeof recipe.source !== 'string' || !recipe.source.trim() ||
        !['triggers', 'inputs', 'outputs', 'limits'].every(key => strings(recipe[key])) || !recipe.inputs.length || !recipe.outputs.length || !recipe.limits.length ||
        !Array.isArray(recipe.steps) || !recipe.steps.length) throw new Error(`workflows 配方无效: ${recipe.id}`);
    catalogPath(root, recipe.source);
    for (const step of recipe.steps) {
      if (!step || !rows.some(row => row.name === step.skill) || !strings(step.inputs) || !step.inputs.length ||
          !strings(step.outputs) || !step.outputs.length || typeof step.check !== 'string' || !step.check.trim()) throw new Error(`workflows 步骤无效或引用归档/未知技能: ${recipe.id}`);
    }
  }
  return recipes;
}

function compose(root, query, limit) {
  const index = loadIndex(root);
  const plan = composePlan({ rows: index, workflows: loadWorkflows(root, index.filter(row => row.status !== 'deprecated')),
    get graph() { return readJson(path.join(root, 'INDEX', 'graph.json')); } }, query, limit);
  if (plan.kind === 'workflow') return { ...plan, root: fs.realpathSync(root),
    steps: plan.steps.map(step => ({ ...step, skill: skillLocation(root, step.skill) })) };
  return { ...plan, root: fs.realpathSync(root), main: skillLocation(root, plan.main),
    prerequisites: plan.prerequisites.map(row => skillLocation(root, row)),
    combinations: plan.combinations.map(row => skillLocation(root, row)) };
}

function printRows(results, json, { showScore = true } = {}) {
  if (json) {
    console.log(JSON.stringify(results.map(({ row, score, recommendation }) => showScore ? ({ ...row, score, ...(recommendation ? {recommendation} : {}) }) : row)));
    return;
  }
  if (!results.length) { console.log('没有匹配的技能。'); return; }
  for (const { row, score, recommendation } of results) {
    const suffix = showScore ? `\t${score}${recommendation ? `\t${recommendation.task} #${recommendation.rank}: ${recommendation.reason}` : ''}` : '';
    console.log(`${row.name}\t${row.title || ''}\t${row.domain || row.vol || ''}${suffix}`);
  }
}

function findRepo(repos, query) {
  const q = String(query).toLowerCase();
  return repos.find(repo => repositoryIdentityMatch(repo, query) === 2)
    || repos.find(repo => repositoryIdentityMatch(repo, query) === 1)
    || repos.find(repo => String(repo.full_name || '').toLowerCase().includes(q));
}

function commandHelp() {
  console.log('用法: everything-skills <command> [options]');
  console.log('  search <关键词> [--limit N] [--json]   搜索技能');
  console.log('  已登记任务显示推荐顺序与理由；精确技能 ID 优先，score 仍为关键词匹配分。');
  console.log('  list [--domain D|--vol V|--tag T]       浏览技能');
  console.log('  why <skill-name> [--json]               查看关系图邻居');
  console.log('  show <skill-name> [--json]              读取正文及资源目录');
  console.log('  compose <任务|技能名|工作流id> [--limit N] [--json]  输出组合方案（不执行）');
  console.log('  repo <owner/name> [--json]              查看仓库索引');
  console.log('  eval [文件] [--top-k N] [--json]        运行检索评测集');
  console.log('  --root <目录> 指定索引根目录；系统入口默认使用自身安装目录。');
  console.log('  --remote 使用在线 API；支持 --api-base <HTTPS地址>，不读取或安装本地技能库。');
  console.log('  search / list / show 默认排除 deprecated；--include-deprecated 显式查看历史技能。');
}

function runEval(root, file, topK = 5) {
  const evalFile = file ? path.resolve(root, file) : path.join(root, 'data', 'search-eval.json');
  const cases = readJson(evalFile);
  if (!Array.isArray(cases)) throw new Error(`评测集必须是数组: ${evalFile}`);
  const rows = loadIndex(root);
  const details = cases.map(test => {
    const results = searchRows(rows, test.query, topK);
    const names = results.map(x => x.row.name);
    const expected = Array.isArray(test.expected) ? test.expected : [test.expected];
    const hit = expected.some(name => names.includes(name));
    return { query: test.query, expected, top: names, hit };
  });
  const passed = details.filter(x => x.hit).length;
  return { file: path.relative(root, evalFile), total: details.length, passed, accuracy: details.length ? passed / details.length : 0, topK, cases: details };
}

export async function main(argv = process.argv.slice(2)) {
  const args = parseArgs(argv);
  const command = args._[0];
  if (args.remote !== undefined && args.remote !== true) throw new Error('--remote 是无参数开关');
  if (args.remote) {
    const remoteArgs = argv.filter((arg, index) => arg !== '--remote' && !arg.startsWith('--remote=') && arg !== '--root' && !arg.startsWith('--root=') && argv[index - 1] !== '--root');
    return (await import('../cli/everything-skills.mjs')).mainRemote(remoteArgs, { remoteEntry: true });
  }
  const root = rootFrom(args);
  if (!command || command === 'help' || command === '--help') { commandHelp(); return 0; }
  const json = Boolean(args.json);
  if (command === 'show') {
    const name = args._[1];
    const row = loadIndex(root).find(item => item.name === name && (args['include-deprecated'] || item.status !== 'deprecated'));
    if (!row) throw new Error(`未知或已归档技能: ${name || '(未提供)'}`);
    const result = skillLocation(root, row);
    result.content = fs.readFileSync(result.absolute_path, 'utf8');
    if (json) console.log(JSON.stringify(result));
    else process.stdout.write(result.content.endsWith('\n') ? result.content : `${result.content}\n`);
    return 0;
  }
  if (command === 'compose') {
    const result = compose(root, args._.slice(1).join(' '), Math.max(1, Number(args.limit || 3)));
    if (json) console.log(JSON.stringify(result));
    else if (result.kind === 'workflow') {
      console.log(`${result.recipe.id}\t${result.recipe.title}`);
      for (const [index, step] of result.steps.entries()) console.log(`${index + 1}. ${step.skill.name}\n   输入: ${step.inputs.join('；')}\n   输出: ${step.outputs.join('；')}\n   验收: ${step.check}`);
      for (const note of result.recipe.limits) console.log(`注意: ${note}`);
      console.log('仅输出方案；执行由 Agent 在核对范围和依赖后进行。');
    } else {
      console.log(`主技能: ${result.main.name}`);
      console.log(`前置声明: ${result.prerequisites.map(row => row.name).join(', ') || '无'}`);
      console.log(`组合候选: ${result.combinations.map(row => row.name).join(', ') || '无'}`);
      for (const note of result.limits) console.log(`注意: ${note}`);
    }
    return 0;
  }
  if (command === 'search') {
    const query = args._.slice(1).join(' ');
    const limit = Math.max(1, Number(args.limit || 10));
    printRows(searchRows(loadIndex(root), query, limit, { includeDeprecated: Boolean(args['include-deprecated']) }), json);
    return 0;
  }
  if (command === 'list') {
    const rows = loadIndex(root).filter(row => {
      if (!args['include-deprecated'] && row.status === 'deprecated') return false;
      if (args.domain && !String(row.domain || '').toLowerCase().includes(String(args.domain).toLowerCase())) return false;
      if (args.vol && String(row.vol || '') !== String(args.vol)) return false;
      if (args.tag && !(row.tags || []).some(tag => String(tag).toLowerCase().includes(String(args.tag).toLowerCase()))) return false;
      return true;
    });
    const limit = Math.max(1, Number(args.limit || 20));
    printRows(rows.slice(0, limit).map(row => ({ row, score: 0 })), json, { showScore: false });
    if (!json) console.log(`共 ${rows.length} 个，显示前 ${Math.min(limit, rows.length)} 个。`);
    return 0;
  }
  if (command === 'why') {
    const name = args._[1];
    if (!name) throw new Error('why 需要技能名称');
    const graph = loadGraph(root);
    const node = graph.nodes.find(item => item.id === name || item.name === name);
    const edges = graph.edges.filter(edge => edge.from === name || edge.to === name);
    const result = { skill: node || { id: name }, relations: edges.map(edge => ({ ...edge, direction: edge.from === name ? 'out' : 'in' })) };
    if (json) console.log(JSON.stringify(result));
    else {
      console.log(`${result.skill.id || name}${result.skill.title ? ` — ${result.skill.title}` : ''}`);
      if (!edges.length) console.log('暂无关系记录。');
      else for (const edge of result.relations) console.log(`${edge.direction === 'out' ? '→' : '←'} ${edge.type}: ${edge.from === name ? edge.to : edge.from}`);
    }
    return node || edges.length ? 0 : 1;
  }
  if (command === 'repo') {
    const query = args._[1]?.trim();
    if (!query || args._.length !== 2) throw new Error('用法: repo <owner/name> [--json]');
    const repo = findRepo(await loadSkillRepos(root), query);
    if (!repo) { if (json) console.log(JSON.stringify(null)); else console.log('没有找到该仓库。'); return 1; }
    if (json) console.log(JSON.stringify(repo));
    else {
      const state = [repo.status, upstreamStatus(repo, 'zh')].filter(Boolean).join(' · ');
      console.log(`${repo.full_name}\n状态: ${state}\n${repo.html_url}\n${repo.summary}\n许可: ${repo.license}`);
    }
    return 0;
  }
  if (command === 'eval') {
    const result = runEval(root, args._[1], Math.max(1, Number(args['top-k'] || args.topK || 5)));
    if (json) console.log(JSON.stringify(result));
    else console.log(`检索评测: ${result.passed}/${result.total} 命中 (${(result.accuracy * 100).toFixed(1)}%, top-${result.topK})`);
    return result.passed === result.total ? 0 : 1;
  }
  commandHelp();
  return 1;
}

if (process.argv[1] && path.resolve(fileURLToPath(import.meta.url)) === path.resolve(process.argv[1])) {
  try { process.exitCode = await main(); }
  catch (error) { console.error(`错误: ${error.message}`); process.exitCode = 1; }
}
