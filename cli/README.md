# Everything Skills online CLI

Node.js 22+, no dependencies. GitHub Pages serves static JSON; this small
client searches metadata and retrieves only selected skill instructions or a composition plan. The CLI writes to stdout; it does not install
skills, clone a repository, execute helpers or persist a catalog.

```sh
npx --yes --package=https://findscripter.github.io/everything-skills/everything-skills-remote-0.1.5.tgz everything-skills search "做PPT" --json
```

`npx` caches this small client package, not the skill library. For environments
that already have the client, use:

```sh
everything-skills show api-design-reviewer
everything-skills bundle api-design-reviewer api-security-best-practices
everything-skills compose api-review --json
everything-skills repo "geospatial" --json
```

The package also exports the browser-compatible `createClient` SDK.

Override the static API base with `--api-base https://example.com/api/v1` or
`EVERYTHING_SKILLS_API_URL`. HTTP is allowed only for localhost development.
JSON output preserves the API `{data, meta}` envelope, including its revision.
Resources are listed with their individual URLs. They are not executed or
silently retrieved as dependencies. Source, license and runtime restrictions
remain attached to each skill. External repositories return metadata and links.

The client and shared query code retain the repository’s CC-BY-4.0 license. Skill and resource licenses are separate.
