# Everything Skills 架构说明

## 目标

本项目是一个以 `SKILL.md` 为最小发布单元的 Agent 技能目录，同时提供本地检索、插件安装和在线按需读取。GitHub Actions 构建，GitHub Pages 与仓库固定版本文件分发内容；搜索和组合计算在客户端完成，无需外部服务器。核心质量来自数据契约、索引生成和多语言分支之间的一致性。

## 数据流

```text
00-meta … 10-platform/**/SKILL.md
        │ frontmatter + 正文
        ▼
scripts/build-index.mjs
        ├── INDEX/catalog.md / tags.md / tools.md
        ├── INDEX/graph.md / graph.json / search.json / quality.json / sources.md
        ├── .claude-plugin/marketplace.json
        └── AGENTS.md / CLAUDE.md / GEMINI.md / gemini-extension.json

data/skill-repos*.jsonl + data/skill-repos.meta.md
        │ 共享 JSONL loader
        ├── scripts/build-skill-repos.mjs --lang=en|zh → INDEX/skill-repos.md
        └── scripts/refresh-readme-skill-repos-directory.mjs --lang=en|zh → README.md

生成后的 search.json / graph.json / marketplace.json + JSONL + Logo 矢量源
        └── scripts/build-brand.mjs → assets/brand/*.svg + README 品牌概览
```

`SKILL.md` frontmatter、`taxonomy.json`、`data/quality-overrides.json` 和 `data/skill-repos*.jsonl` 是源数据；`INDEX/`、根部多 harness 文件、插件市场清单和 README 技能仓库区是生成物，禁止手工修改生成区。质量覆盖只记录可核验的人工补充，缺少证据的维度保持 `unknown`/`unreviewed`。

`assets/brand/logo.svg` 和 `logo-static.svg` 是原创矢量源文件；横幅、统计和流程图由品牌生成器输出。README 品牌区用独立的 `GENERATED:brand` 标记，外部目录仍使用 `GENERATED:skill-repos` 标记；两者互不覆盖。

## 语言策略

- `main`：README、根部上下文文件和技能仓库目录使用英文，技能正文保持原始语言。
- `zh`：上述仓库界面使用中文；结构化 `INDEX/` 索引标题跨分支保持稳定。
- `en`：历史英文镜像分支，已不作为主发布路径。

语言必须通过 `--lang=en|zh` 显式传入统一入口 `scripts/build-all.mjs`。CI 根据目标分支传入同样的语言参数。

## 维护边界

- 索引生成器只扫描 11 个受控卷目录，并跳过嵌套 Git checkout，防止本地辅助 clone 被误纳入数据源。
- 生成器先完成校验，再开始逐文件替换生成物；校验失败不会开始写入，写入异常会清理临时文件并报错。目录读取权限或 I/O 错误会停止生成，不会把不可读目录当成空目录。
- `scripts/load-skill-repos.mjs` 是技能仓库 JSONL 的唯一加载与去重入口，README、INDEX 和 CLI 共同使用；`full_name` 忽略大小写去重，存在的 `repository_id` 必须为唯一正安全整数。历史缺 ID 的记录仍可加载，缺 ID 不代表身份已经核实。
- CI 在系统临时目录复制当前工作副本的 Git 跟踪文件和未忽略新文件，完整生成后只读比较源树与快照，并检查生成物提交状态；源树不运行写入器，失败时也保留 README 手写内容和未提交文件。临时快照在检查后清理。
- `build-readme-intro.mjs` 将 `data/readme-intro.en.md` / `.zh.md` 作为目录区之前的 README 前言来源；要持久更改此前言请编辑对应模板，`check` 只报告漂移。
- 搜索索引优先保留 frontmatter 的显式 `triggers`，仅在字段缺省时从 description 提取；技能路径始终使用真实相对目录。
- `data/quality-overrides.json` 与 frontmatter 的 `requires`/`tools` 一起生成 `INDEX/quality.json`；`INDEX/search.json` 内嵌同一份质量摘要，便于检索后筛选，不将未知状态解释为安全认证。
- `supersedes` 从新技能指向被取代技能，弃用链必须能到达可用技能；数组字段类型错误和第三方来源缺许可会阻止生成。
- `status` 只接受 `draft` / `stable` / `deprecated`；`domain` 必须恰好是「卷中文/受控类」两段。弃用技能保留在历史索引及图谱中，但不导出到 marketplace，CLI 默认搜索/浏览也排除它们；`--include-deprecated` 可显式检索历史，`why` 可直接检查归档关系。
- 外部目录显示目录记录数，不能将缺失身份的记录推断为独立仓库；可选 `upstream_snapshot.state` 在目录中展示可访问、归档或当前不可访问的核查状态，与历史 Stars、采编状态分开。
- 品牌数据直接读取索引；CI 包含 `assets/brand` 的漂移检查与 Node 内建回归测试。

