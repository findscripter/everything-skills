<!-- 本文件由 scripts/build-index.mjs 自动生成，请勿手改。 -->
# 技能大典 · Everything Skills —— AI Agent 使用指南

本仓库是面向 AI Agent 的技能库：**1115 条 `SKILL.md` 技能**，按 11 卷功能域组织在 `00-meta/` … `10-platform/` 目录下（非单一 `skills/` 目录）。

## 仓库维护
收集、审计、修复或发布前先读 [sop.md](sop.md)，按用户当前请求采用相应流程。日常收集目标、证据、并行协作、验证及双语言发布均以该文件为维护规程；与维护者使用中文沟通。

## 如何发现技能
- Agent 按每条技能 frontmatter 的 `description` 字段匹配是否加载——不靠浏览目录。
- 人工浏览：`INDEX/catalog.md`（按卷/类总目）、`INDEX/tags.md`（标签）、`INDEX/graph.md`（互见关系图）。
- 机读召回：`INDEX/search.json`（name/description/triggers/domain 扁平记录，供"先粗筛域/标签、再按 description 精排"的两段式发现）。
- 已审阅的同类任务内嵌 `task_rankings`；CLI/网站搜索会显示命中任务的推荐顺序和理由，精确技能 ID 优先。范围见 `docs/skill-ranking.md`。

## 无需克隆仓库的在线访问
- [API / CLI / SDK 文档](docs/online-api.zh.md)与[在线选择器](https://findscripter.github.io/everything-skills/?lang=zh#online)。
- 用轻量 CLI 或 SDK 检索并选定准确 ID，再通过 `show` / `getSkill` 读取单项正文，或用 `bundle` 读取最多十项；仅在需要时获取已声明资源。
- `compose` 返回组合方案，需另行读取其中技能正文，并核对输入、运行依赖和来源许可。
- Actions 构建静态文件，Pages 提供访问；[发布清单](https://findscripter.github.io/everything-skills/api/v1/manifest.json)指向当前索引、技能与工作流。搜索和自选组合在客户端计算，HTTP 查询参数不会触发服务端检索。
- 在线 API 发布库内现行技能，排除归档与内部条目；外部仓库仅提供元数据和来源链接。实际任务由调用方 Agent 在自己的环境中执行。

## 如何使用一条技能
进入该技能文件夹，读取其 `SKILL.md` 并遵循「## 步骤 / 指令」。使用前核对已声明的随包资源、外部运行时和输入；缺少必需工具或数据时停止对应流程。

## 安装（Claude Code 插件市场）
```
/plugin marketplace add findscripter/everything-skills
```
11 卷对应 11 个插件，可整库或按卷安装。

## 技能间关系
通过 frontmatter 的 `requires`(依赖) / `related`(相关) / `combines_with`(组合) 表达，汇总于 `INDEX/graph.md`。

## 许可
精选改编的合集，逐条许可见各 `SKILL.md` 的 `source_license` 与 `INDEX/sources.md`；总说明见 `LICENSE` 与 `NOTICE`。
