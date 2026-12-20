#!/usr/bin/env node
// 共享的技能仓库 JSONL 加载器。
// build-skill-repos.mjs 与 refresh-readme-skill-repos-directory.mjs 必须使用
// 同一份排序、字段校验和去重策略，否则两个生成物会悄悄指向不同的数据集。

import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isRepositoryName } from './skill-ranking.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export const SKILL_REPO_SECTIONS = new Set(['official', 'collections', 'vertical', 'infra', 'other', 'unnamed']);
export const SKILL_REPO_STATUSES = new Set(['仅索引', '已采编', '本项目']);
export const SKILL_REPO_FIELDS = ['full_name', 'html_url', 'stars', 'summary', 'license', 'skill_count', 'status', 'section'];

const REVIEW_FIELDS = new Set(['summary', 'summary_zh', 'license', 'license_scope', 'skill_count', 'skill_count_basis', 'basis', 'representative_skill', 'public_skill_paths', 'evidence', 'license_evidence', 'readme_sha256']);
const HASH40 = /^[a-f0-9]{40}$/;

// Keep the original observation on disk. Only explicitly reviewed fields become
// the current display view; repository identity and popularity cannot be replaced.
export function repositoryView(repo) {
  const review = repo.current_review;
  if (review === undefined) return repo;
  const fail = message => { throw new Error(`${repo.full_name}: current_review ${message}`); };
  if (!review || review.schema_version !== 1 || !['reviewed', 'historical-only', 'closed-unavailable'].includes(review.status)) fail('schema/status 无效');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(review.reviewed_at || '') || Number.isNaN(Date.parse(review.reviewed_at))) fail('reviewed_at 无效');
  if (!review.fields || typeof review.fields !== 'object' || Array.isArray(review.fields)) fail('fields 须为对象');
  for (const field of Object.keys(review.fields)) if (!REVIEW_FIELDS.has(field)) fail(`不允许覆盖 ${field}`);
  for (const field of ['summary', 'summary_zh', 'license'])
    if (Object.hasOwn(review.fields, field) && (typeof review.fields[field] !== 'string' || !review.fields[field].trim())) fail(`${field} 须为非空字符串`);
  if (Object.hasOwn(review.fields, 'skill_count') && !(typeof review.fields.skill_count === 'string' && review.fields.skill_count.trim()) && !(Number.isSafeInteger(review.fields.skill_count) && review.fields.skill_count >= 0)) fail('skill_count 无效');
  if (Object.hasOwn(review.fields, 'public_skill_paths') && (!Array.isArray(review.fields.public_skill_paths) || review.fields.public_skill_paths.some(value => typeof value !== 'string' || !value.trim()))) fail('public_skill_paths 无效');
  if (review.status === 'closed-unavailable') {
    if (review.commit !== null || review.tree !== null || Object.keys(review.fields).length) fail('不可访问项不能虚构当前版本/字段');
    return { ...repo, recommendation: 'historical-only' };
  }
  if (!HASH40.test(review.commit || '') || !HASH40.test(review.tree || '') || review.commit === review.tree) fail('须有不同的完整 commit/tree');
  const recorded = Object.fromEntries([...REVIEW_FIELDS, 'source_commit_sha', 'source_tree_sha', 'last_reviewed'].filter(field => Object.hasOwn(repo, field)).map(field => [field, repo[field]]));
  return { ...repo, ...review.fields, recorded_snapshot: recorded, source_commit_sha: review.commit, source_tree_sha: review.tree, last_reviewed: review.reviewed_at,
    recommendation: review.status === 'historical-only' ? 'historical-only' : 'reviewed' };
}

