import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { createHash } from 'node:crypto';

const run = promisify(execFile);
const version = text => createHash('sha256').update(text).digest('hex').slice(0, 12);
const attribution = '// Everything Skills contributors — CC-BY-4.0. https://github.com/findscripter/everything-skills/blob/main/LICENSE\n';

export async function buildBrowserClient(root, output) {
  await fs.mkdir(output, { recursive: true });
  const ranking = attribution + await fs.readFile(path.join(root, 'scripts/skill-ranking.mjs'), 'utf8');
  const query = attribution + (await fs.readFile(path.join(root, 'scripts/skill-query.mjs'), 'utf8'))
    .replace("'./skill-ranking.mjs'", `'./skill-ranking.mjs?v=${version(ranking)}'`);
  const client = attribution + (await fs.readFile(path.join(root, 'client/skills-client.mjs'), 'utf8'))
    .replace("'../scripts/skill-query.mjs'", `'./skill-query.mjs?v=${version(query)}'`);
  for (const [filename, source] of [['skill-ranking.mjs', ranking], ['skill-query.mjs', query], ['client.mjs', client]])
    await fs.writeFile(path.join(output, filename), source);
  return version(client);
}

export async function buildRemoteCli(root, output) {
  const sourceRoot = path.join(root, 'cli');
  const manifest = JSON.parse(await fs.readFile(path.join(sourceRoot, 'package.json'), 'utf8'));
  const temporary = await fs.mkdtemp(path.join(os.tmpdir(), 'everything-skills-cli-pack-'));
  try {
    const packageRoot = path.join(temporary, 'package');
    await fs.mkdir(packageRoot);
    for (const name of ['package.json', 'README.md', 'LICENSE']) await fs.copyFile(path.join(sourceRoot, name), path.join(packageRoot, name));
    const entry = (await fs.readFile(path.join(sourceRoot, 'everything-skills.mjs'), 'utf8'))
      .replace("'../client/skills-client.mjs'", "'./client.mjs'");
    const client = (await fs.readFile(path.join(root, 'client/skills-client.mjs'), 'utf8'))
      .replace("'../scripts/skill-query.mjs'", "'./skill-query.mjs'");
    await fs.writeFile(path.join(packageRoot, 'everything-skills.mjs'), entry);
    await fs.writeFile(path.join(packageRoot, 'client.mjs'), client);
    for (const name of ['skill-query.mjs', 'skill-ranking.mjs']) await fs.copyFile(path.join(root, 'scripts', name), path.join(packageRoot, name));
    const args = ['pack', '--ignore-scripts', '--json', '--pack-destination', temporary];
    let command = 'npm';
    if (process.platform === 'win32') {
      const npm = process.env.npm_execpath || path.join(path.dirname(process.execPath), 'node_modules/npm/bin/npm-cli.js');
      await fs.access(npm);
      command = process.execPath;
      args.unshift(npm);
    }
    const { stdout } = await run(command, args, { cwd: packageRoot, timeout: 60000, maxBuffer: 1024 * 1024 });
    const [packed] = JSON.parse(stdout);
    const expected = new Set(['package.json', 'everything-skills.mjs', 'client.mjs', 'skill-query.mjs', 'skill-ranking.mjs', 'README.md', 'LICENSE']);
    if (!packed || packed.size > 64 * 1024 || packed.files.length !== expected.size || packed.files.some(file => !expected.has(file.path)))
      throw new Error('Remote client package must contain only the seven small client files.');
    if (path.basename(packed.filename) !== packed.filename) throw new Error('Invalid npm package filename');
    const filename = `everything-skills-remote-${manifest.version}.tgz`;
    await fs.copyFile(path.join(temporary, packed.filename), path.join(output, filename));
    // Keep already published client URLs immutable when the default client advances.
    const history = JSON.parse(await fs.readFile(path.join(sourceRoot, 'releases/manifest.json'), 'utf8'));
    const versions = new Set([manifest.version]);
    for (const release of history.releases) {
      if (!/^\d+\.\d+\.\d+$/.test(release.version) || versions.has(release.version) ||
          release.filename !== `everything-skills-remote-${release.version}.tgz` || !/^[a-f0-9]{64}$/.test(release.sha256))
        throw new Error('Invalid archived client release.');
      versions.add(release.version);
      const source = path.join(sourceRoot, 'releases', release.filename);
      const stat = await fs.lstat(source);
      if (!stat.isFile() || stat.size > 64 * 1024) throw new Error('Archived client must be a small regular file.');
      const bytes = await fs.readFile(source);
      if (createHash('sha256').update(bytes).digest('hex') !== release.sha256) throw new Error('Archived client checksum mismatch.');
      await fs.writeFile(path.join(output, release.filename), bytes);
    }
    return { filename, bytes: packed.size, integrity: packed.integrity };
  } finally {
    const absolute = await fs.realpath(temporary);
    const parent = await fs.realpath(os.tmpdir());
    if (path.dirname(absolute) !== parent || !path.basename(absolute).startsWith('everything-skills-cli-pack-')) throw new Error('Unexpected temporary package directory');
    await fs.rm(absolute, { recursive: true });
  }
}
