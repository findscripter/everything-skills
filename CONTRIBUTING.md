# Contributing

Welcome — add or improve skills for **AI agent consumption**. The bar is always: *can an agent discover and execute this skill accurately?*

> **Chinese edition** of these docs lives on [`zh`](https://github.com/findscripter/everything-skills/tree/zh). Language policy: [LANGUAGE.md](LANGUAGE.md). Skills keep their native/original language.

## Choose a contribution

For **an external repository listing**, submit the canonical GitHub URL, numeric repository ID, public installation entry, a pinned example and its license scope. Check current names and aliases first. Follow the [directory review procedure](sop.md#4-日常扩围收集与无上限准入). Keep upstream skill bodies out of the directory. A restored link alone does not qualify a project for recommendation. When adding aliases, regenerate the alias table with `node scripts/load-skill-repos.mjs --write` and verify it with `--check`.

For **a bundled skill**, follow the steps below. For changes to an existing skill, start at the relevant step and repeat the evidence and validation steps.

## Add or change a bundled skill

1. **Place it**: pick the best `volume/class` in [TAXONOMY.md](TAXONOMY.md). When unsure, prefer the most searchable class — cross-domain links go in relation fields, not duplicate folders.
2. **Create the folder**: under the volume dir, `your-skill-name/` (ASCII kebab-case, unique). Copy [`_template/SKILL.md`](_template/SKILL.md).
3. **Frontmatter**: follow [SCHEMA.md](SCHEMA.md). Polish `description` — include phrasings / trigger words users might say.
4. **Body**: fixed sections (when to use / steps / examples / cautions / cross-refs); keep it executable and tight.
5. **Package references**. Remove the template's `metadata: {"internal": true}` for an active skill. Keep one YAML header. Bundle required files and their licenses in the skill directory and record them in [the resource manifest](data/skill-resources.json). Link to them using relative paths. For resources outside the package, use explicit URLs and describe any prerequisites.
6. **Refresh provenance and review the task** as described below. An active skill needs a review entry even if it has no alternatives.

### Validate from the repository root

Use Node.js 22+ and npm. The [full CI suite](.github/workflows/index.yml) also uses Python 3.12. Activate a Python 3.12 virtual environment before installing the test requirements.

```sh
npm ci --ignore-scripts
python -m pip install -r tests/prose-resources-requirements.txt
npm run provenance:refresh
```

For a new or edited skill, look up its `local_sha256` in [the provenance manifest](data/skill-provenance.json). Review the task and deliverable, then set the corresponding `sha256` in [the coverage ledger](data/skill-ranking-review.json). Record the real scope, reason and comparisons. A distinct task uses `decision: distinct`. A ranked task requires a full comparison and matching entries in [the ranking groups](data/skill-rankings.json). Follow [the review schema](SCHEMA.md#同类任务排名dataskill-rankingsjson). Refreshing a local hash does not verify the original upstream revision.

```sh
npm run check:provenance
npm run check:assets
npm run build
npm run check:distribution
```

Use `npm run build:zh` in place of `npm run build` for the Chinese branch. The build regenerates the marketplace and index before the distribution check. Inspect the diff and stage the intended `SKILL.md`, resources, provenance, review records and generated files before `npm test`. The API tests reject untracked distribution files. After committing, run `npm run check` or `npm run check:zh`.

The local search CLI requires no npm packages. Development checks use pinned YAML and Markdown tooling. Quote YAML scalars starting with `@` and descriptions containing `: `. Keep historical archives internal.

## PR checklist

- [ ] `name` matches folder, ASCII kebab-case, unique
- [ ] `description` is one line: when + what + triggers
- [ ] `domain` matches the volume
- [ ] Single responsibility
- [ ] Cross-refs point at real skills; at least one `related` / `requires` / `combines_with` (avoid orphans)
- [ ] Body is for agent execution, not encyclopedia padding
- [ ] Provenance, review coverage, resource links, generated files and tests pass for the target branch

## Maintain online access documentation

- Edit `data/readme-intro.en.md` and `.zh.md`, then generate the target language with `npm run build` or `npm run build:zh`. Root `AGENTS.md`, `CLAUDE.md` and `GEMINI.md` come from `scripts/build-index.mjs`.
- Keep [English](docs/online-api.md) and [Chinese](docs/online-api.zh.md) API examples aligned with `cli/everything-skills.mjs` and `client/skills-client.mjs`. Pages serves static files; search and custom combinations run in the client.
- Run `npm run build:site` to inspect `_site/api/v1/`, the SDK and CLI package. The Pages workflow publishes from `main`; `_site/` is generated and must not be committed.
- Preserve published CLI tarball URLs and bytes. `cli/README.md` is inside the release package: changing it requires a new package version and retaining the previous archive, just like a code change. General usage updates belong in `docs/online-api*.md`.
- After committing generated files, run the target language's `npm run check` or `npm run check:zh`. Use the checks relevant to the changed behavior; a successful build alone does not establish that public HTTP or CLI calls work.

---

<details>
<summary>中文贡献指南 · 收录外部仓库或新增正式技能</summary>

# 贡献指南 · CONTRIBUTING

欢迎为《技能大典》新增或完善技能。本仓库面向 **AI Agent 消费**，请始终以"这条技能能否被智能体准确发现并执行"为标准。

只申请收录外部仓库时，请直接看下方的“外部仓库目录维护”。正式技能或正文修改按以下流程处理。

## 新增或修改正式技能

1. **定位**：在 [TAXONOMY.md](TAXONOMY.md) 选一个最贴切的 `卷/类`。拿不准就选最常被搜的那个——跨域关联走互见，不要为了"放对"而纠结。
2. **建文件夹**：在对应卷目录下建 `your-skill-name/`（ASCII kebab-case，全库唯一），复制 [`_template/SKILL.md`](_template/SKILL.md) 进去。
3. **填 frontmatter**：按 [SCHEMA.md](SCHEMA.md) 填写。重点打磨 `description`——把用户可能的说法/触发词写进去。
4. **写正文**：固定小节（何时使用 / 步骤 / 示例 / 注意事项 / 互见），精简可执行。
5. **打包资源**。现行技能移除模板的 `metadata: {"internal": true}`，只保留一段 YAML。必需的附件和许可要放进技能目录，登记在 `data/skill-resources.json` 中。包外资料使用完整网址。
6. **复核来源与任务范围**。准备 Node.js 22+ 和 npm，激活 Python 3.12 虚拟环境，在仓库根目录依次运行以下命令。

```sh
npm ci --ignore-scripts
python -m pip install -r tests/prose-resources-requirements.txt
npm run provenance:refresh
```

按 [SCHEMA.md](SCHEMA.md) 核对交付物与适用范围。将 `data/skill-provenance.json` 对应的 `local_sha256` 填入 `data/skill-ranking-review.json` 的 `sha256`，写明实际阅读范围、判断依据和比较对象。独立任务也要登记，标为 `distinct`。入组任务须全文比较，并同步更新 `data/skill-rankings.json`。

```sh
npm run check:provenance
npm run check:assets
npm run build
npm run check:distribution
```

中文分支将生成命令换成 `npm run build:zh`。生成市场清单后再校验分发。检查差异，暂存本次修改的 `SKILL.md`、资源、来源清单、复核记录及生成物，再运行 `npm test`，否则 API 测试会拒绝未跟踪的新增文件。提交后运行 `npm run check` 或 `npm run check:zh`。

## 质量清单（PR 自检）

- [ ] `name` 与文件夹同名，ASCII kebab-case，全库唯一
- [ ] `description` 单行，含"何时用 + 做什么 + 触发词"
- [ ] `domain` 与所在卷一致
- [ ] 单一职责：只做一件事
- [ ] 互见字段指向的技能真实存在；至少与 1 条已有技能建立 `related`/`requires`/`combines_with` 关系（避免孤岛）
- [ ] 正文给 Agent 执行用，无百科式冗余
- [ ] 正文或来源声明变更后，显式运行 `npm run provenance:refresh`；这只更新本地文件元数据，不认证历史来源或自动升级参考证据
- [ ] 必需脚本、模板和许可证均随技能发布并登记在 `data/skill-resources.json`，或正文提供完整内联流程；外部工具与输入明确声明，不能把无入口的库伪称 CLI
- [ ] 本地跑过对应语言的 `build-all.mjs --lang=en|zh`，零报错；生成物已提交

## 维护在线接入文档

- README 前言修改 `data/readme-intro.en.md` 和 `.zh.md`，再运行对应语言构建。根部 `AGENTS.md`、`CLAUDE.md`、`GEMINI.md` 的来源是 `scripts/build-index.mjs`。
- [英文](docs/online-api.md)与[中文](docs/online-api.zh.md)示例须对照 CLI/SDK 源码；Pages 提供静态文件，搜索和自选组合在客户端完成。
- `npm run build:site` 生成 `_site/api/v1/`、SDK 与 CLI 包，Pages 工作流从 `main` 发布；不提交 `_site/`。
- 已发布 CLI 下载地址和字节必须保留。`cli/README.md` 属于发布包，修改它也需要新版本并保留旧包；一般用法更新放在 `docs/online-api*.md`。
- 提交生成物后运行 `npm run check` 或 `npm run check:zh`；按变更范围验证，构建成功不能替代公网 HTTP/CLI 调用证据。

## 互见怎么连（避免孤岛）

类书的价值在网络。新增技能时主动想：
- 用它之前需要会什么？→ `requires`
- 它和谁是近亲？→ `related`
- 它常和谁搭配干大事？→ `combines_with`

一条没有任何互见的技能，等于把它从知识网里孤立出去——生成器会提示。

## 归位消歧（高频争议）

这些边界最容易放错（评审实测的重灾区）。按下表收敛——**主类只能一个，其余走互见**：

| 纠结 | 判据 | 归属 |
|---|---|---|
| 写邮件 / 文案 / 对内沟通 | 营销转化→`商业/copy`；对外长文档→`文书/writing`；对内表达·提问→`通用/communication` | 按**面向受众**切，不按「写」这个动作切 |
| 自动化 / 运维 / 智能体编排 | 本地脚本→`协作/automation`；交付与运行时→`研发/devops`；多步 LLM 决策→`智能/agents`；接三方系统→`平台/integration` | 按**被编排对象**切 |
| 代码审查 / 安全审计 | 通用质量→`研发/review`；漏洞与依赖→`安全/appsec`·`安全/audit` | 按**找什么**切 |
| 行业任务 vs 功能实现 | 行业知识强绑定→`领域/*`；纯功能（清洗/写作/查询）→功能卷 + 行业 `tags` | 见 [TAXONOMY.md](TAXONOMY.md) 正交规则 |
| 全栈 | 不存在并列的 fullstack 类 | 放主功能类，用 `combines_with` 串联 |

## 不要做

- ❌ 把同一技能复制到多个分类（用互见，别复制）
- ❌ 在 frontmatter 里堆四级深路径或乾坤五行式命名
- ❌ 写源流/历史/参考文献等给人读的百科段落（受众是 Agent）
- ❌ 手改 `INDEX/`（自动生成，会被覆盖）

## 弃用技能

把 `status` 改为 `deprecated`，并在取代它的新技能里写 `supersedes: [old-name]`。不要直接删（可能有依赖）。

确无继任者的历史档案须填写非空 `deprecate_reason`；移除活动技能对其推荐关系，并确认没有未处理的硬依赖。原文和来源仍保留在目录中，消费者应按 status 排除弃用条目。

## 外部仓库目录维护

只提交公开的分发入口、固定版本证据、适用许可和目录元数据，无需复制上游技能正文。更名时运行 `node scripts/load-skill-repos.mjs --write` 更新别名表，用 `node scripts/load-skill-repos.mjs --check` 复查。恢复公开的历史记录需要重新审核，单次可访问性核对不改变推荐资格。

新增记录须保存官方 API 的 `repository_id`、规范名称、固定提交与具体文件证据，先按 ID 检查更名/迁移和已收录条目。旧名写入别名说明，不增加仓库数。目录记录数与可解析不同 ID 分开报告；不可访问记录标记待核，不能推断已删除或私有。

`upstream_snapshot` 是链接/默认分支观察值；`source_commit_sha`、Stars 与 `last_reviewed` 保留其实际历史语义。看到新提交不等于已审查全部技能或授权；重新采编前按文件核对许可证范围。原审计 URL 的纠错追加 errata，保留旧回执的时点证据。


</details>
