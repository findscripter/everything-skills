# GitHub-hosted skill API, SDK and CLI

Everything is built by GitHub Actions and served by GitHub Pages or immutable
files in this GitHub repository. There is no external server, database, account,
API key or hosted skill execution.

Base: `https://findscripter.github.io/everything-skills/api/v1/`.
[Interactive catalog](https://findscripter.github.io/everything-skills/#online) ·
[Bilingual integration guide](https://findscripter.github.io/everything-skills/developers/) ·
[Static OpenAPI contract](https://findscripter.github.io/everything-skills/api/v1/openapi.json).

## Static HTTP resources

GitHub Pages does not execute search query parameters. The HTTP API serves real
JSON files; task search and arbitrary combinations run in the small SDK/CLI.

| GET path, relative to the base | Contents |
| --- | --- |
| `manifest.json` | Published revision, source commit, counts and resource links |
| `index.json` | Skill metadata, rankings, graph and workflow recipes; no skill bodies |
| `skills/{id}.json` | One skill's content, hash, source licenses and resource metadata |
| `skills/{id}.md` | Original Markdown |
| `skills/{id}/files/{resource-path}.json` | One resource with base64 bytes, hash and license |
| `workflows/{workflow-id}.json` | One defined ordered plan with inputs, outputs and checks |
| `bundles/{workflow-id}.json` | The selected bodies for that defined workflow |
| `repositories.json` | External repository metadata and stable IDs, not their bodies |
| `notices.json` | Library license and notice |
| `client.mjs` | Browser-compatible JavaScript SDK |
| `openapi.json` | OpenAPI description of these static files |

```sh
curl --fail 'https://findscripter.github.io/everything-skills/api/v1/skills/api-design-reviewer.json'
curl --fail 'https://findscripter.github.io/everything-skills/api/v1/bundles/api-review.json'
```

JSON uses `{data, meta}`; `meta` identifies the revision and source commit.
Unknown paths return GitHub's normal 404. There are no dynamic `/search?q=...`
or `/bundles?ids=...` server routes. Use the SDK or CLI for those computations.
Resources use JSON containers so a browser does not execute an HTML, SVG or
script helper merely by opening its API URL.

## Lightweight CLI

Node.js 22+:

```sh
npx --yes --package=https://findscripter.github.io/everything-skills/everything-skills-remote-0.1.1.tgz everything-skills search "做PPT" --json
npx --yes --package=https://findscripter.github.io/everything-skills/everything-skills-remote-0.1.1.tgz everything-skills bundle api-design-reviewer api-security-best-practices
```

The tarball contains only the client, shared query code, package metadata and
license/docs. `npx` caches that small program, not the library. It reads metadata
into memory, fetches only requested skill bodies and writes results to stdout.
There is no repository clone, skill installation, persistent catalog cache or
script execution. Existing repository/system CLI users can add `--remote`;
local behavior remains the default.

```sh
node bin/everything-skills.mjs compose api-review --remote --json
node bin/everything-skills.mjs show api-design-reviewer --remote
```

## JavaScript SDK

In a browser ES module:

```js
import { createClient } from 'https://findscripter.github.io/everything-skills/api/v1/client.mjs';
const client = createClient();
const found = await client.search('做PPT', { limit: 3 });
const selected = await client.bundle(['api-design-reviewer', 'api-security-best-practices']);
const plan = await client.compose('api-review');
console.log(found.data, selected.data, plan.data);
```

Node projects can install the same small tarball and import `createClient` from
`@findscripter/everything-skills-remote`. Available methods are `search`,
`getSkill`, `bundle`, `compose`, `repositories` and `getResource`. All return the
`{data, meta}` envelope. Override `baseUrl` for a local static preview; no server
implementation is required. The CLI equivalent is `--api-base`.

Search/composition shares the local CLI's exact-ID priority and task rankings.
Defined workflows preserve their explicit handoffs; graph combinations remain
unordered suggestions. They do not prove tool availability or step compatibility.
A selection is limited to ten IDs; fetch only the resources you need afterwards.

## Versions and validation

A bundle takes its metadata from one index and retrieves bodies from that
index's fixed Git commit on `raw.githubusercontent.com`. Each body is checked
against its SHA-256. This avoids mixing old metadata with new instructions while
Pages is deploying. Development builds without a clean source commit use local
static files and reject mismatched revisions rather than silently mixing them.

The SDK uses a 30-second default request deadline (configurable up to 60 seconds).
It bounds queries, pages and body/resource sizes, rejects
HTML pretending to be JSON, validates file hashes and limits source URLs to
this repository or the selected static base. It never follows arbitrary upstream
URLs from an external repository entry. Metadata may be cached only in memory
for a client instance; create a new client to refresh to the newest index.

`buildApiSnapshot` verifies active entries against provenance paths/hashes and
standard YAML declarations. Internal/archived entries are excluded. Resource
bytes come only from the verified resource manifest and explicitly named tracked
license/resource-note files. Symlinks, path escapes, nested checkouts and required
untracked data fail closed. Static publication uses an owned output directory
and managed-file tracking so removed skills do not remain in later local builds.

Source and resource licenses retain their individual terms and attribution.
Comparison snapshots do not become historical origin claims. API availability
does not certify a skill's runtime, scientific results, privacy or fitness for a
task; read its dependencies and limitations before applying it in an agent.

## Build and publish

```sh
npm ci --ignore-scripts
npm run build:api
npm run build:site
```

The static API is generated under `_site/api/v1/`. The full site build also
includes the SDK modules, small CLI tarball and integration guide. The existing
Pages workflow tests and publishes the resulting site on main updates; daily
catalog additions reach these files through that same workflow. No SSH keys,
external host, polling timer, service daemon or additional secret is needed.
GitHub's normal caching, availability and platform limits apply.

中文版：这是纯 GitHub 的静态技能接口。HTTP 可直接读取单项技能、资源与已定义组合；
任意任务检索、自选多个技能和关系组合由网页、轻量 CLI 或 SDK 在客户端完成。
客户端只读取元数据与所选正文，不需要下载整个技能仓库，也不会在云端执行工具。

Published older client tarball URLs are preserved with checksum-verified bytes.
