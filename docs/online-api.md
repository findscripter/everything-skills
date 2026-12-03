# GitHub-hosted skill API, SDK and CLI

**English** · [简体中文](online-api.zh.md)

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

Data JSON uses `{data, meta}`; `meta` identifies the revision and source commit.
The OpenAPI document follows the OpenAPI structure. On Windows PowerShell, use
`curl.exe` if `curl` resolves to the older PowerShell alias.
Unknown paths return GitHub's normal 404. There are no dynamic `/search?q=...`
or `/bundles?ids=...` server routes. Use the SDK or CLI for those computations.
Resources use JSON containers so a browser does not execute an HTML, SVG or
script helper merely by opening its API URL.

## Lightweight CLI

Node.js 22+ and npm; run from any project directory:

```sh
npx --yes --package=https://findscripter.github.io/everything-skills/everything-skills-remote-0.1.5.tgz everything-skills search "做PPT" --json
npx --yes --package=https://findscripter.github.io/everything-skills/everything-skills-remote-0.1.5.tgz everything-skills show api-design-reviewer --json
npx --yes --package=https://findscripter.github.io/everything-skills/everything-skills-remote-0.1.5.tgz everything-skills bundle api-design-reviewer api-security-best-practices
npx --yes --package=https://findscripter.github.io/everything-skills/everything-skills-remote-0.1.5.tgz everything-skills compose api-review --json
```

Use `search` to select exact skill IDs, then `show` or `bundle` to read their
instructions. `compose` returns a plan; retrieve its selected skills separately
using `bundle` or the returned `bundle_url`. Hand the instructions and your own
task inputs to your agent, which checks dependencies before execution.

`search` supports `--vol`, `--tag`, `--limit` and `--offset` (up to 50 results per
page). `repo <query> --json` searches external repository metadata and source links.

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
`@findscripter/everything-skills-remote`:

```sh
npm install https://findscripter.github.io/everything-skills/everything-skills-remote-0.1.5.tgz
```

```js
import { createClient } from '@findscripter/everything-skills-remote';
const client = createClient();
const result = await client.getSkill('api-design-reviewer');
console.log(result.data.content);
```

Available methods are `search`,
`getSkill`, `bundle`, `compose`, `repositories` and `getResource`. All return the
`{data, meta}` envelope. Override `baseUrl` for a local static preview; no server
implementation is required. The CLI equivalent is `--api-base`.

CLI composition follow-ups retain the effective `--api-base`, including when it
came from `EVERYTHING_SKILLS_API_URL`. Website copy commands use the same API base
as the page. Generated shell arguments target PowerShell on Windows and POSIX
shells elsewhere; Windows Command Prompt (`cmd.exe`) is not the quoting target.
PowerShell copy commands use `curl.exe` to avoid its legacy `curl` alias.
Follow-ups from the repository/system entry also retain `--remote`. Continue
using the same launch prefix: if you started with `node bin/everything-skills.mjs`
or `npx --yes --package=… everything-skills`, use that prefix in place of the
displayed `everything-skills` name. The small standalone client does not accept
the repository-only `--remote` switch.

Search/composition shares the local CLI's exact-ID priority and task rankings.
Defined workflows preserve their explicit handoffs; graph combinations remain
unordered suggestions. They do not prove tool availability or step compatibility.
A selection is limited to ten IDs; fetch only the resources you need afterwards.
Composition plans retain every selected skill in `bundle_ids` and expose
`bundle_batches` of at most ten IDs. The CLI prints one valid `bundle` command
per batch. Separate CLI calls return their own `meta`; compare revisions before
combining their results and repeat all batches if they differ. In the SDK, read
each batch with the same client so the revision stays
pinned; a failed batch must not be treated as a complete plan:

```js
const plan = await client.compose('docs-architect', { limit: 50 });
const instructions = [];
for (const ids of plan.data.bundle_batches) {
  instructions.push(...(await client.bundle(ids)).data);
}
```

The online page shows a read button for each batch and a return link to the plan.


Inspect the skill's `resources` before choosing a declared relative path. For
example, read this reference document without running a helper:

```js
const detail = await client.getSkill('entity-research-dossier');
const path = 'references/conversation_hook_quality.md';
if (detail.data.resources.some(resource => resource.path === path)) {
  const resource = await client.getResource(detail.data.name, path);
  const bytes = Uint8Array.from(atob(resource.data.content), char => char.charCodeAt(0));
  console.log(new TextDecoder().decode(bytes));
}
```

`getResource` validates the path, size, hash and revision, returning base64 in
`data.content`. Handle binary files and scripts according to their declared use.
Browser imports require an HTTPS page with Fetch and Web Crypto available.

## Versions and validation

A bundle takes its metadata from one index and retrieves bodies from that
index's fixed Git commit on `raw.githubusercontent.com`. Each body is checked
against its SHA-256. This avoids mixing old metadata with new instructions while
Pages is deploying. If that raw-file request fails with a network error or times
out, the client makes one recovery request for the skill's Pages JSON. Recovery
must match the original index's revision, source commit and body hash; a newer
deployment is rejected. Hash failures, HTTP errors and caller cancellation do
not trigger recovery. Development builds without a clean source commit use local
static files and reject mismatched revisions rather than silently mixing them.

The SDK and lightweight CLI use a 60-second default deadline for each request.
SDK callers can choose a shorter deadline with `timeoutMs`; the maximum remains
60 seconds. A recovery request has its own deadline, so total bundle time can
exceed one request's deadline.
It bounds queries, pages and body/resource sizes, rejects
HTML pretending to be JSON, validates file hashes and limits source URLs to
this repository or the selected static base. It never follows arbitrary upstream
URLs from an external repository entry. Metadata may be cached only in memory
for a client instance; create a new client to refresh to the newest index.
If a read fails with `revision_mismatch` during deployment, create a new client
and repeat the entire group of reads. Each method accepts an optional `signal`
for cancellation. A network timeout is not an empty search result.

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

Published older client tarball URLs are preserved with checksum-verified bytes.