## 公开检索站与案例

`site/` 是零运行时服务的静态检索界面；`scripts/build-site.mjs` 从 `INDEX/search.json` 和共享外部仓库 loader 生成 `_site/catalog.json`，并复制页面资源。`_site/` 不提交。历史停荐/不可访问的上游状态被保留，默认发现排除这些记录；外部目录总量仍包含历史记录，不能等同当前可用仓库数。GitHub Pages Actions 只在 `main` 更新后部署，站内可切换中英文。

`examples/` 保存三个有明确输入、方法参考、人工叙述结果和原创复现脚本的教学案例。`npm run examples:check` 核对具体 fixture、机器事实与文档链接，不重新调用模型，不验证客户端安装，也不升级全库 quality 状态。`marketing/` 为待审的站外发布文案；`assets/demos/` 的录屏仅演示真实网页操作。

## 系统目录与组合接口

`bin/everything-skills.mjs` 把资源根目录固定到自身安装位置，复用现有 CLI 的 `main`。`show` 只读返回正文、绝对路径与资源目录，并拒绝越界路径和外逃链接。`compose` 读取 `data/workflows.json` 的有序案例配方；无配方时结合现有搜索和图谱返回无序组合建议。两种输出均为 `plan-only`，不启动模型、子 Agent 或脚本，不安装系统依赖。

案例配方与无向 `combines_with` 声明分别保存顺序契约与搭配关系；`requires` 仍是前置技能声明。配方保留来源、输入输出、验收与教学范围限制，不把示例当全库运行认证。Arch/Omarchy 的安装布局、参数及客户端边界见 [系统接入说明](docs/omarchy.md)。

## GitHub 在线分发

```text
技能索引 + 现行 SKILL.md + provenance / resource 清单 + workflows.json
        └── scripts/build-api.mjs → _site/api/v1/
              ├── manifest.json / index.json / openapi.json
              ├── skills/<id>.json / .md + 单项资源 JSON
              ├── workflows/<id>.json / bundles/<id>.json
              └── repositories.json（外部仓库元数据）

client/skills-client.mjs + scripts/skill-query.mjs / skill-ranking.mjs
        ├── site/online.mjs → 浏览器按需读取
        └── cli/everything-skills.mjs → 轻量远程 CLI

scripts/build-site.mjs → API + 网页 + SDK + CLI 压缩包
        └── GitHub Actions → GitHub Pages
```

`index.json` 提供元数据、排名、关系图与组合配方，不含技能正文。SDK/CLI 先检索索引，再读取选中的单项或最多十项正文；资源通过各自的 JSON 地址按需获取。预定义配方同时提供方案与正文包，任意任务组合则由共享查询代码计算。静态 HTTP 路径和完整用法见[中文接入文档](docs/online-api.zh.md)与[英文接入文档](docs/online-api.md)。

SDK 将同一客户端实例固定到一个 `revision` / `source_commit`。自选技能包从该索引的固定 Git 提交读取正文并校验 SHA-256，避免部署切换时混用元数据和正文。资源内容以 base64 包装在 JSON 中，不自动执行。API 不发布归档或内部条目；外部目录只分发元数据，不能作为已获得上游正文的证据。

轻量 CLI 由 Pages 分发，`npx` 只缓存程序，检索数据在内存处理，结果写到标准输出。已有本地 CLI 可加 `--remote` 使用相同接口。发布沿用 `.github/workflows/pages.yml`；无需服务器、数据库、SSH 或新增秘密。可用性受 GitHub 网络、缓存与平台限制影响，任务执行仍由调用方 Agent 负责。

## 常用命令

```bash
# main 风格
npm run build
npm run check

# zh 风格
npm run build:zh
npm run check:zh

# 安装开发期 YAML 校验器，再运行回归；本地检索 CLI 仍为零依赖
npm ci
npm run check:distribution
npm test

# 生成在线 API、SDK、CLI 包和站点（输出 _site/，不提交）
npm run build:site
```

如果检查失败，先查看输出的生成文件列表，再提交对应的生成物。不要直接编辑 `INDEX/`、`AGENTS.md`、`CLAUDE.md` 或 `GEMINI.md` 来绕过检查。
