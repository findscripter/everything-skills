#!/usr/bin/env node
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { realpathSync } from 'node:fs';
import { API_BASE, createClient, normalizeApiBase, quoteShellArgument } from '../client/skills-client.mjs';

export const DEFAULT_API = API_BASE;
export const apiBase = normalizeApiBase;
const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const OPTIONS = new Set(['api-base', 'limit', 'offset', 'vol', 'tag']);
const help = `Everything Skills online client (Node.js 22+)
  everything-skills search <task> [--limit N] [--vol V] [--tag T] [--json]
  everything-skills show <skill-id> [--json]
  everything-skills bundle <skill-id> <skill-id> ...
  everything-skills compose <task-or-workflow> [--limit N] [--json]
  everything-skills repo <query> [--limit N] [--json]
  --api-base <HTTPS URL>   Override the public API (HTTP is allowed for localhost tests).

GitHub Pages serves static JSON. Search/composition runs in this small client.
It reads metadata, then fetches only selected skill bodies at a fixed Git commit.
No skill installation, repository checkout, persistent catalog cache or execution.
Resources are listed with individual JSON URLs; read only the files you need.
`;

function parse(argv) {
  const args = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const item = argv[i];
    if (item === '--') { args._.push(...argv.slice(i + 1)); break; }
    if (!item.startsWith('-')) { args._.push(item); continue; }
    if (item === '--json' || item === '--help' || item === '-h') {
      const key = item === '--json' ? 'json' : 'help';
      if (args[key]) throw new Error(`Duplicate option: ${item}`);
      args[key] = true;
      continue;
    }
    const match = /^--([a-z-]+)(?:=(.*))?$/.exec(item);
    if (!match || !OPTIONS.has(match[1])) throw new Error(`Unknown option: ${item}`);
    const key = match[1];
    if (Object.hasOwn(args, key)) throw new Error(`Duplicate option: --${key}`);
    const value = match[2] ?? argv[++i];
    if (!value || value.startsWith('--')) throw new Error(`Missing value: --${key}`);
    args[key] = value;
  }
  return args;
}

export async function mainRemote(argv = process.argv.slice(2), { remoteEntry = false } = {}) {
  const args = parse(argv);
  const [command, ...values] = args._;
  if (!command || command === 'help' || args.help) { process.stdout.write(help); return 0; }
  if (!['search', 'show', 'bundle', 'compose', 'repo'].includes(command)) throw new Error(`Unknown command: ${command}`);
  const allowed = new Set(['api-base', 'json', 'help', '_']);
  if (['search', 'repo'].includes(command)) { allowed.add('limit'); allowed.add('offset'); }
  if (command === 'search') { allowed.add('vol'); allowed.add('tag'); }
  if (command === 'compose') allowed.add('limit');
  for (const key of Object.keys(args)) if (!allowed.has(key)) throw new Error(`--${key} is not valid for ${command}.`);
  if (!values.length) throw new Error(`${command} needs a query or skill ID.`);
  const base = apiBase(args['api-base'] || process.env.EVERYTHING_SKILLS_API_URL || DEFAULT_API);
  const client = createClient({ baseUrl: base });
  const options = {};
  for (const key of ['limit', 'offset']) if (args[key] !== undefined) {
    if (!/^(?:0|[1-9]\d*)$/.test(args[key])) throw new Error(`--${key} must be an integer.`);
    options[key] = Number(args[key]);
  }
  for (const key of ['vol', 'tag']) if (args[key] !== undefined) options[key] = args[key];
  let response;
  if (command === 'show') {
    if (values.length !== 1 || !ID.test(values[0])) throw new Error('show needs one exact skill ID.');
    response = await client.getSkill(values[0]);
  } else if (command === 'bundle') {
    const ids = values.flatMap(value => value.split(','));
    if (!ids.length || ids.length > 10 || ids.some(id => !ID.test(id)) || new Set(ids).size !== ids.length)
      throw new Error('bundle needs 1–10 distinct skill IDs.');
    response = await client.bundle(ids);
  } else {
    const query = values.join(' ').trim();
    if (!query || query.length > 256) throw new Error('Query must contain 1–256 characters.');
    response = await client[command === 'repo' ? 'repositories' : command](query, options);
  }
  if (args.json || command === 'bundle') console.log(JSON.stringify(response));
  else if (command === 'show') {
    if (typeof response.data?.content !== 'string') throw new Error('API skill response has no content.');
    process.stdout.write(response.data.content + (response.data.content.endsWith('\n') ? '' : '\n'));
  } else if (command === 'compose') {
    const plan = response.data;
    if (plan.kind === 'workflow') {
      console.log(`${plan.recipe.id}\t${plan.recipe.title}`);
      for (const [i, step] of plan.steps.entries()) console.log(`${i + 1}. ${step.skill.name}\n   Inputs: ${step.inputs.join('; ')}\n   Outputs: ${step.outputs.join('; ')}\n   Check: ${step.check}`);
    } else {
      console.log(`Main: ${plan.main.name}`);
      console.log(`Prerequisites: ${plan.prerequisites.map(row => row.name).join(', ') || 'none'}`);
      console.log(`Combinations: ${plan.combinations.map(row => row.name).join(', ') || 'none'}`);
    }
    if (plan.bundle_url) console.log(`Read workflow skills: ${new URL(plan.bundle_url, base).href}`);
    else for (const batch of plan.bundle_batches) console.log(`Read selected skills: everything-skills${remoteEntry ? ' --remote' : ''} --api-base ${quoteShellArgument(base, process.platform === 'win32' ? 'powershell' : 'posix')} bundle ${batch.join(' ')}`);
    console.log('Plan only. Read skill requirements before using them in your agent.');
  } else {
    if (!Array.isArray(response.data)) throw new Error('API search response is not a list.');
    for (const row of response.data) console.log(`${row.name || row.full_name}\t${row.title || row.summary || ''}${row.recommendation ? `\t#${row.recommendation.rank}: ${row.recommendation.reason}` : ''}`);
    if (!response.data.length) console.log('No matches.');
  }
  return 0;
}

function invokedDirectly() {
  // npm exposes POSIX executables through symlinks; argv keeps the link while ESM resolves its target.
  try { return Boolean(process.argv[1]) && realpathSync(path.resolve(process.argv[1])) === realpathSync(fileURLToPath(import.meta.url)); }
  catch { return false; }
}

if (invokedDirectly()) {
  try { process.exitCode = await mainRemote(); }
  catch (error) { console.error(`Error: ${error.message.replace(/[\x00-\x1f\x7f]/g, ' ')}`); process.exitCode = 1; }
}
