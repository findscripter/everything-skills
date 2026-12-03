# Contributing

Welcome — add or improve skills for **AI agent consumption**. The bar is always: *can an agent discover and execute this skill accurately?*

> **Chinese edition** of these docs lives on [`zh`](https://github.com/findscripter/everything-skills/tree/zh). Language policy: [LANGUAGE.md](LANGUAGE.md). Skills keep their native/original language.

## Add a skill (5 steps)

1. **Place it**: pick the best `volume/class` in [TAXONOMY.md](TAXONOMY.md). When unsure, prefer the most searchable class — cross-domain links go in relation fields, not duplicate folders.
2. **Create the folder**: under the volume dir, `your-skill-name/` (ASCII kebab-case, unique). Copy [`_template/SKILL.md`](_template/SKILL.md).
3. **Frontmatter**: follow [SCHEMA.md](SCHEMA.md). Polish `description` — include phrasings / trigger words users might say.
4. **Body**: fixed sections (when to use / steps / examples / cautions / cross-refs); keep it executable and tight.
5. **Validate**:
   ```bash
   npm ci
   npm run check:distribution
   npm run build
   npm test
   ```
   No missing required fields, no duplicate `name`, no dangling cross-refs. The generator rebuilds `INDEX/`.

The local search CLI and index builders remain dependency-free. `npm ci` installs the pinned development-only standard YAML validator used by distribution checks/tests. Quote YAML scalars starting with `@` (including scoped npm package names) and descriptions containing `: `. Archived skills and `_template/SKILL.md` declare `metadata: {"internal": true}` so standard installers exclude them; remove that flag when turning a copied template into a real active skill. Do not remove it from a historical archive to increase discovery counts.

## PR checklist

- [ ] `name` matches folder, ASCII kebab-case, unique
- [ ] `description` is one line: when + what + triggers
- [ ] `domain` matches the volume
- [ ] Single responsibility
- [ ] Cross-refs point at real skills; at least one `related` / `requires` / `combines_with` (avoid orphans)
- [ ] Body is for agent execution, not encyclopedia padding
- [ ] Local `build-index.mjs` is clean

## Maintain online access documentation

- Edit `data/readme-intro.en.md` and `.zh.md`, then generate the target language with `npm run build` or `npm run build:zh`. Root `AGENTS.md`, `CLAUDE.md` and `GEMINI.md` come from `scripts/build-index.mjs`.
- Keep [English](docs/online-api.md) and [Chinese](docs/online-api.zh.md) API examples aligned with `cli/everything-skills.mjs` and `client/skills-client.mjs`. Pages serves static files; search and custom combinations run in the client.
- Run `npm run build:site` to inspect `_site/api/v1/`, the SDK and CLI package. The Pages workflow publishes from `main`; `_site/` is generated and must not be committed.
- Preserve published CLI tarball URLs and bytes. `cli/README.md` is inside the release package: changing it requires a new package version and retaining the previous archive, just like a code change. General usage updates belong in `docs/online-api*.md`.
- After committing generated files, run the target language's `npm run check` or `npm run check:zh`. Use the checks relevant to the changed behavior; a successful build alone does not establish that public HTTP or CLI calls work.

---

<details>
<summary>Original Chinese CONTRIBUTING (also on branch zh)</summary>

# 贡献指南 · CONTRIBUTING

欢迎为《技能大典》新增或完善技能。本仓库面向 **AI Agent 消费**，请始终以"这条技能能否被智能体准确发现并执行"为标准。

## 新增一条技能（5 步）

1. **定位**：在 [TAXONOMY.md](TAXONOMY.md) 选一个最贴切的 `卷/类`。拿不准就选最常被搜的那个——跨域关联走互见，不要为了"放对"而纠结。
2. **建文件夹**：在对应卷目录下建 `your-skill-name/`（ASCII kebab-case，全库唯一），复制 [`_template/SKILL.md`](_template/SKILL.md) 进去。
3. **填 frontmatter**：按 [SCHEMA.md](SCHEMA.md) 填写。重点打磨 `description`——把用户可能的说法/触发词写进去。
4. **写正文**：固定小节（何时使用 / 步骤 / 示例 / 注意事项 / 互见），精简可执行。
5. **校验**：按目标分支选择一种语言，运行统一生成入口：
   ```bash
   # main：英文仓库界面
   node scripts/build-all.mjs --lang=en
   # zh：中文仓库界面
   node scripts/build-all.mjs --lang=zh
   ```
   确保：无必填字段缺失、无 `name` 重复、无悬空互见（指向不存在的技能）。统一入口会重建技能索引、外部仓库目录和同源上下文；将对应生成物一并提交。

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

新增记录须保存官方 API 的 `repository_id`、规范名称、固定提交与具体文件证据，先按 ID 检查更名/迁移和已收录条目。旧名写入别名说明，不增加仓库数。目录记录数与可解析不同 ID 分开报告；不可访问记录标记待核，不能推断已删除或私有。

`upstream_snapshot` 是链接/默认分支观察值；`source_commit_sha`、Stars 与 `last_reviewed` 保留其实际历史语义。看到新提交不等于已审查全部技能或授权；重新采编前按文件核对许可证范围。原审计 URL 的纠错追加 errata，保留旧回执的时点证据。


</details>