export function upstreamStatus(repo, lang = 'en') {
  const labels = lang === 'zh'
    ? { active: '上游可访问', archived: '上游已归档', unavailable: '上游当前不可访问' }
    : { active: 'upstream accessible', archived: 'upstream archived', unavailable: 'upstream unavailable' };
  const historical = lang === 'zh' ? '仅历史来源' : 'historical source only';
  if (repo.availability) {
    const status = labels[repo.availability.state];
    return repo.recommendation === 'historical-only' ? [status, historical].join(lang === 'zh' ? '，' : ', ') : status;
  }
  if (repo.current_review?.status === 'historical-only') return historical;
  if (repo.current_review?.status === 'closed-unavailable') return lang === 'zh' ? '不可访问，保留历史' : 'unavailable; history preserved';
  return labels[repo.upstream_snapshot?.state] || '';
}

// Later public identity checks do not constitute a content review. Keep the
// original snapshot, review status, popularity and observation dates intact.
function availabilityChecks(data) {
  if (data.schema_version !== 1 || !Array.isArray(data.repositories)
      || !/^\d{4}-\d{2}-\d{2}$/.test(data.checked_at) || Number.isNaN(Date.parse(data.checked_at)))
    throw new Error('Invalid repository availability data');
  const checks = new Map();
  for (const row of data.repositories) {
    if (!isRepositoryName(row.full_name) || checks.has(row.full_name)
        || !Number.isSafeInteger(row.repository_id) || row.repository_id <= 0
        || !HASH40.test(row.commit) || !HASH40.test(row.tree) || row.commit === row.tree
        || !['active', 'archived'].includes(row.state))
      throw new Error('Invalid or duplicate repository availability check');
    checks.set(row.full_name, { ...row, checked_at: data.checked_at });
  }
  return checks;
}

function sortDataFiles(names) {
  return names
    .filter(name => name === 'skill-repos.jsonl' || /^skill-repos\.part\d+\.jsonl$/.test(name))
    .sort((a, b) => {
      const rank = name => name === 'skill-repos.jsonl' ? 0 : Number(name.match(/part(\d+)/)[1]) + 1;
      return rank(a) - rank(b);
    });
}

