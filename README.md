# Everything Skills

**English** · [简体中文](https://github.com/findscripter/everything-skills/blob/zh/README.md)

<!-- BEGIN GENERATED:brand -->
<p align="center">
  <a href="INDEX/catalog.md"><picture><source media="(prefers-reduced-motion: reduce) and (max-width: 600px)" srcset="assets/brand/hero-mobile-static.svg" /><source media="(prefers-reduced-motion: reduce)" srcset="assets/brand/hero-static.svg" /><source media="(max-width: 600px)" srcset="assets/brand/hero-mobile.svg" /><img src="assets/brand/hero.svg" alt="Everything Skills — a connected atlas of Agent Skills" width="1200" /></picture></a>
</p>

<p align="center"><strong>Combine focused skills for a task. Inspect the inputs, deliverables and checks.</strong></p>

<p align="center">
  <a href="INDEX/catalog.md">Skill catalog</a> · <a href="INDEX/graph.md">Knowledge graph</a> · <a href="INDEX/skill-repos.md">Skill repositories</a> · <a href="CONTRIBUTING.md">Contributing</a>
</p>

<details>
<summary>Library coverage</summary>

<p align="center">
  <picture><source media="(max-width: 600px)" srcset="assets/brand/stats-mobile.svg" /><img src="assets/brand/stats.svg" alt="1115 skills · 11 volumes · 6797 relation edges · 7884 indexed entries" width="1200" /></picture>
</p>
</details>
<!-- END GENERATED:brand -->

Start with a deliverable you can inspect: a diagnosis, a reviewed patch, or a checked report. Use focused agent skills, with inputs, evidence and limits visible.

**[Search skills online](https://findscripter.github.io/everything-skills/)** · **[API / CLI / SDK](docs/online-api.md)** · **[Try a worked example](examples/README.md)** · [Full catalog](INDEX/catalog.md) · [Relationships](INDEX/graph.md)

Use the library directly from GitHub: search by task, retrieve only the skills you select, and get composition plans through the website, CLI or JavaScript SDK. No repository clone or external server is required.

## Start with a real result

**An empty Nix skill package: 0 → 1,116 exported paths.** The same fixed source was replayed before and after an existing source-rule override. Real Nix evaluation passed, and one representative package built with byte-identical instructions. The total includes **1,094 active entries, 21 archived and one template**.

[![Real distribution repair and its verification scope](assets/demos/nix-discovery-result.svg)](examples/nix-discovery/README.md)

**[Inspect inputs, patch and checks](examples/nix-discovery/README.md)** · [Proposed upstream fix](https://github.com/sudosubin/agents.nix/pull/137800) · [Share your task result](https://github.com/findscripter/everything-skills/issues/new?template=workflow-result.yml)

Use `systematic-debugger` → `code-reviewer`: reproduce and verify a repair, then statically review the exact patch. This is a real maintainer case with disclosed skill-use timing, not an external-user study or a model-success benchmark. Check the linked proposal for current upstream status.

```sh
node bin/everything-skills.mjs compose skill-distribution-audit --json
```

The command returns a plan. Give your agent the repository, failure and allowed test scope. The [case guide](examples/nix-discovery/README.md) includes the prompt, actual scanner replay and offline evidence check.

<details>
<summary>Watch the actual result page: evidence, replay scope and skill search</summary>

![Captured result page, evidence links, replay limits and skill search](assets/demos/nix-discovery-walkthrough.gif)

[Recording scope](assets/demos/README.md) · This page walkthrough does not show the scanner or Nix running.

</details>

<details>
<summary>Watch the 33-second catalog walkthrough</summary>

![Actual catalog search, filters, and volume installation instructions](assets/demos/catalog-walkthrough.gif)

[Sharper video and recording scope](assets/demos/README.md)

</details>

## 1. Explore other task combinations

| Your task | Start with | Then add |
| --- | --- | --- |
| Take over a codebase | [codebase-onboarding-doc](07-productivity/codebase-onboarding-doc/SKILL.md) | [monorepo-navigator](02-engineering/monorepo-navigator/SKILL.md) |
| Explain a paper and organize references | [academic-paper-explainer](09-verticals/academic-paper-explainer/SKILL.md) | [citation-management](01-documents/citation-management/SKILL.md) |
| Review and test a REST API | [api-design-reviewer](02-engineering/api-design-reviewer/SKILL.md) | [api-test-suite-builder](02-engineering/api-test-suite-builder/SKILL.md) |
| Audit web accessibility | [accessibility-wcag-audit](02-engineering/accessibility-wcag-audit/SKILL.md) | [wcag-22-audit-patterns](02-engineering/wcag-22-audit-patterns/SKILL.md) |

Open the skill's `SKILL.md` for its scope, inputs, and required tools. [Worked examples](examples/README.md) include prompts, expected outputs, and verification steps. Follow `requires`, `related`, and `combines_with` for more options.

## 2. Use online or install for your agent

### Read skills on demand from GitHub

[Select skills in the browser](https://findscripter.github.io/everything-skills/#online), or use the lightweight CLI with **Node.js 22+ and npm**:

```sh
npx --yes --package=https://findscripter.github.io/everything-skills/everything-skills-remote-0.1.6.tgz everything-skills search "review a REST API" --json
npx --yes --package=https://findscripter.github.io/everything-skills/everything-skills-remote-0.1.6.tgz everything-skills bundle api-design-reviewer api-security-best-practices
```

Search returns metadata and matching skill IDs. `bundle` retrieves the selected instructions (up to 10 skills) as JSON on stdout; use `show <id>` for one body or `compose api-review --json` for a plan. `npx` caches only the small client. Your agent reads the instructions, checks their requirements and runs the task in its own environment.

For direct HTTP access, read a [single skill](https://findscripter.github.io/everything-skills/api/v1/skills/api-design-reviewer.json) or a [predefined workflow bundle](https://findscripter.github.io/everything-skills/api/v1/bundles/api-review.json). GitHub Actions builds these static files and Pages serves them. Task search and custom combinations run in the SDK/CLI; Pages does not process search query parameters. External repository entries expose metadata and source links only.

[Full API / CLI / SDK reference](docs/online-api.md) · [Interactive integration guide](https://findscripter.github.io/everything-skills/developers/) · [Published manifest](https://findscripter.github.io/everything-skills/api/v1/manifest.json)

### Claude Code

Run these commands inside Claude Code to add the marketplace and install the engineering volume:

```text
/plugin marketplace add findscripter/everything-skills
/plugin install 02-engineering@everything-skills
```

Then supply your OpenAPI file or API specification and start with:

> Use the api-design-reviewer skill to review this REST API. Read its prerequisites first, ask for missing inputs, and report compatibility issues with evidence and suggested fixes.

Each volume below is a separate plugin; install several when your task needs them.

### Install the debugging/review pair for Codex

With Node.js **22.20.0 or later**, run this from the project where you want the skill available:

```sh
npx skills@1.7.4 add findscripter/everything-skills --skill systematic-debugger --agent codex --copy
npx skills@1.7.4 add findscripter/everything-skills --skill code-reviewer --agent codex --copy
```

These commands install the two selected skills at project scope. Read their runtime prerequisites before using them for a task. To discover the default public set without installing, use a separate command:

```sh
npx skills@1.7.4 add findscripter/everything-skills --list
```

Claude Code's volume plugins and the skills CLI's individual-skill installation are separate options.

### Local search with Node.js 22 or later

With Git, Node.js **>=22**, and npm available, run:

```sh
git clone https://github.com/findscripter/everything-skills.git
cd everything-skills
node --version
npm run skill -- search "API review"
npm run skill -- why api-design-reviewer
```

The CLI has no third-party dependencies, so no `npm install` is needed. It searches the checked-in indexes; `why` shows related skills. Open a returned `SKILL.md`, then ask your agent to follow it for your task. Codex, Cursor, and Gemini CLI can use [AGENTS.md](AGENTS.md), [CLAUDE.md](CLAUDE.md), and [GEMINI.md](GEMINI.md) as repository navigation guides.

Browse the library's [same-task recommendations](INDEX/task-rankings.md), with first choices, alternatives and reasons. Try `search "优化Dockerfile" --json`, `search "编写ADR" --json` or `search "做PPT" --json`. The coverage ledger distinguishes independent tasks from full-body comparisons; these are static scope recommendations, with exact skill IDs first and lexical scores separate.

### System entry and composition plans

The entry `bin/everything-skills.mjs` locates its own catalog, including when called from another project directory:

```sh
node bin/everything-skills.mjs compose api-review --json
node bin/everything-skills.mjs show api-design-reviewer --json
```

`compose` returns an ordered, documented example recipe or unordered combination suggestions; it executes nothing. `show` returns the skill body, absolute path and resource directory. The [catalog navigation skill](00-meta/everything-skills-catalog/SKILL.md) explains staged use. See [Arch/Omarchy integration](docs/omarchy.md) for the optional system package, client setup, dependencies and limits; the package is not yet in Omarchy's repositories.

## 3. Explore by domain

| Volume | Tasks |
| --- | --- |
| [00-meta](00-meta/README.md) | Research, planning, reasoning, agent workflows |
| [01-documents](01-documents/README.md) | Documents, spreadsheets, presentations, writing |
| [02-engineering](02-engineering/README.md) | Development, architecture, testing, delivery |
| [03-data](03-data/README.md) | Analysis, databases, data engineering |
| [04-ai](04-ai/README.md) | Models, RAG, agents, evaluation |
| [05-business](05-business/README.md) | Marketing, product, operations, growth |
| [06-creative](06-creative/README.md) | Design, images, audiovisual work |
| [07-productivity](07-productivity/README.md) | Communication, projects, personal workflows |
| [08-security](08-security/README.md) | Defensive audits, risk, compliance |
| [09-verticals](09-verticals/README.md) | Science, healthcare, legal, specialist workflows |
| [10-platform](10-platform/README.md) | Cloud, CLIs, connectors, automation |

## What is included

Volume plugins offer **1094 current skills**. The catalog also retains **21 archived entries** for source history and migration, making **1115 bundled skill folders** in total. Their bodies retain their native language.

**7884 external repository entries** provide discovery metadata for upstream projects. Their skill bodies are not included in the volume plugins. Daily repository collection expands this directory; bundled skill additions and revisions follow a separate curation workflow.

The [catalog](INDEX/catalog.md), [tags](INDEX/tags.md), [graph](INDEX/graph.md), [search.json](INDEX/search.json), and [quality.json](INDEX/quality.json) are generated navigation and evidence views. Review status, freshness, licenses, and runtime dependencies are separate facets; `unknown` or `unreviewed` is not a verification claim. Read the selected skill's prerequisites and [source/license record](INDEX/sources.md) before running it.

## Contribute and follow updates

Missing a useful skill or found a broken workflow? [Open an issue](https://github.com/findscripter/everything-skills/issues/new) or follow [CONTRIBUTING.md](CONTRIBUTING.md). If this collection helps you, star it to find it again and [watch releases](https://github.com/findscripter/everything-skills/releases) for curated updates.

[Architecture](ARCHITECTURE.md) · [Language policy](LANGUAGE.md) · [Maintenance SOP](sop.md) · [Security](SECURITY.md) · [Sources](INDEX/sources.md) · [License](LICENSE) · [Notice](NOTICE)

---

<!-- BEGIN GENERATED:skill-repos -->
## Skill repos directory

Browse **7884** indexed entries for external GitHub skill libraries, marketplaces, and curated lists. Their skill bodies are not bundled here.

Open a category below for the complete tables, including summaries, licenses, recorded stars, and review status. [Full repository index](INDEX/skill-repos.md).

| Category | Indexed entries |
| --- | ---: |
| [Official](INDEX/skill-repos.md#1-official) | 956 |
| [Collections](INDEX/skill-repos.md#2-collections) | 1222 |
| [Domain skills](INDEX/skill-repos.md#3-vertical) | 3946 |
| [Installers / registries / infrastructure](INDEX/skill-repos.md#4-infra) | 1435 |
| [Other skill libraries](INDEX/skill-repos.md#5-other) | 126 |
| [Names without skill / agent](INDEX/skill-repos.md#6-unnamed-repo-name-lacks-skill--agent) | 199 |

Recorded upstream status: 5 upstream archived · 3 upstream accessible, historical source only · 16 unavailable; history preserved · 1 upstream archived, historical source only.
<!-- END GENERATED:skill-repos -->