export async function loadSkillRepos(root = ROOT) {
  const DATA = path.join(root, 'data');
  const files = await fs.readdir(DATA);
  const dataFiles = sortDataFiles(files);
  const checksFile = 'skill-repos.availability.json';
  const checks = files.includes(checksFile)
    ? availabilityChecks(JSON.parse(await fs.readFile(path.join(DATA, checksFile), 'utf8')))
    : new Map();
  if (!dataFiles.includes('skill-repos.jsonl')) throw new Error('缺少 data/skill-repos.jsonl');

  const repos = [];
  const seen = new Map();
  const identities = new Map();
  for (const fileName of dataFiles) {
    const filePath = path.join(DATA, fileName);
    const raw = await fs.readFile(filePath, 'utf8');
    for (const [index, line] of raw.split(/\r?\n/).entries()) {
      const lineNo = index + 1;
      const text = line.trim();
      if (!text || text.startsWith('#')) continue;

      let obj;
      try {
        obj = JSON.parse(text);
      } catch {
        throw new Error(`${fileName}:${lineNo}: 非法 JSON`);
      }

      for (const field of SKILL_REPO_FIELDS) {
        if (obj[field] === undefined || obj[field] === null || (typeof obj[field] === 'string' && !obj[field].trim()))
          throw new Error(`${fileName}:${lineNo}: 缺少字段 "${field}"`);
      }
      if (typeof obj.full_name !== 'string' || !obj.full_name.includes('/'))
        throw new Error(`${fileName}:${lineNo}: full_name 须为 owner/repo 字符串`);
      if (obj.previous_names !== undefined && (!Array.isArray(obj.previous_names) || !obj.previous_names.every(isRepositoryName)))
        throw new Error(`${fileName}:${lineNo}: previous_names 须为合法 owner/repo 字符串数组`);
      if (typeof obj.html_url !== 'string' || !/^https?:\/\/[^\s]+$/i.test(obj.html_url))
        throw new Error(`${fileName}:${lineNo}: html_url 须为有效 HTTP(S) URL`);
      if (typeof obj.summary !== 'string' || !obj.summary.trim())
        throw new Error(`${fileName}:${lineNo}: summary 须为非空字符串`);
      if (!SKILL_REPO_SECTIONS.has(obj.section))
        throw new Error(`${fileName}:${lineNo}: 未知 section "${obj.section}"`);
      if (!SKILL_REPO_STATUSES.has(obj.status))
        throw new Error(`${fileName}:${lineNo}: 未知 status "${obj.status}"`);
      if (typeof obj.stars !== 'number' || !Number.isFinite(obj.stars))
        throw new Error(`${fileName}:${lineNo}: stars 须为数字`);

      const key = String(obj.full_name).toLowerCase();
      if (seen.has(key)) {
        const previous = seen.get(key);
        throw new Error(`${fileName}:${lineNo}: 重复 full_name "${obj.full_name}"（已在 ${previous.file}:${previous.line} 出现）`);
      }
      seen.set(key, { file: fileName, line: lineNo });
      if (Object.hasOwn(obj, 'availability')) throw new Error(`${obj.full_name}: availability is reserved for independent checks`);
      const check = checks.get(obj.full_name);
      if (check) {
        checks.delete(obj.full_name);
        if ([obj.repository_id, obj.upstream_snapshot?.repository_id].some(id => id != null && id !== check.repository_id))
          throw new Error(`${obj.full_name}: repository_id 与复核身份不符`);
        if (check.checked_at >= (obj.upstream_snapshot?.checked_at || '') && check.checked_at >= (obj.current_review?.reviewed_at || '')) {
          obj.availability = check;
          obj.repository_id = check.repository_id;
        }
      }
      if (obj.repository_id !== undefined && obj.repository_id !== null) {
        if (!Number.isSafeInteger(obj.repository_id) || obj.repository_id <= 0)
          throw new Error(`${fileName}:${lineNo}: repository_id 须为正安全整数`);
        if (identities.has(obj.repository_id)) {
          const previous = identities.get(obj.repository_id);
          throw new Error(`${fileName}:${lineNo}: 重复 repository_id ${obj.repository_id}（${obj.full_name} 与 ${previous.name}，已在 ${previous.file}:${previous.line} 出现）`);
        }
        identities.set(obj.repository_id, { file: fileName, line: lineNo, name: obj.full_name });
      }
      repos.push(repositoryView(obj));
    }
  }
  if (checks.size) throw new Error(`Unknown repository in availability checks: ${checks.keys().next().value}`);
  return repos;
}

// Explicit maintenance command. Normal builds and installed CLI reads never
// rewrite this secondary index, whose source of truth is the versioned shards.
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const mode = process.argv[2];
  if (!['--check', '--write'].includes(mode)) throw new Error('Usage: node scripts/load-skill-repos.mjs --check|--write');
  const repos = await loadSkillRepos();
  const renamed = repos.filter(repo => repo.previous_names?.length);
  const names = new Set(repos.map(row => row.full_name.toLowerCase()));
  const aliases = renamed.map(({ repository_id, full_name, previous_names }) => {
    if (!repository_id) throw new Error(`${full_name}: missing repository ID for alias`);
    for (const name of previous_names) {
      if (names.has(name.toLowerCase())) throw new Error(`Duplicate name or alias: ${name}`);
      names.add(name.toLowerCase());
    }
    return { repository_id, canonical_name: full_name, previous_names };
  });
  const table = {
    schema_version: 1,
    checked_at: renamed.map(repo => repo.identity_checked_at).filter(Boolean).sort().at(-1) ?? null,
    identity_basis: 'GitHub repository ID. checked_at is the latest identity check among alias-bearing rows. See individual shards for per-row dates.',
    aliases,
  };
  const file = path.join(ROOT, 'data/skill-repos.identity-aliases.json');
  const raw = JSON.stringify(table, null, 2) + '\n';
  if (mode === '--write') await fs.writeFile(file, raw);
  else if (await fs.readFile(file, 'utf8') !== raw) throw new Error('Stale alias table. Run node scripts/load-skill-repos.mjs --write');
  console.log(`Aliases: ${aliases.length} repository IDs, ${names.size - repos.length} previous names`);
}
