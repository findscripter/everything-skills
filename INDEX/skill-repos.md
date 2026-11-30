# 技能仓库总目

> 由 scripts/build-skill-repos.mjs 生成，请改 data/skill-repos.jsonl，勿手改本文件。

本文件只收录 GitHub 上的技能库/市场/精选列表，依据各库 README 摘要，不收录对方源码，也不复制对方 SKILL.md 正文。

标注哪些已被 [findscripter/everything-skills](https://github.com/findscripter/everything-skills) 采编进技能正文（见 INDEX/sources.md）。

- 编制日期：2026-10-25（Asia/Shanghai）；分支整合至 part74，范围扩展增量至 part90
- Stars：GitHub API / 仓库公开页面采集快照，非估算；各批次采集日期不同
- 收录条数：5836 条目录记录（按已核实的仓库 ID 去重；不可访问条目保留历史）
- 读取方式：GitHub API / 原始文件读取 README；part75 补充公开页面元数据及固定提交归档的内存读取，未 clone 任何第三方仓库

范围扩展与本轮候选核验见 [2026-10-25 审核记录](../data/discovery/2026-10-25/audit.md)、[逐项审核台账](../data/discovery/2026-10-25/audit.json)、[今日新增清单](../data/discovery/2026-10-25/additions.json)、[当日回执](../data/discovery/2026-10-25/publication.json)、[part90 审核记录](../data/skill-repos.part90.audit.md)、[part90 检索来源](../data/skill-repos.part90.search-provenance.json)、[2026-10-24 审核记录](../data/discovery/2026-10-24/audit.md)、[逐项审核台账](../data/discovery/2026-10-24/audit.json)、[今日新增清单](../data/discovery/2026-10-24/additions.json)、[当日回执](../data/discovery/2026-10-24/publication.json)、[part89 审核记录](../data/skill-repos.part89.audit.md)、[part89 检索来源](../data/skill-repos.part89.search-provenance.json)、[part88 审核记录](../data/skill-repos.part88.audit.md)、[2026-10-23 当日回执](../data/discovery/2026-10-23/publication.json)、[part87 审核记录](../data/skill-repos.part87.audit.md)、[2026-10-22 当日回执](../data/discovery/2026-10-22/publication.json)、[part86 审核记录](../data/skill-repos.part86.audit.md)、[2026-10-21 当日回执](../data/discovery/2026-10-21/publication.json)、[part85 审核记录](../data/skill-repos.part85.audit.md)、[2026-10-20 当日回执](../data/discovery/2026-10-20/publication.json)、[part84 审核记录](../data/skill-repos.part84.audit.md)、[part83 审核记录](../data/skill-repos.part83.audit.md)、[当日新增清单](../data/discovery/2026-10-18/additions.json)、[追加收录回执](../data/discovery/2026-10-18/follow-up.json)、[part82 审核记录](../data/skill-repos.part82.audit.md)、[part81 审核记录](../data/skill-repos.part81.audit.md)、[part80 审核记录](../data/skill-repos.part80.audit.md)、[part79 审核记录](../data/skill-repos.part79.audit.md)、[part78 审核记录](../data/skill-repos.part78.audit.md)、[part77 审核记录](../data/skill-repos.part77.audit.md)、[part76 审核记录](../data/skill-repos.part76.audit.md)、[part75 审核记录](../data/skill-repos.part75.audit.md)及[后续检索范围](../data/skill-repos.discovery-scope.json)；此前增量核验见 [part66 审核记录](../data/skill-repos.part66.audit.md)，分支历史增量整合见 [整合记录](../data/branch-integration-2026-10-08.audit.json)。Stars 保留各批次原始采集快照；合入历史索引不等于重新核验其全部许可。

## 检索与截断

只收 SKILL.md 集合、插件市场、awesome-*-skills、官方目录、垂直技能包、注册表与安装器；也收仓库名不含 skill/agent、但 README 证明可安装的技能包。不倾销 topic:agent-skills。未读到 README 的不入表。

检索覆盖：GitHub topic/org/code search、skills.sh、ClawHub、HN/Reddit/V2EX/即刻/小红书、awesome 外链、`npx skills add`、`.claude-plugin/marketplace.json`。

part75 扩展：GIS/天气气候、机器人/嵌入式、CAE/CAD/BIM、数字策展/设计史、实验室科研、无障碍/翻译，以及产品内嵌技能、在线技能注册表、技能国际化与开发基础设施。公开分发、贡献者内部技能、模板、测试样例与客户端副本分别核验；不把原始 SKILL.md 文件数直接当作独立技能数。GitLab/Gitee/GitCode 线索单列在审核记录，不混入现有 GitHub 仓库数据。

part78 扩展：公益筹款、城市开放数据、规划与公共采购、电网与工厂运营，并追踪产品原生桌面技能目录和活跃后继。将当前技能、历史版本、核心包/视图、任务技能/路由入口及内部维护流程分开计数；许可证保留内容分区与 MIT-0 等准确标签。

part80 扩展：教学与课程诊断、科学计算与 HPC、计算化学、文献管理、公开档案视觉工作流及产品内嵌技能。补充固定提交技能 blob 的跨仓库重叠核验；带非商业限制的内容只明确索引元数据，不采编正文或称为无限制开源内容。

part82 扩展：工业 MES、半导体与制造、CAD/DFM、计算化学、科研传播、财务和商业创意工作流，并追踪产品、SDK、CLI 的原生公开技能。按公开清单区分主技能、插件模块、维护项、镜像及安装副本；保留第三方模板和派生内容的许可范围。

part85 扩展：农业食品与绿色软件、细分语言和认知/信息无障碍、数字人文与公共服务，以及数据模型、认证、桌面和机器人 SDK 的公开原生技能。技能、服务、SDK、示例素材分别记录许可范围；共享入口、维护项和镜像不充作新增。

### 更名与后继

- sickn33/antigravity-awesome-skills → sickn33/agentic-awesome-skills
- affaan-m/everything-claude-code → affaan-m/ECC
- ComposioHQ/awesome-codex-skills → composio-community/awesome-codex-skills
- 1102tools/federal-contracting-skills → 1102tools-dev/federal-contracting-skills

### 永久剔除

- mukul975/Anthropic-Cybersecurity-Skills（攻击包）

## 字段

- `summary`：English one-line blurb（目录英文版）
- `summary_zh`：Chinese one-line blurb（原摘要迁入；目录中文版优先）
- `repository_id`：GitHub 稳定身份；已解析记录按 ID 唯一，旧名保存在 `previous_names` 与 `skill-repos.identity-aliases.json`，不作为新仓库计数。
- `identity_checked_at` / `upstream_snapshot`：最近一次官方 API 链接检查；快照记录规范名称、归档/不可访问状态、默认分支提交、根许可证及待复核标记。首次观察是今后比较的起点，不代表曾核实原采编版本。
- `stars`、`source_commit_sha`、`last_reviewed`：保留原批次快照；链接检查不会伪装成技能全文/许可审阅，也不会把历史 MIT 快照追溯改成上游今天的许可证。
- `current_review`：已完成的固定版本内容/分发/许可复审，记录独立 commit、真实 Tree、明确复审字段和证据台账。生成目录与 CLI 使用其当前视图，原批次字段仍保留在 JSONL；CLI 的 `recorded_snapshot` 返回旧值，Stars 与仓库身份不随内容复审改写。不可访问项没有当前 commit/tree，停止当前推荐并保留历史，不推断删除、私有或迁移。
- 2026-10-23 身份纠正后共 2,673 条记录：2,654 个可解析不同 ID，19 条当前不可访问；不可访问不等同已删除。12 条重复行的原值、分片位置和证据更正保存在 [纠正回执](../data/catalog-corrections-2026-10-23.audit.json)，旧审计回执保留原样。
- README：`node scripts/refresh-readme-skill-repos-directory.mjs --lang=en|zh`

part91（2026-10-26）扩展产品内嵌技能、医疗、求职、OpenWrt、幻灯片、工作流和技能基础设施；使用固定 commit/tree/blob 证据，排除测试/教程/演示薄仓库。
part92（2026-10-27）扩展实时新增的产品、基础设施、医疗、开发工具、加密和技能集合；使用固定 commit/tree/blob 证据，排除测试/教程/演示薄仓库。
part93（2026-10-28）扩展实时新增的技能基础设施、开发工具、加密、设计、内容、商业和领域工作流；使用固定 commit/tree/blob 证据，排除测试/教程/演示薄仓库。
part94（2026-10-29）扩展实时新增的开发、设计、内容、商业、科研和技能基础设施工作流；使用固定 commit/tree/blob 证据，排除测试/教程/演示薄仓库。
part95（2026-10-30）扩展实时新增的技能创建、研究、媒体、开发工具、职业、设计和领域工作流；使用固定 commit/tree/blob 证据，排除测试/教程/演示薄仓库。
part96（2026-10-31）扩展实时新增的开发、医疗、研究、教育、媒体、职业和技能基础设施工作流；使用固定 commit/tree/blob 证据，排除测试/教程/演示薄仓库。

part97（2026-11-01）新增 158 个独立技能仓库/目录身份，扩展机械工程、CAD、科研、政策、嵌入式、官方产品 API 及技能基础设施；数量无上限，按公开分发、固定对象、许可及双身份去重准入。

part98（2026-11-02）新增 165 个独立仓库/目录身份；覆盖科研、教学、产品内嵌工作流与技能基础设施，按固定对象、真实公开分发、许可范围和稳定 ID 去重准入，不设收录上限。

part99（2026-11-03）新增 192 个独立仓库/目录身份；覆盖科研、教学、产品内嵌工作流与技能基础设施，按固定对象、真实公开分发、许可范围和稳定 ID 去重准入，不设收录上限。

part100（2026-11-05）新增 118 个独立仓库/目录身份；覆盖科研、教学、产品内嵌工作流与技能基础设施，按固定对象、真实公开分发、许可范围和稳定 ID 去重准入，不设收录上限。

part101（2026-11-06）新增 84 个独立仓库/目录身份；覆盖科研、教学、产品内嵌工作流与技能基础设施，按固定对象、真实公开分发、许可范围和稳定 ID 去重准入，不设收录上限。

part102（2026-11-07）新增 66 个独立仓库/目录身份；覆盖科研、教学、产品内嵌工作流与技能基础设施，按固定对象、真实公开分发、许可范围和稳定 ID 去重准入，不设收录上限。

part103（2026-11-08）新增 97 个独立仓库/目录身份；覆盖科研、教学、产品内嵌工作流与技能基础设施，按固定对象、真实公开分发、许可范围和稳定 ID 去重准入，不设收录上限。

part104（2026-11-09）新增 90 个独立仓库/目录身份；覆盖科研、教学、产品内嵌工作流与技能基础设施，按固定对象、真实公开分发、许可范围和稳定 ID 去重准入，不设收录上限。

part105（2026-11-10）新增 77 个独立仓库/目录身份；覆盖科研、教学、产品内嵌工作流与技能基础设施，按固定对象、真实公开分发、许可范围和稳定 ID 去重准入，不设收录上限。

part106（2026-11-11）新增 92 个独立仓库/目录身份；覆盖科研、教学、产品内嵌工作流与技能基础设施，按固定对象、真实公开分发、许可范围和稳定 ID 去重准入，不设收录上限。

part107（2026-11-12）新增 101 个独立仓库/目录身份；覆盖科研、教学、产品内嵌工作流与技能基础设施，按固定对象、真实公开分发、许可范围和稳定 ID 去重准入，不设收录上限。

part108（2026-11-13）新增 86 个独立仓库/目录身份；覆盖科研、教学、产品内嵌工作流与技能基础设施，按固定对象、真实公开分发、许可范围和稳定 ID 去重准入，不设收录上限。

part109（2026-11-14）新增 82 个独立仓库/目录身份；覆盖科研、教学、产品内嵌工作流与技能基础设施，按固定对象、真实公开分发、许可范围和稳定 ID 去重准入，不设收录上限。

part110（2026-11-16）新增 91 个独立仓库身份；覆盖科研行业、产品内嵌技能与技能基础设施，按固定对象、公开分发、许可范围和稳定ID去重准入，不设收录上限。

part111（2026-11-17）新增 86 个独立仓库身份；覆盖科研行业、产品内嵌技能与技能基础设施，按固定对象、公开分发、许可范围和稳定ID去重准入，不设收录上限。

part112（2026-11-18）新增 78 个独立仓库身份；覆盖科研行业、产品内嵌技能与技能基础设施，按固定对象、公开分发、许可范围和稳定ID去重准入，不设收录上限。

part113（2026-11-19）新增 70 个独立仓库身份；覆盖科研行业、产品内嵌技能与技能基础设施，按固定对象、公开分发、许可范围和稳定ID去重准入，不设收录上限。

part114（2026-11-20）新增 67 个独立仓库身份；覆盖科研行业、产品内嵌技能与技能基础设施，按固定对象、公开分发、许可范围和稳定ID去重准入，不设收录上限。

part115（2026-11-21）新增 72 个独立仓库身份；覆盖科研行业、产品内嵌技能与技能基础设施，按固定对象、公开分发、许可范围和稳定ID去重准入，不设收录上限。

part116（2026-11-22）新增 77 个独立仓库身份；覆盖科研行业、产品内嵌技能与技能基础设施，按固定对象、公开分发、许可范围和稳定ID去重准入，不设收录上限。

part117（2026-11-23）新增 104 个独立仓库身份；覆盖科研行业、产品内嵌技能与技能基础设施，按固定对象、公开分发、许可范围和稳定ID去重准入，不设收录上限。

part118（2026-11-24）新增 102 个独立仓库身份；覆盖科研行业、产品内嵌技能与技能基础设施，按固定对象、公开分发、许可范围和稳定ID去重准入，不设收录上限。

part119（2026-11-25）新增 103 个独立仓库身份；覆盖科研行业、产品内嵌技能与技能基础设施，按固定对象、公开分发、许可范围和稳定ID去重准入，不设收录上限。

part120（2026-11-26）新增 100 个独立仓库身份；覆盖科研行业、产品内嵌技能与技能基础设施，按固定对象、公开分发、许可范围和稳定ID去重准入，不设收录上限。

part121（2026-11-27）新增 116 个独立仓库身份；覆盖科研行业、产品内嵌技能与技能基础设施，按固定对象、公开分发、许可范围和稳定ID去重准入，不设收录上限。

part122（2026-11-28）新增 100 个独立仓库身份；覆盖科研行业、产品内嵌技能与技能基础设施，按固定对象、公开分发、许可范围和稳定ID去重准入，不设收录上限。

part123（2026-11-29）新增 69 个独立仓库身份；覆盖科研行业、产品内嵌技能与技能基础设施，按固定对象、公开分发、许可范围和稳定ID去重准入，不设收录上限。

part124（2026-11-30）新增 78 个独立仓库身份；覆盖科研行业、产品内嵌技能与技能基础设施，按固定对象、公开分发、许可范围和稳定ID去重准入，不设收录上限。

## 1. 官方与权威

| 仓库 | Stars | README 摘要 | 许可 | 技能数 | 采编 |
|---|---:|---|---|---|---|
| [anthropics/skills](https://github.com/anthropics/skills) | 173,110 | Anthropic 官方 Agent Skills 示例与文档技能；marketplace 源 anthropics/skills。 | Apache-2.0 | 采编 12 | 已采编 · 上游可访问 |
| [agentskills/agentskills](https://github.com/agentskills/agentskills) | 24,957 | Agent Skills 开放规范（agentskills.io）：SKILL.md 格式与跨厂商可移植性。 | Apache-2.0 / CC-BY-4.0 文档 | 规范而非技能库 | 仅索引 · 上游可访问 |
| [openai/skills](https://github.com/openai/skills) | 25,342 | OpenAI 早期技能示例；README 标明已弃用，现行示例迁至 openai/plugins。 | 未强调 SPDX | 示例（已弃用） | 仅索引 · 上游可访问 |
| [openai/plugins](https://github.com/openai/plugins) | 5,334 | OpenAI 现行 Codex 插件/技能示例目录，接替 openai/skills。 | README 未单列 SPDX | 插件/技能示例 | 仅索引 · 上游可访问 |
| [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | 30,733 | Vercel 官方约 8 条可安装 Agent Skills。 | MIT | 约 8 | 仅索引 · 上游可访问 |
| [vercel-labs/skills](https://github.com/vercel-labs/skills) | 30,218 | Vercel npx skills CLI 与 skills.sh：向 70 余种编码代理安装 GitHub 技能仓的事实标准安装器。 | MIT | 安装器 | 仅索引 · 上游可访问 |
| [anthropics/claude-plugins-official](https://github.com/anthropics/claude-plugins-official) | 35,808 | Anthropic 维护的 Claude Code / Cowork 官方插件市场。 | 官方插件 | 官方插件目录 | 仅索引 · 上游可访问 |
| [anthropics/claude-plugins-community](https://github.com/anthropics/claude-plugins-community) | 3,221 | 社区插件市场只读镜像；经提交、安全扫描与审批后夜间同步。 | Apache-2.0 | 社区插件目录 | 仅索引 · 上游可访问 |
| [anthropics/financial-services](https://github.com/anthropics/financial-services) | 34,634 | Claude for Financial Services 官方技能/插件包。 | Apache-2.0 | 采编 51 | 已采编 · 上游可访问 |
| [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) | 23,820 | 知识工作向 Cowork 插件（约 11 个角色插件）。 | README 未单列 SPDX | 11 插件 / 采编 77 条目 | 已采编 · 上游可访问 |
| [anthropics/claude-for-legal](https://github.com/anthropics/claude-for-legal) | 9,319 | Claude for Legal 官方技能：合同审查、法律研究与律所工作流。 | Apache-2.0 | 采编 54 | 已采编 · 上游可访问 |
| [anthropics/k12-teacher-skills](https://github.com/anthropics/k12-teacher-skills) | 462 | Claude for Teachers 配套 K-12 技能与评测，与 Learning Commons 合编。 | Apache-2.0 | 4 | 仅索引 · 上游可访问 |
| [github/awesome-copilot](https://github.com/github/awesome-copilot) | 38,538 | GitHub 官方 Awesome Copilot：自定义代理、指令、prompt 与技能精选。 | README 未单列 SPDX | 精选目录 | 仅索引 · 上游可访问 |
| [microsoft/skills](https://github.com/microsoft/skills) | 2,981 | 微软官方 Azure SDK / AI Foundry Agent Skills；Skill Explorer 宣称 175 条。 | MIT | 175 | 仅索引 · 上游可访问 |
| [NVIDIA/skills](https://github.com/NVIDIA/skills) | 3,174 | NVIDIA 官方已验证技能目录：Physical AI、仿真、CUDA-X、RAG。 | Apache-2.0 + CC-BY-4.0 | 持续增长的官方目录 | 仅索引 · 上游可访问 |
| [google/skills](https://github.com/google/skills) | 19,197 | Google 官方 Agent Skills：GCP/GKE/BigQuery/Ads/Firebase 等，npx skills add google/skills；并捆绑 Claude/Codex/Antigravity 插件市场。 | Apache-2.0 | 约 126 | 仅索引 · 上游可访问 |
| [huggingface/skills](https://github.com/huggingface/skills) | 11,000 | Hugging Face 官方 Hub/训练/评测/Spaces 技能；市场默认只暴露 hf-cli，其余用 hf skills add。 | README 未单列 SPDX | 25 | 仅索引 · 上游可访问 |
| [google-labs-code/stitch-skills](https://github.com/google-labs-code/stitch-skills) | 8,239 | Google Stitch 设计技能与三个插件（design/build/utilities），兼容 Codex、Antigravity、Claude Code、Cursor。非官方支持产品。 | README 未单列 SPDX | 15 | 仅索引 · 上游可访问 |
| [anthropics/defending-code-reference-harness](https://github.com/anthropics/defending-code-reference-harness) | 7,399 | Anthropic 防御性安全参考 harness：威胁建模、扫描、分诊、补丁与检测响应技能，外加自主扫描流水线。标明不再维护。 | README 未单列 SPDX | 8 | 仅索引 · 上游可访问 |
| [google/agents-cli](https://github.com/google/agents-cli) | 5,788 | Gemini Enterprise Agent Platform 的 CLI + 技能：把任意编码代理变成 ADK 代理构建/评测/部署专家。 | README 未单列 SPDX | 7 技能 + CLI | 仅索引 · 上游可访问 |
| [microsoft/SkillOpt](https://github.com/microsoft/SkillOpt) | 16,618 | 微软把 SKILL.md 当可训练状态的优化器：冻结模型、用轨迹与验证门编辑技能文档，产出可部署 best_skill.md。 | MIT | 优化器而非技能库 | 仅索引 · 上游可访问 |
| [cloudflare/skills](https://github.com/cloudflare/skills) | 2,763 | Cloudflare 官方 Workers/Agents SDK/Durable Objects/Wrangler/Cloudflare One 技能与 MCP。 | README 未单列 SPDX | 约 12 | 仅索引 · 上游可访问 |
| [expo/skills](https://github.com/expo/skills) | 2,494 | Expo 官方构建/部署/升级/调试技能；Claude/Codex 走插件市场，其余用 skills CLI。 | MIT | 约 22 | 仅索引 · 上游可访问 |
| [microsoft/azure-skills](https://github.com/microsoft/azure-skills) | 1,441 | 微软 Azure 技能插件：准备/校验/部署/诊断/成本/AI/RBAC 等，并接入 Azure MCP 与 Foundry MCP。 | README 未单列 SPDX | 约 25 | 仅索引 · 上游可访问 |
| [microsoft/skills-for-fabric](https://github.com/microsoft/skills-for-fabric) | 1,091 | Microsoft Fabric 技能市场：fabric-skills 全包与独立的 Power BI 作者包。 | MIT | 2 插件包 | 仅索引 · 上游可访问 |
| [vercel-labs/next-skills](https://github.com/vercel-labs/next-skills) | 977 | 路标仓：原 Next.js Agent Skills 已迁入 vercel/next.js 的 skills/，用 npx skills add vercel/next.js。 | README 未单列 SPDX | 路标 | 仅索引 · 上游可访问 |
| [anthropics/launch-your-agent](https://github.com/anthropics/launch-your-agent) | 976 | Anthropic 参考技能：访谈→范围 v0→在本人账户启动 Claude Managed Agent→评分迭代→定时部署。 | Apache-2.0 | 2 | 仅索引 · 上游可访问 |
| [awslabs/agent-plugins](https://github.com/awslabs/agent-plugins) | 881 | AWS Labs Agent Plugins 市场：Amplify、Serverless、SageMaker、deploy-on-aws 等；README 称后继为 Agent Toolkit for AWS。 | Apache-2.0 | 9 插件 | 仅索引 · 上游可访问 |
| [google/mantis](https://github.com/google/mantis) | 856 | Google 可移植安全审查技能套件：计划、研究、复现、补丁、报告的顺序流水线；npx skills add google/mantis。非官方支持产品。 | README 未单列 SPDX | 约 16 | 仅索引 · 上游可访问 |
| [microsoft/power-platform-skills](https://github.com/microsoft/power-platform-skills) | 795 | 微软 Power Platform 插件市场：Power Pages、Model/Canvas/Code/Mobile Apps、Power Automate 等。 | MIT | 8 插件 | 仅索引 · 上游可访问 |
| [makenotion/skills](https://github.com/makenotion/skills) | 161 | Notion 官方 Agent Skills，推荐 npx skills add makenotion/skills；当前公开表仅 notion-cli。 | README 未单列 SPDX | 1 | 仅索引 · 上游可访问 |
| [googleworkspace/cli](https://github.com/googleworkspace/cli) | 30,698 | Google Workspace 非官方支持 CLI（gws）：Drive/Gmail/Calendar 等 Discovery 动态命令面，附 100+ Agent Skills。 | Apache-2.0 | 100+ | 仅索引 · 上游可访问 |
| [larksuite/cli](https://github.com/larksuite/cli) | 16,946 | 飞书/Lark 官方 CLI：200+ 命令与 26 条 Agent Skills（日历/文档/消息/表格/会议等），skills CLI 安装 larksuite/cli。 | MIT | 26 | 仅索引 · 上游可访问 |
| [dotnet/skills](https://github.com/dotnet/skills) | 5,319 | .NET 官方 Agent Skills 插件市场：dotnet/advanced/data/diag/msbuild/nuget/upgrade/maui/ai/test/aspnetcore/blazor 等，Copilot/Claude/Codex/Cursor 插件市场。 | README 指向 LICENSE | 15 插件 | 仅索引 · 上游可访问 |
| [OpenSenseNova/SenseNova-Skills](https://github.com/OpenSenseNova/SenseNova-Skills) | 5,272 | 商汤 SenseNova 办公技能：信息图/PPT/Excel 分析/深度研究/多源搜索，SKILL.md 可装 OpenClaw 与 Hermes。 | MIT | 约 22 | 仅索引 · 上游可访问 |
| [remotion-dev/skills](https://github.com/remotion-dev/skills) | 4,468 | Remotion 官方 Agent Skills：best-practices/create/markup/studio/render/maps/captions/saas/interactivity/docs/upgrade/multimedia。 | README 未单列 SPDX | 12 | 仅索引 · 上游可访问 |
| [supabase/agent-skills](https://github.com/supabase/agent-skills) | 2,569 | Supabase 官方技能：supabase 全产品包 + postgres-best-practices；skills CLI 与 Claude 插件市场。 | README 未单列 SPDX | 2 | 仅索引 · 上游可访问 |
| [firebase/agent-skills](https://github.com/firebase/agent-skills) | 432 | Firebase 官方 Agent Skills：README 安装命令指向 firebase/skills 别名路径，兼 Gemini/Claude/Codex/Kimi 插件。 | Apache-2.0 | 官方技能包 | 仅索引 · 上游可访问 |
| [prisma/skills](https://github.com/prisma/skills) | 54 | Prisma 官方 ORM/Client/Postgres/Compute 技能 8 条。 | MIT | 8 | 仅索引 · 上游可访问 |
| [browserbase/skills](https://github.com/browserbase/skills) | 3,708 | Browserbase 官方浏览器自动化技能：browser/functions/trace/autobrowse/safe-browser/search/ui-test 等；npx skills add browserbase/skills。 | README 未单列 SPDX | 18 | 仅索引 · 上游可访问 |
| [hashicorp/agent-skills](https://github.com/hashicorp/agent-skills) | 858 | HashiCorp 官方 Terraform 16 条 + Packer 4 条 Agent Skills；npx skills add 与 Claude/Codex 产品插件包 terraform@hashicorp / packer@hashicorp。 | MPL-2.0 | 20 | 仅索引 · 上游可访问 |
| [angular/skills](https://github.com/angular/skills) | 630 | Angular 官方编码技能：angular-developer 与 angular-new-app，npx skills add angular/skills；源在 angular/angular 的 skills/dev-skills。 | README 未单列 SPDX | 2 | 仅索引 · 上游可访问 |
| [elastic/agent-skills](https://github.com/elastic/agent-skills) | 566 | Elastic 官方技能：Cloud/Elasticsearch/Kibana/Observability/Security 五组，npx skills add elastic/agent-skills 与 Claude/Copilot 插件市场。 | Apache-2.0 | 36 | 仅索引 · 上游可访问 |
| [ClickHouse/agent-skills](https://github.com/ClickHouse/agent-skills) | 523 | ClickHouse 官方技能：best-practices/architecture/JS troubleshooting/chdb/infra/ClickStack OTel；npx skills add 与 clickhousectl skills。 | Apache-2.0 | 8 | 仅索引 · 上游可访问 |
| [LambdaTest/agent-skills](https://github.com/LambdaTest/agent-skills) | 364 | TestMu AI（原 LambdaTest）官方测试技能：Selenium/Playwright/Cypress 等跨语言框架，npx agentskillsforall add。 | README 未单列 SPDX | 测试框架技能包 | 仅索引 · 上游可访问 |
| [qdrant/skills](https://github.com/qdrant/skills) | 230 | Qdrant 官方向量检索技能：scaling/sizing/search-quality/multitenancy/model-migration 等 + Advisor 元技能。 | README 未单列 SPDX | 11 | 仅索引 · 上游可访问 |
| [OpenZeppelin/openzeppelin-skills](https://github.com/OpenZeppelin/openzeppelin-skills) | 208 | OpenZeppelin 官方安全合约技能：Solidity/Cairo/Stylus/Stellar/Sui 的 setup/upgrade/review。 | AGPL-3.0 | 11 | 仅索引 · 上游可访问 |
| [resend/resend-skills](https://github.com/resend/resend-skills) | 169 | Resend 官方邮件技能：resend/agent-email-inbox/resend-cli/react-email/email-best-practices，兼 MCP。 | MIT | 5 | 仅索引 · 上游可访问 |
| [circlefin/skills](https://github.com/circlefin/skills) | 145 | Circle 官方稳定币技能：USDC/CCTP/wallets/Gateway/Arc/agent-wallet 等，npx skills add circlefin/skills。 | Apache-2.0 | 18 | 仅索引 · 上游可访问 |
| [redis/agent-skills](https://github.com/redis/agent-skills) | 137 | Redis 官方技能：core/connections/search/semantic-cache/clustering/security/observability/iris-development。 | MIT | 8 | 仅索引 · 上游可访问 |
| [Shopify/agent-skills](https://github.com/Shopify/agent-skills) | 71 | Shopify 官方技能：Admin/Storefront/Functions/Hydrogen/Liquid/Polaris 扩展等 15 条；npx skill install。 | README 未单列 SPDX | 15 | 仅索引 · 上游可访问 |
| [greensock/gsap-skills](https://github.com/greensock/gsap-skills) | 14,799 | GSAP 官方动画技能 8 条：core/timeline/ScrollTrigger/plugins/utils/react/performance/frameworks；npx skills add greensock/gsap-skills。 | MIT | 8 | 仅索引 · 上游可访问 |
| [google-gemini/gemini-skills](https://github.com/google-gemini/gemini-skills) | 3,969 | Gemini API 官方技能：gemini-api-dev / live-api / omni-flash；npx skills add google-gemini/gemini-skills。非官方支持产品。 | README 未单列 SPDX | 3 | 仅索引 · 上游可访问 |
| [aws/agent-toolkit-for-aws](https://github.com/aws/agent-toolkit-for-aws) | 2,503 | AWS 官方 Agent Toolkit：aws-core/agents/data-analytics/devsecops 四插件 + MCP；README 称后继 awslabs/agent-plugins；npx skills add aws/agent-toolkit-for-aws/skills。 | Apache-2.0 | 4 插件 | 仅索引 · 上游可访问 |
| [base/skills](https://github.com/base/skills) | 117 | Base链官方Skills（build-on-base/base-mcp/vibenet）；npx skills add base/skills。 | MIT | 5 | 仅索引 · 上游可访问 |
| [flutter/agent-plugins](https://github.com/flutter/agent-plugins) | 2,907 | Flutter官方Agent插件市场（marketplace.json）；面向Flutter开发的可安装Skills。 | BSD-3-Clause | 多 | 仅索引 · 上游可访问 |
| [oxylabs/agent-skills](https://github.com/oxylabs/agent-skills) | 871 | Oxylabs官方产品Agent Skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [microsoft/azure-devops-skills](https://github.com/microsoft/azure-devops-skills) | 41 | Azure DevOps MCP+Copilot样例Skills/提示模式。 | MIT | 多 | 仅索引 · 上游可访问 |
| [mozilla-ai/cq](https://github.com/mozilla-ai/cq) | 1,262 | Mozilla AI 共享知识 commons（cq）Claude 插件。 | NOASSERTION | 1+ | 仅索引 · 上游可访问 |
| [JetBrains/benjamin-plus-skill](https://github.com/JetBrains/benjamin-plus-skill) | 309 | JetBrains Benjamin-Plus 降 token 成本技能。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [veniceai/skills](https://github.com/veniceai/skills) | 139 | Venice AI Agent Skills。 | MIT | 21 | 仅索引 · 上游可访问 |
| [base44/skills](https://github.com/base44/skills) | 89 | Base44 官方 Claude Code Skills。 | MIT | 5 | 仅索引 · 上游可访问 |
| [Shopify/ucp-cli](https://github.com/Shopify/ucp-cli) | 69 | Shopify Universal Commerce Protocol 购物 Agent Skill。 | NOASSERTION | 1+ | 仅索引 · 上游可访问 |
| [Cap-go/capgo-skills](https://github.com/Cap-go/capgo-skills) | 68 | Capgo/Capacitor 移动开发 Agent Skills。 | MIT | 49 | 仅索引 · 上游可访问 |
| [Bria-AI/bria-skill](https://github.com/Bria-AI/bria-skill) | 65 | Bria AI 图像 Agent Skill。 | MIT | 6 | 仅索引 · 上游可访问 |
| [califio/skills](https://github.com/califio/skills) | 59 | Calif.io 官方 Agent Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [cypress-io/ai-toolkit](https://github.com/cypress-io/ai-toolkit) | 40 | Cypress 官方 AI Toolkit Agent Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [netlify/context-and-tools](https://github.com/netlify/context-and-tools) | 36 | Netlify 官方 Claude 插件与上下文工具技能。 | NOASSERTION | 12 | 仅索引 · 上游可访问 |
| [JetBrains/phpstorm-claude-marketplace](https://github.com/JetBrains/phpstorm-claude-marketplace) | 33 | PhpStorm Claude Code 插件市场。 | NOASSERTION | 多 | 仅索引 · 上游可访问 |
| [Shopify/liquid-skills](https://github.com/Shopify/liquid-skills) | 32 | Shopify Liquid 语言 Claude Code 插件技能。 | NOASSERTION | 多 | 仅索引 · 上游可访问 |
| [helius-labs/core-ai](https://github.com/helius-labs/core-ai) | 26 | Helius Solana Core AI Skills。 | NOASSERTION | 1+ | 仅索引 · 上游可访问 |
| [JetBrains/rider-skills](https://github.com/JetBrains/rider-skills) | 20 | .NET/GameDev 向 Rider Agent Skills。 | Apache-2.0 | 7 | 仅索引 · 上游可访问 |
| [PSPDFKit-labs/nutrient-agent-skill](https://github.com/PSPDFKit-labs/nutrient-agent-skill) | 16 | Nutrient/PSPDFKit 文档 Agent Skill。 | MIT-0 | 20 | 仅索引 · 上游可访问 |
| [coinpaprika/skills](https://github.com/coinpaprika/skills) | 7 | CoinPaprika/DexPaprika 加密行情 Agent Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [CesiumGS/cesiumjs-skills](https://github.com/CesiumGS/cesiumjs-skills) | 160 | CesiumJS 开发精选官方 Agent Skills。 | Apache-2.0 | 1+ | 仅索引 · 上游可访问 |
| [ComPDFKit/compdf-skills](https://github.com/ComPDFKit/compdf-skills) | 104 | ComPDF 面向 Agent 的 PDF 处理 Skills。 | Other | 1+ | 仅索引 · 上游可访问 |
| [awslabs/hcls-agent-skills](https://github.com/awslabs/hcls-agent-skills) | 26 | AWS 医疗与生命科学官方 Agent Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [awslabs/startups](https://github.com/awslabs/startups) | 16 | AWS Startups 官方插件/Skills/工具资源库。 | Apache-2.0 | 1+ | 仅索引 · 上游可访问 |
| [lightonai/next-plaid](https://github.com/lightonai/next-plaid) | 541 | LightOn 语义/多向量代码搜索 Tools Skills。 | Apache-2.0 | 1+ | 仅索引 · 上游可访问 |
| [mckinsey/agents-at-scale-ark](https://github.com/mckinsey/agents-at-scale-ark) | 422 | McKinsey Agents at Scale / ARK 插件 Skills。 | Apache-2.0 | 1+ | 仅索引 · 上游可访问 |
| [getsentry/warden](https://github.com/getsentry/warden) | 402 | Sentry 本地/PR AI 代码评审 Agents Skills。 | Other | 1+ | 仅索引 · 上游可访问 |
| [adobe/spectrum-design-data](https://github.com/adobe/spectrum-design-data) | 151 | Adobe Spectrum 设计令牌与组件 Skills。 | Other | 1+ | 仅索引 · 上游可访问 |
| [microsoft/aspire-skills](https://github.com/microsoft/aspire-skills) | 86 | .NET Aspire 官方 Agent Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [microsoft/dataverse-business-skills](https://github.com/microsoft/dataverse-business-skills) | 49 | Dataverse 业务开发官方 Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [microsoft/power-cat-skills](https://github.com/microsoft/power-cat-skills) | 45 | Power Platform CAT 官方 Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [microsoft/agent365-skills](https://github.com/microsoft/agent365-skills) | 36 | Microsoft 365 Agent 官方 Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [microsoft/teams-platform-skills](https://github.com/microsoft/teams-platform-skills) | 7 | Teams 平台开发官方 Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [microsoft/code-optimizations-skills](https://github.com/microsoft/code-optimizations-skills) | 4 | 代码优化官方 Agent Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [TencentCloudBase/CloudBase-AI-Toolkit](https://github.com/TencentCloudBase/CloudBase-AI-Toolkit) | 1,092 | 腾讯云 CloudBase AI Toolkit（含 Agent Skills）。 | Other | 多 | 仅索引 · 上游可访问 |
| [Unity-Technologies/skills](https://github.com/Unity-Technologies/skills) | 712 | Unity 官方 AI Agent Skills 集合（项目/CLI/UI/多人/IAP 等）。 | MIT | 官方 13+ | 仅索引 · 上游可访问 |
| [auth0/agent-skills](https://github.com/auth0/agent-skills) | 48 | Auth0 官方 Agent Skills。 | Apache-2.0 | 多 | 仅索引 · 上游可访问 |
| [rstackjs/agent-skills](https://github.com/rstackjs/agent-skills) | 93 | Rstack 官方 Agent Skills 合集。 | MIT | 多 | 仅索引 · 上游可访问 |
| [AtlasCloudAI/atlas-cloud-skills](https://github.com/AtlasCloudAI/atlas-cloud-skills) | 29 | Atlas Cloud 图像/视频与多模型 Agent Skills。 | Other | 20 | 仅索引 · 上游可访问 |
| [Starchild-ai-agent/official-skills](https://github.com/Starchild-ai-agent/official-skills) | 25 | Starchild 官方 Skills。 | Other | 11 | 仅索引 · 上游可访问 |
| [powersync-ja/agent-skills](https://github.com/powersync-ja/agent-skills) | 18 | PowerSync 官方 Agent Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [nocodb/agent-skills](https://github.com/nocodb/agent-skills) | 16 | NocoDB Agent Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [Tencent-RTC/agent-skills](https://github.com/Tencent-RTC/agent-skills) | 12 | 腾讯 RTC（Chat/Call/Live 等）集成 Agent Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [webull-inc/webull-openapi-skills](https://github.com/webull-inc/webull-openapi-skills) | 11 | Webull OpenAPI Agent Skills。 | Apache-2.0 | 多 | 仅索引 · 上游可访问 |
| [mailtrap/mailtrap-skills](https://github.com/mailtrap/mailtrap-skills) | 10 | Mailtrap 官方邮件测试 Agent Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [exasol-labs/exasol-agent-skills](https://github.com/exasol-labs/exasol-agent-skills) | 10 | Exasol 数据库 Agent Skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [2ChatCo/agent-skills](https://github.com/2ChatCo/agent-skills) | 10 | WhatsApp/SMS/电话 Agent Skills。 | Other | 8 | 仅索引 · 上游可访问 |
| [apify/agent-skills](https://github.com/apify/agent-skills) | 2,362 | Apify 官方 5 条：ultimate-scraper/actor-development/actorization/output-schema/sdk-integration；npx skills add。社区精选见 apify/awesome-skills。 | Apache-2.0 | 5 | 仅索引 · 上游可访问 |
| [WordPress/agent-skills](https://github.com/WordPress/agent-skills) | 2,093 | WordPress 官方 17 条：blocks/themes/plugins/REST/Playground 等；npx skills add WordPress/agent-skills。 | GPL-2.0-or-later | 17 | 仅索引 · 上游可访问 |
| [langchain-ai/langchain-skills](https://github.com/langchain-ai/langchain-skills) | 1,190 | LangChain/LangGraph/Deep Agents 21 条技能；npx skills add langchain-ai/langchain-skills。早期开发。 | README 未单列 SPDX | 21 | 仅索引 · 上游可访问 |
| [getsentry/skills](https://github.com/getsentry/skills) | 974 | Sentry 团队官方开发技能约 27 条 + 2 子代理；npx skills add getsentry/skills。产品接入技能另见 getsentry/sentry-for-ai。 | Apache-2.0 | 约 27 | 仅索引 · 上游可访问 |
| [planetscale/database-skills](https://github.com/planetscale/database-skills) | 651 | PlanetScale 官方数据库技能：mysql/postgres/vitess/neki；npx skills add planetscale/database-skills。 | README 未单列 SPDX | 4 | 仅索引 · 上游可访问 |
| [posit-dev/skills](https://github.com/posit-dev/skills) | 488 | Posit 官方 Claude 技能：R 包/Shiny/Quarto/Connect/GitHub PR 等分类；npx skills add posit-dev/skills。 | MIT | 约 20+ | 仅索引 · 上游可访问 |
| [elevenlabs/skills](https://github.com/elevenlabs/skills) | 438 | ElevenLabs 官方 TTS/STT/agents/SFX/music/dubbing 等 10 条；npx skills add elevenlabs/skills。 | MIT | 10 | 仅索引 · 上游可访问 |
| [microsoft/skills-for-copilot-studio](https://github.com/microsoft/skills-for-copilot-studio) | 428 | 微软 Copilot Studio STANDARD agent YAML 插件：manage/author/test/advisor 四子代理。实验性、非官方支持产品。 | README 未单列 SPDX | 4 子代理 | 仅索引 · 上游可访问 |
| [microsoft/win-dev-skills](https://github.com/microsoft/win-dev-skills) | 406 | 微软 WinUI 3 / Windows App SDK 技能 8 条 + winui-dev 编排代理；Copilot/Claude/Codex 插件市场。Preview。 | MIT | 8 | 仅索引 · 上游可访问 |
| [amd/skills](https://github.com/amd/skills) | 322 | AMD 官方 Agent Skills：Ryzen AI 本地推理、Instinct LLM serving、ROCm 诊断等；npx skills add amd/skills。 | MIT | 约 7 | 仅索引 · 上游可访问 |
| [databricks/databricks-agent-skills](https://github.com/databricks/databricks-agent-skills) | 293 | Databricks 官方稳定技能 29 条（core/jobs/pipelines/Unity Catalog 等）；databricks aitools install 与多宿主插件市场。 | README 未单列 SPDX | 29 | 仅索引 · 上游可访问 |
| [vercel/vercel-plugin](https://github.com/vercel/vercel-plugin) | 273 | Vercel 官方插件：35 条生态技能 + 3 专家代理 + 知识图谱；npx plugins add vercel/vercel-plugin。 | Apache-2.0 | 35 | 仅索引 · 上游可访问 |
| [mongodb/agent-skills](https://github.com/mongodb/agent-skills) | 181 | MongoDB 官方 Atlas 插件 + 查询/schema/Search/Vector 技能；npx skills add mongodb/agent-skills。 | README 未单列 SPDX | 官方插件包 | 仅索引 · 上游可访问 |
| [langchain-ai/langsmith-skills](https://github.com/langchain-ai/langsmith-skills) | 153 | LangSmith 观测技能 3 条：trace/dataset/evaluator；npx skills add langchain-ai/langsmith-skills。 | README 未单列 SPDX | 3 | 仅索引 · 上游可访问 |
| [black-forest-labs/skills](https://github.com/black-forest-labs/skills) | 114 | Black Forest Labs FLUX 图像/视频官方技能：prompt 实践、BFL API、FLUX 3 视频套件；npx skills add。 | MIT | 约 10 | 仅索引 · 上游可访问 |
| [firecrawl/skills](https://github.com/firecrawl/skills) | 98 | Firecrawl 官方技能目录（CI 同步）：core CLI/MCP、build SDK、workflows；npx skills add firecrawl/skills。 | ISC | 核心+构建+工作流 | 仅索引 · 上游可访问 |
| [wandb/skills](https://github.com/wandb/skills) | 67 | Weights & Biases 官方训练/评测技能 3 条（experimental）；npx skills add wandb/skills。 | README 未单列 SPDX | 3 | 仅索引 · 上游可访问 |
| [replicate/skills](https://github.com/replicate/skills) | 55 | Replicate 官方模型检索/对比/运行/发布与图视频 prompting 7 条；npx skills add replicate/skills。 | README 未单列 SPDX | 7 | 仅索引 · 上游可访问 |
| [vercel-labs/agent-browser](https://github.com/vercel-labs/agent-browser) | 41,822 | Vercel 官方浏览器自动化 CLI + 可安装 Agent Skill（发现桩 + CLI 热加载 core）；npx skills add vercel-labs/agent-browser。仓库名含 agent。 | Apache-2.0 | CLI + 发现技能 | 仅索引 · 上游可访问 |
| [microsoft/playwright-cli](https://github.com/microsoft/playwright-cli) | 13,042 | 微软 Playwright CLI with SKILLS：playwright-cli install --skills，面向编码代理的浏览器 CLI（相对 MCP 更省 token）。 | Apache-2.0 | CLI + 技能套件 | 仅索引 · 上游可访问 |
| [figma/mcp-server-guide](https://github.com/figma/mcp-server-guide) | 1,952 | Figma 官方 MCP 指南仓：Cursor/Claude 插件含 Agent Skills；另有 video-interaction-mapper / generate-project-plan 独立工作流技能。README 标明 Beta。 | README 未单列 SPDX | 官方插件技能 + 2 工作流 | 仅索引 · 上游可访问 |
| [higgsfield-ai/skills](https://github.com/higgsfield-ai/skills) | 853 | Higgsfield 官方 9 条：generate/soul-id/photoshoot/brandkit/marketplace-cards/websites/explainer/thumbnail/game-generation；npx skills add higgsfield-ai/skills。 | MIT | 9 | 仅索引 · 上游可访问 |
| [NVIDIA-BioNeMo/bionemo-agent-toolkit](https://github.com/NVIDIA-BioNeMo/bionemo-agent-toolkit) | 445 | NVIDIA BioNeMo 生命科学官方技能：Boltz-2/DiffDock/Evo2/GenMol/OpenFold/RFdiffusion/Parabricks 等 NIM 与工作流；npx skills add。双许可。 | Apache-2.0 / CC-BY-4.0 文档 | 约 30+ | 仅索引 · 上游可访问 |
| [neondatabase/postgres-skills](https://github.com/neondatabase/postgres-skills) | 29 | Neon 官方厂商无关 Postgres 最佳实践技能（schema/索引/查询）；npx skills add neondatabase/postgres-skills。与 neondatabase/agent-skills 并列。 | Apache-2.0 | 1+ | 仅索引 · 上游可访问 |
| [TheQtCompanyRnD/agent-skills](https://github.com/TheQtCompanyRnD/agent-skills) | 400 | Qt 官方 12 条：C++/QML review、UI、docs、profiler、test、Figma tokens/components、CMake；Claude 插件市场 + npx skills add + Gemini 扩展。 | BSD-3-Clause | 12 | 仅索引 · 上游可访问 |
| [NVIDIA/nvidia-kaggle](https://github.com/NVIDIA/nvidia-kaggle) | 309 | NVIDIA 官方 Kaggle 插件：竞赛综述/writeup/kernel 复现/提交；Codex/Claude 插件市场 + SKILL.md。 | MIT | 1 + 市场插件 | 仅索引 · 上游可访问 |
| [huggingface/pwc-cli](https://github.com/huggingface/pwc-cli) | 112 | Hugging Face 官方 Papers with Code CLI + `pwc skills add` 生成匹配版本的 Agent Skill。 | README 未单列 SPDX | CLI + 1 技能 | 仅索引 · 上游可访问 |
| [elastic/elastic-docs-skills](https://github.com/elastic/elastic-docs-skills) | 71 | Elastic 官方文档工作流技能目录；Claude 插件市场 + npx skills add elastic/elastic-docs-skills。 | Apache-2.0 | 文档技能目录 | 仅索引 · 上游可访问 |
| [huggingface/transformers-to-mlx](https://github.com/huggingface/transformers-to-mlx) | 51 | Hugging Face 官方：把 transformers LLM 移植到 mlx-lm 的 Agent Skill（`uvx hf skills add`）。 | README 未单列 SPDX | 1 | 仅索引 · 上游可访问 |
| [NVIDIA/nurec-skills](https://github.com/NVIDIA/nurec-skills) | 34 | NVIDIA Omniverse NuRec 官方 6 条：nurec-index/datasets/ncore/nre/asset-harvester/nurec-fixer。 | CC-BY-4.0 AND Apache-2.0 | 6 | 仅索引 · 上游可访问 |
| [huggingface/s2-cli](https://github.com/huggingface/s2-cli) | 27 | Hugging Face 官方 Semantic Scholar CLI + SKILL.md（引用/被引/检索）。 | README 未单列 SPDX | CLI + 1 技能 | 仅索引 · 上游可访问 |
| [huggingface/physics-intern](https://github.com/huggingface/physics-intern) | 21 | Hugging Face PhysicsIntern：理论物理/数学研究工作流，8 条 slash 技能，适配 Claude/Codex/OpenCode/Pi。 | README 未单列 SPDX | 8 | 仅索引 · 上游可访问 |
| [elastic/integration-skills](https://github.com/elastic/integration-skills) | 15 | Elastic 官方集成包技能：research/create-integration + CEL/ingest/ECS 等域技能；npx skills add。Beta。 | Apache-2.0 | 2 顶层 + 11 域 | 仅索引 · 上游可访问 |
| [trycourier/courier-skills](https://github.com/trycourier/courier-skills) | 13 | Courier 官方通知技能：email/SMS/push/inbox/Slack/Teams/WhatsApp；npx skills add trycourier/courier-skills。 | MIT | 1 包（多参考） | 仅索引 · 上游可访问 |
| [NVIDIA/digital-health-skills](https://github.com/NVIDIA/digital-health-skills) | 10 | NVIDIA Digital Health 官方临床 ASR 四段技能：setup/build/eval/finetune。 | Apache-2.0 | 4 | 仅索引 · 上游可访问 |
| [astronomer/agents](https://github.com/astronomer/agents) | 432 | Astronomer 官方 Airflow/数仓技能 20+（DAG/dbt/lineage/分析）+ MCP；npx skills add astronomer/agents。 | Apache-2.0 | 20+ | 仅索引 · 上游可访问 |
| [remix-run/agent-skills](https://github.com/remix-run/agent-skills) | 137 | Remix 官方 React Router 三模式技能（已归档，后继 `npx skills add remix-run/react-router --skill react-router`）。 | MIT | 3（已归档） | 仅索引 · 上游已归档 |
| [sanity-io/agent-toolkit](https://github.com/sanity-io/agent-toolkit) | 180 | Sanity 官方 4 条技能 + MCP/Claude/Cursor/Codex 插件；npx skills add sanity-io/agent-toolkit。 | MIT | 4 | 仅索引 · 上游可访问 |
| [coderabbitai/skills](https://github.com/coderabbitai/skills) | 165 | CodeRabbit 官方 code-review / autofix 技能，适配 35+ 代理；npx skills add coderabbitai/skills。 | MIT | 2 | 仅索引 · 上游可访问 |
| [anthropics/commerce-agents](https://github.com/anthropics/commerce-agents) | 2,094 | Anthropic 购物与商户 Agent 参考蓝图（prompt/skills/工具契约）。 | Apache-2.0 | 多 | 仅索引 · 上游可访问 |
| [Shopify/claude-for-commerce-examples](https://github.com/Shopify/claude-for-commerce-examples) | 104 | Shopify 对 Anthropic commerce-agents 的店面/商户实现示例。 | Apache-2.0 | 示例 | 仅索引 · 上游可访问 |
| [alpacahq/alpaca-skills](https://github.com/alpacahq/alpaca-skills) | 143 | Alpaca Trading/Broker API 官方 Agent Skills。 | Apache-2.0 | 多 | 仅索引 · 上游可访问 |
| [coinbase/agentic-wallet-skills](https://github.com/coinbase/agentic-wallet-skills) | 126 | Coinbase Agentic Wallet 官方技能（awal CLI）。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [quark-clouddrive/quarkclouddrive_offical](https://github.com/quark-clouddrive/quarkclouddrive_offical) | 37 | 夸克网盘官方 Skill：Agent 内管理/检索网盘文件。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [snyk/agent-scan](https://github.com/snyk/agent-scan) | 3,013 | Snyk 官方：扫描 AI agents/MCP/skills 安全风险。 | Apache-2.0 | 工具 | 仅索引 · 上游可访问 |
| [okx/agent-skills](https://github.com/okx/agent-skills) | 170 | OKX 官方交易/组合/行情/机器人 Agent Skills（okx CLI）。 | MIT | 9 | 仅索引 · 上游可访问 |
| [clay-run/agent-plugins](https://github.com/clay-run/agent-plugins) | 110 | Clay 官方 GTM/ enrichment Agent Skills+MCP+CLI。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [GoogleCloudPlatform/cxas-scrapi](https://github.com/GoogleCloudPlatform/cxas-scrapi) | 95 | Google CX Agent Studio 官方 Python API/CLI/Skills。 | Apache-2.0 | 多 | 仅索引 · 上游可访问 |
| [resemble-ai/detect-skill](https://github.com/resemble-ai/detect-skill) | 78 | Resemble AI 官方深伪检测/媒体安全 Agent Skill。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [polars-inc/skills](https://github.com/polars-inc/skills) | 76 | Polars 官方 AI Agent Skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [motherduckdb/agent-skills](https://github.com/motherduckdb/agent-skills) | 55 | MotherDuck 官方 22 个 Agent Skills：连接/SQL/Dive/管线。 | MIT | 22 | 仅索引 · 上游可访问 |
| [confluentinc/agent-skills](https://github.com/confluentinc/agent-skills) | 54 | Confluent 官方流处理/事件流 Agent Skills。 | Apache-2.0 | 多 | 仅索引 · 上游可访问 |
| [metalbear-co/skills](https://github.com/metalbear-co/skills) | 27 | MetalBear 官方用户 Agent Skills 包。 | MIT | 多 | 仅索引 · 上游可访问 |
| [Hashnode/gql-skill](https://github.com/Hashnode/gql-skill) | 16 | Hashnode GraphQL API 官方可安装 Agent Skill。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [transloadit/skills](https://github.com/transloadit/skills) | 3 | Transloadit 官方媒体处理 Agent Skills。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [callstackincubator/agent-skills](https://github.com/callstackincubator/agent-skills) | 1,637 | Callstack：面向 React Native 的 Agent Skills 集合。 | MIT | 多 | 仅索引 · 上游可访问 |
| [Kotlin/kotlin-agent-skills](https://github.com/Kotlin/kotlin-agent-skills) | 1,032 | Kotlin 官方：Kotlin 项目可用的 AI Agent Skills。 | Apache-2.0 | 多 | 仅索引 · 上游可访问 |
| [laravel/agent-skills](https://github.com/laravel/agent-skills) | 713 | Laravel 官方 Agent Skills（Cloud/LSP/Nightwatch 等）。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [dbt-labs/dbt-agent-skills](https://github.com/dbt-labs/dbt-agent-skills) | 700 | dbt Labs 官方：面向 dbt 工作流的 Agent Skills 集合。 | Apache-2.0 | 多 | 仅索引 · 上游可访问 |
| [makenotion/claude-code-notion-plugin](https://github.com/makenotion/claude-code-notion-plugin) | 478 | Notion 官方 Claude Code Notion 插件与技能。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [contentful/skill-kit](https://github.com/contentful/skill-kit) | 66 | Contentful 官方：用 TypeScript 状态机构建 Agent Skills 的 SDK。 | MIT | 3 | 仅索引 · 上游可访问 |
| [apache/magpie](https://github.com/apache/magpie) | 88 | Apache 官方项目维护 Agent Skills（分诊/PR/发版/安全等配方族） | Apache-2.0 | 多 | 仅索引 · 上游可访问 |
| [atlassian/forge-skills](https://github.com/atlassian/forge-skills) | 21 | Atlassian Forge 官方 Skills 插件（脚手架、审查、调试、安全） | Apache-2.0 | 6 | 仅索引 · 上游可访问 |
| [zoom/skills](https://github.com/zoom/skills) | 74 | Zoom 开发平台官方 Skills（REST/SDK/MCP 路由） | MIT | 20+ | 仅索引 · 上游可访问 |
| [cashfree/agent-skills](https://github.com/cashfree/agent-skills) | 20 | Cashfree 支付集成 Agent Skills（npx 安装多框架） | MIT | 20+ | 仅索引 · 上游可访问 |
| [publora/skills](https://github.com/publora/skills) | 47 | Publora 官方社交发帖/排期 Agent Skills（经 MCP） | Unknown | 9 | 仅索引 · 上游可访问 |
| [heygen-com/hyperframes-community-skills](https://github.com/heygen-com/hyperframes-community-skills) | 67 | HeyGen HyperFrames 社区维护工作流 Skills | Unknown | 若干 | 仅索引 · 上游可访问 |
| [microsoft/hve-core](https://github.com/microsoft/hve-core) | 1,446 | 微软 Hypervelocity Engineering：面向 GitHub Copilot 的指令/提示/代理/技能组件集 | MIT | 多 | 仅索引 · 上游可访问 |
| [EpicGames/unreal-engine-skills-for-claude-code-plugin](https://github.com/EpicGames/unreal-engine-skills-for-claude-code-plugin) | 275 | Epic 官方 Unreal Editor Claude Code 插件：unreal-mcp 技能 + 30+ MCP toolset | Unknown | 约 1+ | 仅索引 · 上游可访问 |
| [matlab/agent-skills-playground](https://github.com/matlab/agent-skills-playground) | 176 | MathWorks MATLAB/Simulink Agent Skills 实验沙箱（官方 playground） | Unknown | 多 | 仅索引 · 上游可访问 |
| [slackapi/slack-skills-plugin](https://github.com/slackapi/slack-skills-plugin) | 127 | Slack 官方技能插件：Slack MCP + Developer Skills，兼容 Claude/Codex/Cursor | MIT | 多 | 仅索引 · 上游可访问 |
| [pulumi/agent-skills](https://github.com/pulumi/agent-skills) | 68 | Pulumi 官方 IaC Agent Skills：迁移/密钥/代码转换等 agentskills.io 技能 | Apache-2.0 | 多 | 仅索引 · 上游可访问 |
| [catalystbyzoho/agent-skills](https://github.com/catalystbyzoho/agent-skills) | 60 | Zoho Catalyst 官方 Agent Skills：部署就绪代码与 Zoho MCP 基础设施 | Unknown | 多 | 仅索引 · 上游可访问 |
| [huaweicloud/huaweicloud-devkit](https://github.com/huaweicloud/huaweicloud-devkit) | 47 | 华为云官方 AI 代理 DevKit：云知识技能 + KooCLI + 安全护栏 | Apache-2.0 | 多 | 仅索引 · 上游可访问 |
| [AgentEra/Agently-Skills](https://github.com/AgentEra/Agently-Skills) | 26 | Agently 框架官方 Agent Skills 集合 | Unknown | 多 | 仅索引 · 上游可访问 |
| [ultralytics/skills](https://github.com/ultralytics/skills) | 20 | Ultralytics 官方 YOLO Agent Skills：训练/推理/跟踪/导出 | AGPL-3.0 | 约 12 | 仅索引 · 上游可访问 |
| [kestra-io/agent-skills](https://github.com/kestra-io/agent-skills) | 18 | Kestra 官方工作流编排 Agent Skills 集合 | Unknown | 约 10 | 仅索引 · 上游可访问 |
| [preset-io/agent-skills](https://github.com/preset-io/agent-skills) | 11 | Preset/Superset 官方 BI Agent Skills（含 Snowflake Cortex） | Unknown | 约 8 | 仅索引 · 上游可访问 |
| [vmware-skills/VMware-AIops](https://github.com/vmware-skills/VMware-AIops) | 72 | VMware vCenter/ESXi 监控与运维 Claude Skills（monitor + aiops） | MIT | 4 | 仅索引 · 上游可访问 |
| [vmware-skills/VMware-Monitor](https://github.com/vmware-skills/VMware-Monitor) | 12 | 只读 VMware vCenter/ESXi 监控 Skill（强制只读安全） | MIT | 4 | 仅索引 · 上游可访问 |
| [scenario-labs/skills](https://github.com/scenario-labs/skills) | 11 | Scenario 官方：图像/视频/音频/纹理/3D 工作流 Agent Skills | MIT | 61 | 仅索引 · 上游可访问 |
| [SalesforceAIResearch/agentforce-adlc](https://github.com/SalesforceAIResearch/agentforce-adlc) | 105 | Agentforce 开发生命周期：Claude Code skills + Agent Script DSL | CC-BY-4.0 | 3 | 仅索引 · 上游可访问 |
| [basecamp/basecamp-cli](https://github.com/basecamp/basecamp-cli) | 272 | Basecamp 官方 CLI 与 Agent Skills | MIT | 2 | 仅索引 · 上游可访问 |
| [aws/tools-for-devops-agent](https://github.com/aws/tools-for-devops-agent) | 59 | AWS DevOps Agent 开源 skills / 自定义 agents 工具包 | Apache-2.0 | 多 | 仅索引 · 上游可访问 |
| [kevmoo/dash_skills](https://github.com/kevmoo/dash_skills) | 144 | Dart/Flutter 生态 Agent Skills（dash_skills） | Apache-2.0 | 多 | 仅索引 · 上游可访问 |
| [VapiAI/skills](https://github.com/VapiAI/skills) | 65 | Vapi 官方语音 AI Agent Skills（创建助手/工具/活动等），兼容 skills.sh | MIT | 0 | 仅索引 · 上游可访问 |
| [didit-protocol/skills](https://github.com/didit-protocol/skills) | 26 | Didit 身份核验官方 12 个生产级 Agent Skills（KYC/AML/生物识别等） | MIT | 12 | 仅索引 · 上游可访问 |
| [aliyun/maxcompute-semantic](https://github.com/aliyun/maxcompute-semantic) | 13 | 阿里云 MaxCompute 语义层 CLI + 可移植 SKILL.md：为代理提供表/指标/JOIN 上下文与 SQL 审查执行。 | Apache-2.0 | 1 bundle + CLI | 仅索引 · 上游可访问 |
| [UiPath/coder_eval](https://github.com/UiPath/coder_eval) | 129 | UiPath 开源「编码代理的 Playwright」：沙箱 YAML 套件评测技能/MCP/CLI，可作 CI 门禁。 | Apache-2.0 | 评测框架（含 Claude 插件） | 仅索引 · 上游可访问 |
| [langfuse/skills](https://github.com/langfuse/skills) | 276 | Langfuse 官方 Agent Skills：教代理做 tracing / prompt / evaluation。 | MIT | ~4+ | 仅索引 · 上游可访问 |
| [NVIDIA-Omniverse/usd-convert-cad](https://github.com/NVIDIA-Omniverse/usd-convert-cad) | 24 | NVIDIA Omniverse 官方 CAD→OpenUSD 转换 Agent Skill。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [spotify/portal-ai-plugins](https://github.com/spotify/portal-ai-plugins) | 1,758 | Spotify Portal AI Plugins：把 Portal CLI 工作流接入 Claude/Codex/Cursor。 | Apache-2.0 | 插件 | 仅索引 · 上游可访问 |
| [openai/role-specific-plugins](https://github.com/openai/role-specific-plugins) | 544 | OpenAI 官方角色化 Codex 插件模板（销售/数据/产品设计等）。 | MIT | 模板集 | 仅索引 · 上游可访问 |
| [columnar-tech/skills](https://github.com/columnar-tech/skills) | 8 | Columnar 的 4 个可安装技能：ADBC 数据库连接、dbc 驱动管理、databow 查询及 DuckDB ADBC 扩展。 | Apache-2.0 | 4 | 仅索引 · 上游可访问 |
| [SynaLinks/synalog](https://github.com/SynaLinks/synalog) | 12 | Synalog 随项目提供的技能：指导 Agent 编写、校验和运行编译为 SQL 的 Datalog 规则，查询数据库及数据文件。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [owid/skills](https://github.com/owid/skills) | 5 | Our World in Data 官方技能：查找图表与文章、获取背后数据及元数据、嵌入图表，并注明原始数据来源。 | CC-BY-4.0 | 1 | 仅索引 · 上游可访问 |
| [mapbox/mapbox-agent-skills](https://github.com/mapbox/mapbox-agent-skills) | 80 | Mapbox 官方维护的 20 条 Agent Skills，涵盖网页/移动地图、制图、地理数据可视化、导航与 MCP 集成；可通过 npx skills add 安装。 | MIT | 20 | 仅索引 · 上游可访问 |
| [neo4j-contrib/gds-agent](https://github.com/neo4j-contrib/gds-agent) | 98 | Neo4j 图数据科学 MCP 服务与 1 条可安装 Agent Skill，覆盖 GDS/Aura 图分析、图投影工作流与故障排查。 | MIT | 1+MCP | 仅索引 · 上游可访问 |
| [apache/datafusion-python](https://github.com/apache/datafusion-python) | 606 | Apache DataFusion Python 提供 1 条可安装的数据框/SQL Agent Skill，另含 4 条贡献者维护技能，覆盖 Arrow 数据读取、表达式与查询常见问题。 | Apache-2.0 | 1（另4条维护技能） | 仅索引 · 上游可访问 |
| [espressif/esp-dl](https://github.com/espressif/esp-dl) | 1,164 | 乐鑫 ESP-DL 内含 4 条 Agent Skills，覆盖算子实现、量化精度迭代调优与 ESP32-S3/P4 的 PIE SIMD 优化。 | MIT | 4 | 仅索引 · 上游可访问 |
| [graphistry/graphistry-skills](https://github.com/graphistry/graphistry-skills) | 3 | Graphistry 官方维护的 9 条公开 Agent Skills，覆盖图 ETL、GFQL 查询、REST/MCP 集成、可视化与 PyGraphistry AI 工作流。 | BSD-3-Clause | 9（公开技能） | 仅索引 · 上游可访问 |
| [AgoraIO/skills](https://github.com/AgoraIO/skills) | 83 | 声网官方可安装 Agent Skill，覆盖语音 AI、实时音视频、消息、录制、令牌配置与 Agora CLI/MCP 工作流。 | MIT | 1 | 仅索引 · 上游可访问 |
| [basecamp/skills](https://github.com/basecamp/skills) | 73 | 37signals 官方 Agent Skills：通过产品 CLI 操作 Basecamp/HEY/Fizzy；npx skills add basecamp/skills。 | NOASSERTION | 3 | 仅索引 · 上游可访问 |
| [NVIDIA-TAO/tao-skill-bank](https://github.com/NVIDIA-TAO/tao-skill-bank) | 89 | NVIDIA 官方 TAO Agent Skills 库（模型/数据/平台/应用），Claude/Codex 插件市场；从 release tag 安装。 | Apache-2.0 | corpus | 仅索引 · 上游可访问 |
| [evilmartians/agent-skills](https://github.com/evilmartians/agent-skills) | 45 | Evil Martians 出品 Agent Skills（如 llms-visibility）；支持 npx skills add 与 Claude 插件市场安装。 | MIT | 5+ | 仅索引 · 上游可访问 |
| [timescale/pg-aiguide](https://github.com/timescale/pg-aiguide) | 1,849 | Timescale Postgres AI 指南：MCP 与可安装 postgres Agent Skill/插件；npx skills add timescale/pg-aiguide。 | Apache-2.0 | 1+ | 仅索引 · 上游可访问 |
| [GPUtw-ai/GPUtw-Skill](https://github.com/GPUtw-ai/GPUtw-Skill) | 54 | GPUtw.ai 官方技能：教 Claude/Codex/Cursor/Copilot/Gemini 使用 GPUtw GPU 云 REST API。 | MIT | 1 | 仅索引 · 上游可访问 |
| [docker/skills](https://github.com/docker/skills) | 432 | Docker 官方技能库，帮助 AI 编码代理构建、测试、调试与优化容器；npx skills add docker/skills。 | Apache-2.0 | 多 | 仅索引 · 上游可访问 |
| [oracle/skills](https://github.com/oracle/skills) | 861 | Oracle 精选开源可安装技能（数据库等）；npx skills add oracle/skills/db。 | UPL-1.0 | 多 | 仅索引 · 上游可访问 |
| [apollographql/skills](https://github.com/apollographql/skills) | 115 | Apollo GraphQL 官方 Agent Skills；npx skills add apollographql/skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [UiPath/skills](https://github.com/UiPath/skills) | 165 | UiPath 技能库，让代理调用 UiPath 能力；npx skills add UiPath/skills。 | MIT | 5+ | 仅索引 · 上游可访问 |
| [railwayapp/railway-skills](https://github.com/railwayapp/railway-skills) | 327 | Railway 官方代理技能，用于在 Railway 部署与运维；/plugin install railway@claude-plugins-official。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [modular/skills](https://github.com/modular/skills) | 199 | Modular 官方 Mojo 与 MAX 开发 Agent Skills；Claude 插件市场安装。 | NOASSERTION | 多 | 仅索引 · 上游可访问 |
| [temporalio/skill-temporal-developer](https://github.com/temporalio/skill-temporal-developer) | 222 | Temporal 官方开发技能；npx skills add temporalio/skill-temporal-developer。 | MIT | 1 | 仅索引 · 上游可访问 |
| [neo4j-contrib/neo4j-skills](https://github.com/neo4j-contrib/neo4j-skills) | 113 | Neo4j 技能库（含 Cypher）；npx skills add neo4j-contrib/neo4j-skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [probabl-ai/skore-skills](https://github.com/probabl-ai/skore-skills) | 132 | probabl 表格数据科学技能，为 AI 代理加护栏（scikit-learn/skore 生态）；通过 skore CLI 安装。 | BSD-3-Clause | 30 | 仅索引 · 上游可访问 |
| [sonilo-ai/skills](https://github.com/sonilo-ai/skills) | 115 | Sonilo 官方技能：授权音乐、音效、配音与闪避 API；npx skills add 与 Claude 插件。 | MIT | 多 | 仅索引 · 上游可访问 |
| [butterbase-ai/butterbase-skills](https://github.com/butterbase-ai/butterbase-skills) | 533 | Butterbase.ai 官方技能插件；claude plugin add @butterbase/skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [AltimateAI/data-engineering-skills](https://github.com/AltimateAI/data-engineering-skills) | 125 | Altimate 数据工程技能；Claude 插件市场安装。 | MIT | 多 | 仅索引 · 上游可访问 |
| [open-mercato/skills](https://github.com/open-mercato/skills) | 210 | Open Mercato 企业级 AI 工程技能（100+，源自百万行 ERP 实践）；npx skills add open-mercato/skills。 | MIT | 100+ | 仅索引 · 上游可访问 |
| [iflytek/iFly-Skills](https://github.com/iflytek/iFly-Skills) | 218 | 科大讯飞官方技能：语音、OCR、翻译、校对与多模态；经 ClawHub / 腾讯 SkillHub 分发。 | Apache-2.0 | 10+ | 仅索引 · 上游可访问 |
| [huaweicloud/huaweicloud-skills](https://github.com/huaweicloud/huaweicloud-skills) | 51 | 华为云官方技能；npx skills add huaweicloud/huaweicloud-skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [modelstudioai/skills](https://github.com/modelstudioai/skills) | 57 | 阿里云百炼精选验证 Agent Skills；经 npx skills add modelstudioai/cli 安装。 | Apache-2.0 | 多 | 仅索引 · 上游可访问 |
| [aws-samples/sample-apex-skills](https://github.com/aws-samples/sample-apex-skills) | 81 | AWS 示例精选平台工程 Agent 技能，NPX 安装器分发。 | MIT-0 | 多 | 仅索引 · 上游可访问 |
| [apache/doris-skills](https://github.com/apache/doris-skills) | 46 | Apache Doris 官方代理技能；npx skills add apache/doris-skills。 | Apache-2.0 | 14 | 仅索引 · 上游可访问 |
| [clerk/skills](https://github.com/clerk/skills) | 83 | Clerk 官方 AI 技能；npx skills add clerk/skills。 | Unknown | 多 | 仅索引 · 上游可访问 |
| [monte-carlo-data/mc-agent-toolkit](https://github.com/monte-carlo-data/mc-agent-toolkit) | 92 | Monte Carlo 官方工具包：数据可观测性技能与插件；Claude 插件市场安装。 | Apache-2.0 | 多 | 仅索引 · 上游可访问 |
| [squirrelscan/skills](https://github.com/squirrelscan/skills) | 92 | squirrelscan 网站审计代理技能；npx skills add 或插件市场。 | MIT | 14 | 仅索引 · 上游可访问 |
| [ActiveCampaign/postmark-skills](https://github.com/ActiveCampaign/postmark-skills) | 46 | ActiveCampaign Postmark AI 技能集；npx skills add。 | MIT | 多 | 仅索引 · 上游可访问 |
| [syncfusion/maui-ui-components-skills](https://github.com/syncfusion/maui-ui-components-skills) | 61 | Syncfusion .NET MAUI 组件技能；npx 安装。 | Unknown | 多 | 仅索引 · 上游可访问 |
| [TencentCloudBase/skills](https://github.com/TencentCloudBase/skills) | 78 | 腾讯云开发 CloudBase Agent Skills；经 npx skills add 安装 cloudbase-skills。 | Unknown | 多 | 仅索引 · 上游可访问 |
| [TencentCloudBase/cloudbase-skills](https://github.com/TencentCloudBase/cloudbase-skills) | 34 | 腾讯云开发全栈应用技能；npx skills add TencentCloudBase/cloudbase-skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [Unity-Technologies/unity-agent-plugin](https://github.com/Unity-Technologies/unity-agent-plugin) | 373 | Unity 官方代理插件与技能；Claude 插件市场安装。 | NOASSERTION | 5+ | 仅索引 · 上游可访问 |
| [VeryGoodOpenSource/vgv-ai-flutter-plugin](https://github.com/VeryGoodOpenSource/vgv-ai-flutter-plugin) | 166 | Very Good Ventures Flutter/Dart AI 插件（15 条技能）；Claude 插件市场安装。 | MIT | 15 | 仅索引 · 上游可访问 |
| [runpod/runpod-plugins-official](https://github.com/runpod/runpod-plugins-official) | 46 | Runpod 官方插件与技能；npx skills add runpod/runpod-plugins-official。 | Apache-2.0 | 多 | 仅索引 · 上游可访问 |
| [datahub-project/datahub-skills](https://github.com/datahub-project/datahub-skills) | 42 | DataHub 官方代理技能：检索、富化、质量与连接器；npx skills add 或插件安装。 | Apache-2.0 | 多 | 仅索引 · 上游可访问 |
| [roboflow/computer-vision-skills](https://github.com/roboflow/computer-vision-skills) | 42 | Roboflow 计算机视觉工作流技能；Claude 插件市场安装。 | Apache-2.0 | 11 | 仅索引 · 上游可访问 |
| [contentful/skills](https://github.com/contentful/skills) | 39 | Contentful 官方技能；Claude 插件市场安装。 | MIT | 11 | 仅索引 · 上游可访问 |
| [exploreomni/omni-agent-skills](https://github.com/exploreomni/omni-agent-skills) | 40 | Omni BI 官方技能；npx skills add。 | NOASSERTION | 多 | 仅索引 · 上游可访问 |
| [nominal-io/skills](https://github.com/nominal-io/skills) | 40 | Nominal 官方技能；npx skills add 项目内安装。 | Apache-2.0 | 多 | 仅索引 · 上游可访问 |
| [panewslab/skills](https://github.com/panewslab/skills) | 45 | PANews 官方加密新闻技能包；npx skills add panewslab/skills。 | MIT | 9 | 仅索引 · 上游可访问 |
| [wix/skills](https://github.com/wix/skills) | 33 | Wix 官方技能；Claude 插件市场安装。 | MIT | 9 | 仅索引 · 上游可访问 |
| [genkit-ai/skills](https://github.com/genkit-ai/skills) | 32 | Genkit 官方技能；npx skills add genkit-ai/skills。 | Unknown | 4 | 仅索引 · 上游可访问 |
| [quarkusio/skills](https://github.com/quarkusio/skills) | 37 | Quarkus 官方技能；npx skills add。 | Apache-2.0 | 多 | 仅索引 · 上游可访问 |
| [digitalocean-labs/do-app-platform-skills](https://github.com/digitalocean-labs/do-app-platform-skills) | 36 | DigitalOcean Labs App Platform 技能：部署、迁移、网络与数据库；git clone 安装。 | MIT | 11 | 仅索引 · 上游可访问 |
| [coupler-io/skills](https://github.com/coupler-io/skills) | 35 | Coupler.io 营销/销售/财务/报表分析技能；Claude 插件市场安装。 | Unknown | 多 | 仅索引 · 上游可访问 |
| [inngest/inngest-skills](https://github.com/inngest/inngest-skills) | 28 | Inngest 官方 Agent Skills；npx skills add inngest/inngest-skills。 | NOASSERTION | 16 | 仅索引 · 上游可访问 |
| [datarobot-oss/datarobot-agent-skills](https://github.com/datarobot-oss/datarobot-agent-skills) | 27 | DataRobot 平台能力技能；npx ai-agent-skills install。 | Apache-2.0 | 24 | 仅索引 · 上游可访问 |
| [tscircuit/skill](https://github.com/tscircuit/skill) | 28 | tscircuit 官方电路设计技能；npx skills add tscircuit/skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [jfrog/jfrog-skills](https://github.com/jfrog/jfrog-skills) | 26 | JFrog 平台官方技能：制品、CVE 查询等；npx skills add。 | Apache-2.0 | 多 | 仅索引 · 上游可访问 |
| [crowdsecurity/crowdsec-skill](https://github.com/crowdsecurity/crowdsec-skill) | 24 | CrowdSec 官方技能，安装/配置/排障引擎；Claude 插件市场安装。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [intel/gpu-ai-skills](https://github.com/intel/gpu-ai-skills) | 27 | Intel GPU AI 技能：在 Intel GPU 上运行、基准测试与分析 HF 模型；git clone 安装。 | Apache-2.0 | 28 | 仅索引 · 上游可访问 |
| [joomcode/joompulse-skills](https://github.com/joomcode/joompulse-skills) | 52 | Joom 官方 Claude 技能：JoomPulse 数据驱动的 Mercado Livre 卖家工作流；插件市场安装。 | MIT | 18 | 仅索引 · 上游可访问 |
| [OptimNow/cloud-finops-skills](https://github.com/OptimNow/cloud-finops-skills) | 57 | OptimNow 云 FinOps 技能与 MCP（对齐 FinOps Foundation）；插件市场安装。 | NOASSERTION | 多 | 仅索引 · 上游可访问 |
| [usetrmnl/trmnl-agent-skills](https://github.com/usetrmnl/trmnl-agent-skills) | 26 | TRMNL 模板编写代理提示与技能；Claude 插件市场安装。 | MIT | 多 | 仅索引 · 上游可访问 |
| [momentic-ai/skills](https://github.com/momentic-ai/skills) | 14 | Momentic 官方 Agent Skills/MCP：让编码代理编写、运行并修复 Momentic E2E 测试。 | Unknown | 多 | 仅索引 · 上游可访问 |
| [CrowdStrike/fusion-skills](https://github.com/CrowdStrike/fusion-skills) | 20 | CrowdStrike Falcon Fusion 官方社区技能包，用于工作流自动化（MIT）。 | MIT | 6 | 仅索引 · 上游可访问 |
| [D-Robotics/rdk-skills](https://github.com/D-Robotics/rdk-skills) | 3 | 地瓜机器人 RDK 官方技能枢纽：板卡诊断、BSP、模型部署与 OE 工具链；代码与技能文档分开授权。 | Apache-2.0 (code); CC-BY-4.0 (skills/docs) | 97 | 仅索引 · 上游可访问 |
| [ForgeCAD/forgecad-public-kit](https://github.com/ForgeCAD/forgecad-public-kit) | 941 | ForgeCAD历史GitHub技能来源；当前固定公开Git快照无SKILL.md，README引导至产品文档。 | MIT | 0 | 仅索引 · 仅历史来源 |
| [fastah/ip-geofeed-skills](https://github.com/fastah/ip-geofeed-skills) | 7 | Fastah IP 地理馈送编写与审查技能，面向公开 RFC 8805 CSV，附可选地名检索 MCP。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [Amazon-Quick/Amazon-Quick-official-catalog](https://github.com/Amazon-Quick/Amazon-Quick-official-catalog) | 50 | Amazon-Quick/Amazon-Quick-official-catalog：当前复审口径为 103，具体公开分发范围见固定版本证据。 复审： 补充复审：当前103个技能清单路径含已弃用的skill-builder改名入口；skill-architect继承并更新固定检查评测、运行指标与资源布局。其他已审变化为图标/校验和及已核实的README迁移，改名不算双份新增能力。 | MIT-0 | 103 | 仅索引 · 上游可访问 |
| [lightpanda-io/agent-skill](https://github.com/lightpanda-io/agent-skill) | 102 | Apache Lightpanda 浏览器技能，覆盖 MCP、CLI 抓取、CDP 自动化及跨编码 Agent 的确定性 PandaScript 回放。 | Apache-2.0 | 2 | 仅索引 · 上游可访问 |
| [opendataloader-project/opendataloader-pdf](https://github.com/opendataloader-project/opendataloader-pdf) | 29,707 | OpenDataLoader PDF 产品附公开 Agent Skill，用于结构化提取、格式选择与运行时 CLI 发现；企业版 PDF/UA 服务另计。 复审：odl-fix强化before/head两端可编译且真正症状失败的回归、重复PDF正文不能被header过滤蒙蔽，发帖带AI说明。新增odl-review维护流程：先只读triage，再风险深度/独立证据，代码先读且执行隔离、base/head重现、计划和发帖两个gate；不混作产品PDF用户技能数量。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [learning-commons-org/agent-skills](https://github.com/learning-commons-org/agent-skills) | 38 | Learning Commons 教学技能，覆盖理解检查、差异化教学、教案创建与备课，附可选教育 MCP 集成。 复审：理解检查的交付增加Slides artifact分支：有已发布Slides类型时读rendering/claude-artifact.md生成deck与guide，否则保持双文件输出 补充复审：lesson differentiation/creation新增Design artifact→Claude Docs/Design pages分支，否则docx；共用differentiation.json/lesson.json内容基线，先改shared再扫所有文档旧context/numbers，canvas定点改、Word重渲染；完整失败不得默默降chat，教师语言不暴露JSON/artboards内部实现。 | Apache-2.0 | 4 | 仅索引 · 上游可访问 |
| [Genentech/openfe_skill](https://github.com/Genentech/openfe_skill) | 28 | Genentech OpenFE 技能，用于 Slurm HPC 上的相对结合自由能工作流，站点配置单独保存。 | MIT | 1 | 仅索引 · 上游可访问 |
| [phaserjs/phaser](https://github.com/phaserjs/phaser) | 40,497 | 开发 Phaser 4 游戏，覆盖场景、资源、输入、物理、动画以及 Phaser 3 迁移。 | MIT | 28 | 仅索引 · 上游可访问 |
| [ueberdosis/tiptap](https://github.com/ueberdosis/tiptap) | 38,749 | 在应用中搭建和扩展 Tiptap 编辑器，集成协作、评论、AI 功能和文档转换。 | MIT | 1 | 仅索引 · 上游可访问 |
| [supermemoryai/supermemory](https://github.com/supermemoryai/supermemory) | 31,253 | 为 TypeScript 或 Python Agent 集成持久记忆、用户画像、个性化和语义知识检索。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [resend/react-email](https://github.com/resend/react-email) | 19,847 | 构建 React 邮件模板和可视化编辑器、渲染 HTML，并用 Resend 发送事务邮件。 | MIT | 1 | 仅索引 · 上游可访问 |
| [longbridge/gpui-kit](https://github.com/longbridge/gpui-kit) | 17,841 | 结合 GPUI Kit 组件、编码指南及交互和视觉设计规则构建 Rust 桌面界面。 | Apache-2.0 | 2 | 仅索引 · 上游可访问 |
| [tradingview/lightweight-charts](https://github.com/tradingview/lightweight-charts) | 17,594 | 使用 Lightweight Charts v5 构建图表，并开发自定义序列、图元和图表插件。 | Apache-2.0 | 2 | 仅索引 · 上游可访问 |
| [umijs/qiankun](https://github.com/umijs/qiankun) | 16,698 | 创建 qiankun 3 微前端主应用与子应用，处理 React、Vue 和 Vite 集成。 | MIT | 1 | 仅索引 · 上游可访问 |
| [MiniMax-AI/skills](https://github.com/MiniMax-AI/skills) | 13,713 | MiniMax Agent 技能，覆盖前后端及移动开发、Shader、文档、幻灯片、音乐、多模态工作流和视觉分析。 | MIT (repository); Apache-2.0-derived portions retain their original license and attribution | 22 | 仅索引 · 上游可访问 |
| [moonshine-ai/moonshine](https://github.com/moonshine-ai/moonshine) | 11,248 | 使用 Moonshine 集成端侧语音识别、语音合成、声音克隆和 AgentFlow 语音 Agent。 | MIT | 1 | 仅索引 · 上游可访问 |
| [goadesign/goa](https://github.com/goadesign/goa) | 6,110 | 使用 Goa DSL 设计 Go 服务契约，生成 HTTP、gRPC、JSON-RPC 代码并实现和验证服务。 复审：仅.cursor/skills/goa-release维护指南增加warm-proxy阶段，等gopkg.in tag并按commit预热Go proxy/sum再查tag。属于本仓发布维护，不是新增对外Goa用户技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [frappe/builder](https://github.com/frappe/builder) | 2,438 | 通过 frappectl 创建、编辑、换肤并发布 Frappe Builder 页面与组件。 复审：从frappectl专用流程改为assistant/MCP/CLI均可用的文档读写与whitelisted methods | MIT | 1 | 仅索引 · 上游可访问 |
| [deepmodeling/deepmd-kit](https://github.com/deepmodeling/deepmd-kit) | 2,061 | DeePMD-kit 安装、势能模型训练与微调、Python 推理及 LAMMPS 模拟工作流。 | LGPL-3.0-or-later | 6 | 仅索引 · 上游可访问 |
| [frappe/frappe-ui](https://github.com/frappe/frappe-ui) | 1,068 | 使用 Vue 3 组件、设计令牌、表单、弹窗和列表构建 Frappe 应用界面。 | MIT | 1 | 仅索引 · 上游可访问 |
| [dataforseo/mcp-server-typescript](https://github.com/dataforseo/mcp-server-typescript) | 254 | 通过 DataForSEO CLI 检索 API 文档并请求 SEO 与营销数据。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [deepmodeling/dpdispatcher](https://github.com/deepmodeling/dpdispatcher) | 62 | 通过 Shell、Slurm、PBS、LSF 和 Bohrium 提交并跟踪本地或 HPC 计算任务。 | LGPL-3.0-or-later | 1 | 仅索引 · 上游可访问 |
| [capawesome-team/skills](https://github.com/capawesome-team/skills) | 51 | 开发和升级 Capacitor、Ionic 应用与插件，并用 Capawesome 完成原生构建、热更新和商店发布。 | MIT | 30 | 仅索引 · 上游可访问 |
| [tuniucorp/tuniu-cli](https://github.com/tuniucorp/tuniu-cli) | 9 | 通过途牛统一旅行 CLI 查询机票、酒店、景点门票、火车票、邮轮与度假产品。 | MIT | 1 | 仅索引 · 上游可访问 |
| [databricks-industry-solutions/vital-skills](https://github.com/databricks-industry-solutions/vital-skills) | 3 | databricks-industry-solutions/vital-skills：当前复审口径为 11，具体公开分发范围见固定版本证据。 复审：phi-deidentifier改分层patient/relative name、逐行model、regex及deterministic residual verdict；provider names按设计保留，跳k-anon须REVIEW REQUIRED，Python compute优先。新增presentation-builder从真实UC artifact经ground.py取数再build HTML、PHI交专门deid；scientific-figures增加plotting/3D和domain图路由、尺寸/色彩/可读性与实际图片复查。技能标Databricks许可，不按MIT导入。 | Databricks License — restricted to use within or connecting to Databricks Services | 11 | 仅索引 · 上游可访问 |
| [criticalmanufacturing/agent-plugins](https://github.com/criticalmanufacturing/agent-plugins) | 0 | Critical Manufacturing 官方 CM GPT 技能，检索 MES 文档并给出来源引用。 | MIT | 1 | 仅索引 · 上游可访问 |
| [splinetool/spline-skills](https://github.com/splinetool/spline-skills) | 0 | 通过 Spline MCP 编辑器建立和迭代可编辑的 3D 场景、动画、网站与应用界面。 复审：增加云编辑器版本恢复：list_versions后restore_version恢复Before AI edits，随后重读scene | MIT | 1 | 仅索引 · 上游可访问 |
| [mem0ai/mem0](https://github.com/mem0ai/mem0) | 67,360 | 通过官方 SDK/CLI 技能、集成测试与 OSS 到托管平台迁移流程接入 Mem0 持久记忆。 | Apache-2.0 | 6 | 仅索引 · 上游可访问 |
| [scalar/scalar](https://github.com/scalar/scalar) | 16,279 | 在应用框架中集成与诊断 Scalar API Reference，覆盖认证、主题和 API 描述加载。 | MIT | 1 | 仅索引 · 上游可访问 |
| [rerun-io/rerun](https://github.com/rerun-io/rerun) | 11,609 | 通过官方技能探索机器人记录与数据集、转换传感器格式，并设计 Rerun 查看器布局。 复审：blueprint扩展到segment/catalog表格列序、可见性、名称、SQL行过滤和cards 补充复审：catalog query补CatalogClient须rerun://、rerun+https://或local rerun+http://，不可plain HTTPS；REDAP_TOKEN/auth stored token，segment URL拆ID。puffin条目仅函数例名apply_many→write_segment_manifest，不改分析方法。 | Apache-2.0 | 12 | 仅索引 · 上游可访问 |
| [ariga/atlas](https://github.com/ariga/atlas) | 8,780 | 通过 Atlas 官方技能管理数据库 Schema、迁移、CI 流程与数据库专属工作流。 | Apache-2.0 | 13 | 仅索引 · 上游可访问 |
| [mufeedvh/code2prompt](https://github.com/mufeedvh/code2prompt) | 7,725 | Code2Prompt 产品技能：按范围探索仓库、查看实体图并分组读取源码，组织编码 Agent 上下文。 | MIT | 1 | 仅索引 · 上游可访问 |
| [TheWidlarzGroup/react-native-video](https://github.com/TheWidlarzGroup/react-native-video) | 7,720 | 集成与迁移 React Native Video v6/v7，覆盖播放、流媒体、DRM、轨道及原生配置。 | MIT | 1 | 仅索引 · 上游可访问 |
| [emqx/MQTTX](https://github.com/emqx/MQTTX) | 5,076 | 使用 MQTTX CLI 完成 MQTT 连接、收发验证、MQTT 5、认证、编解码、模拟与诊断。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [DingTalk-Real-AI/dingtalk-workspace-cli](https://github.com/DingTalk-Real-AI/dingtalk-workspace-cli) | 3,723 | 通过 CLI 随附 Agent Skills 操作钉钉多维表、会话、日历、文档、邮件与协作流程。 复审：chat/tag新增A2UI回复占位/同卡streaming与runtime避免重复投递；contact增加按手机号/钉钉号get-open-dingtalk-id并限定企业灰度，区分userId；event回复遵守既有授权，aitable api-key明确Supabase域。 | Apache-2.0 | 16 | 仅索引 · 上游可访问 |
| [google-deepmind/science-skills](https://github.com/google-deepmind/science-skills) | 3,280 | 使用面向基因组学、结构生物学、化学信息学、文献检索和专业科学数据库的研究技能。 | Apache-2.0 (software); CC-BY-4.0 (other materials); external database terms | 37 + 3 support skills | 仅索引 · 上游可访问 |
| [nuxt-content/docus](https://github.com/nuxt-content/docus) | 3,117 | 创建和审核 Docus 文档站点，并从文档内容分发可发现的技能。 复审：新增release-notes维护技能：CHANGELOG机械生成scaffold/贡献者、minor/major写2–4个有验证API的highlights、patch不加Highlights、新文档核对anchors；输出ignored vVERSION.md让维护者贴发布，非自动commit/post。 | MIT | 2 | 仅索引 · 上游可访问 |
| [alpic-ai/skybridge](https://github.com/alpic-ai/skybridge) | 2,162 | 按照 Skybridge 的生命周期、架构、实现、迁移与部署指南构建 ChatGPT 插件和 MCP Apps。 | MIT | 1 | 仅索引 · 上游可访问 |
| [lodev09/react-native-true-sheet](https://github.com/lodev09/react-native-true-sheet) | 2,075 | 在 React Native 应用中集成 TrueSheet 底部面板，覆盖导航、动画、滚动、键盘及版本迁移。 复审：修正auto detents下FlashList等flex包装仍需sheet flex:1 补充复审：仅内部e2e场景表维护，描述FlatList/ScrollView切换、footer/navigation、overlay和焦点等测试覆盖；表格文字/列宽不新增对外TrueSheet API，不算新技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [MicrosoftDocs/mcp](https://github.com/MicrosoftDocs/mcp) | 1,951 | Microsoft Learn 技能：检索官方文档与代码参考、创建技能，以及使用 Microsoft Learn CLI。 | CC-BY-4.0 (documentation); MIT (code) | 3 plugin + 1 CLI | 仅索引 · 上游可访问 |
| [starknet-io/starknet.js](https://github.com/starknet-io/starknet.js) | 1,255 | 按当前 calldata、provider、账户、合约与交易约定开发 Starknet JavaScript/TypeScript 集成。 | MIT | 1 | 仅索引 · 上游可访问 |
| [google-gemma/gemma-skills](https://github.com/google-gemma/gemma-skills) | 1,025 | 使用官方开发与训练技能构建 Gemma 应用，并开展模型微调。 复审： | Apache-2.0 | 2 | 仅索引 · 上游可访问 |
| [SynaLinks/synalinks-skills](https://github.com/SynaLinks/synalinks-skills) | 907 | 按 Synalinks 原生方式构建神经符号语言模型程序、工具、Agent、训练及奖励流程。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [tuya/tuya-openclaw-skills](https://github.com/tuya/tuya-openclaw-skills) | 482 | 通过涂鸦官方 OpenClaw 技能查询与控制智能家居设备、家庭、天气、能耗统计及设备事件。 | MIT | 1 | 仅索引 · 上游可访问 |
| [VisActor/skills](https://github.com/VisActor/skills) | 471 | VisActor/skills：当前复审口径为 3，具体公开分发范围见固定版本证据。 复审：当前移除data-storytelling/vchart-skill/vtable-skill三个旧manifest，新增chart-storytelling共享plan→HTML/Web-PPT、editorial-magazine语义HTML/CSS多场景模板→HTML+PNG+sources、life-chronicle真实人物照片/日期精度/模板随机抽选→HTML+PNG。新入口依赖VSeed/VChart/VTable或VInfo/字体CDN按各contract，不是把旧vchart变更冒充同一路径。保持素材与内容来源、人工视觉检查且不自动发布。 | MIT | 3 | 仅索引 · 上游可访问 |
| [oracle/netsuite-suitecloud-sdk](https://github.com/oracle/netsuite-suitecloud-sdk) | 356 | oracle/netsuite-suitecloud-sdk：当前复审口径为 15，具体公开分发范围见固定版本证据。 复审：新增5个SuiteSkills domain/router：customers-sales、finance、onboarding、operations、workforce，按index和共享contract选runbook；涵盖pricing/inventory/close/cash/HR/time等分析，写记录/批准时间须supported action和具体用户确认，no payroll submission/no就业eligibility。onboarding已有具体任务直接handoff，导入资料仅data；声明UPL-1.0。 | UPL-1.0 | 15 | 仅索引 · 上游可访问 |
| [brightdata/skills](https://github.com/brightdata/skills) | 266 | Bright Data 插件技能：网页研究、结构化数据源、CLI/MCP/SDK 使用、抓取工具开发和 SEO 工作流。 | MIT (skill instructions); external service/data terms separate | 21 | 仅索引 · 上游可访问 |
| [OpenWonderLabs/switchbot-openapi-cli](https://github.com/OpenWonderLabs/switchbot-openapi-cli) | 135 | 通过官方 CLI/MCP 技能查询和控制 SwitchBot 设备、场景，并使用能力发现与操作确认。 | MIT | 1 | 仅索引 · 上游可访问 |
| [vikiboss/60s-skills](https://github.com/vikiboss/60s-skills) | 47 | 60s API 技能：查询中国天气、每日新闻、热点、实用工具、娱乐、公共数据和媒体信息。 | MIT | 7 | 仅索引 · 上游可访问 |
| [uw-ssec/rse-plugins](https://github.com/uw-ssec/rse-plugins) | 29 | 使用科研软件工程插件处理科学 Python、天文、多维数组、HoloViz、可复现研究与容器工作流。 | BSD-3-Clause; containerization and zarr-chunk-optimization plugins MIT | 75 + 1 router | 仅索引 · 上游可访问 |
| [carla-simulator/carla-agentic-tools](https://github.com/carla-simulator/carla-agentic-tools) | 4 | 通过技能与 MCP 使用 CARLA 仿真、传感器、地图、场景、ROS2 及自动驾驶评测流程。 | MIT | 60 | 仅索引 · 上游可访问 |
| [cursor/plugins](https://github.com/cursor/plugins) | 12,419 | cursor/plugins：当前复审口径为 119 plugins / multiple skills，具体公开分发范围见固定版本证据。 复审：pstack新增创建/维护formal verification与statechart：按代码选property/tool，保留反例与mutation可失败性、sync commit、区分model drift和产品bug；statechart把TLA+映射到用户可见状态并要求真实replay。sharpen改为输出深化后的prompt而非执行原任务；ketchup不能靠字数删决策项；Claude Code adapters不重复计数。X第三方guide撤旧credits逻辑并增Lists/Spaces/livestream/Chat边界，免费/权限为该产品快照主张未外部运行验证。 | Per-plugin licenses (representative cursor-sdk plugin license; root API reports NOASSERTION) | 119 plugins / multiple skills | 仅索引 · 上游可访问 |
| [google/adk-recipes](https://github.com/google/adk-recipes) | 10,457 | Google ADK 官方零售插件技能，提供商品检索和虚拟试穿 Agent 工作流。 | Apache-2.0 repository; plugin dependencies/assets may retain their own terms | 2 | 仅索引 · 上游可访问 |
| [browser-use/browser-harness](https://github.com/browser-use/browser-harness) | 18,471 | 让 Claude Code、Codex 或 Cursor 通过 CDP 操作用户浏览器的浏览器 Harness。 | MIT | 1 | 仅索引 · 上游可访问 |
| [pinchtab/pinchtab](https://github.com/pinchtab/pinchtab) | 10,395 | 本地优先的浏览器控制服务器与 Agent Skills，支持 CLI、MCP、性能优化和隐身评分。 | MIT | 4 | 仅索引 · 上游可访问 |
| [xberg-io/xberg](https://github.com/xberg-io/xberg) | 9,423 | Xberg 文档/多媒体解析与 OCR 工具的官方 Agent Skills、插件和 MCP 集成。 | MIT code/skills; some reference material retains Elastic-2.0 terms | 7 | 仅索引 · 上游可访问 |
| [anthropics/oncall-kit](https://github.com/anthropics/oncall-kit) | 241 | Anthropic 官方 Claude 值班工具包，覆盖事件分诊、设置、交接与状态天气技能。 | Apache-2.0 | 4 | 仅索引 · 上游可访问 |
| [AnmolSaini16/mapcn](https://github.com/AnmolSaini16/mapcn) | 12,275 | MapLibre/shadcn 地图组件的 Agent Skill，指导 React 应用按需安装和配置地图。 复审： | MIT | 1 | 仅索引 · 上游可访问 |
| [OpenMinis/MinisSkills](https://github.com/OpenMinis/MinisSkills) | 465 | OpenMinis/MinisSkills：当前复审口径为 57，具体公开分发范围见固定版本证据。 复审：新增ios-dev：手机iSH上ObjC/C clang+lld编译IPA、证书/profile签名、loopback VPN+RemotePairing安装再get_apps回读；免费Apple ID7天profile，paid只bring-own-p12且未实证paid证书；无Swift/Xcode编译器，初次pairing可能仍需Mac。doctor/--check先行，private endpoints/Anisette与账户写入、secret600、本机覆盖边界明确，不应摘要成“所有iOS完全免电脑”。 | MIT collection; nested shortcuts-builder includes its own NOTICE/terms | 57 | 仅索引 · 上游可访问 |
| [vite-hub/vitehub](https://github.com/vite-hub/vitehub) | 22 | ViteHub 官方技能，指导在 ViteHub 原语上构建 Agent、KV、UI 和可组合服务。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [openfilm/openfilm](https://github.com/openfilm/openfilm) | 876 | OpenFilm 开源 AI 视频 Agent，包含视频制作路由和多种可安装的创意视频技能。 复审：keynote与screen-demo删OpenFilm自带headless capture/npx openfilm capture能力宣传；TTS/music与用户现有工具路线保留。目录不得据旧文本宣称内置capture当前存在。 | MIT | 11 | 仅索引 · 上游可访问 |
| [vibeic/vibe-ic](https://github.com/vibeic/vibe-ic) | 28 | Vibe-IC 电子设计自动化 Agent 插件与 MCP-EDA 技能市场，覆盖模拟/数字芯片设计验证。 复审：EDA loop撤无条件升级/clean rerun，按真实consumer输入/bytes/checkpoint选择最小continuation并保留旧结果；展示step位置与legacy执行ID分开。RTL新增interface/CRC/counter audits及reset role source-cited签名、STA先legal I/O boundary、portable release archive区分GDS/内部signoff/外部PDK/provider。testbench补mode-conditioned无关值与合法延迟ack尾，要求independent golden/reverse controls；文档说明程序enforcement仍另项，不能冒称已强制。 | Apache-2.0 | 71 | 仅索引 · 上游可访问 |
| [no-phux/skills](https://github.com/no-phux/skills) | 0 | Phux 持久终端 Agent Skills，覆盖 CLI、MCP 和工具驱动的交互式终端工作流。 复审：0.108→0.111加入agent mail和带fence的claim take/renew/release 补充复审：MCP/tools入口同步mail线程与fenced advisory claims，收件是同事请求不等于用户授权，禁止向对方pane送keys；renew/release必须确切原fence，worker exit不使租约失效。 | Apache-2.0 | 3 | 仅索引 · 上游可访问 |
| [BintzGavin/helios](https://github.com/BintzGavin/helios) | 121 | BintzGavin/helios：当前复审口径为 1 installable entrypoint + 21 topical modules，具体公开分发范围见固定版本证据。 复审：新增motion-styles、cartoon-short、music-video、video-recipes四个入口。前者只在明确风格/选项时加载；卡通先设计自己的角色与storyboard、确定性boil和acted emotion；歌词视频区分line近似/forced alignment与真实beat map，同一WAV消除解码漂移；genre配方按内容/节奏选用而非强套模板。make-video增加三方向+seed选型，品牌请求优先。 | Apache-2.0 (skills/plugin); ELv2 engine | 1 installable entrypoint + 21 topical modules | 仅索引 · 上游可访问 |
| [TanStack/table](https://github.com/TanStack/table) | 28,505 | 构建 TanStack Table v9+ 表格，覆盖各框架的初始化、状态、迁移、特性、模糊排序和开发工具。 | MIT | 39 | 仅索引 · 上游可访问 |
| [Canner/WrenAI](https://github.com/Canner/WrenAI) | 17,910 | 使用 Wren 连接数据源、建立语义模型、补充业务上下文、查询 SQL 并构建 GenBI 仪表盘。 复审：generate-mdl增加OpenMetadata catalog导入替代直接database introspection，携带人工维护描述/标签/owner和FK relationships；先dry-run，默认仅加缺文件，--force会丢本地生成文件编辑而需具体授权；仍validate→build并人工补非FK join。 | Apache-2.0（core/**与skills/**；docs/**为CC-BY-4.0） | 7 | 仅索引 · 上游可访问 |
| [anomalyco/opentui](https://github.com/anomalyco/opentui) | 13,580 | 通过与版本匹配的 OpenTUI API 和组件技能文档构建终端界面。 | MIT | 1 | 仅索引 · 上游可访问 |
| [reactive/data-client](https://github.com/reactive/data-client) | 2,039 | 在 React 或 Vue 中集成规范化 REST、GraphQL 数据，覆盖端点、模式、缓存、测试与迁移。 复审： 补充复审：8入口description从API词表改按用户任务路由；React/Vue运行态先读__DC__.controller/actions，schema用shouldReorder保留version新数据而shouldUpdate只是省工；setup写AGENTS并从既有CLAUDE引用，Windows symlink/首次加载说明修订；testing/manager/rest入口职责文字更清楚。 | Apache-2.0 | 13 | 仅索引 · 上游可访问 |
| [Redocly/redocly-cli](https://github.com/Redocly/redocly-cli) | 1,536 | 使用 Redocly CLI 校验和打包 API 描述、生成文档与客户端、编写 API 校验规则，并配置或运行 recheck 的 Markdown 与文案检查。 复审：平台称谓由Reunite泛化为Redocly platform，preview去掉Realm/Reef/Revel限定，命令表增加skills安装到.agents与检测客户端目录。 补充复审：PHP generator说明discriminated union按mapping目标hydrate，无独立class的plain oneOf保留raw array；Python aliases须在类和依赖aliases之后定义以免import时未定义。examples副本不另计，但generator正文属于可交付模板需保留。 | MIT | 4 | 仅索引 · 上游可访问 |
| [Mininglamp-OSS/octo-cli](https://github.com/Mininglamp-OSS/octo-cli) | 920 | 通过原生 CLI 操作 Octo 消息、文件、网盘、文档、邮件、HTML、市场与 Agent 集群。 复审：环境凭证改OCTO_TOKEN优先于兼容别名OCTO_BOT_TOKEN，并可覆盖隐式stored-profile选择 补充复审：docs/drive/files/html/loop/messaging/summary同步OCTO_TOKEN优先及legacy alias，显式profile优先；doc/sheet import是原子replace不append，file download返回presigned URL JSON而非bytes、upload type/path为query，html list支持page而comment list当前一次全量；event loop改父shell process substitution保留cursor，Loop scope与schema校准。 | Apache-2.0 | 9 | 仅索引 · 上游可访问 |
| [TickDB/tickdb-unified-realtime-marketdata-api](https://github.com/TickDB/tickdb-unified-realtime-marketdata-api) | 876 | 查询 TickDB 市场价格、复权 K 线、期货、公司财务数据与 API 订阅信息。 | MIT | 1 | 仅索引 · 上游可访问 |
| [stripe/link-cli](https://github.com/stripe/link-cli) | 862 | 使用 Link 钱包支付凭证、财务洞察与身份能力，并提供 Cursor 托管 MCP 购买流程的独立指南。 复审：wallet-wide default只在用户明确要求时设置/清除，redacted list识别payment method且explicit bool。requires_action新增partner_auth_challenge在Link app完成后auto_resume原request，retry类型则新spend request；Eve与主技能一致，未知结果不重复支付。 | MIT | 5 | 仅索引 · 上游可访问 |
| [google-ai-edge/litert-samples](https://github.com/google-ai-edge/litert-samples) | 466 | 转换、量化、基准测试和验证端侧 LiteRT 模型，并搭建 CompiledModel 应用。 | Apache-2.0 | 9 | 仅索引 · 上游可访问 |
| [GizClaw/flowcraft](https://github.com/GizClaw/flowcraft) | 416 | 为 Go Agent 应用编写和校验 FlowCraft 部署、运行时、图、插件及资源配置。 复审： | MIT | 1 | 仅索引 · 上游可访问 |
| [Cecilapp/Cecil](https://github.com/Cecilapp/Cecil) | 298 | 创建和配置 Cecil 静态站点，并开发可复用的 Twig 主题。 复审：主题指南大量澄清layout候选优先级、theme依赖配置并非递归加载、保留false/0须用??、theme-installer^2.1的extra.cecil.theme-name、html()替代废弃filter、翻译/notes/组件与输出校验。新段落说无site data也加载theme data，但末尾故障表仍称需建site data，存在文档内部矛盾，目录更新不应等同运行认证。 补充复审：cecil主技能补frontmatter/date/weight/schedule、section sort/pagination、CLI选项、doctor fail-on、JSON-LD linked graph、Twig components/html()替旧filter；旧.github PR/PHP维护入口移除并以.claude address-pr-comments回归证据/用户确认发帖替代，不计产品public技能。 | EUPL-1.2 | 2 | 仅索引 · 上游可访问 |
| [crossbind/crossbind](https://github.com/crossbind/crossbind) | 148 | 在 Web、Node.js、Workers 和 React Native 中将 C++、Rust 库集成到 JavaScript 或 TypeScript。 | MIT | 1 | 仅索引 · 上游可访问 |
| [OriginTrail/dkg](https://github.com/OriginTrail/dkg) | 144 | 操作 OriginTrail DKG 节点，并将文档导入去中心化知识与 Agent 记忆图谱。 | Apache-2.0 | 2 | 仅索引 · 上游可访问 |
| [appandflow/stim](https://github.com/appandflow/stim) | 85 | 为编码 Agent 运行隔离的 React Native、Expo 开发环境，使用共享构建缓存与受管设备。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ondata/ckan-mcp-server](https://github.com/ondata/ckan-mcp-server) | 60 | 结合 CKAN 国家门户路由、备用来源、双语检索和 DataStore 查询发现开放数据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Institut-du-Numerique-Responsable/green-claude](https://github.com/Institut-du-Numerique-Responsable/green-claude) | 59 | 面向低资源代码、数字节制和负责任 AI 的生态设计规则及本地审计。 复审：1.4→1.5新增tokens.json的30条NR-TOK与回复写法，usage16→13、总规则250→277 | CC-BY-4.0 (SKILL, rules and documentation); Apache-2.0 (code/scripts) | 1 | 仅索引 · 上游可访问 |
| [flowith-ai/canvas-cowork](https://github.com/flowith-ai/canvas-cowork) | 39 | 通过 Agent CLI 创建和管理 Flowith 画布节点，并生成文本、图像与视频。 | MIT | 1 | 仅索引 · 上游可访问 |
| [objectstack-ai/objectui](https://github.com/objectstack-ai/objectui) | 32 | 使用 Object UI 表单、数据视图、仪表盘和组件配置构建模式驱动的 React 界面。 | MIT | 1 | 仅索引 · 上游可访问 |
| [mtgo-labs/mtgo](https://github.com/mtgo-labs/mtgo) | 17 | 使用 mtgo MTProto 客户端在 Go 中开发 Telegram 机器人与用户机器人，覆盖认证、媒体、会话和中间件。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [xapi-labs/xapi-cli](https://github.com/xapi-labs/xapi-cli) | 15 | 通过 xAPI CLI 调用服务、发布提供方能力，并部署包含托管资源的 Workers。 复审：Tripo模型生成、贴图、转换任务新增reference/tripo-async.md入口，要求先核对后端adapter及migration再注册private draft。 | MIT | 3 | 仅索引 · 上游可访问 |
| [archetypeai/agent-skills](https://github.com/archetypeai/agent-skills) | 6 | Newton 官方传感智能技能，覆盖异常发现、状态监测和物理世界应用。 | Apache-2.0 | 11 | 仅索引 · 上游可访问 |
| [aegro/skills](https://github.com/aegro/skills) | 0 | 面向 Aegro CLI 的农业经营技能，覆盖作季、财务、库存和资产管理。 | MIT | 20 | 仅索引 · 上游可访问 |
| [EarthLegend/skills](https://github.com/EarthLegend/skills) | 0 | LGND Geo 官方技能，提供影像检索、地理分类及索引选择。 | MIT | 3 | 仅索引 · 上游可访问 |
| [edamam-llc/edamam-skills](https://github.com/edamam-llc/edamam-skills) | 0 | Edamam 官方条码营养查询技能，通过食品数据 MCP 服务返回营养信息。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [OilpriceAPI/agent-skills](https://github.com/OilpriceAPI/agent-skills) | 0 | 能源单位换算技能，处理燃料、商品数量和可比价格基准。 | CC-BY-4.0 | 1 | 仅索引 · 上游可访问 |
| [underautomation/skills](https://github.com/underautomation/skills) | 0 | 面向 ABB、Fanuc、史陶比尔、优傲及安川的官方机器人 SDK 技能，支持 C# 和 Python。 | MIT (skill/plugin packages); external UnderAutomation SDKs are commercial | 10 | 仅索引 · 上游可访问 |
| [getpaseo/paseo](https://github.com/getpaseo/paseo) | 21,587 | 通过 Paseo 的交接、顾问、委员会与CLI工作流协调编程 Agent。 复审：增加list_hosts及serverId多host工具路由，agentId须与serverId成对保存，远程workspace/cwd归目标host | Apache-2.0（排除第三方组件） | 6 | 仅索引 · 上游可访问 |
| [NVIDIA/OpenShell](https://github.com/NVIDIA/OpenShell) | 16,900 | 操作 OpenShell CLI、沙箱策略、推理路由与集群故障诊断。 复审：去掉OpenShift sandbox授予privileged SCC的旧建议，改排查UID/GID覆盖并使用restricted-v2 补充复审：内部helm-dev说明shared supervisor已从占位变真实assignment stream：TLS/JWT签名、受限token Secret读写/续期与health listener；新增internal release-captain的qualified pre-release→approved promotion→next-train维护流程，sync路由相应补齐，snap canary补prover alias。均属维护，不计公开4技能。 | Apache-2.0 | 4 | 仅索引 · 上游可访问 |
| [open-pencil/open-pencil](https://github.com/open-pencil/open-pencil) | 9,161 | 使用 OpenPencil 检查和编辑 Figma .fig文件、导出资源并分析设计令牌。 复审：替换旧“figma无绑定方法”的说法，补Figma variables/getLocalVariables/createVariable/setValueForMode及node.setBoundVariable，区分Figma字段与OpenPencil字段 | MIT（skill；Cloud server Apache-2.0） | 1 | 仅索引 · 上游可访问 |
| [qawolf/cli](https://github.com/qawolf/cli) | 3,455 | 通过 CLI 操作 QA Wolf 覆盖需求、缺陷报告、测试运行、环境与浏览器工作流。 复审：补多会话workspace隔离参数以免auth switch改变整机默认 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [TanStack/ai](https://github.com/TanStack/ai) | 3,209 | 通过用户级集成技能选择 TanStack AI包并迁移应用。 复审：migration明确0.x→1.0：1.0删除所有0.x deprecated API，应先在0.x移到替代接口、再同时升级@tanstack/ai*；provider表增加-neon 补充复审：包级指南同步1.0 required threadId/runContext、AG-UI RUN_FINISHED而非[DONE]、REASONING事件、body→forwardedProps、移除旧interrupt APIs/monolithic adapter；artifact blobKey必填，旧0.x需backfill。MCP新增harness plugin/OAuth connector/events webhook/raw HMAC/dedup；CredentialStore按tenant+user非thread、secret静态加密/不记录。media输入走generationParamsFromRequest并补多模态角色/expiry边界。docs维护默认tone不再审批，客户端镜像不增count。 | MIT | 2 | 仅索引 · 上游可访问 |
| [rhesis-ai/rhesis](https://github.com/rhesis-ai/rhesis) | 398 | 通过 Rhesis MCP 工作流设计 AI 测试套件、执行评估并检查反馈。 | MIT（skill；ee和品牌资产除外） | 1 | 仅索引 · 上游可访问 |
| [vercel/sandbox](https://github.com/vercel/sandbox) | 212 | 使用 Vercel Sandbox SDK 构建隔离 Linux MicroVM执行和开发环境。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [tensorlakeai/tensorlake-skills](https://github.com/tensorlakeai/tensorlake-skills) | 172 | 基于实时SDK文档集成 Tensorlake 沙箱、存储与编排。 | MIT | 1 | 仅索引 · 上游可访问 |
| [topk-io/topk](https://github.com/topk-io/topk) | 96 | 使用 TopK SDK设计模式并实现语义、关键词、混合及多租户检索。 | MIT | 1 | 仅索引 · 上游可访问 |
| [royerlab/luxar](https://github.com/royerlab/luxar) | 75 | 加载显微体数据、拟合高斯泼溅、运行HPC批处理，并可视化和导出可复现Luxar场景。 复审：data-loading增加扩增显微镜体素大小是膨胀后尺寸、最终需按线性膨胀因子缩放；GSplatData.load只接受leaf或kind=lod；many-part tree首屏请求可先optimize --pack（给出3447→887请求个案），拟合外部RGB/FISH/time-lapse/expanded-tissue指向专项经验参考；补多层荧光默认亮度叠加会泛白，须逐层调brightness并读multichannel-fluorescence参考。 | BSD-3-Clause (skills/source); viewer and demo data retain their own licenses | 7 | 仅索引 · 上游可访问 |
| [PostPeer-API/skills](https://github.com/PostPeer-API/skills) | 63 | 通过 PostPeer 发布与排程内容、连接账号、分析社交指标并配置通知。 | MIT | 5 | 仅索引 · 上游可访问 |
| [rejot-dev/fragno](https://github.com/rejot-dev/fragno) | 63 | 通过产品专用 Agent 指南集成和编写 Fragno 后端片段。 复审：automation要求default export defineWorkflow与static模块import，新增failed/retrying route查询、按原event/route重试并回读；pages从preview改artifacts.buildPage真实build，schema/catalog拆文件，补嵌套toArray/intervals/bucket查询和panelTable/sparkBars/表单等待/编排图等live UI合同；sandbox文件传输加reference，runtime区分inline动态import与saved module。 | MIT | 2 | 仅索引 · 上游可访问 |
| [anycap-ai/anycap](https://github.com/anycap-ai/anycap) | 45 | 使用 AnyCap 运行时处理媒体、网络研究、内容工作流和人工协作。 | MIT | 9 | 仅索引 · 上游可访问 |
| [GregorLueg/bixverse](https://github.com/GregorLueg/bixverse) | 37 | 使用bixverse R接口开展单细胞分析、富集、bulk差异表达、网络及本体相似性分析。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Seeed-Studio/ai-skills](https://github.com/Seeed-Studio/ai-skills) | 25 | 在明确工具依赖下提取有证据的数据手册信息，分析KiCad和OrCAD电路原理图。 | MIT (first-party skill packages); attributed upstream skills retain MIT notices | 2 | 仅索引 · 上游可访问 |
| [uiverify/uiverify](https://github.com/uiverify/uiverify) | 23 | 设置视觉测试、编写确定性截图、分析界面变化并协调评审工作流。 复审：字体存在性检查由document.fonts.check改为(await document.fonts.load(...)).length>0 | MIT | 17 | 仅索引 · 上游可访问 |
| [zvec-ai/zvec-agent-skills](https://github.com/zvec-ai/zvec-agent-skills) | 21 | 在 Python 和 Node.js 中构建 Zvec 向量检索与 RAG 应用。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [fastfold-ai/sandwalk](https://github.com/fastfold-ai/sandwalk) | 20 | 使用集成知识图谱、公开技能发现、定时工作流与远程计算的科研Agent工作区。 复审：SSH技能从HPC/Slurm manager改为通用OpenSSH远程访问，增加key/config/ProxyJump/tunnels/rsync与安全边界 补充复审：sandwalk-dev-loop/testing从.cursor移.agents，内容为双进程API/UI端口/HMR、密钥不打印与按变更选择CI/bench；属于开发维护面而非CLI运行时8个first-party技能，新目录不增用户技能数量。 | Apache-2.0 (product/first-party runtime skills); vendored integrations retain their licenses | 8 | 仅索引 · 上游可访问 |
| [SocialGouv/iterion](https://github.com/SocialGouv/iterion) | 17 | 编写 Iterion Agent 工作流，使用含校验与收敛边界的可移植对抗审查流程。 复审：tool schema新增env_expansion braced\|none可选字段，其它DSL命令表不变。 | MIT (own code/skills); vendored components retain separate licenses | 2 | 仅索引 · 上游可访问 |
| [conalyz/conalyz_cli](https://github.com/conalyz/conalyz_cli) | 14 | 通过 Conalyz CLI 分析 Flutter 与 Dart 无障碍并评审其 WCAG 导向报告。 | MIT | 1 | 仅索引 · 上游可访问 |
| [event-catalog/skills](https://github.com/event-catalog/skills) | 13 | 将架构、C4模型、代码、流程和架构适应度规则写入 EventCatalog。 | MIT | 6 | 仅索引 · 上游可访问 |
| [nylas/skills](https://github.com/nylas/skills) | 11 | 集成 Nylas 邮件、日历、联系人、CLI操作与邮件模板。 | MIT | 3 | 仅索引 · 上游可访问 |
| [autonomous-ai/autonomous-circuit](https://github.com/autonomous-ai/autonomous-circuit) | 10 | 用角色分工技能、circuitcode和带验证闸门的KiCad harness设计与审查电路板。 | MIT | 7 | 仅索引 · 上游可访问 |
| [drnachio/postext](https://github.com/drnachio/postext) | 8 | 将现有书籍、报告、幻灯片和扫描出版物转为具有测量版式的 Postext 项目。 复审：Postext port扩展乐谱ABC/MusicXML/MEI/Humdrum（>=1.54）及growWith/label corners等composed pages | MIT | 1 | 仅索引 · 上游可访问 |
| [uselemma/lemma](https://github.com/uselemma/lemma) | 8 | 通过 Lemma 可观测工作流为应用添加追踪并诊断 AI 调用链。 | MIT | 2 | 仅索引 · 上游可访问 |
| [scylladb/agent-skills](https://github.com/scylladb/agent-skills) | 7 | 构建与运维 ScyllaDB 数据模型、云端、Kubernetes、基准及向量和DynamoDB兼容集成。 复审：基准默认由目标两次改一次，第二次重复性检查仅用户要求 | Apache-2.0 | 8 | 仅索引 · 上游可访问 |
| [PatterAI/skills](https://github.com/PatterAI/skills) | 6 | 构建 Patter 语音 Agent、电话集成、工具交接与通话诊断。 | MIT | 6 | 仅索引 · 上游可访问 |
| [OpenTranscription/skills](https://github.com/OpenTranscription/skills) | 5 | 通过 OpenTranscription 转录音频并输出说话人标签、时间戳和字幕。 | MIT | 1 | 仅索引 · 上游可访问 |
| [kineticadb/agent-skills](https://github.com/kineticadb/agent-skills) | 4 | 编写 Kinetica SQL及SDK集成，或通过CLI执行分析工作流。 | Apache-2.0 | 2 | 仅索引 · 上游可访问 |
| [ElasticEmail/elasticemail-skills](https://github.com/ElasticEmail/elasticemail-skills) | 2 | 集成 Elastic Email API v4 的邮件投递、联系人、营销、模板和域名。 | MIT | 1 | 仅索引 · 上游可访问 |
| [loumalouomega/CAD-Preview](https://github.com/loumalouomega/CAD-Preview) | 2 | 通过CAD-Preview MCP建模、测量、划分网格和导出，采用明确的源文件与sidecar状态边界。 复审：description仅把USD列入display-only格式 | GPL-3.0-or-later (own source/skill); bundled dependencies retain separate licenses | 1 | 仅索引 · 上游可访问 |
| [partoska/p6a-skills](https://github.com/partoska/p6a-skills) | 2 | 管理 Partoska 活动照片，覆盖策展、审核、隐私检查、分享和回顾素材工作流。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ai-coustics/skills](https://github.com/ai-coustics/skills) | 1 | 在本地应用 ai-coustics 语音增强、语音活动检测和音频质量分析。 | MIT | 3 | 仅索引 · 上游可访问 |
| [bitmovin/skills](https://github.com/bitmovin/skills) | 1 | 通过可移植 Agent Skills 集成 Bitmovin 播放器、编码和可观测工作流。 | MIT | 9 | 仅索引 · 上游可访问 |
| [GleapSDK/agent-skills](https://github.com/GleapSDK/agent-skills) | 1 | 设置 Gleap 客户反馈 SDK，并从 Intercom 迁移客户支持工作流。 | MIT | 3 | 仅索引 · 上游可访问 |
| [pingidentity/ping-sdk-agent-skills](https://github.com/pingidentity/ping-sdk-agent-skills) | 1 | 集成 Ping 编排 SDK，并在移动端及网页项目中迁移 ForgeRock 身份验证。 | MIT | 8 | 仅索引 · 上游可访问 |
| [CGIAR-Climate-Data-Hub/skills](https://github.com/CGIAR-Climate-Data-Hub/skills) | 0 | 下载气候和土壤数据、构建地理数据立方体、编排作物模型并生成气候仪表盘与元数据。 | MIT (skill code); downloaded climate/soil data retain publisher terms | 9 | 仅索引 · 上游可访问 |
| [hardhackerlabs/podwise-plugin](https://github.com/hardhackerlabs/podwise-plugin) | 0 | 通过 Podwise 技能和经认证的 MCP 工作流检索、研究、总结并导出播客知识。 | MIT (plugin); hosted service and podcast content retain separate terms | 1 | 仅索引 · 上游可访问 |
| [Adancurusul/embedded-debugger-mcp](https://github.com/Adancurusul/embedded-debugger-mcp) | 207 | 以CLI预检和可选MCP方式检查嵌入式探针、调试ARM/RISC-V目标并使用烧录与RTT工作流。 | MIT | 1 | 仅索引 · 上游可访问 |
| [tryopendata/skills](https://github.com/tryopendata/skills) | 144 | 通过 Agent工作流查询公开数据并创建 OpenChart可视化或SVG设计。 | MIT | 3 | 仅索引 · 上游可访问 |
| [webflow/webflow-skills](https://github.com/webflow/webflow-skills) | 132 | 通过 MCP 和 CLI 构建与管理 Webflow 网站、CMS、组件、资源及部署。 | MIT | 33 | 仅索引 · 上游可访问 |
| [mastra-ai/skills](https://github.com/mastra-ai/skills) | 98 | 构建 Mastra 应用，并监督 Factory Agent、工作队列、会话和健康状态。 | Apache-2.0 | 2 | 仅索引 · 上游可访问 |
| [exa-labs/agent-skills](https://github.com/exa-labs/agent-skills) | 62 | 集成 Exa 检索、内容提取、公司研究和线索发现工作流。 | MIT | 5 | 仅索引 · 上游可访问 |
| [VictoriaMetrics/skills](https://github.com/VictoriaMetrics/skills) | 59 | 查询与诊断 VictoriaMetrics 的指标、日志、追踪、告警和异常检测。 | Apache-2.0 | 14 | 仅索引 · 上游可访问 |
| [InsertKoinIO/koin-skills](https://github.com/InsertKoinIO/koin-skills) | 37 | 在 Kotlin 各平台设置、迁移、实现和诊断 Koin 依赖注入。 | Apache-2.0 | 4 | 仅索引 · 上游可访问 |
| [specstoryai/agent-skills](https://github.com/specstoryai/agent-skills) | 35 | 总结与整理 SpecStory 编程会话，检查项目历史并防范密钥泄漏。 | Apache-2.0 | 6 | 仅索引 · 上游可访问 |
| [GoogleCloudPlatform/google-cloud-storage-plugin](https://github.com/GoogleCloudPlatform/google-cloud-storage-plugin) | 32 | 管理 Google Cloud Storage 存储桶、对象、挂载、访问诊断与安全评估。 | Apache-2.0 | 6 | 仅索引 · 上游可访问 |
| [surrealdb/agent-skills](https://github.com/surrealdb/agent-skills) | 28 | 开发 SurrealDB 查询、SDK集成、向量检索、Agent记忆与数据库工具。 | MIT | 10 | 仅索引 · 上游可访问 |
| [ondata/istat_mcp_server](https://github.com/ondata/istat_mcp_server) | 23 | 通过地域解析、SDMX元数据约束及紧凑下载或仅URL流程查询意大利ISTAT统计数据。 | MIT (server/skill); ISTAT statistical data retain publisher terms | 1 | 仅索引 · 上游可访问 |
| [aerospike/agent-skills](https://github.com/aerospike/agent-skills) | 19 | 通过编译后的入门技能开发 Aerospike 客户端应用与数据模型。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [honojs/skills](https://github.com/honojs/skills) | 16 | 构建 Hono 网页应用、服务端 JSX 界面及相关工具。 | MIT | 3 | 仅索引 · 上游可访问 |
| [ngrok/skills](https://github.com/ngrok/skills) | 15 | 公开与保护本地服务，接收 Webhook、配置访问并诊断 ngrok 流量。 | MIT | 7 | 仅索引 · 上游可访问 |
| [pinecone-io/skills](https://github.com/pinecone-io/skills) | 15 | 构建 Pinecone 检索、助手、全文搜索及 CLI 或 n8n 集成。 | MIT | 9 | 仅索引 · 上游可访问 |
| [unlayer/unlayer-skills](https://github.com/unlayer/unlayer-skills) | 14 | 集成与定制 Unlayer可视化编辑器、导出、自定义工具和图像编辑。 | MIT | 7 | 仅索引 · 上游可访问 |
| [pachca/openapi](https://github.com/pachca/openapi) | 11 | 通过CLI优先的Agent技能操作 Pachca消息、聊天、用户、机器人和访问控制。 | MIT | 11 | 仅索引 · 上游可访问 |
| [docusealco/docuseal-agent-skills](https://github.com/docusealco/docuseal-agent-skills) | 9 | 通过嵌入组件、REST API、Webhook和SDK集成 DocuSeal电子签名。 | MIT | 1 | 仅索引 · 上游可访问 |
| [superset-sh/skills](https://github.com/superset-sh/skills) | 7 | 协调 Superset 编程 Agent、工作区、自动化、诊断和每日摘要。 | Elastic-2.0（限制托管服务及许可机制；仅元数据索引） | 8 | 仅索引 · 上游可访问 |
| [wso2/agent-skills](https://github.com/wso2/agent-skills) | 6 | 构建与运营 WSO2 API、集成、身份及医疗互操作工作流。 | Apache-2.0 | 6 | 仅索引 · 上游可访问 |
| [awesomemotive/pushengage-skills](https://github.com/awesomemotive/pushengage-skills) | 3 | 集成与调试 iOS、Android、Flutter及React Native的 PushEngage通知SDK。 | MIT | 6 | 仅索引 · 上游可访问 |
| [PLAID-lib/plaid-skills](https://github.com/PLAID-lib/plaid-skills) | 3 | 在保留时间、轨迹、节点及单元场语义和往返一致性的前提下将科学仿真数据转为PLAID。 | BSD-3-Clause (own skill/conversion code); external scientific datasets retain source licenses | 4 | 仅索引 · 上游可访问 |
| [ethpandaops/panda](https://github.com/ethpandaops/panda) | 16 | 配置 Panda 及其 MCP 集成，查询和调查 ethPandaOps 基础设施数据。 | MIT | 4 | 仅索引 · 上游可访问 |
| [ClawCall-Dev/ClawCall](https://github.com/ClawCall-Dev/ClawCall) | 9 | 使用 ClawCall 处理美国电话、语音配置、来电接听与通话状态跟进。 | MIT-0 / MIT（按目录） | 1 | 仅索引 · 上游可访问 |
| [ConnectiveOne/connectiveone-docs](https://github.com/ConnectiveOne/connectiveone-docs) | 9 | 检索 ConnectiveOne 最新文档，指导产品能力、设置、渠道、集成、API 与故障排查。 | MIT | 1 | 仅索引 · 上游可访问 |
| [get-dre/dre](https://github.com/get-dre/dre) | 7 | 使用 DRE 将 SQL 和 YAML 转为格式化报表与消息交付，覆盖设置、编写、运行、迁移和升级。 | GPL-3.0-only | 9 | 仅索引 · 上游可访问 |
| [BlocksOrg/skills](https://github.com/BlocksOrg/skills) | 2 | 通过 REST API 查看已有 Blocks Agent 会话，读取计划、转录与详细工具调用。 | MIT | 1 | 仅索引 · 上游可访问 |
| [fetchai/agentverse-skills](https://github.com/fetchai/agentverse-skills) | 2 | 搜索、对话、部署和管理 Agentverse Agent，使用持久记忆、图像生成并调用 ASI:One。 | Apache-2.0 | 8 | 仅索引 · 上游可访问 |
| [mobiumdev/mobium](https://github.com/mobiumdev/mobium) | 2 | 使用 Mobium 操作 Android、iOS 应用，检查原生与 WebView 界面，并通过截图和录屏验证行为。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [Alibaba-Agent-Sandbox/agent-sandbox](https://github.com/Alibaba-Agent-Sandbox/agent-sandbox) | 1 | 通过 abx 或 MCP 完成云沙盒设置、任务执行、重新连接、文件交付与诊断。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [greedy-co/abto-sdk](https://github.com/greedy-co/abto-sdk) | 1 | 集成 ABTO 浏览器、移动端和服务端 SDK，实现事件采集、LLM 网关调用与执行上下文关联。 | MIT | 1 | 仅索引 · 上游可访问 |
| [hey-juno/juno-agent-toolkit](https://github.com/hey-juno/juno-agent-toolkit) | 1 | 设计 Juno 客户研究、准备 AI 主持访谈，并获取参与者记录与访谈转录导出。 | MIT | 1 | 仅索引 · 上游可访问 |
| [homespunapps/homespun](https://github.com/homespunapps/homespun) | 1 | 通过 Homespun 部署并持续管理具备认证、实时数据、角色权限、通知和上传功能的多人 Web 应用。 | MIT | 1 | 仅索引 · 上游可访问 |
| [komaa-com/skills](https://github.com/komaa-com/skills) | 1 | 将 StandIn 实时语音与 Agent 接入 Microsoft Teams，覆盖 SDK 设置、隧道及 OpenClaw、Hermes 集成。 | MIT | 4 | 仅索引 · 上游可访问 |
| [mountayaapp/agent-skills](https://github.com/mountayaapp/agent-skills) | 1 | 集成 Mountaya 认证、GraphQL 户外路线与地理分析、地图瓦片、嵌入组件及 MCP。 | MIT | 5 | 仅索引 · 上游可访问 |
| [reactvideoeditor/react-video-editor-agent-skills](https://github.com/reactvideoeditor/react-video-editor-agent-skills) | 1 | 在 React、Next.js 或 Vite 中集成 React Video Editor SDK，协调 Remotion 版本并配置浏览器或云端渲染。 | MIT | 1 | 仅索引 · 上游可访问 |
| [spicyapi-ai/spicy-skill](https://github.com/spicyapi-ai/spicy-skill) | 1 | 通过 SDK、CLI 或 MCP 集成 SpicyAPI，管理媒体任务、上传、结果、资产存储与 Webhook 验证。 | MIT | 1 | 仅索引 · 上游可访问 |
| [trackbridge/skills](https://github.com/trackbridge/skills) | 1 | 使用 Trackbridge 集成 Google Ads 与 GA4 转化追踪，覆盖 Next.js、同意管理、OAuth 和前后端事件关联。 | MIT | 6 | 仅索引 · 上游可访问 |
| [constellation-works/orbit](https://github.com/constellation-works/orbit) | 19 | Orbit 本地优先智能体交付技能，提供配置、单任务执行和可审计工作树交付编排。 | MIT | 3 | 仅索引 · 上游可访问 |
| [ContinuaAI/continua-literature-review](https://github.com/ContinuaAI/continua-literature-review) | 0 | Continua 官方文献综述插件，覆盖筛选、证据表、综合、引用核查和动态更新。 | MIT | 5 | 仅索引 · 上游可访问 |
| [curtisgalloway/panio](https://github.com/curtisgalloway/panio) | 8 | Panio 嵌入式实验室控制技能，覆盖主机配置、串口/HID/HDMI、交换机及 KVM 操作。 | Apache-2.0 | 4 | 仅索引 · 上游可访问 |
| [cyanheads/mailchimp-mcp-server](https://github.com/cyanheads/mailchimp-mcp-server) | 2 | Mailchimp MCP 服务及公开技能指南，说明活动 ID、审核发送、报告和订阅者更新门禁。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [EdgePlat/edgepedia-mcp](https://github.com/EdgePlat/edgepedia-mcp) | 0 | Edgepedia 官方技能，使用免密钥 API 搜索和读取百科条目，并保留来源署名、缓存与请求限额。 | MIT | 1 | 仅索引 · 上游可访问 |
| [filecoin-project/pgf-monitor](https://github.com/filecoin-project/pgf-monitor) | 0 | Filecoin 公共内核监测查询技能，用于区分团队承诺、覆盖情况和实际观测证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [getan/kitty-browse](https://github.com/getan/kitty-browse) | 0 | Kitty Browse 原生 Chromium 终端浏览器技能，使用固定标签页、socket、语义快照和有界操作。 | MIT | 1 | 仅索引 · 上游可访问 |
| [goravel/agents](https://github.com/goravel/agents) | 0 | Goravel 生态共享技能，涵盖规划、PR、评论、评审模板和测试，并附独立角色提示。 | MIT | 5 | 仅索引 · 上游可访问 |
| [hansololz/autowright](https://github.com/hansololz/autowright) | 21 | Autowright 智能体技能，按明确 CLI 和步骤 SDK 契约审核、编写和管理本地周期自动化。 | MIT | 1 | 仅索引 · 上游可访问 |
| [jshute96/SourceMonkey](https://github.com/jshute96/SourceMonkey) | 1 | SourceMonkey 用户脚本开发技能，借随包 harness 在真实浏览器中测试 GM API、调试并减少开发摩擦。 | MIT | 2 | 仅索引 · 上游可访问 |
| [koala73/worldmonitor](https://github.com/koala73/worldmonitor) | 89,876 | World Monitor 公开 API 技能，覆盖国家、能源、气候、新闻、贸易和基础设施情报工作流。 | AGPL-3.0 | 29 | 仅索引 · 上游可访问 |
| [melonjs/melonJS](https://github.com/melonjs/melonJS) | 6,429 | melonJS 游戏引擎技能，覆盖 20.x 迁移、渲染、物理、素材、音频、部署与性能。 | MIT | 25 | 仅索引 · 上游可访问 |
| [NathanielInman/credential-broker](https://github.com/NathanielInman/credential-broker) | 4 | Credential Broker CLI 技能，通过有时限的授权和输出脱敏使用凭证，不向智能体暴露凭证值。 | MIT | 1 | 仅索引 · 上游可访问 |
| [nextlyhq/nextly](https://github.com/nextlyhq/nextly) | 65 | Nextly CMS 智能体技能，覆盖 Next.js 项目内安装、类型化集合、认证边界和部署。 | MIT | 4 | 仅索引 · 上游可访问 |
| [nitsuah/ats-fill](https://github.com/nitsuah/ats-fill) | 0 | ATS Fill 求职教练技能，覆盖岗位筛选、真实申请、面试准备和候选人审核后填表。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Open-MBEE/OpenSysML](https://github.com/Open-MBEE/OpenSysML) | 51 | OpenSysML 产品技能，覆盖 SysML v2 建模、CLI 校验与执行，以及多语言 SDK 工作流。 | Apache-2.0 | 9 | 仅索引 · 上游可访问 |
| [open-mercato/open-mercato](https://github.com/open-mercato/open-mercato) | 1,895 | Open Mercato 产品技能，涵盖独立应用任务路由、业务模块、集成、交付和版本升级流程。 | MIT | 28 | 仅索引 · 上游可访问 |
| [OpenAgentsInc/openagents](https://github.com/OpenAgentsInc/openagents) | 461 | OpenAgents Verse 世界创作技能，按公开宿主契约创建和本地校验 Coax/WebAssembly 世界。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [paraqualis/paraqualis-gxp](https://github.com/paraqualis/paraqualis-gxp) | 3 | ParaQualis 生命科学验证插件，含 GAMP、Part 11 顾问技能、法规命令和草案资格验证工作流。 | MIT | 2 | 仅索引 · 上游可访问 |
| [PatrolTech/ai-integrations](https://github.com/PatrolTech/ai-integrations) | 0 | PatrolTech 官方巡更技能与 MCP 集成，覆盖巡逻、检查点、事件查询及经确认的运营变更。 | MIT | 1 | 仅索引 · 上游可访问 |
| [rjwalters/safehouse](https://github.com/rjwalters/safehouse) | 2 | Safehouse 标准智能体技能，通过加密 Matrix 房间守护进程或 MCP 适配器读取和发送协作消息。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [rjwalters/squad](https://github.com/rjwalters/squad) | 0 | Squad 仓库级 Claude/Codex 协作技能，提供共享目标、研究卡片、并行分工和维护流程。 | MIT | 1 | 仅索引 · 上游可访问 |
| [trustless-ai/tawg-daily-contribution](https://github.com/trustless-ai/tawg-daily-contribution) | 2 | 智能体工作流技能，覆盖每日贡献登记、证明门禁、评分申诉和按权限执行 TAWG 结算。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [WaveSpeedAI/agent-skills](https://github.com/WaveSpeedAI/agent-skills) | 0 | WaveSpeed 插件通过共享 CLI/MCP 接口分发通用媒体生成和逐模型技能。 | MIT | 22 | 仅索引 · 上游可访问 |
| [WaveSpeedAI/wavespeed-cli](https://github.com/WaveSpeedAI/wavespeed-cli) | 26 | WaveSpeed 官方 CLI 技能，覆盖模型检索、媒体生成与编辑、费用预估、预测恢复和本地素材输入。 | MIT | 1 | 仅索引 · 上游可访问 |
| [weerocksllc/agent-skills](https://github.com/weerocksllc/agent-skills) | 0 | Weerocks 的 rdp-cli 技能，用于授权的 RDP/VNC、X11 与 Android 任务，包含观察输入、故障恢复和人工接管。 | MIT | 1 | 仅索引 · 上游可访问 |
| [agentfront/frontmcp](https://github.com/agentfront/frontmcp) | 148 | 指导 SDK 工具、认证、部署、扩展与生产运维的 FrontMCP 官方技能目录。 | Apache-2.0 | 13 | 仅索引 · 上游可访问 |
| [aliyun/alibabacloud-aiops-skills](https://github.com/aliyun/alibabacloud-aiops-skills) | 283 | 阿里云官方技能集合；本次限定收录具有明确 Apache 许可声明的 MaxCompute SQL 生成入口。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [amplifthq/openmeld](https://github.com/amplifthq/openmeld) | 1,407 | 通过OpenMeld CLI访问组织共享资源、代理协作和有界云端任务的技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [AppFollow/appfollow-ai-toolkit](https://github.com/AppFollow/appfollow-ai-toolkit) | 4 | 通过明确写操作控制进行 ASO、应用发现、竞品与评论分析的 AppFollow 官方技能。 | Apache-2.0 | 5 | 仅索引 · 上游可访问 |
| [argonne-lcf/ChemGraph](https://github.com/argonne-lcf/ChemGraph) | 169 | 随计算化学框架分发化学、PBS、IRI高性能计算与Globus传输四项原生技能。 | Apache-2.0 | 4 | 仅索引 · 上游可访问 |
| [boardplot/boardplot](https://github.com/boardplot/boardplot) | 2 | 通过固定CLI或MCP插件生成业务图表、表格和地图的图表库原生技能。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [bonguynvan/tradecanvas](https://github.com/bonguynvan/tradecanvas) | 31 | TradeCanvas 随图表 SDK 分发 AI 编程技能，说明组件入口、实时数据、指标、绘图、订单显示、回放和主题 API。 | MIT | 1 | 仅索引 · 上游可访问 |
| [cabane-app/cabane](https://github.com/cabane-app/cabane) | 85 | Cabane 为 Home Assistant 三维家庭面板分发建模、楼层布局、房间布置、目录预设和本地启动技能；独立 GLB 建模包另用 MIT。 | PolyForm-Noncommercial-1.0.0 | 5 | 仅索引 · 上游可访问 |
| [cowdedroyal/code-atlas](https://github.com/cowdedroyal/code-atlas) | 0 | Code Atlas 产品技能，通过经过校验的变更集编写代码区域、语义关系、注释和有源码依据的导览。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [databricks-solutions/consort](https://github.com/databricks-solutions/consort) | 37 | 结合规格审查、不可弱化测试的 TDD 与配对数据库分支的 Lakebase 开发流程。 | Custom (Databricks Services use restriction) | 1 | 仅索引 · 上游可访问 |
| [FengZhenfei/carrel](https://github.com/FengZhenfei/carrel) | 681 | 为自托管知识库检索保留原文、时间限定、图证据与原图检查的原生技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [fusedio/fused-render](https://github.com/fusedio/fused-render) | 17 | fused-render 以 Claude 插件和应用内会话分发本地 HTML/Python 应用编写、AI、捕获、索引、后台任务与主题技能。 | MIT | 15 | 仅索引 · 上游可访问 |
| [gettaskhold/taskhold-plugin](https://github.com/gettaskhold/taskhold-plugin) | 0 | 连接托管任务看板的原生技能，组织进度、问题与完成回执。 | MIT | 1 | 仅索引 · 上游可访问 |
| [go-to-k/cdkd](https://github.com/go-to-k/cdkd) | 158 | 指导 AWS 开发部署、状态归属、漂移、敏感状态处理与本地执行的 cdkd 官方技能。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [hachej/boring-ui](https://github.com/hachej/boring-ui) | 49 | Boring UI 分发构建嵌入式代理应用、安装更新 UI blocks、配置文件权限与布局能力的技能。 | MIT | 4 | 仅索引 · 上游可访问 |
| [heshengtao/ai-cut](https://github.com/heshengtao/ai-cut) | 6 | AI Cut 的公开技能让助手通过本地 MCP 或 aicut CLI 组织视频生产、修改时间线、字幕配音、审片与导出。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [Jielga/react](https://github.com/Jielga/react) | 2 | Jielga React 单仓库随 npm 包分发数据表格、XLSX 导出、弹出窗口及瑞典离线地图的使用与迁移技能。 | MIT | 20 | 仅索引 · 上游可访问 |
| [kabo-sh/kabo-mcp-plugin](https://github.com/kabo-sh/kabo-mcp-plugin) | 0 | Kabo 插件把账号研究、视频诊断、竞品趋势与脚本规划交给宿主运行，保存完整证据并区分公开数据与创作者自身指标。 | MIT | 10 | 仅索引 · 上游可访问 |
| [kadalcc/deck](https://github.com/kadalcc/deck) | 1 | 覆盖 MDX 演示文稿编写、可读性检查、导出与受控发布的 Kadal Deck 官方技能。 | AGPL-3.0-or-later | 1 | 仅索引 · 上游可访问 |
| [kensaurus/mushi-mushi](https://github.com/kensaurus/mushi-mushi) | 3 | Mushi Mushi 的公开技能帮助助手安装 SDK/MCP、排查报告接收与自动修复流程，并把用户问题接入诊断和修复工具。 | MIT | 6 | 仅索引 · 上游可访问 |
| [KyaniteLabs/openglaze](https://github.com/KyaniteLabs/openglaze) | 5 | 连接釉方规范化、UMF/热膨胀检查与本地CLI/MCP的陶瓷釉料分析原生技能。 | MIT AND CC-BY-4.0 | 1 | 仅索引 · 上游可访问 |
| [LakehouseBox/agent-skills](https://github.com/LakehouseBox/agent-skills) | 0 | LakehouseBox 官方连接器技能，覆盖 Iceberg 导入、更新、共享与分析。 | MIT | 7 | 仅索引 · 上游可访问 |
| [langchain-ai/openwiki](https://github.com/langchain-ai/openwiki) | 17,670 | OpenWiki 官方技能用于检索和维护带证据的代码仓库 wiki、编写有源码依据的 Mermaid 图，以及开发来源连接器。 | MIT | 3 | 仅索引 · 上游可访问 |
| [malloydata/publisher](https://github.com/malloydata/publisher) | 118 | Malloy Publisher 分发建模、查询分析、报告、发布与评测技能，通过 npm 技能包和项目脚手架提供给 AI 助手。 | MIT | 30 | 仅索引 · 上游可访问 |
| [Meowa-AI/meowa-skills](https://github.com/Meowa-AI/meowa-skills) | 51 | Meowa 官方游戏美术技能，编排像素及高清资产、动画、地图、音频与成品检查。 | MIT | 1 | 仅索引 · 上游可访问 |
| [oekazuma/svelte-zukan](https://github.com/oekazuma/svelte-zukan) | 0 | svelte-zukan 随 npm 包分发组件目录创建与 Storybook/Histoire 迁移两个技能，保留原故事清单并说明交互测试迁移限制。 | MIT | 2 | 仅索引 · 上游可访问 |
| [Qumge/speakpen-skill](https://github.com/Qumge/speakpen-skill) | 0 | 通过原始转录、MCP或授权HTTP回退只读利用SpeakPen语音笔记。 | MIT | 1 | 仅索引 · 上游可访问 |
| [reactive-resume/reactive-resume](https://github.com/reactive-resume/reactive-resume) | 45,178 | 原生简历与职业插件，覆盖学术CV、岗位简历与求职流程。 | MIT | 32 | 仅索引 · 上游可访问 |
| [SOFTURE/AI](https://github.com/SOFTURE/AI) | 0 | SOFTURE 博客模块按应用配置生成写作技能，包含事实来源、质量门槛、评审及草稿到发布的流程。 | MIT | 1 generated workflow; source template | 仅索引 · 上游可访问 |
| [SuperTuned/openpush-skills](https://github.com/SuperTuned/openpush-skills) | 0 | 本地扫描应用信号、指导授权审阅并按需分享过滤清单的OpenPush原生技能。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [TEDI-Design-System/react](https://github.com/TEDI-Design-System/react) | 0 | 指导类型查询、Provider 配置、无障碍表单和设计令牌集成的 TEDI React 官方技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [trutohq/elaichi-skills](https://github.com/trutohq/elaichi-skills) | 0 | 覆盖已连接工具、账户、治理、自动化、数据和 REST 集成的 Elaichi 官方技能。 | Apache-2.0 | 10 | 仅索引 · 上游可访问 |
| [VirusTotal/virustotal-mcp](https://github.com/VirusTotal/virustotal-mcp) | 25 | VirusTotal官方威胁情报技能，区分报告查询、授权提交与回执恢复。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [vizzly-testing/cli](https://github.com/vizzly-testing/cli) | 36 | Vizzly CLI 官方技能，通过模式发现读取本地及云端视觉回归证据、截图基线、审核队列并排查 CI 配置。 | MIT | 1 | 仅索引 · 上游可访问 |
| [amd/gaia](https://github.com/amd/gaia) | 1,609 | AMD GAIA agent 工厂与本地 harness 的 hub 技能覆盖记忆回访、文档、研究、邮件和语音。 | MIT | 26 | 仅索引 · 上游可访问 |
| [Doist/todoist-cli](https://github.com/Doist/todoist-cli) | 329 | Todoist 官方 CLI 技能，覆盖任务、项目、协作、账号、提醒、模板和工作空间。 | MIT | 1 | 仅索引 · 上游可访问 |
| [gitlabhq/cli](https://github.com/gitlabhq/cli) | 50 | GitLab GLab CLI 内嵌 glab 与 glab-stack，指导 GitLab 操作及堆叠合并请求。 | MIT | 2 | 仅索引 · 上游可访问 |
| [google-ai-edge/LiteRT-CLI](https://github.com/google-ai-edge/LiteRT-CLI) | 51 | LiteRT 官方 CLI 技能，覆盖模型下载、转换、量化、NPU 编译、推理、基准测试与可视化。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [Hexpy-Games/butler](https://github.com/Hexpy-Games/butler) | 8 | Butler 助手内置标准技能，覆盖角色、重启、保存指令、状态查询和壁纸制作。 | MIT | 5 | 仅索引 · 上游可访问 |
| [LISTENAI/Lisem](https://github.com/LISTENAI/Lisem) | 3 | Lisem 设备模拟器技能，覆盖设备会话、板型配置、CLI/MCP 交互和 Python 固件回归。 | MIT | 1 | 仅索引 · 上游可访问 |
| [masko-ai/masko-plugins](https://github.com/masko-ai/masko-plugins) | 1 | 通过授权 MCP 连接创建、制作动画、构建交互并集成产品吉祥物的 Masko 技能。 | MIT | 4 | 仅索引 · 上游可访问 |
| [NVIDIA/AI-Factory-Operations-Agent](https://github.com/NVIDIA/AI-Factory-Operations-Agent) | 31 | NVIDIA AI 工厂运维蓝图及无头调用技能，集成集群、可观测性与 Slurm 调查。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [QwenLM/qwen-code](https://github.com/QwenLM/qwen-code) | 28,910 | Qwen 编码智能体运行时，内置审查、批处理、委派、工作流编写和数据可视化等核心技能。 | Apache-2.0 | 18 | 仅索引 · 上游可访问 |
| [vineetu/simple-host](https://github.com/vineetu/simple-host) | 1 | Simple Host 与 Simple Hack 技能，覆盖网站部署、自定义域名以及参加、组织和评审黑客松。 | MIT | 6 | 仅索引 · 上游可访问 |
| [yodaos-project/AIUI](https://github.com/yodaos-project/AIUI) | 59 | Rokid AI 眼镜开发技能，覆盖 AIUI 应用、云 API 和服务端消息及通知集成。 | Apache-2.0 | 3 | 仅索引 · 上游可访问 |
| [ZiggsAI/sdk](https://github.com/ZiggsAI/sdk) | 0 | Ziggs SDK 的可安装 MCP 与会话感知 CLI 技能，覆盖收件箱、任务、共享上下文、产物和协议。 | Apache-2.0 | 2 | 仅索引 · 上游可访问 |
| [zitadel/nextgen](https://github.com/zitadel/nextgen) | 30 | Zitadel Nextgen 在局部 MIT 许可的 CLI 与各框架 SDK 中分发认证技能。 | MIT | 13 | 仅索引 · 上游可访问 |
| [apify/mcpc](https://github.com/apify/mcpc) | 1,088 | Apify MCP CLI 客户端公开 mcpc 指南，覆盖持久会话、渐进工具发现、资源、任务及清单校验的服务端技能。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [blixel-app/skills](https://github.com/blixel-app/skills) | 0 | Blixel 会议 CLI 技能，覆盖房间、聊天、转录、窗口共享及连接智能体会话接收会议交接。 | MIT | 2 tasks + 3 command wrappers | 仅索引 · 上游可访问 |
| [blockvectra/agent-quickstart](https://github.com/blockvectra/agent-quickstart) | 0 | BlockVectra 文档技能，查找并解释官方 RPC 与索引数据集成指南，不执行链上操作。 | MIT | 1 | 仅索引 · 上游可访问 |
| [candidelabs/skills](https://github.com/candidelabs/skills) | 1 | Candide 集成技能，覆盖 EVM 链上的转发存款地址、Safe 通行密钥与统一智能钱包账户。 | MIT | 3 | 仅索引 · 上游可访问 |
| [open-edge-platform/edge-ai-libraries](https://github.com/open-edge-platform/edge-ai-libraries) | 177 | Open Edge Platform 随包分发 openedge-cli 技能，指导按系统安装模块/配置组合、生命周期操作及验证。 | Apache-2.0 | 1 installer workflow (scoped) | 仅索引 · 上游可访问 |
| [StatePort-Dev/stateport-agent-skills](https://github.com/StatePort-Dev/stateport-agent-skills) | 1 | StatePort 技能用于捕获、重放及传递浏览器状态卡，支持编程智能体复现和验证界面变更。 | MIT | 7 | 仅索引 · 上游可访问 |
| [synchronicity-labs/skills](https://github.com/synchronicity-labs/skills) | 0 | sync. labs 产品技能，覆盖口型同步、照片说话、对白编辑、配音、本地化、批处理及 API 集成。 | MIT | 10 workflow/setup entries | 仅索引 · 上游可访问 |
| [tryarcanist/skills](https://github.com/tryarcanist/skills) | 0 | Arcanist 拉取请求审查循环，记录精确提交发现、修复台账、受保护推送和有界审查周期。 | MIT | 1 | 仅索引 · 上游可访问 |
| [vanillabp/skills](https://github.com/vanillabp/skills) | 0 | VanillaBP 技能用于构建 BPMN 驱动的业务应用，并升级 VanillaBP 运行时或定制 Business Cockpit 集成。 | Apache-2.0 | 4 | 仅索引 · 上游可访问 |
| [xpert-ai/xpert-skills](https://github.com/xpert-ai/xpert-skills) | 0 | Xpert 平台技能集，覆盖插件开发、嵌入式智能体应用、ChatKit、SDK 集成与企业数据流程。 | Apache-2.0 | 9 | 仅索引 · 上游可访问 |
| [google/three-live](https://github.com/google/three-live) | 190 | 原生与 WebXR Three.js 工具包，提供涵盖组件选择、空间特性和无头验证的场景创作技能。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [intel/dokimi](https://github.com/intel/dokimi) | 11 | 代理上下文评估基础设施，附公开的场景设计、判定标准、负对照和相关性检查指南。 | Apache-2.0 | 1 public guide + evaluation infrastructure | 仅索引 · 上游可访问 |
| [PKU-YuanGroup/OpenAI4S](https://github.com/PKU-YuanGroup/OpenAI4S) | 663 | 科研代理工作台，分发精选代码配方技能，并按来源署名提供按需检索的 bioSkills 集合。 | MIT | 51 | 仅索引 · 上游可访问 |
| [brickfact-com/agent-skills](https://github.com/brickfact-com/agent-skills) | 0 | Brickfact 官方 LEGO 购物技能，利用公开 MCP 比较地区报价、历史价格并交接用户在应用内完成提醒。 | MIT | 1 | 仅索引 · 上游可访问 |
| [catalyst-cooperative/agent-skills](https://github.com/catalyst-cooperative/agent-skills) | 3 | Catalyst Cooperative 的实验性技能，支持 Frictionless Data Package 元数据和 PUDL 公共能源数据探索。 | MIT AND CC-BY-4.0 | 2 | 仅索引 · 上游可访问 |
| [CheaperGen/skills](https://github.com/CheaperGen/skills) | 0 | CheaperGen 官方生成与开发者 API 技能，分别提供完整生成和只读开发者 MCP 插件。 | MIT | 2 | 仅索引 · 上游可访问 |
| [CleanScrape/agent-skills](https://github.com/CleanScrape/agent-skills) | 0 | CleanScrape 官方任务指南，可分析现有网页数据导出或执行带来源与费用控制的有界 Apify 采集。 | MIT | 24 | 仅索引 · 上游可访问 |
| [FiscalAPI/fiscalapi-ai](https://github.com/FiscalAPI/fiscalapi-ai) | 2 | FiscalAPI 官方西班牙语接入技能，覆盖墨西哥 CFDI 发票、工资、运输、外贸、付款补充和生命周期诊断。 | MPL-2.0 | 8 | 仅索引 · 上游可访问 |
| [hype-sports/hype-assistant-plugin](https://github.com/hype-sports/hype-assistant-plugin) | 0 | 通过用户登录后的工具处理 Hype Sports 联盟、球队、家庭、赛程、选秀、通知和设置。 | MIT | 16 | 仅索引 · 上游可访问 |
| [oxylabs/web-api-skills](https://github.com/oxylabs/web-api-skills) | 12 | Oxylabs 官方 Web API 技能，涵盖接入、引用式网页调研和搜索抓取供应商迁移，可选托管 MCP 插件。 | MIT | 3 | 仅索引 · 上游可访问 |
| [publora/publora-api-docs](https://github.com/publora/publora-api-docs) | 52 | 提供 Publora API 消费者技能文档，涵盖社交发布计划、账号查询、分析及代理商工作流。 | MIT | 1 | 仅索引 · 上游可访问 |
| [reason-machines/reason-marketplace](https://github.com/reason-machines/reason-marketplace) | 6 | Reason 官方市场导出，分发预设代理、任务技能与托管 MCP 连接器清单。 | MIT | 265 | 仅索引 · 上游可访问 |
| [atlanai/atlan-plugins](https://github.com/atlanai/atlan-plugins) | 3 | 把编程智能体连接到 Atlan 注册表及分析工作流，用于发现、使用和发布组织工件。 | Apache-2.0 | 16 | 仅索引 · 上游可访问 |
| [byronwall/draftably](https://github.com/byronwall/draftably) | 1 | 指导编程智能体使用 draftably CLI 与查看器编写、校验、渲染和调整文本图示。 | MIT | 1 | 仅索引 · 上游可访问 |
| [desirecore/market](https://github.com/desirecore/market) | 2 | 发布 DesireCore 智能体、团队目录元数据及本地任务技能，并明确外部来源和本地化契约。 | MIT (DesireCore-authored content; third-party/reference implementations and external resources retain separate terms) | 38 | 仅索引 · 上游可访问 |
| [genfeedai/genfeed.ai](https://github.com/genfeedai/genfeed.ai) | 8 | 为 Genfeed 内容引擎提供应用自有工作流，并随附固定版本的上游技能目录。 | AGPL-3.0-or-later (application-owned procedures; independently licensed packages excluded) | 8 | 仅索引 · 上游可访问 |
| [Magic-Pod/skills](https://github.com/Magic-Pod/skills) | 0 | MagicPod 官方技能，通过对话设计冒烟测试，并经确认后通过 MCP 注册测试用例。 | MIT | 1 | 仅索引 · 上游可访问 |
| [mkaufhol/environment-store](https://github.com/mkaufhol/environment-store) | 0 | 提供面向使用者的智能体工作流，安全操作分层环境存储、密钥和非交互 envs 命令。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ohstr/cashctl](https://github.com/ohstr/cashctl) | 0 | 为 cashctl 钱包 CLI 提供四组命令技能，包含报价发现和公开操作授权边界。 | Unlicense | 4 | 仅索引 · 上游可访问 |
| [sentryrelay/sentryrelay](https://github.com/sentryrelay/sentryrelay) | 0 | 提供 Sentry Relay 邮件／短信验证码、登录链接与 TOTP 的 SDK、CLI、MCP 集成技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [SuresoftTechnologies/dvera-plugin](https://github.com/SuresoftTechnologies/dvera-plugin) | 0 | 面向 CT 产品的 C/C++ 验证技能，涵盖分析、测试循环、回归、覆盖率与报告。 | MIT | 14 workflow/control guides | 仅索引 · 上游可访问 |
| [vaam-apps/meta-whatsapp-rs](https://github.com/vaam-apps/meta-whatsapp-rs) | 0 | Rust WhatsApp Business 集成库，附消息、接入、Webhook、存储与 HTTP 服务的公开消费者技能。 | MIT | 39 task/reference guides + 1 map router | 仅索引 · 上游可访问 |
| [webmcpx/webmcpx](https://github.com/webmcpx/webmcpx) | 5 | 指导智能体通过 webmcpx SDK、CLI 与 MCP 为网站添加、检查和验证 WebMCP 工具。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ziva-sh/godot-skills](https://github.com/ziva-sh/godot-skills) | 0 | Ziva 发布的 Godot 4 技能集，涵盖迁移陷阱、场景和 UI 结构及引擎验证。 | MIT | 6 | 仅索引 · 上游可访问 |
| [floegence/floe-webapp](https://github.com/floegence/floe-webapp) | 0 | 提供 Floe Webapp 开发流程，并随生成的 Solid.js 应用一起交付。 | MIT | 1 | 仅索引 · 上游可访问 |
| [google/elephant-goldfish-model](https://github.com/google/elephant-goldfish-model) | 17,228 | 由 Google 组织托管的设计与审阅插件，结合上下文起草、独立审阅、文档初始化和漂移核查。 | Apache-2.0 | 7 | 仅索引 · 上游可访问 |
| [hollisorg/iv-studio](https://github.com/hollisorg/iv-studio) | 97 | 通过产品 MCP 接口指导 IV Studio 的影片、镜头、图片、声音、音乐与剪辑流程。 | MIT | 1 | 仅索引 · 上游可访问 |
| [hyper-elements/hyper-elements](https://github.com/hyper-elements/hyper-elements) | 433 | 发布由组件定义生成的 Hyper Elements 指南，涵盖模板迁移、编写、诊断及多格式渲染。 | MIT | 1 | 仅索引 · 上游可访问 |
| [max-now/heymax-plugin](https://github.com/max-now/heymax-plugin) | 0 | HeyMax 出行奖励插件，提供奖励航班搜索、里程资金规划、关联银行卡分析及奖励工具。 | Apache-2.0 | 4 | 仅索引 · 上游可访问 |
| [tryAGI/AutoSDK](https://github.com/tryAGI/AutoSDK) | 93 | 打包 .NET SDK 生成技能，涵盖 AutoSDK 配置、重新生成、定制与排错。 | LicenseRef-AutoSDK-Community-Commercial | 1 | 仅索引 · 上游可访问 |
| [tuist/tuist](https://github.com/tuist/tuist) | 5,864 | 从 Tuist 产品主仓库发布构建、测试、缓存及生成项目工作流。 | MIT | 12 | 仅索引 · 上游可访问 |
| [upscaler-io/upscaler-skills](https://github.com/upscaler-io/upscaler-skills) | 0 | 提供 Upscaler 合规问答、资产编写、登记表写入与记录完成流程。 | MIT | 4 | 仅索引 · 上游可访问 |
| [VelaFi-Tech/skills](https://github.com/VelaFi-Tech/skills) | 0 | 提供 VelaFi API 凭据、Webhook、商户开户、收款与支付集成流程。 | Apache-2.0 | 10 | 仅索引 · 上游可访问 |
| [wri/wri-design-systems](https://github.com/wri/wri-design-systems) | 3 | WRI 设计系统提供的代理技能，覆盖无障碍 UI 审查、组件创建及 PR 描述。 | MIT | 3 | 仅索引 · 上游可访问 |
| [Xquik-dev/xquik-docs](https://github.com/Xquik-dev/xquik-docs) | 17 | 发布供应商编写的 Xquik 技能，用于认证 API、MCP、监控、提取与发帖集成。 | MIT | 1 | 仅索引 · 上游可访问 |
| [6022-labs/agentic-skills](https://github.com/6022-labs/agentic-skills) | 4 | 6022 协议技能，覆盖智能体身份、端点发布、发现与付费智能体调用。 | MIT | 5 | 仅索引 · 上游可访问 |
| [fulcrumapp/fulcrum-ai-toolkit](https://github.com/fulcrumapp/fulcrum-ai-toolkit) | 3 | Fulcrum 官方便携工作流技能，覆盖外业应用、GIS、查询、集成、权限、迁移及获批实施交接。 | MIT | 18 consumer workflows plus 1 capability router | 仅索引 · 上游可访问 |
| [JITx-Inc/jitx-skills](https://github.com/JITx-Inc/jitx-skills) | 21 | JITX 官方源可见代理技能分发，覆盖 PCB 设计、电路建模、布局、约束和制造交付。 | LicenseRef-JITX-Proprietary | 13 shared-tree public skill entries | 仅索引 · 上游可访问 |
| [maptiler/maptiler-skills](https://github.com/maptiler/maptiler-skills) | 42 | MapTiler 官方位置应用开发技能，覆盖 Web/移动 SDK、REST 服务、地图模式与本地部署工具。 | MIT | 1 public platform skill | 仅索引 · 上游可访问 |
| [adobe/skills](https://github.com/adobe/skills) | 330 | Adobe 产品插件技能，覆盖分析、AEM、Commerce、开发者和创意工作流。 | Apache-2.0 | At least 1 reviewed public leaf; remaining distributed entries include nested routes | 仅索引 · 上游可访问 |
| [ARTIFI-ORG/arfiti-plugins](https://github.com/ARTIFI-ORG/arfiti-plugins) | 5 | Arfiti 官方财务与会计插件，覆盖预算、对账、ERP 迁移和爱沙尼亚合规。 | MIT | 10 authored public task skills plus 1 generated ERP operating guide | 仅索引 · 上游可访问 |
| [Copperpour/Copperpour](https://github.com/Copperpour/Copperpour) | 34 | KiCad 10 PCB 设计产品，在 MCP 二进制中随包分发可移植操作指南与领域技能。 | AGPL-3.0-only | 5 public domain task skills plus 1 operating-rule entrypoint | 仅索引 · 上游可访问 |
| [DevinChen2014/socialdatax-skills](https://github.com/DevinChen2014/socialdatax-skills) | 6 | SocialDataX 官方技能与 CLI 分发，服务社媒内容研究、评论分析和转写。 | MIT | 8 documented core capability entries including umbrella; 66 generated ModelScope task views and 2 extra native exports separate | 仅索引 · 上游可访问 |
| [dramaclaw/dramaclaw](https://github.com/dramaclaw/dramaclaw) | 7,727 | DramaClaw 制作产品，通过公开 Agent Kit 分发跨宿主工作流与互动故事技能。 | Elastic-2.0 | 2 public Agent Kit skills; 2 runtime source copies and 5 internal Hermes entries separate | 仅索引 · 上游可访问 |
| [GoogleChrome/modern-web-guidance-src](https://github.com/GoogleChrome/modern-web-guidance-src) | 7,740 | Modern Web Guidance 技能、CLI 检索与评测的官方源项目。 | Apache-2.0 AND CC-BY-4.0 | 2 public source packs; 13 contributor skills excluded | 仅索引 · 上游可访问 |
| [hypit-ai/hypit](https://github.com/hypit-ai/hypit) | 30,095 | Hypit 官方视频制作技能，覆盖生成与自有素材、语义编排、运行环境准备和成片审查。 | LicenseRef-Hypit-Open-Source | 1 public production skill; 2 documentation pages excluded | 仅索引 · 上游可访问 |
| [kychee-com/run402](https://github.com/kychee-com/run402) | 24 | Run402 后端产品技能，包含独立的 Buzz 接入与部署工作流。 | MIT | 2 distinct public skill entrypoints; 1 mirrored compatibility copy excluded | 仅索引 · 上游可访问 |
| [MeterApp/car-image-plugins](https://github.com/MeterApp/car-image-plugins) | 3 | Car Image API 官方插件技能，覆盖车型检索、渲染、签名链接、3D 素材与集成支持。 | MIT | 7 public task skills | 仅索引 · 上游可访问 |
| [morpho-org/morpho-skills](https://github.com/morpho-org/morpho-skills) | 4 | Morpho 官方插件，指导收益与借贷产品集成及 MCP 未签名交易准备。 | MIT | 3 public skills (2 integration tasks, 1 transaction guardrail) | 仅索引 · 上游可访问 |
| [redhat-et/ripwire](https://github.com/redhat-et/ripwire) | 2,547 | 代码上下文 CLI，随包提供规划、导航、变更、测试与审查任务技能。 | Apache-2.0 | 16 default consumer entrypoints including a router; 1 opt-in contributor, 1 Hermes variant and 1 internal entry separate | 仅索引 · 上游可访问 |
| [scavio-ai/skills](https://github.com/scavio-ai/skills) | 74 | Scavio API 官方技能分发，提供平台数据工作流及聚合路由入口。 | MIT | 105 per-platform/task exports plus 1 umbrella router | 仅索引 · 上游可访问 |
| [shopware/shopware-cli](https://github.com/shopware/shopware-cli) | 125 | Shopware 官方 CLI 技能，覆盖项目、Docker 环境与扩展工作流。 | MIT | 4 public task skills | 仅索引 · 上游可访问 |
| [sufficit/sufficit-ai-skills](https://github.com/sufficit/sufficit-ai-skills) | 0 | Sufficit AI Genius 公开技能目录，包含原创企业 API 工作流及保留署名的第三方包。 | MIT-0 | 1 scoped reviewed public API workflow; remaining catalog entries not certified as unique original leaves | 仅索引 · 上游可访问 |
| [vectorize-io/hindsight](https://github.com/vectorize-io/hindsight) | 61,333 | Hindsight 记忆产品，提供公开编程智能体技能与原生集成包。 | MIT | 5 root source skill entries; docs installation verified; integration channels counted separately | 仅索引 · 上游可访问 |
| [widelab-co/wideset](https://github.com/widelab-co/wideset) | 8 | Wideset 设计系统的安装、界面实现、视觉细化与审查技能。 | Apache-2.0 | 4 public task skills; 6 contributor skills excluded | 仅索引 · 上游可访问 |
| [botinfo-ai/botinfo](https://github.com/botinfo-ai/botinfo) | 0 | 仅限模拟的机器人策略项目，附带公开且明确未经验证的OpenClaw集成指令示例。 | Apache-2.0 | 1 public unverified integration stub; simulation/mocks only | 仅索引 · 上游可访问 |
| [bsayres/heronhex-highered](https://github.com/bsayres/heronhex-highered) | 0 | 与五个本机或托管MCP服务配套的美国高等教育只读数据技能。 | MIT | 6 named task workflows in local/hosted variants | 仅索引 · 上游可访问 |
| [buildkite/skills](https://github.com/buildkite/skills) | 19 | Buildkite 官方技能，覆盖流水线、迁移、预检、运行时 CLI、缓存与 API。 | MIT | 7 public workflow skills | 仅索引 · 上游可访问 |
| [metabase/metabase-cli](https://github.com/metabase/metabase-cli) | 19 | Metabase 官方 CLI：随版本分发工作流指南，通过插件或 Skills CLI 发现入口及 profile 感知检索按需读取。 | AGPL-3.0 | 19 runtime guide sources + 1 discovery stub | 仅索引 · 上游可访问 |
| [microsoft/coreai-design-system](https://github.com/microsoft/coreai-design-system) | 2 | 微软 CoreAI 设计系统消费技能，随 React 包及静态 Markdown 文档分发。 | MIT AND CC-BY-4.0 | 1 public consumer skill; 28 repository workflow/prototype entries excluded | 仅索引 · 上游可访问 |
| [modal-labs/modal-client](https://github.com/modal-labs/modal-client) | 540 | Modal 官方 SDK 仓库，通过自身 CLI 和 skills CLI 分发云平台指导技能。 | Apache-2.0 | 1 public foundational/routing skill | 仅索引 · 上游可访问 |
| [NVIDIA/elements](https://github.com/NVIDIA/elements) | 119 | NVIDIA Elements 设计系统技能，覆盖组件与 API 检索、界面编写、项目集成和验证。 | Apache-2.0 | 1 public consumer skill; 26 repository maintenance/development entries excluded | 仅索引 · 上游可访问 |
| [sustainable-finance-partners/skills](https://github.com/sustainable-finance-partners/skills) | 0 | Phronesis公开预测指令与发现材料；核心预测调用对外部调用者关闭。 | Apache-2.0 | 12 vertical entries + 1 cross-product entry | 仅索引 · 上游可访问 |
| [vercel-labs/agent-desktop](https://github.com/vercel-labs/agent-desktop) | 24,614 | 通过原生无障碍树控制桌面的官方 CLI 技能，附平台指南和 C ABI。 | Apache-2.0 | 1 main consumer skill, 3 platform companions, 1 FFI guide and 1 provider route; 2 maintenance skills excluded | 仅索引 · 上游可访问 |
| [xano-inc/xano-developer-mcp](https://github.com/xano-inc/xano-developer-mcp) | 9 | Xano 官方 MCP 仓库，向编程智能体分发工作区初始化与 XanoScript 文档技能。 | MIT | 2 logical public skills; 4 source/client paths | 仅索引 · 上游可访问 |
| [amdahlco/landing-site-reposition](https://github.com/amdahlco/landing-site-reposition) | 0 | Amdahl reposition 技能，依据买家证据更新营销站定位、量测标题并同步关联页面和元数据。 | MIT | 1 public skill | 仅索引 · 上游可访问 |
| [ArrowsHQ/arrows-sales-skills](https://github.com/ArrowsHQ/arrows-sales-skills) | 5 | Arrows 销售技能，涵盖销售档案、简报、会前准备、跟进、商机提醒、CRM 卫生、管线和预测复盘。 | Apache-2.0 | 12 public workflows; 12 plugin counterparts excluded | 仅索引 · 上游可访问 |
| [Azure/documentdb-agent-kit](https://github.com/Azure/documentdb-agent-kit) | 6 | Azure DocumentDB 官方技能，涵盖部署、建模、查询、索引、安全、可用性与诊断。 | MIT | 17 public skill entrypoints; rule/reference documents separate | 仅索引 · 上游可访问 |
| [canva-sdks/canva-skills](https://github.com/canva-sdks/canva-skills) | 166 | Canva 官方插件技能，覆盖尺寸适配、批量创建、自动填充、编辑、反馈和品牌检查。 | Apache-2.0 | 7 explicitly registered workflows; 2 extra directory entrypoints | 仅索引 · 上游可访问 |
| [cgiar/ask-cgiar-research](https://github.com/cgiar/ask-cgiar-research) | 0 | CGIAR 官方插件技能，用于基于来源检索、阅读和引用农业食品研究。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [clipzi-app/clipzi-agent](https://github.com/clipzi-app/clipzi-agent) | 0 | Clipzi CLI、技能和插件，将长视频制作成带字幕的竖屏短片。 | MIT | 1 public skill | 仅索引 · 上游可访问 |
| [hermoso-ai/hermoso](https://github.com/hermoso-ai/hermoso) | 8 | Hermoso CLI 与技能，涵盖广告研究、品牌图像/视频生成、产品摄影、时间线与营销发布。 | MIT | 7 public skills; remote tool catalog separate | 仅索引 · 上游可访问 |
| [IgniteUI/igniteui-webcomponents](https://github.com/IgniteUI/igniteui-webcomponents) | 170 | Ignite UI Web Components 面向使用者的组件选择、集成、样式、设计、配置与迁移技能。 | MIT | 8 public end-user skills; 5 contributor skills excluded | 仅索引 · 上游可访问 |
| [JasmyLab-JANCTION/janction-render](https://github.com/JasmyLab-JANCTION/janction-render) | 4 | JANCTION Blender 渲染技能包，涵盖场景预检、设置、色彩、灯光、产品图、转台与交付检查。 | MIT | 9 rendering task skills + 1 director; cloud-client entries separate | 仅索引 · 上游可访问 |
| [Maryland-State-Innovation-Team/Maryland-Agent-Skills](https://github.com/Maryland-State-Innovation-Team/Maryland-Agent-Skills) | 6 | 马里兰州政府的地理空间、开放数据、网页设计与 PDF 无障碍技能。 | MIT | 4 | 仅索引 · 上游可访问 |
| [meetstream-ai/meetstream-cursor-plugin](https://github.com/meetstream-ai/meetstream-cursor-plugin) | 0 | MeetStream Cursor 插件技能，覆盖会议机器人、转写、媒体、日历自动化、Webhook 和语音智能体集成。 | MIT | 10 public skills; 19 MCP tools separate | 仅索引 · 上游可访问 |
| [product-metrics/skills](https://github.com/product-metrics/skills) | 1 | Product Metrics 电商技能，涵盖转化追踪、利润/LTV 出价、广告分析、产品分群、库存与退货。 | MIT | 115 task entrypoints plus 1 router | 仅索引 · 上游可访问 |
| [Rollstack/skills](https://github.com/Rollstack/skills) | 14 | Rollstack 演示报告技能，涵盖创建、品牌样式、数字核对、刷新、定时和邮件发送。 | MIT | 11 public workflow skills | 仅索引 · 上游可访问 |
| [SalesforceLabs/lsc-for-claude](https://github.com/SalesforceLabs/lsc-for-claude) | 10 | Salesforce Labs LSC 插件，提供基于 MCP 的生命科学云实施与配置技能入口。 | Apache-2.0 | 38 public MCP-backed skill entrypoints; 1 contributor skill excluded | 仅索引 · 上游可访问 |
| [Sequenzy/skills](https://github.com/Sequenzy/skills) | 2 | Sequenzy 邮件营销技能，涵盖账户操作及通用生命周期、活动、设计与自动化规划。 | MIT | 14 task skills; 1 alias and 1 plugin counterpart excluded | 仅索引 · 上游可访问 |
| [softprobe/softprobe-plugin](https://github.com/softprobe/softprobe-plugin) | 0 | Softprobe Blackbox 官方技能，通过 Explorer MCP 调查会话、追踪、span 和日志。 | Apache-2.0 | 1 public skill; 2 future plugin stubs excluded | 仅索引 · 上游可访问 |
| [trikko/hackerscad](https://github.com/trikko/hackerscad) | 14 | 通过 hackerscad 建模、检查、渲染与导出的参数化 CAD 官方智能体参考技能。 | GPL-3.0-only | 1 | 仅索引 · 上游可访问 |
| [ucam-eo/geotessera](https://github.com/ucam-eo/geotessera) | 366 | 通过 GeoTessera 采样、流式读取和导出 Tessera 卫星嵌入的官方技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [WellApp-ai/skills](https://github.com/WellApp-ai/skills) | 9 | Well 财务技能加载目录，通过经认证的 Well MCP 获取当前任务指令。 | PolyForm-Perimeter-1.0.0 | 97 public remote-loader entrypoints; 0 local financial workflow bodies | 仅索引 · 上游可访问 |
| [zzhenglab/COFdraw](https://github.com/zzhenglab/COFdraw) | 0 | COFdraw 内嵌技能，用于保留溯源的分子绘图、导出与带限定条件的本地材料工作流。 | MIT | 1 leaf + 1 repository router | 仅索引 · 上游可访问 |
| [asifnawaz/skia-motion-agentic-cli](https://github.com/asifnawaz/skia-motion-agentic-cli) | 0 | Skia Motion 移动端动效资产编写、检查、播放与视频渲染技能。 | MIT | 1 public skill + 1 supporting motion guide excluded | 仅索引 · 上游可访问 |
| [canonical/lpcli](https://github.com/canonical/lpcli) | 7 | Launchpad 命令行消费端技能，覆盖缺陷、软件包、CVE、合并提案及结构化操作。 | GPL-3.0-or-later | 1 public skill embedded in the CLI | 仅索引 · 上游可访问 |
| [Carlssonlab/MolSanitizer](https://github.com/Carlssonlab/MolSanitizer) | 52 | 用于小分子制备、构象生成、对接格式与失败恢复的 MolSanitizer 技能。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [clockgrove/assetgrove](https://github.com/clockgrove/assetgrove) | 1 | Assetgrove 有成本边界的游戏素材生成与目标项目美术指导核心技能。 | MIT | 2 core public entries; 2 optional extension-package entries outside scope | 仅索引 · 上游可访问 |
| [fand/vfx-js](https://github.com/fand/vfx-js) | 1,198 | VFX-JS 的 WebGL 网页特效与跨框架页面转场技能。 | MIT | 1 public consumer skill | 仅索引 · 上游可访问 |
| [FURUYAN1234/nano-banana-pro](https://github.com/FURUYAN1234/nano-banana-pro) | 20 | 可独立创作和修订漫画脚本、带明确审批边界，并可选衔接本地 Super FURU MCP 应用的技能。 | MIT | 1 public manga consumer; 106 development/vendor entries excluded | 仅索引 · 上游可访问 |
| [getnao/nao](https://github.com/getnao/nao) | 2,027 | nao 商业智能配置、上下文、语义层、测试、迁移与部署技能。 | Apache-2.0 | 9 public consumer workflow skills; 1 contributor helper excluded | 仅索引 · 上游可访问 |
| [hirobius/hds](https://github.com/hirobius/hds) | 1 | HDS 的令牌驱动 React 组件、布局、升级与校验消费端技能。 | MIT | 1 public consumer skill; 74 maintenance/fixture entries excluded | 仅索引 · 上游可访问 |
| [isambard-sc/skills.isambard.ac.uk](https://github.com/isambard-sc/skills.isambard.ac.uk) | 18 | 面向 Isambard HPC 的站点技能与多客户端插件分发；十项 CC-BY-SA 技术入口和一项专有政策入口分开授权。 | CC-BY-SA-4.0; MIT code; CC0-1.0 configuration; LicenseRef-ARR policy | 10 CC-BY-SA entries + 1 proprietary policy entry | 仅索引 · 上游可访问 |
| [mage-space/skills](https://github.com/mage-space/skills) | 4 | Mage 创意媒体、商品图、广告本地化与角色一致性技能。 | MIT | 30 public creative workflow skills | 仅索引 · 上游可访问 |
| [matchms/matchms](https://github.com/matchms/matchms) | 278 | 用于导入、清洗、比较与导出串联质谱数据的 matchms 技能。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [PodcastAPI/skills](https://github.com/PodcastAPI/skills) | 5 | Listen Notes 播客检索研究及 Podcast API 安全集成技能。 | MIT | 2 public source skills; 3 client research copies excluded | 仅索引 · 上游可访问 |
| [rancher/rancher-cli](https://github.com/rancher/rancher-cli) | 16 | Rancher Kubernetes 运维、结构化错误、权限、预演及恢复的 CLI 消费端技能。 | Apache-2.0 | 1 public operational skill | 仅索引 · 上游可访问 |
| [RevylAI/revyl-cli](https://github.com/RevylAI/revyl-cli) | 528 | Revyl 云设备开发、Atlas 界面检查、测试编写及仅测试认证设置技能。 | MIT | 4 first-class CLI skills; broader plugin/internal catalogs not counted | 仅索引 · 上游可访问 |
| [RosettaCommons/chaperone](https://github.com/RosettaCommons/chaperone) | 178 | 分发管线设计、有界科研、Slurm 与分子工具工作流技能的蛋白质设计框架。 | MIT AND BSD-3-Clause AND CC-BY-NC-SA-4.0 | 13 task guides + 1 root router | 仅索引 · 上游可访问 |
| [silogen/hpc-assistant](https://github.com/silogen/hpc-assistant) | 20 | 面向 AMD HPC 的 Slurm、配额、GPU 性能与能耗分析及可选内核优化技能。 | MIT | 5 | 仅索引 · 上游可访问 |
| [skovtun/coherent-design-method](https://github.com/skovtun/coherent-design-method) | 22 | Coherent 的 Next.js 界面编辑范围、构建、浏览器像素差异及回滚结论技能。 | MIT | 1 public plugin skill | 仅索引 · 上游可访问 |
| [sociahive/sociahive-mcp](https://github.com/sociahive/sociahive-mcp) | 0 | SociaHive 社交排程、数据分析及获准的评论/私信自动化技能。 | MIT | 1 public skill; root/source copies counted once | 仅索引 · 上游可访问 |
| [Traitome/oxo-flow](https://github.com/Traitome/oxo-flow) | 28 | 嵌入 oxo-flow CLI 并在版本化文档中发布的科学工作流操作技能。 | Apache-2.0 | 1 unique skill; 2 synchronized copies | 仅索引 · 上游可访问 |
| [addsumtech/job-hunt](https://github.com/addsumtech/job-hunt) | 5 | 提供证据化简历定制与面试准备的求职和申请技能。 | MIT | 1 root skill with 5 routed modes | 仅索引 · 上游可访问 |
| [AgnosticUI/agnosticui](https://github.com/AgnosticUI/agnosticui) | 832 | AgnosticUI 内嵌 A2UI 目录消息生成指南与组件工作流。 | Apache-2.0 | 1 generated Markdown agent guide, 2 package views; 6 contributor skills excluded | 仅索引 · 上游可访问 |
| [AgrDataSci/maniva](https://github.com/AgrDataSci/maniva) | 4 | 连接农业科研证据、试验规程、数据集、环境数据与分析层的路由技能。 | CC-BY-4.0 | 1 router; no local task leaves | 仅索引 · 上游可访问 |
| [cyanheads/worldbank-mcp-server](https://github.com/cyanheads/worldbank-mcp-server) | 4 | 发布指标比较、贫困数据与贷款研究指南技能的世界银行数据 MCP 服务。 | Apache-2.0 | 1 public consumer skill; 34 framework maintenance skills excluded | 仅索引 · 上游可访问 |
| [EffortlessAPI/effortless-skills](https://github.com/EffortlessAPI/effortless-skills) | 1 | 带额外商业使用许可限制的 Effortless Rulebook 项目技能集合。 | LicenseRef-EffortlessAPI-Commons-Commercial-Restriction | 43 source entries: 41 consumer/reference entries + 1 router + 1 suite-maintenance entry | 仅索引 · 上游可访问 |
| [footprintjs/storydeck](https://github.com/footprintjs/storydeck) | 0 | StoryDeck 打包支持多视图发布、旁白、视频与 PowerPoint 导出的单项技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [getshareout/shareout](https://github.com/getshareout/shareout) | 0 | ShareOut 发布页面工件、部署和工作区管理的规范技能源。 | Apache-2.0 | 3 source task entries; mirrors and runtime ZIPs not extra tasks | 仅索引 · 上游可访问 |
| [Gharib89/crm](https://github.com/Gharib89/crm) | 3 | 面向 Dynamics CRM 与 Dataverse CLI 操作和分阶段定制迁移的技能。 | PolyForm-Noncommercial-1.0.0 | 2 public product skills; 25 contributor entries and 2 docs excluded | 仅索引 · 上游可访问 |
| [JamelHammoud/basecase](https://github.com/JamelHammoud/basecase) | 2 | 通过官方图纸与 CAD 取证、测量并添加真实零件到目录的机器人设计产品技能。 | MIT | 1 public catalog-authoring skill; 3 other helpers excluded | 仅索引 · 上游可访问 |
| [Jipup/crm-health-check](https://github.com/Jipup/crm-health-check) | 1 | 生成本地 JSON 与 HTML 报告的 HubSpot CRM 健康审计技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [jkitchin/litdb](https://github.com/jkitchin/litdb) | 87 | 用于本地科研文献检索、引用导出、文档索引与可选 MCP/RAG 的 litdb 官方技能。 | MIT | 1 public consumer skill | 仅索引 · 上游可访问 |
| [joecrotchett/swift-charts-skill](https://github.com/joecrotchett/swift-charts-skill) | 0 | 面向 Agent 的 Swift Charts 设计、实现、版本可用性与无障碍指南。 | MIT | 1 | 仅索引 · 上游可访问 |
| [kajisho5/hyperframes-skill](https://github.com/kajisho5/hyperframes-skill) | 1 | 通过本地渲染、预览与媒体探测将 HyperFrames 场景转换为视频的技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [kajisho5/transcription-skill](https://github.com/kajisho5/transcription-skill) | 8 | 提供带时间戳转写、检索与字幕导出的本地语音识别技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Laticent/lattice](https://github.com/Laticent/lattice) | 2 | Lattice 发布 Markdown 演示文稿编写、操作与扩展的任务指南和 Agent 适配入口。 | AGPL-3.0-only WITH LicenseRef-Lattice-Output-Exception-1.1 | 18 source authoring/extension guides; generated adapters and queue maintenance excluded | 仅索引 · 上游可访问 |
| [LooporaData/claude-wcag-audit](https://github.com/LooporaData/claude-wcag-audit) | 0 | 结合 axe 与浏览器交互检查、明确人工覆盖缺口的 WCAG 审核技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [nethalayaswanth/saas-design-engineer](https://github.com/nethalayaswanth/saas-design-engineer) | 0 | 包含语义令牌、状态架构与浏览器验收流程的 React SaaS 界面设计技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [nteract/semiotic](https://github.com/nteract/semiotic) | 2,716 | Semiotic 为 React 可视化库内嵌图表生成与校验技能。 | LicenseRef-Semiotic-Apache-Approval-Notice | 1 packaged product skill; 3 contributor/submission entries excluded | 仅索引 · 上游可访问 |
| [NVIDIA/simready-foundation](https://github.com/NVIDIA/simready-foundation) | 198 | NVIDIA SimReady 的 OpenUSD 合规修复、打包与版本化规范维护技能。 | Apache-2.0 | 76 canonical entries: 60 conformance + 16 authoring/maintenance | 仅索引 · 上游可访问 |
| [OfinTech/ofinTech-Dask](https://github.com/OfinTech/ofinTech-Dask) | 4 | OfinTech Desk 内嵌财务会计技能，包含审批与数值来源追踪流程。 | Apache-2.0 | 15 | 仅索引 · 上游可访问 |
| [outboundsync/kingminos-skills](https://github.com/outboundsync/kingminos-skills) | 0 | KingMinos 公司识别、人员数据、凭证与 Webhook 富集 API 技能。 | MIT | 18 public entries including API router and auth setup | 仅索引 · 上游可访问 |
| [randomgitsrc/vsdx-engine](https://github.com/randomgitsrc/vsdx-engine) | 0 | 配合 .NET CLI/API 编写图表、无需本地 Visio 依赖的 VSDX 技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [signalwire/signalwire-claude](https://github.com/signalwire/signalwire-claude) | 11 | SignalWire 插件技能按任务路由电话、消息、视频和语音 AI 开发。 | MIT | 1 public entry point with 24 workflow guides | 仅索引 · 上游可访问 |
| [superagnt/leverage](https://github.com/superagnt/leverage) | 8 | Superagnt 发布 API 能力指南与组合营销工作流。 | MIT; MIT-0 skill declaration | 18 core capability entries + 11 packaged compositions | 仅索引 · 上游可访问 |
| [TillerHQ/ai-skills](https://github.com/TillerHQ/ai-skills) | 0 | Tiller 财务表格每日摘要与只读分类健康检查技能。 | MIT | 2 public prototype skills | 仅索引 · 上游可访问 |
| [VladislavKorzh/trayui](https://github.com/VladislavKorzh/trayui) | 1 | Tray UI 提供使用其设计系统构建页面的配套技能。 | MIT | 1 public skill; source template and site guide excluded | 仅索引 · 上游可访问 |
| [btwld/remix](https://github.com/btwld/remix) | 24 | 两项 Flutter Remix 技能，分别指导使用组件和制作设计系统。 | BSD-3-Clause | 2 | 仅索引 · 上游可访问 |
| [helenvholmes/startstartstart](https://github.com/helenvholmes/startstartstart) | 0 | 帮助初学者制作和部署个人作品集网站的技能，附账号与工具配置指南。 | MIT | 2 | 仅索引 · 上游可访问 |
| [ishibashi0112/datasheet-grid](https://github.com/ishibashi0112/datasheet-grid) | 8 | React SpreadsheetGrid 随包提供日文技能，指导实现可编辑数据网格、校验与导出。 | MIT | 1 | 仅索引 · 上游可访问 |
| [jackyzhang69/plugins](https://github.com/jackyzhang69/plugins) | 0 | Jacky 官方插件集，每个产品提供一个入口，覆盖文档整理、记账、邮件等工作。 | MIT | 11 product routers | 仅索引 · 上游可访问 |
| [master-co/ui](https://github.com/master-co/ui) | 48 | Master UI 提供公开的组件使用技能，指导依照 HTML/CSS 契约构建、定制及检查界面。 | MIT for public skill; site material reserved | 1 | 仅索引 · 上游可访问 |
| [OneUEdu/oneuedu-skills](https://github.com/OneUEdu/oneuedu-skills) | 0 | One U Education 面向用户的澳大利亚课程申请、移民规划和网站反馈技能，依赖官方 MCP 服务。 | MIT | 3 | 仅索引 · 上游可访问 |
| [p-otero/eskais-ui](https://github.com/p-otero/eskais-ui) | 1 | Eskais React 组件注册表，提供设计系统、性能和离线界面原型技能。 | MIT | 3 | 仅索引 · 上游可访问 |
| [pinguxx/Elementum](https://github.com/pinguxx/Elementum) | 1 | Elementum Web Components 工具库的技能入口，覆盖界面组合、动效、移动布局与设计流程。 | MIT | 7 source paths / 5 manifest selectors | 仅索引 · 上游可访问 |
| [Pixerate/editor](https://github.com/Pixerate/editor) | 0 | 创作编辑器 SDK 随包提供文档、表格、图表、视觉与视频编辑相关技能。 | MIT | 54 | 仅索引 · 上游可访问 |
| [rezendesfelipe/agent-skills](https://github.com/rezendesfelipe/agent-skills) | 0 | 用带主题的 Markdown 生成 PDF、Word、Excel 模板和 Office 主题，并提供跨客户端安装。 | MIT | 1 | 仅索引 · 上游可访问 |
| [saphion-limited/saphion-plugins](https://github.com/saphion-limited/saphion-plugins) | 0 | Beacon 的公开插件市场，含文档编辑、仪表盘、设计、会议纪要、投标与技能编写。 | Apache-2.0 | 8 plugins / 22 procedure entries | 仅索引 · 上游可访问 |
| [skudra-go/ant](https://github.com/skudra-go/ant) | 52 | Ant 是 Go ORM。这项随项目分发的技能覆盖类型化查询、变更跟踪、PostgreSQL 迁移及测试。 | MIT | 1 | 仅索引 · 上游可访问 |
| [tanbelinc/arrayq-skills](https://github.com/tanbelinc/arrayq-skills) | 0 | ArrayQ 产品技能，提供 CRM 功能导览和可由站点所有者上传的服务网站 Liquid 主题流程。 | Apache-2.0 | 2 | 仅索引 · 上游可访问 |
| [A-Point-Systems-ltd/ms-sql-mcp](https://github.com/A-Point-Systems-ltd/ms-sql-mcp) | 1 | 面向 SQL Server MCP 的模式检查与缓存洞察操作技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [a2uicatalog/a2ui](https://github.com/a2uicatalog/a2ui) | 7 | 选择带类型的界面组件，在支持的客户端渲染图表或交互元素的公开技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [AndreuVM/MarQit](https://github.com/AndreuVM/MarQit) | 0 | 通过任务租约协调工作，并依据证据更新任务和排期的 MarQ 项目看板技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [brandonroberts/graft](https://github.com/brandonroberts/graft) | 14 | 让项目的本地补丁适配上游新版本，并验证实际行为的依赖维护技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [bsmagalhaes/rendra-ui-web](https://github.com/bsmagalhaes/rendra-ui-web) | 6 | 将 React 界面分阶段迁移到 Rendra 设计令牌、模式和组件的技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [caoliao/dsh-caoliao-qrcode](https://github.com/caoliao/dsh-caoliao-qrcode) | 1 | 草料二维码官方 DeepSeek Harness 插件，提供中文二维码、表单和巡检记录处理技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [exmergo/dex](https://github.com/exmergo/dex) | 141 | 数仓探索、dbt 转换和漂移维护的分析工程技能组。 | Apache-2.0 | 3 | 仅索引 · 上游可访问 |
| [ExpandTalk-Corporation/Cortiq](https://github.com/ExpandTalk-Corporation/Cortiq) | 1 | 比较完整报告周期并汇总流量与互动情况的 CortIQ 分析技能。 | AGPL-3.0-or-later | 1 | 仅索引 · 上游可访问 |
| [gsomich22/Wayback-Machine-CRM-Stages](https://github.com/gsomich22/Wayback-Machine-CRM-Stages) | 0 | 依据公开网站存档研究企业网站活动，生成 HTML 报告和带日期的 CRM 导入 CSV。 | MIT and bundled third-party terms | 1 | 仅索引 · 上游可访问 |
| [herraiz-org/ui1-latex-template](https://github.com/herraiz-org/ui1-latex-template) | 0 | 用独立命令搭建学术活动文档和 Beamer 幻灯片的 LaTeX 编写技能。 | Apache-2.0 | 2 | 仅索引 · 上游可访问 |
| [IncarnaMind/IncarnaMind](https://github.com/IncarnaMind/IncarnaMind) | 860 | 自带引用式时间线、文档摘要和结构化证据简报技能的文档研究工作区。 | Apache-2.0 | 9 | 仅索引 · 上游可访问 |
| [irtazahashmi/ironpet](https://github.com/irtazahashmi/ironpet) | 6 | 随 IronPet 桌面助手分发的任务跟踪、提醒及相关工作流技能。 | MIT | 4 | 仅索引 · 上游可访问 |
| [liftaven/agent-skill](https://github.com/liftaven/agent-skill) | 0 | 查看网站搜索和分析数据，生成由站点维护者自行落实的改动建议。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ponder-dev/just-jpeg](https://github.com/ponder-dev/just-jpeg) | 0 | 用于批量导出 JPEG/PNG、预览输出和选择保留元数据的本地照片转换技能。 | GPL-3.0-or-later | 1 | 仅索引 · 上游可访问 |
| [QuinnsCode/RustyBuns](https://github.com/QuinnsCode/RustyBuns) | 2 | 随 Rusty Buns CLI 分发的应用开发技能，覆盖本地开发、桌面构建及部署计划。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [skatkov/posh-mcp](https://github.com/skatkov/posh-mcp) | 0 | 通过本地 POSH 集成查询项目所用版本的 Ruby 和 gem 文档。 | MIT | 1 | 仅索引 · 上游可访问 |
| [suitedash/suitedash-mcp](https://github.com/suitedash/suitedash-mcp) | 0 | SuiteDash 官方连接器设置技能，说明员工访问、OAuth 登录和工作区可用工具范围。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Zleap-AI/SAG-Wiki](https://github.com/Zleap-AI/SAG-Wiki) | 1,583 | SAG CLI 安装与项目索引检索技能，附 Markdown 分享和目录权限配置参考。 | MIT | 1 | 仅索引 · 上游可访问 |
| [constructive-io/blocks](https://github.com/constructive-io/blocks) | 0 | Constructive React 组件伴随技能，指导从注册表或 npm 选择、预览并集成组件。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ContextUnity/contextunity-acdd](https://github.com/ContextUnity/contextunity-acdd) | 1 | ACDD 代码图与任务工具的伴随技能，覆盖代码导航、契约规划、测试规则与评审闭环。 | MIT | 5 | 仅索引 · 上游可访问 |
| [cyphercodes/location-picker](https://github.com/cyphercodes/location-picker) | 84 | 地图位置选择器伴随技能，覆盖在网页表单中集成组件、框架和地理编码服务。 | MIT | 1 | 仅索引 · 上游可访问 |
| [dichovsky/atlassian-api-client](https://github.com/dichovsky/atlassian-api-client) | 2 | 与 atlas CLI 同仓发布的技能，用于在授权范围内查询和修改 Jira、Confluence Cloud。 | MIT | 1 | 仅索引 · 上游可访问 |
| [dissolve-ui/dissolve](https://github.com/dissolve-ui/dissolve) | 68 | React Native 与 Expo 动效技能，指导集成 dissolve-ui 粒子动画和可复制的组件方案。 | MIT | 1 | 仅索引 · 上游可访问 |
| [doc-detective/agent-tools](https://github.com/doc-detective/agent-tools) | 13 | Doc Detective 智能体插件，将操作文档转换成测试规格并校验已记录的工作流。 | AGPL-3.0 | 6 | 仅索引 · 上游可访问 |
| [Huaqiu-Electronics/dsh-pcb-eda](https://github.com/Huaqiu-Electronics/dsh-pcb-eda) | 10 | 面向 DeepSeek Harness 的华秋 EDA 软件包，提供方案、KiCad IPC、布局、覆铜及原理图技能。 | MIT | 6 | 仅索引 · 上游可访问 |
| [jeancodeeer/JeanCode](https://github.com/jeancodeeer/JeanCode) | 1 | 供 JeanCode 加载的西班牙语 Git 提交信息技能，根据暂存改动拟写提交说明。 | MIT | 1 | 仅索引 · 上游可访问 |
| [jysf/crustyimg](https://github.com/jysf/crustyimg) | 1 | Rust 图像 CLI 伴随技能，用于优化网页资源、生成响应式版本并检查图像元数据。 | MIT OR Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [kitze/benji-sdk](https://github.com/kitze/benji-sdk) | 3 | Benji 官方 SDK 与 CLI 伴随技能，用于查找和管理待办、习惯与其他个人整理记录。 | MIT | 1 | 仅索引 · 上游可访问 |
| [leanprover/skills](https://github.com/leanprover/skills) | 84 | Lean 4 与 Mathlib 官方技能包，覆盖证明、工作区配置、构建回归排查以及贡献审阅。 | Apache-2.0 | 9 | 仅索引 · 上游可访问 |
| [Monster-Orange/den](https://github.com/Monster-Orange/den) | 1 | Den 本地开发栈的引导技能，检查环境、启动服务并交给用户完成浏览器登录。 | MIT | 1 | 仅索引 · 上游可访问 |
| [navikt/copilot](https://github.com/navikt/copilot) | 64 | 挪威 Nav 福利管理机构的开发工具集，通过 CLI 分发设计、文档和平台工作流技能。 | MIT | 38 | 仅索引 · 上游可访问 |
| [spurvik/skills](https://github.com/spurvik/skills) | 0 | 四项伴随技能，辅助检查 AI 提示位置、媒体来源及供应商证据。 | MIT | 4 | 仅索引 · 上游可访问 |
| [ultrafastmov/ultrafast](https://github.com/ultrafastmov/ultrafast) | 0 | GPU 视频工作流技能，可通过渲染引擎 CLI 或 MCP 编辑、预览并导出场景文档。 | MIT OR Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [ultramcp/ultra-plugins](https://github.com/ultramcp/ultra-plugins) | 0 | Ultra 工作区伴随技能，用来访问团队知识、共享技能和工作卡片。 | MIT | 1 | 仅索引 · 上游可访问 |
| [valthon/zigapagos](https://github.com/valthon/zigapagos) | 1 | Zigapagos 静态站点生成器附带 Astro 与 Rails 项目迁移技能。 | MIT | 2 | 仅索引 · 上游可访问 |
| [wherefore-build/wherefore](https://github.com/wherefore-build/wherefore) | 0 | 随 Wherefore 软件包发布的技能，用共享事实来源编译和检查文档及生成物。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [Whisk-Hosting/cli](https://github.com/Whisk-Hosting/cli) | 0 | Whisk 官方伴随指南，通过 CLI 与服务工具构建和运维托管应用。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Agentled/mcp-server](https://github.com/Agentled/mcp-server) | 3 | Agentled 工作流编排及审阅技能，包括只处理草稿的 LinkedIn 内容编辑审阅。 | MIT | 9 | 仅索引 · 上游可访问 |
| [AKzar1el/mcp-geo](https://github.com/AKzar1el/mcp-geo) | 40 | DigestSEO 的品牌 AI 搜索可见性工作流，围绕提及、引用来源与内容缺口，可配用 MCP 服务。 | MIT | 1 | 仅索引 · 上游可访问 |
| [albanc80/enterprise-business-plugin](https://github.com/albanc80/enterprise-business-plugin) | 0 | 默认以草拟为主的企业运营套件，提供业务规划、治理与审批判断技能，附独立策略 MCP 服务。 | Apache-2.0 | 16 | 仅索引 · 上游可访问 |
| [amdahlco/amdahl-cli](https://github.com/amdahlco/amdahl-cli) | 0 | Amdahl 官方 CLI，内含客户证据、营销信息草稿和工作区集成检查的助手指南。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [CarGuo/GSYVideoPlayer](https://github.com/CarGuo/GSYVideoPlayer) | 21,537 | 播放器 SDK 仓库提供面向 Agent 的 Android 视频接入指南，覆盖播放生命周期、字幕和 Compose 包装。 | Apache-2.0 | 13 | 仅索引 · 上游可访问 |
| [CartoDB/agent-skills](https://github.com/CartoDB/agent-skills) | 7 | CARTO 多客户端技能目录，覆盖空间数据查找、数据仓库使用、制图和地理分析。 | MIT | 24 | 仅索引 · 上游可访问 |
| [cheetah-trade/orla-cli](https://github.com/cheetah-trade/orla-cli) | 0 | Orla 记账插件和 CLI 指南，支持账单导入、分类复核与月末工作。 | MIT | 5 | 仅索引 · 上游可访问 |
| [dahoai/anaella-agent-plugin](https://github.com/dahoai/anaella-agent-plugin) | 0 | Anaella 托管服务插件，提供广告报表、收件箱分拣、文档和业务协调工作流。 | Apache-2.0 | 30 | 仅索引 · 上游可访问 |
| [datopian/portaljs](https://github.com/datopian/portaljs) | 2,372 | PortalJS 的数据门户规划、构建与发布技能，包含数据集接入、目录集成和元数据检查。 | MIT | 14 | 仅索引 · 上游可访问 |
| [deutero-ai/agent-skill](https://github.com/deutero-ai/agent-skill) | 0 | Deutero 官方技能，通过托管研究平台规划定性访谈、测试访谈工具并审阅结果。 | Apache-2.0 | 8 | 仅索引 · 上游可访问 |
| [duckdb/duckdb-claude-plugin](https://github.com/duckdb/duckdb-claude-plugin) | 1 | DuckDB 的 SQL、Python 和版本迁移指导，并提供可独立安装的查询结果展示插件。 | MIT | 3 | 仅索引 · 上游可访问 |
| [duckdb/duckdb-skills](https://github.com/duckdb/duckdb-skills) | 623 | DuckDB 官方插件，提供文档检索、文件转换、数据探索与空间分析。 | MIT | 9 | 仅索引 · 上游可访问 |
| [email-love/claude-skills](https://github.com/email-love/claude-skills) | 2 | Email Love 官方 Figma 邮件技能，覆盖模块搭建和迁移、模板修复与生产导出版面验收。 | MIT | 5 | 仅索引 · 上游可访问 |
| [erp-mafia/accounted](https://github.com/erp-mafia/accounted) | 491 | Accounted ERP 发布记账工作流，以及一组独立的 CLI 和 API 集成技能。 | AGPL-3.0-or-later | 14 | 仅索引 · 上游可访问 |
| [Esri/arcgis-experience-builder-sdk-resources](https://github.com/Esri/arcgis-experience-builder-sdk-resources) | 224 | Esri SDK 示例仓库附带的 ArcGIS Experience Builder 小部件开发技能，涵盖扩展、清单和配置验收。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [Esri/esri-developer-agent-skills](https://github.com/Esri/esri-developer-agent-skills) | 33 | Esri 发布的 ArcGIS 开发技能，覆盖多种 SDK、JavaScript 和 Python 地图技术栈、设计系统及平台需求分析。 | Apache-2.0 | 15 | 仅索引 · 上游可访问 |
| [FreeSaaSProject/freesaas](https://github.com/FreeSaaSProject/freesaas) | 1 | FreeSaaS 的平台发现、部署验证和业务模块设置技能。 | AGPL-3.0-or-later | 3 | 仅索引 · 上游可访问 |
| [hookdeck/webhook-skills](https://github.com/hookdeck/webhook-skills) | 103 | Hookdeck 的服务商 webhook 技能，指导实现接收端、验签与处理已记录事件和重试。 | MIT | 854 | 仅索引 · 上游可访问 |
| [i-net-software/webapi-cli](https://github.com/i-net-software/webapi-cli) | 0 | i-net 官方 WebAPI CLI 助手指南，可发现已获授权的 CoWork 与 HelpDesk 服务工具并检查参数。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [Iris-Cocreative/trellis](https://github.com/Iris-Cocreative/trellis) | 0 | Trellis CSS 框架技能，通过组件原语、设计令牌和源码检查构建或调整界面。 | MIT | 1 | 仅索引 · 上游可访问 |
| [JMC-Go-to-market/claude-operator-pass](https://github.com/JMC-Go-to-market/claude-operator-pass) | 3 | Operator Pass 插件提供会员数据源选择技能及 JMC 市场工具的认证路由。 | MIT | 1 | 仅索引 · 上游可访问 |
| [kanopi/cms-cultivator](https://github.com/kanopi/cms-cultivator) | 17 | 跨客户端 CMS 开发技能包，涵盖 Drupal 与 WordPress 的规划、质量检查、内容建模与 PR 任务。 | GPL-2.0-or-later | 30 | 仅索引 · 上游可访问 |
| [kugamon/salesforce-core-skills](https://github.com/kugamon/salesforce-core-skills) | 5 | Kugamon 的 Salesforce 管理与开发技能套件，覆盖架构图、元数据审阅、测试规划和集成。 | MIT | 16 | 仅索引 · 上游可访问 |
| [LBNL-ETA/EnergyPlus-MCP](https://github.com/LBNL-ETA/EnergyPlus-MCP) | 132 | 劳伦斯伯克利国家实验室的 EnergyPlus MCP 软件包，附示例模型改编与模拟错误排查两项工作流。 | BSD-3-Clause-LBNL | 2 | 仅索引 · 上游可访问 |
| [neilotoole/sq](https://github.com/neilotoole/sq) | 2,576 | 用于 sq 命令行工具，可检查、比较并用 SLQ 或原生 SQL 查询结构化文件和数据库。 | MIT | 1 | 仅索引 · 上游可访问 |
| [piyush-gambhir/freshdesk-cli](https://github.com/piyush-gambhir/freshdesk-cli) | 0 | 独立 Freshdesk CLI 技能，覆盖帮助台工单和记录，提供离线能力发现、写入预览和只读控制。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Privasys/cli](https://github.com/Privasys/cli) | 0 | Privasys 机密应用助手流程，支持部署与远程证明、复核部署版本并管理获授权的平台资源。 | AGPL-3.0 | 1 | 仅索引 · 上游可访问 |
| [relayrunner/relayrunner](https://github.com/relayrunner/relayrunner) | 7 | RelayRunner 产品技能，用于连接 CI runner、路由 GitHub Actions 任务和检查工作区诊断。 | Apache-2.0 | 3 | 仅索引 · 上游可访问 |
| [reopenly/skills](https://github.com/reopenly/skills) | 1 | ReOpenly 官方辅助技能，支持生成和导入训练数据、推理，以及按明确请求执行训练或部署。 | MIT | 7 | 仅索引 · 上游可访问 |
| [ryanduguid/Ozzit](https://github.com/ryanduguid/Ozzit) | 0 | 用指定版本的 Ozzit 工作簿查选和核对澳大利亚会计场景的 Excel LAMBDA 公式。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [shuut-ai/shuut-mcp](https://github.com/shuut-ai/shuut-mcp) | 0 | Shuut 媒体插件，用于图片、视频与音频创作工作流、用量检查、编辑器项目和插件设置。 | MIT | 15 | 仅索引 · 上游可访问 |
| [sinemacula/laravel-api-toolkit](https://github.com/sinemacula/laravel-api-toolkit) | 1 | Laravel API Toolkit 随包提供 Boost 技能，帮助编写资源、查询模式、访问控制与 API 文档。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [spurvik/spurvik](https://github.com/spurvik/spurvik) | 0 | Spurvik 插件指导为模型客户端和会产生副作用的工具添加 AI 告知、运行证据与人工审批。 | MIT | 1 | 仅索引 · 上游可访问 |
| [thedaviddias/Front-End-Checklist](https://github.com/thedaviddias/Front-End-Checklist) | 74,804 | 官方前端审查规则、通用审核入口，以及用于扫描代码或所选公开页面的 CLI 技能。 | MIT | 390 generated rule cards; 1 audit router; 1 CLI card | 仅索引 · 上游可访问 |
| [tosun-si/duckless](https://github.com/tosun-si/duckless) | 19 | DuckLess 云端作业技能，覆盖配置、资源选型、SQL 与 Python 作业、排障和 DuckLake 集成。 | Apache-2.0 | 5 | 仅索引 · 上游可访问 |
| [WizzHire/wizzhire-agents](https://github.com/WizzHire/wizzhire-agents) | 0 | WizzHire 的 ATS、HR 与 CRM 插件，包含只读职位描述审查和另设的招聘、入职流程。 | MIT | 21 | 仅索引 · 上游可访问 |
| [ameyachopade/gitlytics-plugin](https://github.com/ameyachopade/gitlytics-plugin) | 0 | Gitlytics 技能，覆盖 GitHub 流量和仓库分析、个人主页组件、徽章与历史数据归档。 | Apache-2.0 | 4 | 仅索引 · 上游可访问 |
| [arktypeio/arktype](https://github.com/arktypeio/arktype) | 7,892 | ArkType SDK 技能，用于 TypeScript 运行时校验、模式迁移、ArkType 3 升级和预编译校验。 | MIT | 1 | 仅索引 · 上游可访问 |
| [arras-energy/claude](https://github.com/arras-energy/claude) | 0 | Arras Energy 官方技能，用于 GridLAB-D 模型、气象与配电馈线资料以及模拟器开发。 | MIT | 3 | 仅索引 · 上游可访问 |
| [BESSER-PEARL/research-agent-skills](https://github.com/BESSER-PEARL/research-agent-skills) | 21 | BESSER-PEARL 的论文审阅技能，检查数值一致性，并按论文类型和投稿场所提供反馈。 | MIT | 1 | 仅索引 · 上游可访问 |
| [equinor/neqsim-community-skills](https://github.com/equinor/neqsim-community-skills) | 5 | Equinor 的 NeqSim 社区技能仓库，覆盖过程工程、热力学、环境数据和大地测量筛查。 | Apache-2.0 | 149 | 仅索引 · 上游可访问 |
| [finitecomputer/fragment](https://github.com/finitecomputer/fragment) | 3 | Fragment CLI 配套技能，用于部署和共享小型有状态网页应用，并将应用操作暴露为工具。 | MIT | 1 | 仅索引 · 上游可访问 |
| [fmatar/archlens](https://github.com/fmatar/archlens) | 1 | Archlens 整洁架构技能，用于依赖审查、策略生成及接入可视化或 MCP 工作台。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [GauravAlbal/desmo](https://github.com/GauravAlbal/desmo) | 0 | Desmo 编程 Agent 技能，用于分析状态机、校验生命周期规则并基于证据调整应用状态流程。 | MIT OR Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [jcode-works/ragmir](https://github.com/jcode-works/ragmir) | 6 | Ragmir 技能，用于给编程 Agent 或应用配置、构建、评估和使用带原文定位的文档检索。 | AGPL-3.0-only | 5 | 仅索引 · 上游可访问 |
| [kaori-seasons/causal-memory](https://github.com/kaori-seasons/causal-memory) | 0 | Causal Memory 配套技能，通过以 SQLite 为存储的 MCP 记录和检索决策、结果及有范围的事实。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [moriyoshi/winterbaume](https://github.com/moriyoshi/winterbaume) | 16 | Winterbäume AWS 模拟器的贡献者技能，按服务、版本、证据和查重结果规范化缺陷报告草稿。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [nmfs-opensci/agent-skills](https://github.com/nmfs-opensci/agent-skills) | 1 | NMFS OpenSci 的便携技能，用于科研工作坊中管理面向编程 Agent 的 LiteLLM 与 Amazon Bedrock 网关。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [plainrouter/sdk](https://github.com/plainrouter/sdk) | 0 | Plainrouter SDK 技能，用于读取授权广告账号的上下文、核查转化信号和按工作区策略准备变更提案。 | Apache-2.0 | 3 | 仅索引 · 上游可访问 |
| [xberg-io/liter-llm](https://github.com/xberg-io/liter-llm) | 267 | Xberg SDK 技能，覆盖模型供应商路由、嵌入、流式响应、工具调用、本地代理与 MCP 集成。 | MIT | 7 | 仅索引 · 上游可访问 |
| [avas-app/agent-bridge](https://github.com/avas-app/agent-bridge) | 4 | 面向 React Native 和 Expo 开发构建的技能，可恢复测试场景、检查应用状态并验证用户流程。 | MIT | 1 | 仅索引 · 上游可访问 |
| [davideast/pyric](https://github.com/davideast/pyric) | 41 | 用于 Agent 协作的本地 Firebase 沙盒插件，涵盖启动、页面桥接和改进建议。 | Apache-2.0 | 3 | 仅索引 · 上游可访问 |
| [hcompai/hai-agents-python](https://github.com/hcompai/hai-agents-python) | 47 | Python SDK 与 CLI 内置宿主技能，可把已授权的研究和浏览器任务委托给远程 H Company Agent。 | MIT | 1 | 仅索引 · 上游可访问 |
| [imbrace-co/imbrace-agent-toolkit](https://github.com/imbrace-co/imbrace-agent-toolkit) | 0 | iMBrace 官方工具技能，覆盖 TypeScript/Python SDK 鉴权集成、产品 CLI 和托管工作流开发。 | MIT | 6 | 仅索引 · 上游可访问 |
| [intel/skills](https://github.com/intel/skills) | 33 | Intel 维护的设备感知数值计算、硬件性能分析与推理工具集合，附固定技能清单。 | Apache-2.0 | 12 | 仅索引 · 上游可访问 |
| [itential/builder-skills](https://github.com/itential/builder-skills) | 28 | 面向已授权基础设施的 Itential Agent 插件，涵盖环境盘点、流程设计、交付和验收测试。 | GPL-3.0-or-later | 19 | 仅索引 · 上游可访问 |
| [paragraph-xyz/skill](https://github.com/paragraph-xyz/skill) | 4 | Paragraph 官方博文发布技能，覆盖 API、CLI、自有域名博客路径与 Git 发布流程。 | MIT | 4 | 仅索引 · 上游可访问 |
| [ScaleDockHQ/permdock](https://github.com/ScaleDockHQ/permdock) | 3 | PermDock SDK 鉴权技能，覆盖多租户、数据库过滤、行级策略、审批与审计记录。 | MIT | 8 | 仅索引 · 上游可访问 |
| [unkos-dev/specful](https://github.com/unkos-dev/specful) | 0 | 可移植的规范管理 CLI 插件，记录需求、实现设计和架构决策并建立证据关联。 | Apache-2.0 | 11 | 仅索引 · 上游可访问 |
| [VinkyDev/vibestart](https://github.com/VinkyDev/vibestart) | 303 | VibeStart CLI 技能，用于选定 TypeScript 技术栈、初始化项目与预览模板升级。 | MIT | 1 | 仅索引 · 上游可访问 |
| [bis-med-it/marco-BIS](https://github.com/bis-med-it/marco-BIS) | 89 | 国际清算银行的宏观计量研究技能框架，覆盖带证据的模型设计、数据、诊断与结果展示。 | Apache-2.0 | 11 | 仅索引 · 上游可访问 |
| [Firefloco/chirpie-skills](https://github.com/Firefloco/chirpie-skills) | 0 | Chirpie 分发面向草稿处理、授权发帖、定时发布及 API、SDK 和连接器接入的技能。 | MIT | 7 | 仅索引 · 上游可访问 |
| [frontal-labs/sdk-typescript](https://github.com/frontal-labs/sdk-typescript) | 1 | Frontal TypeScript SDK 公开配套技能，覆盖 API 使用、结构化错误、接口约束和测试。 | Apache-2.0 | 7 | 仅索引 · 上游可访问 |
| [Generous-Corp/pulp](https://github.com/Generous-Corp/pulp) | 23 | Pulp 公开音频开发插件提供有界的 JSFX 编写及源文件核验技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [just-sultanov/clojure-skills](https://github.com/just-sultanov/clojure-skills) | 0 | 通过 APM 或通用客户端分发，指导 Clojure 各方言的样式、命名和格式检查。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [meta-quest/agentic-tools](https://github.com/meta-quest/agentic-tools) | 255 | 面向 Meta Quest 和 Horizon OS 的开发技能，涵盖 Android、Unity、WebXR、项目验证和平台工具。 | Apache-2.0 | 36 | 仅索引 · 上游可访问 |
| [platformatic/skills](https://github.com/platformatic/skills) | 3 | Platformatic 开发技能覆盖 Watt、Kafka 和 Workflow SDK，并按项目安装的 Watt 版本读取对应指导。 | Apache-2.0 | 3 | 仅索引 · 上游可访问 |
| [savantly-net/claude-plugins](https://github.com/savantly-net/claude-plugins) | 1 | Savantly Flow 插件把现有系统用例拆解成需求、架构决策与实施计划。 | Apache-2.0 | 6 | 仅索引 · 上游可访问 |
| [scikit-plots/skills](https://github.com/scikit-plots/skills) | 0 | scikit-plots 公开插件指导使用已安装版本的模型评估、可视化和数值工具 API。 | BSD-3-Clause | 26 | 仅索引 · 上游可访问 |
| [Truelist-Labs/truelist-skills](https://github.com/Truelist-Labs/truelist-skills) | 0 | Truelist 集成技能涵盖邮箱验证 API、SDK 接入和客户端连接配置。 | MIT | 4 | 仅索引 · 上游可访问 |
| [zindexai/zindex](https://github.com/zindexai/zindex) | 0 | 通过 Zindex 工作空间创建、修订、渲染及分享可持续保存的图表。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [zoom/zoom-plugin-claude](https://github.com/zoom/zoom-plugin-claude) | 9 | Zoom 官方插件支持规划、实现和排查 SDK、Webhook、聊天与联络中心集成。 | MIT | 15 | 仅索引 · 上游可访问 |
| [Crawlora-org/crawlora-skills](https://github.com/Crawlora-org/crawlora-skills) | 1 | 基于 Crawlora REST 接口的研究技能，面向公开网页数据集和平台 API 并保留来源限制。 | MIT | 177 source entries; 139 Claude bundle entries | 仅索引 · 上游可访问 |
| [cueframe-ai/cueframe-mcp](https://github.com/cueframe-ai/cueframe-mcp) | 2 | CueFrame 托管视频工作流及公开 CLI/SDK 分发，用于项目编排、编辑、预览和渲染。 | Apache-2.0 | 19 | 仅索引 · 上游可访问 |
| [D-Robotics/device-knowledge](https://github.com/D-Robotics/device-knowledge) | 3 | D-Robotics 设备技能，涵盖 RDK 开发板、主机工具、部署、外设和相关边缘计算平台。 | MIT; Apache-2.0 vendored helpers | 21 domain/tooling entries | 仅索引 · 上游可访问 |
| [easyeda/easyeda-api-skill](https://github.com/easyeda/easyeda-api-skill) | 1,220 | EasyEDA API 技能，附 API 参考和 JavaScript 桥接器，用于 PCB、原理图及扩展开发。 | MIT | 1 | 仅索引 · 上游可访问 |
| [easyeda/easyeda-cli-skill](https://github.com/easyeda/easyeda-cli-skill) | 3 | EasyEDA 桌面 CLI 技能，覆盖客户端检测、运行时命令发现、编辑器会话与产物导出。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [eumetsat/skills](https://github.com/eumetsat/skills) | 33 | EUMETSAT 官方技能，覆盖卫星数据、欧洲天气云、Firecube 入库与地球系统特征流程。 | CC-BY-4.0 AND MIT | 7 | 仅索引 · 上游可访问 |
| [IndoERP/erpforall-agent-kit](https://github.com/IndoERP/erpforall-agent-kit) | 0 | ERPForAll 附加模块开发技能覆盖模型、视图、附件、权限、迁移和框架测试。 | MIT OR Apache-2.0 | 22 | 仅索引 · 上游可访问 |
| [mathworks/polyspace-agentic-toolkit](https://github.com/mathworks/polyspace-agentic-toolkit) | 30 | MathWorks 智能体工具包，将 Polyspace C/C++ 分析、测试技能与按产品配置的 MCP 集成结合。 | LicenseRef-MathWorks-Restricted-BSD; BSD-3-Clause component | 18 installable guides + 1 setup entry | 仅索引 · 上游可访问 |
| [Moonbasecloud/moonbase-skill](https://github.com/Moonbasecloud/moonbase-skill) | 0 | Moonbase 部署与项目管理技能，覆盖连接配置、发布检查、域名、变量和恢复。 | MIT | 1 | 仅索引 · 上游可访问 |
| [msg2ai/bizplug-plugins](https://github.com/msg2ai/bizplug-plugins) | 1 | 公开 BizPlug 配置技能把企业网站资料整理为经确认的数据文件，供其托管行业插件使用。 | MIT | 1 | 仅索引 · 上游可访问 |
| [RoboDK/RoboDK-Agent-Skills](https://github.com/RoboDK/RoboDK-Agent-Skills) | 11 | RoboDK 官方技能集，覆盖机器人工作站仿真、API、插件、检查及需确认的实体机器人操作。 | MIT; Apache-2.0; proprietary shape-builder | 7 public skills (1 proprietary) | 仅索引 · 上游可访问 |
| [spree/agent-skills](https://github.com/spree/agent-skills) | 10 | Spree Commerce 扩展开发技能覆盖 API、结账、目录、履约、后台开发及版本升级。 | MIT | 39 | 仅索引 · 上游可访问 |
| [tilebox/skills](https://github.com/tilebox/skills) | 0 | Tilebox 智能体技能，涵盖 CLI、地球观测数据流程、版本发布、作业和自动化。 | MIT | 7 task entries + 1 router | 仅索引 · 上游可访问 |
| [venomlabs-dev/plugin](https://github.com/venomlabs-dev/plugin) | 0 | 为多种代理客户端分发的团队工作空间协调技能，通过认证远程 MCP 连接工作。 | MIT | 1 | 仅索引 · 上游可访问 |
| [zoom/zoom-plugin-codex](https://github.com/zoom/zoom-plugin-codex) | 2 | Zoom Codex 插件把会议上下文与集成规划、OAuth 配置、机器人构建和排障工作流连接起来。 | MIT | 10 workflow/routing entries | 仅索引 · 上游可访问 |
| [capybara-hq/plugins](https://github.com/capybara-hq/plugins) | 0 | Capybara 官方插件市场，内含协作与技能创建四项技能。 | Apache-2.0 | 4 | 仅索引 · 上游可访问 |
| [cnamio/agent-kit](https://github.com/cnamio/agent-kit) | 0 | Cnamio 集成技能与插件，支持 SaaS 自定义域名、DNS 验证、会话令牌和签名 webhook。 | MIT | 1 task / 2 client copies | 仅索引 · 上游可访问 |
| [Dealport-HQ/dealport](https://github.com/Dealport-HQ/dealport) | 0 | Dealport 寻源工作流技能，随 CLI、SDK 和客户端插件分发，支持企业与商业物业研究。 | MIT | 1 task / 6 client packaging entries | 仅索引 · 上游可访问 |
| [factuarea/claude-plugins](https://github.com/factuarea/claude-plugins) | 0 | Factuarea 插件，涵盖账户操作、集成开发、webhook、审查与 API 升级。 | MIT | 5 task skills + 1 orientation/router | 仅索引 · 上游可访问 |
| [google-gemini/gemini-api-cli](https://github.com/google-gemini/gemini-api-cli) | 4,357 | Gemini API CLI 内嵌可安装技能，支持模型调用、多模态分析、媒体生成与托管智能体。 | Apache-2.0 AND CC-BY-4.0 | 1 | 仅索引 · 上游可访问 |
| [mobilebox-dev/mobilebox](https://github.com/mobilebox-dev/mobilebox) | 2 | Mobilebox 使用技能，覆盖云端 Android/iOS 应用测试、屏幕交互与测试证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [moonpay/skills](https://github.com/moonpay/skills) | 112 | MoonPay 及合作伙伴技能，覆盖钱包、链上数据、支付与加密工作流工具。 | MIT | 42 | 仅索引 · 上游可访问 |
| [nebius/nebius-ps-services](https://github.com/nebius/nebius-ps-services) | 8 | Nebius 平台服务仓库，提供公开工程技能目录和原生客户端工作流钩子。 | Apache-2.0 | 78 packaged skill entries | 仅索引 · 上游可访问 |
| [NoxInfluencer/skills](https://github.com/NoxInfluencer/skills) | 38 | NoxInfluencer 独立技能，支持达人营销判断与经授权的产品操作。 | MIT-0 | 2 advertised standalone tasks | 仅索引 · 上游可访问 |
| [open-edge-platform/skills](https://github.com/open-edge-platform/skills) | 8 | Open Edge Platform 官方客户技能分发中心，覆盖边缘 AI、部署、机器人与安全。 | Apache-2.0 | 49 | 仅索引 · 上游可访问 |
| [plex-ui/ui](https://github.com/plex-ui/ui) | 2 | Plex UI 插件与使用技能，覆盖 React 组件组合、设计令牌、主题和文档。 | MIT | 1 | 仅索引 · 上游可访问 |
| [PublicOS-dev/publicos-skills](https://github.com/PublicOS-dev/publicos-skills) | 0 | PublicOS 的资料、信息流、应用、账户和链上操作技能，并提供统一入口。 | MIT | 28 leaf skills + 1 aggregate entry | 仅索引 · 上游可访问 |
| [qrdxinc/qrdx](https://github.com/qrdxinc/qrdx) | 40 | QRdx 使用技能，通过固定版本 CLI 在本机生成样式化二维码与 CSV 批量输出。 | MIT | 1 task / 2 packaging copies | 仅索引 · 上游可访问 |
| [rsuite/rsuite](https://github.com/rsuite/rsuite) | 8,697 | React Suite 使用技能，指导组件、主题、表单、无障碍界面和文档助手。 | MIT | 1 | 仅索引 · 上游可访问 |
| [seclai/seclai-cli](https://github.com/seclai/seclai-cli) | 2 | Seclai CLI 及可安装平台技能，涵盖智能体、知识库、评估、治理与资源操作。 | MIT | 1 | 仅索引 · 上游可访问 |
| [testchimphq/testchimp-skills](https://github.com/testchimphq/testchimp-skills) | 0 | TestChimp QA 编排入口技能，以策略驱动配置、测试、覆盖率、发布检查和报告工作流。 | MIT | 1 composite/router skill | 仅索引 · 上游可访问 |
| [wayza-protocol/skills](https://github.com/wayza-protocol/skills) | 0 | Wayza 智能体联系地址、审批链接和 Chat SDK 消息集成技能。 | MIT-0 | 2 tasks / 3 packaged entries | 仅索引 · 上游可访问 |
| [wiroai/Wiro-Skills](https://github.com/wiroai/Wiro-Skills) | 0 | 八项 Wiro AI 生成分发技能，涵盖媒体生成、编辑、转录、三维模型与模型发现。 | MIT | 8 | 仅索引 · 上游可访问 |
| [aws-samples/sample-industrial-multi-robot-agents](https://github.com/aws-samples/sample-industrial-multi-robot-agents) | 1 | 内嵌碰撞响应与轨迹技能包的工业多机器人规划和执行框架。 | MIT-0 AND Apache-2.0 | 17 task names (26 mode-specific definitions) | 仅索引 · 上游可访问 |
| [Canonry/canonry](https://github.com/Canonry/canonry) | 221 | 用于基于证据开展 AI 可见性、站点准备度及搜索运营的 Canonry 与 Aero 技能。 | MIT | 2 | 仅索引 · 上游可访问 |
| [ChronoAIProject/NyxID](https://github.com/ChronoAIProject/NyxID) | 44 | 面向凭证代理服务与 Aevatar 智能体操作的 NyxID CLI/MCP 技能。 | Apache-2.0 | 17 | 仅索引 · 上游可访问 |
| [CognitiveVR/c3d-marketplace-public](https://github.com/CognitiveVR/c3d-marketplace-public) | 1 | 官方 Cognitive3D 市场，提供 XR 分析 API 及多平台 SDK 接入技能。 | MIT | 2 | 仅索引 · 上游可访问 |
| [CognitiveVR/c3d-sdk-ros2](https://github.com/CognitiveVR/c3d-sdk-ros2) | 14 | 含公开接入技能的 Cognitive3D ROS 2 遥测 SDK，指导现场调查、配置、doctor 与首会话核验。 | LicenseRef-Cognitive3D-SDK | 1 | 仅索引 · 上游可访问 |
| [elixir-localize/localize](https://github.com/elixir-localize/localize) | 73 | 覆盖数字、日期、单位、复数与消息格式化的 Elixir 本地化技能。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [genomicintelligence/claude-plugins](https://github.com/genomicintelligence/claude-plugins) | 0 | 官方 Genomic Intelligence 插件，分发 DNA 序列分析指导、REST 客户端与托管 MCP 接入。 | MIT-0 | 1 | 仅索引 · 上游可访问 |
| [omnilink-tech/omnisim](https://github.com/omnilink-tech/omnisim) | 200 | 含官方世界构建技能及本地 MCP/控制接口接入的 OmniSim 机器人工作坊。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [TerraScale/test-skills](https://github.com/TerraScale/test-skills) | 0 | 面向应用、数据库迁移至 TerraScale 及其 SDK 使用的技能集合。 | MIT | 17 | 仅索引 · 上游可访问 |

## 2. 精选列表 / 大集合

| 仓库 | Stars | README 摘要 | 许可 | 技能数 | 采编 |
|---|---:|---|---|---|---|
| [mxyhi/ok-skills](https://github.com/mxyhi/ok-skills) | 480 | 精选编码 Agent 技能合集 31 条（planning/docs/browser/design 等）；clone 到 ~/.agents/skills。 | 见 LICENSE | 31 | 仅索引 · 上游可访问 |
| [Dominic789654/awesome-deepseek-harness](https://github.com/Dominic789654/awesome-deepseek-harness) | 220 | DeepSeek Harness（DSH）插件/技能/MCP 精选列表。 | README 未单列 SPDX | awesome 列表 | 仅索引 · 上游可访问 |
| [ttfake92-lab/skills](https://github.com/ttfake92-lab/skills) | 215 | 内容创作Skills合集（视频提示词/Remotion/缩略图）；npx skills add ttfake92-lab/skills。 | None | 10 | 仅索引 · 上游可访问 |
| [mblode/agent-skills](https://github.com/mblode/agent-skills) | 102 | 交付向Skills 26条（UI/排版/PR/SEO等）+插件市场；npx skills add。 | MIT | 26 | 仅索引 · 上游可访问 |
| [J-nowcow/awesome-korean-agent-skills](https://github.com/J-nowcow/awesome-korean-agent-skills) | 40 | 韩语Coding Agent Skills精选400+功能分类索引。 | CC0-1.0 | 400+ index | 仅索引 · 上游可访问 |
| [Agents365-ai/365-skills](https://github.com/Agents365-ai/365-skills) | 37 | Agents365生产级技能/插件市场；npx skills add + Claude marketplace。 | None | 24 | 仅索引 · 上游可访问 |
| [linny006/awesome-agent-skills](https://github.com/linny006/awesome-agent-skills) | 31 | 自动更新Agent Skills精选列表（质量评级）。 | None | index | 仅索引 · 上游可访问 |
| [paulnsorensen/easy-cheese](https://github.com/paulnsorensen/easy-cheese) | 18 | 便携跨harness Agent Skills工具包；npx skills/插件市场。 | MIT | 18 | 仅索引 · 上游可访问 |
| [kevinaimonster/skill-hub](https://github.com/kevinaimonster/skill-hub) | 3 | 中文技能宝50+可安装Skills；npx skills add --full-depth。 | MIT | 101 | 仅索引 · 上游可访问 |
| [zenstory-ai/oh-story-claudecode](https://github.com/zenstory-ai/oh-story-claudecode) | 6,505 | 网文/小说写作Skill包（扫榜/拆文/写作/去AI味/封面）。`npx skills add zenstory-ai/oh-story-claudecode`。 | MIT | 多 | 仅索引 · 上游可访问 |
| [Dimillian/Skills](https://github.com/Dimillian/Skills) | 3,941 | 个人Codex Skills合集。 | MIT | 16 | 仅索引 · 上游可访问 |
| [davidondrej/skills](https://github.com/davidondrej/skills) | 3,935 | David Ondrej个人Agent Skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [sanyuan0704/sanyuan-skills](https://github.com/sanyuan0704/sanyuan-skills) | 3,897 | 三元代码审查Skills（SOLID/安全/性能等）。`npx skills add sanyuan0704/sanyuan-skills`。 | MIT | 6 | 仅索引 · 上游可访问 |
| [addyosmani/web-quality-skills](https://github.com/addyosmani/web-quality-skills) | 2,752 | 基于Lighthouse/Core Web Vitals的Web质量优化Agent Skills。`npx skills add`。 | Apache-2.0 | 多 | 仅索引 · 上游可访问 |
| [ciembor/agent-rules-books](https://github.com/ciembor/agent-rules-books) | 2,689 | 源自经典书籍的AGENTS.md规则/Skills（Codex/Cursor/Claude）。 | MIT | 多 | 仅索引 · 上游可访问 |
| [ReScienceLab/opc-skills](https://github.com/ReScienceLab/opc-skills) | 1,757 | 一人公司/独立创业者Agent Skills合集。 | MIT | 多 | 仅索引 · 上游可访问 |
| [zenstory-ai/drama-skills](https://github.com/zenstory-ai/drama-skills) | 1,585 | AI短剧/漫剧创作Skill合集（剧本→分镜→提示词→审查）；Claude/Codex。 | MIT | 多 | 仅索引 · 上游可访问 |
| [alchaincyf/huashu-skills](https://github.com/alchaincyf/huashu-skills) | 1,468 | 花叔开源Agent Skills总目录（旗舰+人物视角+内置，50+）。 | MIT | 52 | 仅索引 · 上游可访问 |
| [tjboudreaux/cc-thinking-skills](https://github.com/tjboudreaux/cc-thinking-skills) | 1,285 | 28个评测导向心智模型/批判思维Claude Skills。`npx skills add tjboudreaux/cc-thinking-skills`。 | MIT | 28 | 仅索引 · 上游可访问 |
| [gooseworks-ai/goose-skills](https://github.com/gooseworks-ai/goose-skills) | 1,195 | Growth/GTM Skills+数据API（广告/社媒等）for Claude/Codex/Cursor。 | MIT | 多 | 仅索引 · 上游可访问 |
| [dpearson2699/swift-ios-skills](https://github.com/dpearson2699/swift-ios-skills) | 1,069 | iOS 26+/Swift 6.3/SwiftUI现代Apple框架Agent Skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [jezweb/claude-skills](https://github.com/jezweb/claude-skills) | 996 | 全栈Cloudflare/React/Tailwind/AI应用Claude Skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [kostja94/marketing-skills](https://github.com/kostja94/marketing-skills) | 950 | 营销Agent Skills（SEO/社媒/达人等）160+开源。 | MIT | 160+ | 仅索引 · 上游可访问 |
| [new-silvermoon/awesome-android-agent-skills](https://github.com/new-silvermoon/awesome-android-agent-skills) | 950 | 标准化Android Agent Skills精选（Copilot/Claude等）。 | MIT | index | 仅索引 · 上游可访问 |
| [ferdinandobons/startup-skill](https://github.com/ferdinandobons/startup-skill) | 889 | 创业验证/竞品情报等创业Agent Skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [sergebulaev/linkedin-skills](https://github.com/sergebulaev/linkedin-skills) | 873 | LinkedIn写作Claude/Codex Skills（11条）。 | MIT | 11 | 仅索引 · 上游可访问 |
| [laolaoshiren/claude-code-skills-zh](https://github.com/laolaoshiren/claude-code-skills-zh) | 818 | 中文开发者Claude Code Skills/Agents/Plugins精选与原创。 | MIT | 多 | 仅索引 · 上游可访问 |
| [rampstackco/claude-skills](https://github.com/rampstackco/claude-skills) | 817 | 网站全生命周期栈无关Claude Skills（品牌→上线）。 | MIT | 多 | 仅索引 · 上游可访问 |
| [scottstts/Threejs-Awesome-Graphics-Agent-Skills](https://github.com/scottstts/Threejs-Awesome-Graphics-Agent-Skills) | 782 | Three.js炫酷图形场景Agent Skills精选。 | MIT | 多 | 仅索引 · 上游可访问 |
| [coreyhaines31/makerskills](https://github.com/coreyhaines31/makerskills) | 772 | 个人运营者工艺Agent Skills（决策/研究等）。 | MIT | 多 | 仅索引 · 上游可访问 |
| [ZeroPointRepo/youtube-skills](https://github.com/ZeroPointRepo/youtube-skills) | 753 | YouTube运营/内容Agent Skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [dongshuyan/compass-skills](https://github.com/dongshuyan/compass-skills) | 721 | 指南针式多域Agent Skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [staruhub/ClaudeSkills](https://github.com/staruhub/ClaudeSkills) | 707 | 研究/产品决策/幻灯/发布等13条精选Agent Skills。 | MIT | 13 | 仅索引 · 上游可访问 |
| [Appllama/appllama-skills](https://github.com/Appllama/appllama-skills) | 700 | 把头部App拆解成可落地构建的Agent Skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [partme-ai/full-stack-skills](https://github.com/partme-ai/full-stack-skills) | 652 | 免费全栈开发技能市场（多平台AI技能集合）。 | MIT | 多 | 仅索引 · 上游可访问 |
| [Affitor/affiliate-skills](https://github.com/Affitor/affiliate-skills) | 646 | 联盟营销50条AI Agent Skills。 | MIT | 50 | 仅索引 · 上游可访问 |
| [nexscope-ai/Amazon-Skills](https://github.com/nexscope-ai/Amazon-Skills) | 629 | 亚马逊卖家关键词/竞品等免费Agent Skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [pedronauck/skills](https://github.com/pedronauck/skills) | 596 | 个人/团队可安装Agent Skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [momozi1996/awesome-ai-persona-skills](https://github.com/momozi1996/awesome-ai-persona-skills) | 586 | 100+人格蒸馏Skills合集（名人/古籍/职场等）。 | MIT | 100+ | 仅索引 · 上游可访问 |
| [karanb192/awesome-claude-skills](https://github.com/karanb192/awesome-claude-skills) | 505 | 50+已验证Awesome Claude Skills合集。 | MIT | 50+ | 仅索引 · 上游可访问 |
| [inhouseseo/superseo-skills](https://github.com/inhouseseo/superseo-skills) | 304 | SEO Claude Skills 11条（审计/外链/写作等）。 | MIT | 11 | 仅索引 · 上游可访问 |
| [Aperivue/medsci-skills](https://github.com/Aperivue/medsci-skills) | 283 | 医学研究Agent Skills（文献/报告规范等）。 | MIT | 多 | 仅索引 · 上游可访问 |
| [fewwwww/awesome-web3-skills](https://github.com/fewwwww/awesome-web3-skills) | 210 | Web3/加密Agent Skills精选。 | MIT | index | 仅索引 · 上游可访问 |
| [finfin/awesome-frontend-skills](https://github.com/finfin/awesome-frontend-skills) | 196 | 可`npx skills add`的前端Agent Skills精选列表。 | MIT | index | 仅索引 · 上游可访问 |
| [naodeng/awesome-qa-skills](https://github.com/naodeng/awesome-qa-skills) | 191 | 双语（中/英）测试向AI Agent Skills库。 | MIT | index | 仅索引 · 上游可访问 |
| [itgoyo/awesome-agent-skills](https://github.com/itgoyo/awesome-agent-skills) | 185 | 全网热门Agent-Skills项目收集。 | None | index | 仅索引 · 上游可访问 |
| [seb1n/awesome-ai-agent-skills](https://github.com/seb1n/awesome-ai-agent-skills) | 173 | 103个即用AI Agent Skills（Claude/Codex/Gemini）。 | MIT | 103 | 仅索引 · 上游可访问 |
| [BioTender-max/awesome-bio-agent-skills](https://github.com/BioTender-max/awesome-bio-agent-skills) | 172 | 生物医学研究AI Agent Skills精选。 | MIT | index | 仅索引 · 上游可访问 |
| [richkuo/rk-skills](https://github.com/richkuo/rk-skills) | 49 | rk Agent Skills（GitHub issue/PR/release + Fable规划）；npx/插件。 | MIT | 多 | 仅索引 · 上游可访问 |
| [flowkit-labs/skills](https://github.com/flowkit-labs/skills) | 2 | Flowkit Skills；skills.sh热装。 | MIT | 多 | 仅索引 · 上游可访问 |
| [nexu-io/html-anything](https://github.com/nexu-io/html-anything) | 8,660 | Agent 驱动的多表面 HTML 编辑/生成技能（杂志/海报/小红书等）。 | Apache-2.0 | 75 | 仅索引 · 上游可访问 |
| [PleasePrompto/notebooklm-skill](https://github.com/PleasePrompto/notebooklm-skill) | 7,752 | 让 Claude Code 直接对话 NotebookLM 的 Skill。 | NOASSERTION | 1+ | 仅索引 · 上游已归档 |
| [epoko77-ai/im-not-ai](https://github.com/epoko77-ai/im-not-ai) | 5,239 | 韩文去 AI 腔润色 Claude Skill（Humanize KR）。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [conorbronsdon/avoid-ai-writing](https://github.com/conorbronsdon/avoid-ai-writing) | 4,104 | 检测并改写去除 AI 写作痕迹的 Skill。 | MIT | 多 | 仅索引 · 上游可访问 |
| [dmmulroy/anti-slop](https://github.com/dmmulroy/anti-slop) | 4,085 | 拒绝低证据 TypeScript/JS 模式的 Oxlint + Agent Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [nyldn/claude-octopus](https://github.com/nyldn/claude-octopus) | 4,046 | 多模型互补协作的 Claude Octopus 技能/插件。 | MIT | 多 | 仅索引 · 上游可访问 |
| [liustack/modlens](https://github.com/liustack/modlens) | 3,868 | 为纯文本编码 Agent 外挂视觉/OCR 的 Skill/插件。 | MIT | 多 | 仅索引 · 上游可访问 |
| [brycewang-stanford/Auto-Empirical-Research-Skills](https://github.com/brycewang-stanford/Auto-Empirical-Research-Skills) | 3,678 | 斯坦福 REAP 社科实证研究 Agent Skills 大库。 | MIT | 23000+ | 仅索引 · 上游可访问 |
| [foryourhealth111-pixel/Vibe-Skills](https://github.com/foryourhealth111-pixel/Vibe-Skills) | 3,161 | Vibe Skills 可安装技能合集。 | NOASSERTION | 100+ | 仅索引 · 上游可访问 |
| [eracle/OpenOutreach](https://github.com/eracle/OpenOutreach) | 2,907 | B2B 线索外联 Claude 插件/技能。 | NOASSERTION | 1+ | 仅索引 · 上游可访问 |
| [rohitg00/pro-workflow](https://github.com/rohitg00/pro-workflow) | 2,808 | Pro Workflow Agent Skills/工作流包。 | MIT | 多 | 仅索引 · 上游可访问 |
| [cocoindex-io/cocoindex-code](https://github.com/cocoindex-io/cocoindex-code) | 2,695 | AST 语义代码搜索 Claude/Cursor Skill（marketplace）。 | Apache-2.0 | 1+ | 仅索引 · 上游可访问 |
| [AMAP-ML/SkillClaw](https://github.com/AMAP-ML/SkillClaw) | 2,560 | 高德 SkillClaw Agent Skills 相关项目。 | MIT | 多 | 仅索引 · 上游可访问 |
| [softaworks/agent-toolkit](https://github.com/softaworks/agent-toolkit) | 2,428 | 意见化可共享 Agent Skills 工具包。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [mrgoonie/claudekit-skills](https://github.com/mrgoonie/claudekit-skills) | 2,209 | ClaudeKit 专用工作流 Agent Skills。 | NOASSERTION | 多 | 仅索引 · 上游可访问 |
| [awesome-skills/code-review-skill](https://github.com/awesome-skills/code-review-skill) | 1,890 | 代码审查 Agent Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [bergside/typeui](https://github.com/bergside/typeui) | 1,875 | TypeUI 设计系统拉取/安装 Agent Skills 平台。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [Alisa0808/vox-director](https://github.com/Alisa0808/vox-director) | 1,740 | 影像/短视频导演向 Agent Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [dvdsgl/claude-canvas](https://github.com/dvdsgl/claude-canvas) | 1,510 | Claude Canvas 插件/marketplace。 | MIT | 多 | 仅索引 · 上游可访问 |
| [rohitg00/skillkit](https://github.com/rohitg00/skillkit) | 1,486 | Skillkit 技能管理/安装工具与包。 | MIT | 42 | 仅索引 · 上游可访问 |
| [hyhmrright/brooks-lint](https://github.com/hyhmrright/brooks-lint) | 1,448 | Brooks Lint 代码质量 Agent Skill。 | MIT | 6 | 仅索引 · 上游可访问 |
| [CloudAI-X/claude-workflow-v2](https://github.com/CloudAI-X/claude-workflow-v2) | 1,413 | Claude 工作流 v2 技能/插件包。 | MIT | 14 | 仅索引 · 上游可访问 |
| [GanyuanRan/Aegis](https://github.com/GanyuanRan/Aegis) | 1,167 | Aegis 安全防护向 Agent Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [JuliusBrussee/cavekit](https://github.com/JuliusBrussee/cavekit) | 1,142 | Blueprint Agent Skill/工作流。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [bear2u/my-skills](https://github.com/bear2u/my-skills) | 922 | My Skills Hub 可安装技能中心。 | MIT | 21 | 仅索引 · 上游可访问 |
| [vshulcz/deja-vu](https://github.com/vshulcz/deja-vu) | 776 | deja-vu Agent 技能/插件。 | MIT | 3 | 仅索引 · 上游可访问 |
| [realkimbarrett/advertising-skills](https://github.com/realkimbarrett/advertising-skills) | 743 | 广告投放 Agent Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [shinpr/claude-code-workflows](https://github.com/shinpr/claude-code-workflows) | 679 | Claude Code 工作流/技能插件包（代码库探索与交付）。 | MIT | 多 | 仅索引 · 上游可访问 |
| [TexasBedouin/vibe-check](https://github.com/TexasBedouin/vibe-check) | 587 | Vibe Check Agent Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [hashgraph-online/hol-guard](https://github.com/hashgraph-online/hol-guard) | 553 | Hashgraph Online HOL Guard 技能/插件。 | Apache-2.0 | 1+ | 仅索引 · 上游可访问 |
| [coffeefuelbump/csv-data-summarizer-claude-skill](https://github.com/coffeefuelbump/csv-data-summarizer-claude-skill) | 462 | CSV 数据摘要 Claude Skill。 | MIT | 20 | 仅索引 · 上游可访问 |
| [sanjay3290/ai-skills](https://github.com/sanjay3290/ai-skills) | 417 | 多列表引用的 AI Skills 合集。 | Apache-2.0 | 24 | 仅索引 · 上游可访问 |
| [marimo-team/marimo-pair](https://github.com/marimo-team/marimo-pair) | 405 | marimo 笔记本结对编程 Agent Skills。 | NOASSERTION | 1+ | 仅索引 · 上游可访问 |
| [Context-Engine-AI/Context-Engine](https://github.com/Context-Engine-AI/Context-Engine) | 401 | Context Engine 代码检索 Agent Skills。 | NOASSERTION | 4 | 仅索引 · 上游可访问 |
| [jnMetaCode/ai-shortfilm-prompts](https://github.com/jnMetaCode/ai-shortfilm-prompts) | 395 | AI 短片提示词方法论 Claude Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [JetBrains/skills](https://github.com/JetBrains/skills) | 335 | JetBrains 官方校验 Agent Skills 精选集合。 | NOASSERTION | 1+ | 仅索引 · 上游可访问 |
| [intellectronica/agent-skills](https://github.com/intellectronica/agent-skills) | 290 | intellectronica 精选 Claude Code/Cowork Skills。 | NOASSERTION | 1+ | 仅索引 · 上游可访问 |
| [ohad6k/emulo](https://github.com/ohad6k/emulo) | 288 | emulo Agent Skills/插件。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [ilyautov/humanizer-ru](https://github.com/ilyautov/humanizer-ru) | 285 | 俄语去 AI 腔 Humanizer Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [lijigang/ljg-skill-roundtable](https://github.com/lijigang/ljg-skill-roundtable) | 274 | 结构化圆桌辩论 Claude 技能插件。 | MIT | 多 | 仅索引 · 上游可访问 |
| [squirrelscan/squirrelscan](https://github.com/squirrelscan/squirrelscan) | 265 | SquirrelScan 代码/仓库扫描 Agent Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [tlehman/litprog-skill](https://github.com/tlehman/litprog-skill) | 259 | Literate programming Agent Skill。 | NOASSERTION | 1+ | 仅索引 · 上游可访问 |
| [testdouble/han](https://github.com/testdouble/han) | 256 | Han：证据驱动规划/调研/文档 Agent Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [talkstream/ru-text](https://github.com/talkstream/ru-text) | 223 | 俄语文本处理 Agent Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [taisly/agent](https://github.com/taisly/agent) | 219 | Taisly Agent 技能包（多列表引用）。 | NOASSERTION | 1+ | 仅索引 · 上游可访问 |
| [DeckardGer/tanstack-agent-skills](https://github.com/DeckardGer/tanstack-agent-skills) | 213 | TanStack 生态 Agent Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [smixs/creative-director-skill](https://github.com/smixs/creative-director-skill) | 183 | 创意总监 Creative Director Agent Skill。 | NOASSERTION | 1+ | 仅索引 · 上游可访问 |
| [rand/cc-polymath](https://github.com/rand/cc-polymath) | 163 | cc-polymath 多域 Skill 管理 marketplace。 | MIT | 125 | 仅索引 · 上游可访问 |
| [gaasher/Agent-Loop-Skills](https://github.com/gaasher/Agent-Loop-Skills) | 163 | Agent Loop Skills 市场包。 | MIT | 20 | 仅索引 · 上游可访问 |
| [dfkai/xtquantai](https://github.com/dfkai/xtquantai) | 161 | 迅投 QMT 量化交易 AI 技能集。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [smerchek/claude-epub-skill](https://github.com/smerchek/claude-epub-skill) | 158 | EPUB 电子书处理 Claude Skill。 | NOASSERTION | 1+ | 仅索引 · 上游可访问 |
| [pattern-ai-labs/agentcall](https://github.com/pattern-ai-labs/agentcall) | 155 | AgentCall Agent Skills/工具包。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [Gerstep/HumanCompiler](https://github.com/Gerstep/HumanCompiler) | 155 | 将人类行为访谈编译为 AI Agent 的技能包。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [gokapso/agent-skills](https://github.com/gokapso/agent-skills) | 153 | Kapso Agent Skills 合集。 | NOASSERTION | 1+ | 仅索引 · 上游可访问 |
| [firecrawl/firecrawl-workflows](https://github.com/firecrawl/firecrawl-workflows) | 151 | Firecrawl 工作流 Agent Skills。 | ISC | 1+ | 仅索引 · 上游可访问 |
| [Cassette-Editor/oh-my-cassette](https://github.com/Cassette-Editor/oh-my-cassette) | 131 | Oh My Cassette 影像/磁带工作流技能。 | MIT | 多 | 仅索引 · 上游可访问 |
| [MohamedAbdallah-14/unslop](https://github.com/MohamedAbdallah-14/unslop) | 127 | Unslop 去低质 AI 输出 Agent Skill。 | MIT | 5 | 仅索引 · 上游可访问 |
| [sandbaseai/sandbase-skills](https://github.com/sandbaseai/sandbase-skills) | 126 | Sandbase Agent Skills 合集。 | Apache-2.0 | 98 | 仅索引 · 上游可访问 |
| [Vladimir-Human/humanizer-ru](https://github.com/Vladimir-Human/humanizer-ru) | 123 | 去 AI 腔/人性化写作 Agent Skill。 | MIT | 多 | 仅索引 · 上游可访问 |
| [wrsmith108/linear-claude-skill](https://github.com/wrsmith108/linear-claude-skill) | 121 | Linear 项目管理 Claude Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [promptadvisers/claudex](https://github.com/promptadvisers/claudex) | 119 | Claude+Codex 对抗审查循环插件。 | MIT | 多 | 仅索引 · 上游可访问 |
| [beefiker/superloopy](https://github.com/beefiker/superloopy) | 108 | Superloopy Agent 技能/插件。 | MIT | 多 | 仅索引 · 上游可访问 |
| [numman-ali/zai-cli](https://github.com/numman-ali/zai-cli) | 108 | Z.AI 视觉/搜索等 Agent Skills（zai-cli）。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [Necmttn/ax](https://github.com/Necmttn/ax) | 104 | Ax Agent Skills/工具包。 | AGPL-3.0 | 8 | 仅索引 · 上游可访问 |
| [Kevin7Qi/codex-collab](https://github.com/Kevin7Qi/codex-collab) | 95 | Codex 协作 Agent Skill/插件。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [omkamal/pypict-claude-skill](https://github.com/omkamal/pypict-claude-skill) | 93 | PyPICT 成对测试 Claude Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [agentrhq/authsome](https://github.com/agentrhq/authsome) | 87 | Authsome 认证相关 Agent Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [sneg55/agent-starter](https://github.com/sneg55/agent-starter) | 76 | Agent Starter 入门技能包。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [lean-explore/lean-explore](https://github.com/lean-explore/lean-explore) | 75 | Lean 4 声明检索 Claude 插件。 | Apache-2.0 | 多 | 仅索引 · 上游可访问 |
| [eze-is/eze-skills](https://github.com/eze-is/eze-skills) | 73 | 一泽 Eze Skills Claude 插件合集。 | MIT | 多 | 仅索引 · 上游可访问 |
| [fvadicamo/dev-agent-skills](https://github.com/fvadicamo/dev-agent-skills) | 72 | 开发向 Agent Skills 合集。 | MIT | 多 | 仅索引 · 上游可访问 |
| [thrixel/build-world](https://github.com/thrixel/build-world) | 71 | Thrixel 3D 游戏资产生成 Claude 插件。 | NOASSERTION | 多 | 仅索引 · 上游可访问 |
| [k-kolomeitsev/data-structure-protocol](https://github.com/k-kolomeitsev/data-structure-protocol) | 65 | Data Structure Protocol Agent Skill。 | Apache-2.0 | 1+ | 仅索引 · 上游可访问 |
| [takechanman1228/claude-persona](https://github.com/takechanman1228/claude-persona) | 52 | Claude Persona 人设 Agent Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [LeeJuOh/claude-code-zero](https://github.com/LeeJuOh/claude-code-zero) | 51 | Claude Code Zero 可分享插件/技能包。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [Kanevry/session-orchestrator](https://github.com/Kanevry/session-orchestrator) | 49 | Session Orchestrator 会话编排 Agent Skills。 | MIT | 49 | 仅索引 · 上游可访问 |
| [massimodeluisa/recursive-decomposition-skill](https://github.com/massimodeluisa/recursive-decomposition-skill) | 46 | 递归任务分解 Agent Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [gbasin/stress-test-skill](https://github.com/gbasin/stress-test-skill) | 42 | 压力测试 Agent Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [yujiachen-y/codebase-recon-skill](https://github.com/yujiachen-y/codebase-recon-skill) | 36 | 代码库侦察/概览 Agent Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [awrshift/agent-memory-kit](https://github.com/awrshift/agent-memory-kit) | 33 | Claude Memory Kit 记忆技能包。 | MIT | 8 | 仅索引 · 上游可访问 |
| [xberg-io/plugins](https://github.com/xberg-io/plugins) | 27 | Kreuzberg 文档处理 Codex/Claude 插件。 | MIT | 1+ | 仅索引 · 上游已归档 |
| [Imbad0202/academic-research-skills](https://github.com/Imbad0202/academic-research-skills) | 46,307 | 学术研究全流程 Claude Skills：检索→写作→审稿→修改→定稿。 | Other | 1+ | 仅索引 · 上游可访问 |
| [Yuan1z0825/nature-skills](https://github.com/Yuan1z0825/nature-skills) | 39,270 | 面向 Nature 风格论文写作/绘图/审稿的科研 Agent Skills 大库（npx skills）。 | Apache-2.0 | 1+ | 仅索引 · 上游可访问 |
| [alchaincyf/nuwa-skill](https://github.com/alchaincyf/nuwa-skill) | 32,065 | 女娲：蒸馏任意公开人物思维方式为可安装 Agent Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) | 28,073 | GPT-Image2 工业级提示词引擎/模板库，提炼为可安装 Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [Donchitos/Claude-Code-Game-Studios](https://github.com/Donchitos/Claude-Code-Game-Studios) | 24,824 | 把 Claude Code 变成游戏工作室：49 Agent + 73 工作流 Skills。 | MIT | 73 | 仅索引 · 上游可访问 |
| [ConardLi/garden-skills](https://github.com/ConardLi/garden-skills) | 12,172 | ConardLi 开源 Skills 合集（网页设计/知识库等）。 | MIT | 5+ | 仅索引 · 上游可访问 |
| [alchaincyf/zhangxuefeng-skill](https://github.com/alchaincyf/zhangxuefeng-skill) | 10,247 | 张雪峰认知操作系统 Skill（志愿/考研/职业规划，女娲蒸馏）。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [NomaDamas/k-skill](https://github.com/NomaDamas/k-skill) | 7,429 | 面向韩国用户的 Agent Skills 合集。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [alchaincyf/darwin-skill](https://github.com/alchaincyf/darwin-skill) | 5,877 | 达尔文：评估→改进→测试→棘轮保留的 Skill 自进化系统。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [Paramchoudhary/ResumeSkills](https://github.com/Paramchoudhary/ResumeSkills) | 2,120 | 简历优化与求职申请类 Agent Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [GuDaStudio/skills](https://github.com/GuDaStudio/skills) | 2,028 | GuDaStudio Agent Skills 合集。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [OneWave-AI/claude-skills](https://github.com/OneWave-AI/claude-skills) | 286 | 200+ 生产级 Claude Code Skills 合集。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [terryso/claude-bmad-skills](https://github.com/terryso/claude-bmad-skills) | 41 | BMAD 方法 Claude Code Skills 集合。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [cbrock84/headcount](https://github.com/cbrock84/headcount) | 1,253 | 公司化组织的 Claude Code 部门 Skills 市场（125+）。 | MIT | 125+ | 仅索引 · 上游可访问 |
| [borghei/Claude-Skills](https://github.com/borghei/Claude-Skills) | 703 | 大量 Claude Skills/专家 Agent 与工具合集。 | MIT | 368 | 仅索引 · 上游可访问 |
| [redfox-data/redfox-community](https://github.com/redfox-data/redfox-community) | 393 | Redfox 社区数据/Agent Skills。 | Other | 1+ | 仅索引 · 上游可访问 |
| [ericwang915/PythonClaw](https://github.com/ericwang915/PythonClaw) | 41 | Python 向 OpenClaw Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [browser-act/skills](https://github.com/browser-act/skills) | 5,587 | BrowserAct 浏览器自动化与抓取 Skills（含 Skill Forge/解决方案目录）。 | MIT | 多 | 仅索引 · 上游可访问 |
| [qufei1993/skills-hub](https://github.com/qufei1993/skills-hub) | 1,582 | Skills Hub 技能集散/索引。 | Other | 多 | 仅索引 · 上游可访问 |
| [MoizIbnYousaf/ai-agent-skills](https://github.com/MoizIbnYousaf/ai-agent-skills) | 1,137 | AI Agent Skills 合集。 | Other | 多 | 仅索引 · 上游可访问 |
| [abubakarsiddik31/claude-skills-collection](https://github.com/abubakarsiddik31/claude-skills-collection) | 1,056 | Claude Skills 精选合集。 | Other | 多 | 仅索引 · 上游可访问 |
| [coleam00/skills](https://github.com/coleam00/skills) | 477 | 实战软件构建 Agent Skills（PIV 循环/规划/worktree 等）。 | Other | 多 | 仅索引 · 上游可访问 |
| [freestylefly/canghe-skills](https://github.com/freestylefly/canghe-skills) | 446 | 苍何 Skills 仓库：精选提效技能包。 | Other | 多 | 仅索引 · 上游可访问 |
| [bencium/bencium-marketplace](https://github.com/bencium/bencium-marketplace) | 418 | Bencium Skills 市场（设计与开发哲学）。 | Other | 多 | 仅索引 · 上游可访问 |
| [futantan/agent-skills.md](https://github.com/futantan/agent-skills.md) | 256 | Agent Skills 规范/集合文档站。 | Other | 多 | 仅索引 · 上游可访问 |
| [AtlasCloudAI/awesome-seedance-2.5-prompts-skills](https://github.com/AtlasCloudAI/awesome-seedance-2.5-prompts-skills) | 181 | Seedance 2.5 提示词与视频 Skills 精选。 | Other | 4 | 仅索引 · 上游可访问 |
| [TerminalSkills/skills](https://github.com/TerminalSkills/skills) | 145 | 开源 AI Agent Skills 库（多客户端）。 | Other | 多 | 仅索引 · 上游可访问 |
| [LOGIN-TB/claude-skills](https://github.com/LOGIN-TB/claude-skills) | 66 | LOGIN 德语区开放 Claude Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [agentbay-ai/agentbay-skills](https://github.com/agentbay-ai/agentbay-skills) | 50 | AgentBay Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [adrianpuiu/specification-document-generator](https://github.com/adrianpuiu/specification-document-generator) | 47 | 证据驱动架构规格文档技能/插件市场：`/plugin marketplace add` 安装 architecture-skills（含 specification-architect）；六阶段可追溯文档。接替已废弃的 claude-skills-marketplace。 | Other | 1 | 仅索引 · 上游可访问 |
| [avenoxai/avenoxskills](https://github.com/avenoxai/avenoxskills) | 48 | 生产级 Agent Skills（Codex/视频/评审等）。 | Other | 多 | 仅索引 · 上游可访问 |
| [belumume/claude-skills](https://github.com/belumume/claude-skills) | 47 | Claude Skills 合集。 | Other | 多 | 仅索引 · 上游可访问 |
| [agentskillexchange/skills](https://github.com/agentskillexchange/skills) | 36 | Agent Skill Exchange 技能库。 | Other | 多 | 仅索引 · 上游可访问 |
| [flaqai/awesome_codex_skills](https://github.com/flaqai/awesome_codex_skills) | 23 | Codex Skills 精选列表。 | Other | 精选列表 | 仅索引 · 上游可访问 |
| [Ezra144israel/agent-teamwork-kit](https://github.com/Ezra144israel/agent-teamwork-kit) | 21 | 治理型 Agent Skills 合集。 | Other | 多 | 仅索引 · 上游可访问 |
| [zaidmukaddam/skills](https://github.com/zaidmukaddam/skills) | 18 | 面向 Agents/Founders/Engineers 的 AI Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [GiaSip/giasip-skills](https://github.com/GiaSip/giasip-skills) | 12 | GiaSip Skills 合集。 | Other | 多 | 仅索引 · 上游可访问 |
| [ykdojo/claude-code-tips](https://github.com/ykdojo/claude-code-tips) | 10,034 | Claude Code 实用技巧合集（含 dx 插件与可安装 Skills）。 | Other | 多 | 仅索引 · 上游可访问 |
| [twostraws/Swift-Agent-Skills](https://github.com/twostraws/Swift-Agent-Skills) | 2,595 | Swift/Apple 平台开源 AI Agent Skills 精选目录。 | MIT | 精选列表 | 仅索引 · 上游可访问 |
| [glebis/claude-skills](https://github.com/glebis/claude-skills) | 370 | Claude Code Skills 合集，增强开发工作流。 | MIT | 多 | 仅索引 · 上游可访问 |
| [niaka3dayo/agent-skills-vrc-udon](https://github.com/niaka3dayo/agent-skills-vrc-udon) | 278 | VRChat UdonSharp 代码生成 Agent Skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [secondsky/claude-skills](https://github.com/secondsky/claude-skills) | 214 | Cloudflare/React/Tailwind 等生产级 Claude Code Skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [artwist-polyakov/polyakov-claude-skills](https://github.com/artwist-polyakov/polyakov-claude-skills) | 189 | 俄语向 Claude Skills 合集。 | Other | 多 | 仅索引 · 上游可访问 |
| [oaustegard/claude-skills](https://github.com/oaustegard/claude-skills) | 147 | 个人 Claude Skills 合集。 | MIT | 多 | 仅索引 · 上游可访问 |
| [marmbiz/humanizer-de](https://github.com/marmbiz/humanizer-de) | 139 | 德语 AI 文本人性化 Skill（Claude Code/Codex）。 | Other | 多 | 仅索引 · 上游可访问 |
| [michtio/craftcms-claude-skills](https://github.com/michtio/craftcms-claude-skills) | 78 | Craft CMS 5 生产级 Claude Code Skills/Agents。 | Other | 多 | 仅索引 · 上游可访问 |
| [PaulRBerg/agent-skills](https://github.com/PaulRBerg/agent-skills) | 70 | PRB 个人 Agent Skills 合集。 | Other | 多 | 仅索引 · 上游可访问 |
| [magnus919/agent-skills](https://github.com/magnus919/agent-skills) | 67 | Hermes 等框架的 AI Agent Skills 精选集。 | Other | 多 | 仅索引 · 上游可访问 |
| [Jamie-BitFlight/claude_skills](https://github.com/Jamie-BitFlight/claude_skills) | 65 | Claude Code/Codex/Cursor 插件与 Skills。 | MIT | 多 | 仅索引 · 不可访问，保留历史 |
| [wendylabsinc/claude-skills](https://github.com/wendylabsinc/claude-skills) | 63 | Wendy Labs Claude Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [laguagu/claude-code-nextjs-skills](https://github.com/laguagu/claude-code-nextjs-skills) | 62 | Next.js/AI SDK/pgvector 向 Claude Code Skills。 | Apache-2.0 | 多 | 仅索引 · 上游可访问 |
| [camoa/claude-skills](https://github.com/camoa/claude-skills) | 33 | Claude Skills 合集。 | Other | 多 | 仅索引 · 上游可访问 |
| [freenet/freenet-agent-skills](https://github.com/freenet/freenet-agent-skills) | 26 | Freenet 应用开发 Agent Skills。 | Other | 10 | 仅索引 · 上游可访问 |
| [aktsmm/Agent-Skills](https://github.com/aktsmm/Agent-Skills) | 26 | Agent Skills 合集。 | Other | 多 | 仅索引 · 上游可访问 |
| [shajith003/awesome-claude-skills](https://github.com/shajith003/awesome-claude-skills) | 25 | Awesome Claude Skills 精选列表。 | Other | 精选列表 | 仅索引 · 不可访问，保留历史 |
| [vinnie357/claude-skills](https://github.com/vinnie357/claude-skills) | 24 | Claude Code Skills。 | Other | 精选列表 | 仅索引 · 上游可访问 |
| [JamalMohafil/claude-skills](https://github.com/JamalMohafil/claude-skills) | 24 | 源自真实问题的 Claude Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [gohypergiant/agent-skills](https://github.com/gohypergiant/agent-skills) | 22 | AI coding agent Skills 合集。 | Other | 多 | 仅索引 · 上游可访问 |
| [felvieira/claude-skills-fv](https://github.com/felvieira/claude-skills-fv) | 22 | Claude Skills（FV）合集。 | Apache-2.0 | 多 | 仅索引 · 上游可访问 |
| [j4flmao/agent-skills](https://github.com/j4flmao/agent-skills) | 20 | Agent Skills 合集。 | Other | 多 | 仅索引 · 上游可访问 |
| [Sendmux/skills](https://github.com/Sendmux/skills) | 20 | Sendmux Skills 合集。 | Other | 多 | 仅索引 · 上游可访问 |
| [Soushi888/holochain-agent-skills](https://github.com/Soushi888/holochain-agent-skills) | 19 | Holochain hApp 开发 Agent Skills。 | Other | 5 | 仅索引 · 上游可访问 |
| [mhylle/claude-skills-collection](https://github.com/mhylle/claude-skills-collection) | 18 | 代码库研究/上下文/实现规划 Claude Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [philipbankier/awesome-agent-skills](https://github.com/philipbankier/awesome-agent-skills) | 17 | 跨平台 Agent Skills/工具/插件精选目录。 | Other | 8 | 仅索引 · 上游可访问 |
| [ProxiBlue/claude-skills](https://github.com/ProxiBlue/claude-skills) | 17 | Claude Skills 实验合集。 | Other | 多 | 仅索引 · 上游可访问 |
| [vladimirrott/claude-math](https://github.com/vladimirrott/claude-math) | 16 | Claude Code 终端数学公式 Unicode 可读渲染 Skill。 | Other | 多 | 仅索引 · 上游可访问 |
| [abagames/agentic-gamedev-skills](https://github.com/abagames/agentic-gamedev-skills) | 14 | 游戏开发与 agentic 工作流提取的 Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [Bikach/skills-claude-code](https://github.com/Bikach/skills-claude-code) | 13 | 法语社区 Claude Code Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [mthines/agent-skills](https://github.com/mthines/agent-skills) | 12 | 代码评审/DX/UX/TDD 等个人 Agent Skills。 | MIT | 20 | 仅索引 · 上游可访问 |
| [MindGoblinStudios/grim-tome](https://github.com/MindGoblinStudios/grim-tome) | 12 | Grim Tome：/skills 提示符法术书。 | Other | 多 | 仅索引 · 上游可访问 |
| [timwukp/agent-skills-best-practice](https://github.com/timwukp/agent-skills-best-practice) | 10 | Scrum/DevSecOps/合规/AWS 等最佳实践 Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [carlymr/carlys-claude-skills](https://github.com/carlymr/carlys-claude-skills) | 9 | Carly 的 Claude Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [neomjs/neo-agent-skills](https://github.com/neomjs/neo-agent-skills) | 8 | Neo.mjs Agent Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [khasky/awesome-agent-skills](https://github.com/khasky/awesome-agent-skills) | 8 | 代码评审/调试/重构等 Agent Skills 精选。 | MIT | 6 | 仅索引 · 上游可访问 |
| [kevin-burns/claude-skills](https://github.com/kevin-burns/claude-skills) | 8 | 小型 MIT Claude Code Skills。 | MIT | 27 | 仅索引 · 上游可访问 |
| [adeonir/agent-skills](https://github.com/adeonir/agent-skills) | 8 | 个人 AI coding agent Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [Olshansk/agent-skills](https://github.com/Olshansk/agent-skills) | 8 | Agent Skills 合集。 | MIT | 多 | 仅索引 · 上游可访问 |
| [Bang-isme/CodexAI---Skills](https://github.com/Bang-isme/CodexAI---Skills) | 7 | 端到端开发工作流 Codex Skills 包。 | MIT | 多 | 仅索引 · 上游可访问 |
| [ComposioHQ/awesome-claude-skills](https://github.com/ComposioHQ/awesome-claude-skills) | 74,261 | Claude Skills 最大社区精选之一，README 收录 1000+ 技能条目。 | Apache-2.0 | 1000+ | 仅索引 · 上游可访问 |
| [hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code) | 53,367 | Claude Code 生态 awesome：技能、斜杠命令、hooks、MCP、插件与工作流。 | README 未单列 SPDX | 精选列表 | 仅索引 · 上游可访问 |
| [VoltAgent/awesome-openclaw-skills](https://github.com/VoltAgent/awesome-openclaw-skills) | 52,318 | 从 ClawHub 等汇总的 OpenClaw 技能精选，README 宣称 5200-5400+。 | README 未单列 SPDX | 5200+ | 仅索引 · 上游可访问 |
| [sickn33/agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) | 45,854 | AAS Core：跨代理 SKILL.md 大集合（v16.5.0 宣称 2107 条）。原名 antigravity-awesome-skills。 | MIT | 2107 / 采编 448 | 已采编 · 上游可访问 |
| [VoltAgent/awesome-agent-skills](https://github.com/VoltAgent/awesome-agent-skills) | 33,606 | 官方+社区 Agent Skills 手选目录，徽章宣称 1497+ 条。 | README 未单列 SPDX | 1497+ | 仅索引 · 上游可访问 |
| [VoltAgent/awesome-claude-code-subagents](https://github.com/VoltAgent/awesome-claude-code-subagents) | 24,796 | Claude Code 子代理精选 158+，相关但不是 SKILL.md 技能库。 | MIT | 158+ 子代理 | 仅索引 · 上游可访问 |
| [composio-community/awesome-codex-skills](https://github.com/composio-community/awesome-codex-skills) | 16,175 | Codex 技能 awesome 列表；种子名 ComposioHQ/awesome-codex-skills 已迁此仓。 | README 未单列 SPDX | 精选列表 | 仅索引 · 上游可访问 |
| [travisvn/awesome-claude-skills](https://github.com/travisvn/awesome-claude-skills) | 14,934 | Claude Skills 社区 awesome 列表，按领域分类索引可安装技能仓。 | README 未单列 SPDX | 精选列表 | 仅索引 · 上游可访问 |
| [heilcheng/awesome-agent-skills](https://github.com/heilcheng/awesome-agent-skills) | 6,163 | Agent Skills 目录，配套站点 agent-skill.co。 | README 未单列 SPDX | 精选列表 | 仅索引 · 上游可访问 |
| [BehiSecc/awesome-claude-skills](https://github.com/BehiSecc/awesome-claude-skills) | 10,085 | Claude Skills 社区 awesome 精选列表。 | README 未单列 SPDX | 精选列表 | 仅索引 · 上游可访问 |
| [anbeime/skill](https://github.com/anbeime/skill) | 6,061 | 中文 Skill 商店：自动抓取官方技能 + 63 条本地中文技能（文档/短视频/电商等），宣称总计 245 条、每 24 小时同步。 | MIT | 245 | 仅索引 · 上游可访问 |
| [0xNyk/awesome-hermes-agent](https://github.com/0xNyk/awesome-hermes-agent) | 5,533 | Nous Hermes Agent 独立目录：技能、插件、记忆、工具与指南。 | README 未单列 SPDX | 精选目录 | 仅索引 · 上游可访问 |
| [libukai/awesome-agent-skills](https://github.com/libukai/awesome-agent-skills) | 5,034 | Agent Skills 中文终极指南：规范、安装、官方项目表与精选技能。 | Apache-2.0 | 精选+教程 | 仅索引 · 上游可访问 |
| [jeremylongshore/tons-of-skills-marketplace](https://github.com/jeremylongshore/tons-of-skills-marketplace) | 2,691 | Tons of Skills 市场：440 插件、2984 条可见技能、347 代理定义；ccpi CLI 与 tonsofskills.com。 | MIT（脚手架） | 2984 / 440 插件 | 仅索引 · 上游可访问 |
| [bergside/awesome-design-skills](https://github.com/bergside/awesome-design-skills) | 2,619 | 67 套 DESIGN.md + SKILL.md 设计系统技能，用 npx typeui.sh pull <slug> 拉到 Cursor/Claude 等。 | MIT | 67 | 仅索引 · 上游可访问 |
| [obra/superpowers-marketplace](https://github.com/obra/superpowers-marketplace) | 1,239 | Superpowers 的 Claude Code 插件市场：核心 superpowers、Elements of Style、插件开发技能、Private Journal MCP。 | MIT | 4 插件 | 仅索引 · 上游可访问 |
| [numman-ali/n-skills](https://github.com/numman-ali/n-skills) | 1,041 | 跨代理精选市场（SKILL.md + AGENTS.md + openskills）：orchestration、gastown、dev-browser 等。 | Apache-2.0 | 5 | 仅索引 · 上游可访问 |
| [hashgraph-online/awesome-codex-plugins](https://github.com/hashgraph-online/awesome-codex-plugins) | 878 | Codex/ChatGPT 插件与技能精选，自称 Codex Marketplace，配套 hol.org/registry。 | README 未单列 SPDX | 精选列表 | 仅索引 · 上游可访问 |
| [gamedev-skills/awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) | 795 | 74 条游戏开发技能及 1 个路由器，覆盖 Godot、Unity、Unreal、Phaser 等引擎；可用 npx skills add 安装。 | Apache-2.0 | 74 + 路由器 | 仅索引 · 上游可访问 |
| [lawve-ai/awesome-legal-skills](https://github.com/lawve-ai/awesome-legal-skills) | 676 | 法律工作自动化 Agent Skills 精选列表。 | README 未单列 SPDX | 精选列表 | 仅索引 · 上游可访问 |
| [trailofbits/skills-curated](https://github.com/trailofbits/skills-curated) | 496 | Trail of Bits 审核过的 Claude Code 插件市场：开发/安全/生产力/写作，以及从 openai/skills 转换的便携技能。 | CC-BY-SA-4.0 | 约 28 插件 | 仅索引 · 上游可访问 |
| [LinklyAI/best-skills](https://github.com/LinklyAI/best-skills) | 368 | 跨 skills.sh / ClawHub / 腾讯 SkillHub 的每日 Top 100 技能排行与开放 CSV，非技能正文库。 | CC BY 4.0 | 排行榜 | 仅索引 · 上游可访问 |
| [tmstack/awesome-persona-skills](https://github.com/tmstack/awesome-persona-skills) | 3,821 | 中文人设/蒸馏技能精选：同事/老板/前任/自己/女娲等，链到 titanwings/distilly 等独立仓。 | README 未单列 SPDX | 精选列表 | 仅索引 · 上游可访问 |
| [Prat011/awesome-llm-skills](https://github.com/Prat011/awesome-llm-skills) | 1,709 | 跨 Claude/Codex/Gemini/OpenCode/Qwen 的 LLM Skills awesome 列表。 | Apache-2.0 | 精选列表 | 仅索引 · 上游可访问 |
| [spencerpauly/awesome-cursor-skills](https://github.com/spencerpauly/awesome-cursor-skills) | 745 | Cursor 专用 SKILL.md 精选：Cursor-native 工作流 + 市场插件索引。 | README 未单列 SPDX | 精选列表 | 仅索引 · 上游可访问 |
| [skillmatic-ai/awesome-agent-skills](https://github.com/skillmatic-ai/awesome-agent-skills) | 667 | Agent Skills 学习路径 awesome：规范、平台、市场、评测与论文索引。 | README 未单列 SPDX | 精选+教程 | 仅索引 · 上游可访问 |
| [ZeroPointRepo/awesome-hermes-skills](https://github.com/ZeroPointRepo/awesome-hermes-skills) | 497 | Nous Hermes Agent 技能/插件精选，README 徽章 368 条（内置+可选+社区）。 | README 未单列 SPDX | 368 | 仅索引 · 上游可访问 |
| [brycewang-stanford/Awesome-Journal-Skills](https://github.com/brycewang-stanford/Awesome-Journal-Skills) | 1,053 | 斯坦福 REAP × CoPaper.AI 期刊技能包：README 宣称 4166 条技能、300 pack、744 venue，覆盖 11 学科投稿规范。 | MIT | 4166 / 300 pack | 仅索引 · 上游可访问 |
| [fleurytian/awesome-claude-skills](https://github.com/fleurytian/awesome-claude-skills) | 316 | 小红书@如宝 的 Claude Skills：McKinsey 顾问 PPT、咪蒙写作、find-session、美国政府停摆追踪。 | MIT | 4 | 仅索引 · 上游可访问 |
| [apify/awesome-skills](https://github.com/apify/awesome-skills) | 248 | Apify 社区 Actor 技能精选 13 条（广告情报/地图线索/电商/OSINT 等），npx skills add apify/awesome-skills。 | Apache-2.0 | 13 | 仅索引 · 上游可访问 |
| [JackyST0/awesome-agent-skills](https://github.com/JackyST0/awesome-agent-skills) | 629 | V2EX 帖整理的跨 Cursor/Claude/Copilot Agent Skills awesome + 5 条示例技能与安装脚本。 | README 未单列 SPDX | 精选列表 + 5 示例 | 仅索引 · 上游可访问 |
| [figma/community-resources](https://github.com/figma/community-resources) | 843 | Figma 社区开源资源目录：独立 Agent Skill Resources 分表（tokens/组件/无障碍/FigJam 等），指向 southleft/skills-for-figma 等。非官方背书。 | README 未单列 SPDX | 精选列表 | 仅索引 · 上游可访问 |
| [jakubkrehel/skills](https://github.com/jakubkrehel/skills) | 4,766 | Interfaces.dev UI 技能包（typography/colors/a11y 等）；`npx skills add` + Claude 插件市场。 | 未在首页单列 SPDX | 约 11 | 仅索引 · 上游可访问 |
| [BuilderIO/skills](https://github.com/BuilderIO/skills) | 4,160 | Builder.io Agent-Native 技能包（visual-plan/recap/webmcp 等）；`npx @agent-native/skills` + 插件市场。 | 未在首页单列 SPDX | 约 13 | 仅索引 · 上游可访问 |
| [Hisn00w/ASu-skills](https://github.com/Hisn00w/ASu-skills) | 3,188 | 中文求职工作流插件：9 入口（简历/面试/开源贡献/投递）；Claude/Codex/Trae 插件。 | MIT | 9 | 仅索引 · 上游可访问 |
| [JasonColapietro/suede-creator-skills](https://github.com/JasonColapietro/suede-creator-skills) | 129 | 74 个开源 Creator/营销/代码评审技能包（A–F ship grade）；Claude/Codex 插件 + `npx skills add`。 | MIT + BSD（NOTICE） | 74 | 仅索引 · 上游可访问 |
| [neondatabase/agent-skills](https://github.com/neondatabase/agent-skills) | 85 | Neon 官方 Agent Skills（Postgres/Auth/Object Storage/AI Gateway 等）；`npx skills add` + 插件。 | 未在首页单列 SPDX | 约 8 | 仅索引 · 上游可访问 |
| [aiskillstore/marketplace](https://github.com/aiskillstore/marketplace) | 416 | 安全审计过的 Claude/Codex 技能市场，一键安装。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [majiayu000/spellbook](https://github.com/majiayu000/spellbook) | 274 | 跨运行时 Claude/Codex 多 Agent 技能书。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [yan-labs/yan-skills](https://github.com/yan-labs/yan-skills) | 177 | Google Trends SEO/AI 新闻等 Yan 技能合集。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [swyxio/skills](https://github.com/swyxio/skills) | 156 | swyx 的 Claude Code/Agent Skills 合集。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [TheGoat395/Codex-Skills](https://github.com/TheGoat395/Codex-Skills) | 122 | Codex 优先前端/网站/动效/无访问性技能库。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [mathbullet/skills](https://github.com/mathbullet/skills) | 119 | mathbullet：面向日文工作流的可安装 Agent Skills 合集。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [Gingiris-1031/gingiris-skills](https://github.com/Gingiris-1031/gingiris-skills) | 77 | AI 创业运营可复用 Claude Code 技能集。 | MIT | 多 | 仅索引 · 上游可访问 |
| [ogulcancelik/agent-skills](https://github.com/ogulcancelik/agent-skills) | 76 | 小而固执的跨 Agent 编码技能包。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [fei0810/bear-research-skills](https://github.com/fei0810/bear-research-skills) | 71 | 熊言熊语：学术科研思路沉淀为 Agent Skills。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [nota-america/forgecat-agent-profiles](https://github.com/nota-america/forgecat-agent-profiles) | 64 | ForgeCat 可安装 Agent Profiles/技能包市场。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [zeroclaw-labs/zeroclaw-skills](https://github.com/zeroclaw-labs/zeroclaw-skills) | 61 | ZeroClaw 官方社区技能注册表。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [palmier-io/palmier-skills](https://github.com/palmier-io/palmier-skills) | 60 | Palmier Pro 精选/社区 Agent Skills 目录。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [open-fox/agents](https://github.com/open-fox/agents) | 55 | open-fox：浏览器自动化/内容/设计/Obsidian 等 Agent Skills。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [huangwb8/skills](https://github.com/huangwb8/skills) | 48 | 通用技能开发流水线（Claude Code & Codex）。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [LeoYeAI/openclaw-master-skills](https://github.com/LeoYeAI/openclaw-master-skills) | 2,133 | OpenClaw 热门 skills 精选合集（定期更新）。 | MIT | 1211 | 仅索引 · 上游可访问 |
| [openclaw/agent-skills](https://github.com/openclaw/agent-skills) | 1,078 | OpenClaw 实用 Agent Skills 集合。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [levnikolaevich/claude-code-skills](https://github.com/levnikolaevich/claude-code-skills) | 558 | 工程向独立 Claude/Codex skills（评审/审计/测试等）。 | MIT | 7 | 仅索引 · 上游可访问 |
| [helloianneo/awesome-claude-code-skills](https://github.com/helloianneo/awesome-claude-code-skills) | 460 | Claude Code Skills/Agents/Plugins 中文精选合集。 | 其他 | 50+ | 仅索引 · 上游可访问 |
| [claude-office-skills/skills](https://github.com/claude-office-skills/skills) | 447 | 办公场景实用 Claude Skills 精选。 | MIT | 11 | 仅索引 · 上游可访问 |
| [nuwa-skills/awesome-nuwa](https://github.com/nuwa-skills/awesome-nuwa) | 353 | Awesome list of 濂冲ú.skill 鈥?鐢ㄥコ濞茶捀棣忕殑浜虹墿鎬濈淮妗嗘灦鍚堥泦 \| Distille… | 其他 | 多 | 仅索引 · 上游可访问 |
| [lingxling/awesome-skills-cn](https://github.com/lingxling/awesome-skills-cn) | 274 | 鐑棬Skills涓枃cn瀛︿範鐗?鏁欑▼锛屾彁渚?000+Skills锛岄泦鎴恈laude skills (11w+… | MIT | 4 | 仅索引 · 上游可访问 |
| [w95/awesome-claude-corporate-skills](https://github.com/w95/awesome-claude-corporate-skills) | 191 | 166 production-ready Claude AI skills organized by corporate… | MIT | 166 | 仅索引 · 上游可访问 |
| [GetBindu/awesome-claude-code-and-skills](https://github.com/GetBindu/awesome-claude-code-and-skills) | 188 | A collection of Claude Skills | Apache-2.0 | 35 | 仅索引 · 上游可访问 |
| [Epsilon617/Codex-Academic-Skills](https://github.com/Epsilon617/Codex-Academic-Skills) | 179 | A curated list of research-oriented skills usable in OpenAI Codex, cov… | MIT | 4 | 仅索引 · 上游可访问 |
| [JayZeeDesign/awesome-claude-skills](https://github.com/JayZeeDesign/awesome-claude-skills) | 169 | Agent Skills 仓库：awesome-claude-skills。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [jMerta/codex-skills](https://github.com/jMerta/codex-skills) | 130 | Codex CLI skills catalog | MIT | 多 | 仅索引 · 上游可访问 |
| [GoekeLab/awesome-genomic-skills](https://github.com/GoekeLab/awesome-genomic-skills) | 97 | A curated list of awesome genomics and bioinformatics agentic skills, … | CC0-1.0 | 多 | 仅索引 · 上游可访问 |
| [Mann1988/awesome-claude-skills](https://github.com/Mann1988/awesome-claude-skills) | 65 | 馃搳 Explore high-quality Claude skills focused on business an… | MIT | 多 | 仅索引 · 不可访问，保留历史 |
| [xmm/codex-bmad-skills](https://github.com/xmm/codex-bmad-skills) | 47 | BMAD skills and workflows for OpenAI Codex (App, CLI, Web): intent-bas… | 其他 | 1 | 仅索引 · 上游可访问 |
| [RankSpotAI/awesome-seo-agent-skills](https://github.com/RankSpotAI/awesome-seo-agent-skills) | 86 | SEO / GEO / AEO 方向 Agent Skills 精选列表 | CC0-1.0 | 精选列表 | 仅索引 · 上游可访问 |
| [BENZEMA216/awesome-weread](https://github.com/BENZEMA216/awesome-weread) | 61 | 微信读书官方 Agent Skill 二创项目精选 | CC0-1.0 | 精选列表 | 仅索引 · 上游可访问 |
| [martinholovsky/SOTA-skills](https://github.com/martinholovsky/SOTA-skills) | 18 | 工程最佳实践 40+ skills（安全/云/合规/UX 文案） | CC-BY-4.0 | 40+ | 仅索引 · 上游可访问 |
| [fortunto2/solo-factory](https://github.com/fortunto2/solo-factory) | 18 | 独行项目 45 skills + 3 agents 传感器工厂 | MIT | 45 | 仅索引 · 上游可访问 |
| [mirkobozzetto/arsenal](https://github.com/mirkobozzetto/arsenal) | 15 | 跨 Pi/OMP/Codex/Claude 的便携工作流 skills 运行时 | MIT | 多 | 仅索引 · 上游可访问 |
| [dreamers-laboratory/useful-skills-playbook](https://github.com/dreamers-laboratory/useful-skills-playbook) | 13 | 生产实测 27 个 agent skills（11 类） | Apache-2.0 | 27 | 仅索引 · 上游可访问 |
| [Yila-AI/awesome-research-skills](https://github.com/Yila-AI/awesome-research-skills) | 115 | 科研论文规划/撰写/修订/润色 Agent Skills（证据与引用保全） | Apache-2.0 | 多 | 仅索引 · 上游可访问 |
| [OpenLinkSoftware/ai-agent-skills](https://github.com/OpenLinkSoftware/ai-agent-skills) | 38 | OpenLink OPAL 标准 SKILL.md 技能包与 ZIP 分发集合 | MIT | 多 | 仅索引 · 上游可访问 |
| [kesslernity/awesome-copilot-cowork-skills](https://github.com/kesslernity/awesome-copilot-cowork-skills) | 27 | Microsoft 365 Copilot Cowork 可拖放 SKILL.md（工作流+评审人设） | CC-BY-SA-4.0 | 37 | 仅索引 · 上游可访问 |
| [iliaal/whetstone](https://github.com/iliaal/whetstone) | 33 | Claude Code 插件：19 agents / 22 commands / 32 skills 开发工具箱 | MIT | 32 | 仅索引 · 上游可访问 |
| [vasilyu1983/AI-Agents-public](https://github.com/vasilyu1983/AI-Agents-public) | 87 | 生产级 Agent Skills + Custom GPT 提示词合集（Claude/Codex） | MIT | 140 | 仅索引 · 不可访问，保留历史 |
| [terrylica/cc-skills](https://github.com/terrylica/cc-skills) | 62 | Claude Code Skills/Plugins 市场：工作流、质量、DevOps 等插件包 | MIT | 41 plugins | 仅索引 · 上游可访问 |
| [frankxai/claude-skills-library](https://github.com/frankxai/claude-skills-library) | 39 | 113 个生产级 Claude Agent Skills 目录（MCP/前端/云/创作等） | MIT | 113 | 仅索引 · 上游可访问 |
| [agents-inc/skills](https://github.com/agents-inc/skills) | 24 | Agents Inc 官方 Skills 市场：按技术栈原子化 SKILL.md | MIT | 150+ | 仅索引 · 上游可访问 |
| [lidge-jun/codexclaw](https://github.com/lidge-jun/codexclaw) | 21 | OpenAI Codex 开发纪律插件：28 skills + PABCD 工作流 | MIT | 28 | 仅索引 · 上游可访问 |
| [junminhong/awesome-agent-skills](https://github.com/junminhong/awesome-agent-skills) | 17 | 精选 Agent Skills / 合集 / 工具外链目录（不托管正文） | MIT | links | 仅索引 · 上游可访问 |
| [ulises-jeremias/agent-toolkit](https://github.com/ulises-jeremias/agent-toolkit) | 16 | 跨助手可组合 Skills/Agents/Loops 工具箱（CLI+市场） | MIT | many | 仅索引 · 上游可访问 |
| [human-avatar/skills-for-humanity](https://github.com/human-avatar/skills-for-humanity) | 223 | 171 个结构化推理方法论 Skills（决策/伦理/系统思维等），Show HN 推出 | MIT | 171 | 仅索引 · 上游可访问 |
| [irinabuht12-oss/marketing-skills](https://github.com/irinabuht12-oss/marketing-skills) | 1,221 | 48 个免费 Claude 营销技能（Ads/SEO/GEO）并配 Ryze MCP 数据连接 | Unknown | 约 48 | 仅索引 · 上游可访问 |
| [michael-denyer/pstack-claude](https://github.com/michael-denyer/pstack-claude) | 256 | Poteto pstack 工作流移植到 Claude Code/Codex/OpenCode/Gemini 的技能与插件集 | Unknown | 多 | 仅索引 · 上游可访问 |
| [BZDmathclub/bzd-math-modeling-skills](https://github.com/BZDmathclub/bzd-math-modeling-skills) | 224 | 全国大学生数学建模竞赛全流程 Agent Skills（读题/建模/自查/评审） | Unknown | 约 15 | 仅索引 · 上游可访问 |
| [fabricioctelles/skills](https://github.com/fabricioctelles/skills) | 75 | 跨 Kiro/Cursor/Windsurf/Claude/Codex 的可复用 Agent Skills 集合 | Unknown | 多 | 仅索引 · 上游可访问 |
| [Unknown-333/awesome-data-engineering-skills](https://github.com/Unknown-333/awesome-data-engineering-skills) | 17 | 数据工程（dbt/Airflow/Spark 等）Agent Skills 精选 | Unknown | 约 36 | 仅索引 · 上游可访问 |
| [naderelewa/Product-to-Prod](https://github.com/naderelewa/Product-to-Prod) | 41 | 产品管理全链路 Claude/Codex 技能与插件（PRD/路线图/GTM） | Unknown | 多 | 仅索引 · 不可访问，保留历史 |
| [ConnorGriffin/skills](https://github.com/ConnorGriffin/skills) | 20 | UI mockup/浏览器验证/Codebase Memory/worktree 等便携编码技能 | Unknown | 多 | 仅索引 · 上游可访问 |
| [codejunkie99/x-article-skills](https://github.com/codejunkie99/x-article-skills) | 21 | 研究、写作与打包 X 平台长文的 8 个 Agent Skills | Unknown | 8 | 仅索引 · 上游可访问 |
| [aka-kika/akakika-skills](https://github.com/aka-kika/akakika-skills) | 10 | 40 个面向冷静原生软件与 Agent 工作流的 SKILL.md 集合 | Unknown | 40 | 仅索引 · 上游可访问 |
| [ommakes/Skills](https://github.com/ommakes/Skills) | 20 | 产品设计向 Claude Skills 集合 | Unknown | 多 | 仅索引 · 上游可访问 |
| [fdiblen/rseng-agent-skills](https://github.com/fdiblen/rseng-agent-skills) | 10 | 研究软件工程（RSEng）向 AI coding agents 技能包 | Unknown | 多 | 仅索引 · 上游可访问 |
| [62656456/ai-film-skills](https://github.com/62656456/ai-film-skills) | 11 | 影视脚本/分镜/提示词等 19 个独立 Agent Skills | Unknown | 19 | 仅索引 · 上游可访问 |
| [dubzeb/awesome-gemini-spark-prompts](https://github.com/dubzeb/awesome-gemini-spark-prompts) | 19 | Gemini/Gems/Workspace 提示与 skills 规格精选 | Unknown | 精选 | 仅索引 · 上游可访问 |
| [alebgl77/claude-inc](https://github.com/alebgl77/claude-inc) | 14 | 虚拟公司式 Claude Code：8 部门与 54 份技能手册 | MIT | 约 54 | 仅索引 · 上游可访问 |
| [infranodus/skills](https://github.com/infranodus/skills) | 118 | InfraNodus 洞见生成配套的 LLM 思维增强 Skills | Unknown | 多 | 仅索引 · 上游可访问 |
| [ai-shifu/skills](https://github.com/ai-shifu/skills) | 11 | AI-Shifu 一对一互动课程创作 Skills | Unknown | 多 | 仅索引 · 上游可访问 |
| [songgoldenwind-crypto/liuyao-skills](https://github.com/songgoldenwind-crypto/liuyao-skills) | 26 | 全平台六爻占卜 Agent Skills（Claude/Codex/Cursor 等） | Unknown | 多 | 仅索引 · 上游可访问 |
| [minsooparkk/budongsan-skills](https://github.com/minsooparkk/budongsan-skills) | 15 | 韩国房产税费等计算器技能插件（Codex/Claude） | MIT | 约 58 | 仅索引 · 上游可访问 |
| [bam-bam-2/solo-skills](https://github.com/bam-bam-2/solo-skills) | 362 | 一人公司生产力：26 个可安装 Agent Skills（韩语） | Unknown | 多 | 仅索引 · 上游可访问 |
| [JayLZhou/Awesome-Agent-Skills](https://github.com/JayLZhou/Awesome-Agent-Skills) | 144 | Agent Skills 精选列表 | Unknown | 多 | 仅索引 · 上游可访问 |
| [idiotLeoLYJ/Daliu-Awesome-Skills](https://github.com/idiotLeoLYJ/Daliu-Awesome-Skills) | 132 | 大刘自建高质量 Skills 合集 | Unknown | 约 17 | 仅索引 · 上游可访问 |
| [smvlx/awesome-ru-ai-skills](https://github.com/smvlx/awesome-ru-ai-skills) | 74 | 俄罗斯本地服务集成向 AI Agent Skills | Unknown | 多 | 仅索引 · 上游可访问 |
| [keyuyuan/skillhub-awesome-skills](https://github.com/keyuyuan/skillhub-awesome-skills) | 73 | Skillhub.club 策展 Awesome Skills | Unknown | 多 | 仅索引 · 上游可访问 |
| [kael-odin/awesome-academic-research-skills](https://github.com/kael-odin/awesome-academic-research-skills) | 72 | 中文学术科研 Agent Skill 日更排行榜 | Unknown | 多 | 仅索引 · 上游可访问 |
| [mkanat/skills](https://github.com/mkanat/skills) | 69 | Max Kanat-Alexander 代码质量 Agent Skills | Unknown | 多 | 仅索引 · 上游可访问 |
| [dsebban/skills](https://github.com/dsebban/skills) | 60 | OMP/pstack 多 Agent 编排技能集 | Unknown | 多 | 仅索引 · 上游可访问 |
| [patrick-fu/awesome-skills](https://github.com/patrick-fu/awesome-skills) | 58 | Patrick 公开发布的实用 Skills 合集 | Unknown | 多 | 仅索引 · 上游可访问 |
| [gmh5225/awesome-skills](https://github.com/gmh5225/awesome-skills) | 48 | 跨平台 Agent Skills 资源精选 | Unknown | 若干 | 仅索引 · 上游可访问 |
| [yzfly/awesome-skills-zh](https://github.com/yzfly/awesome-skills-zh) | 41 | Claude/Agent Skills 中文精选列表 | Unknown | 约 20 | 仅索引 · 上游可访问 |
| [maxvaega/awesome-skills](https://github.com/maxvaega/awesome-skills) | 40 | 可复用 Agent Skills 精选 | Unknown | 若干 | 仅索引 · 上游可访问 |
| [h4vzz/awesome-ai-agent-skills](https://github.com/h4vzz/awesome-ai-agent-skills) | 34 | 70+ 跨平台 AI Agent Skills | Unknown | 若干 | 仅索引 · 不可访问，保留历史 |
| [johnqtcg/awesome-skills](https://github.com/johnqtcg/awesome-skills) | 30 | 带评测报告的生产级 Claude Code Skills | Unknown | 约 51 | 仅索引 · 上游可访问 |
| [fabricioctelles/jump-skills](https://github.com/fabricioctelles/jump-skills) | 28 | Jump Skill Ninjas：路由到专项技能的元技能库 | Unknown | 若干 | 仅索引 · 上游可访问 |
| [ningzimu/awesome-skills](https://github.com/ningzimu/awesome-skills) | 25 | 实用 AI Agent Skills 精选 | Unknown | 若干 | 仅索引 · 上游可访问 |
| [O0000-code/awesome-academic-skills](https://github.com/O0000-code/awesome-academic-skills) | 24 | 学术全流程 Claude/Agent Skills 索引 | Unknown | 多 | 仅索引 · 上游可访问 |
| [cuic19053-hue/awesome-student-ai-skills](https://github.com/cuic19053-hue/awesome-student-ai-skills) | 17 | 大学生竞赛立项等 35 个 AI Skills | Unknown | 约 35 | 仅索引 · 上游可访问 |
| [StudentSuite/awesome-skills-plugins-for-students](https://github.com/StudentSuite/awesome-skills-plugins-for-students) | 16 | 面向学生的 Skills/插件精选 | Unknown | 约 9 | 仅索引 · 上游可访问 |
| [FridrichMethod/awesome-skills](https://github.com/FridrichMethod/awesome-skills) | 15 | 生物信息/学术写作等 Skills 自动同步合集 | Unknown | 多 | 仅索引 · 上游可访问 |
| [ashish7802/awesome-api-skills](https://github.com/ashish7802/awesome-api-skills) | 13 | 面向 API 开发的可安装 Agent Skills | Unknown | 多 | 仅索引 · 上游可访问 |
| [cooler333/awesome-claude-code](https://github.com/cooler333/awesome-claude-code) | 10 | Claude Code 与 Agent 工具精选 | Unknown | 若干 | 仅索引 · 上游可访问 |
| [almendili/skills](https://github.com/almendili/skills) | 382 | 可移植 SKILL.md 技能包（含 architecture-map 等） | Unknown | 约 1+ | 仅索引 · 上游可访问 |
| [aapersh/strategy-skills-for-claude](https://github.com/aapersh/strategy-skills-for-claude) | 313 | 21 个战略咨询独立 Claude Skills（六大咨询域） | Unknown | 约 21 | 仅索引 · 上游可访问 |
| [Misaka-Mikoto-Tech/agent-skills](https://github.com/Misaka-Mikoto-Tech/agent-skills) | 261 | Codex 向可复用 Agent Skills（含安全 PowerShell 等） | Unknown | 约 7 | 仅索引 · 上游可访问 |
| [yonatangross/orchestkit](https://github.com/yonatangross/orchestkit) | 229 | Claude Code 完整开发工具包：约 107 skills / 36 agents / 171 hooks | MIT | 约 107 | 仅索引 · 上游可访问 |
| [YiShu5/claude-skills](https://github.com/YiShu5/claude-skills) | 83 | 产品/内容/写作/演示与工作流自动化实战编码代理技能 | Unknown | 多 | 仅索引 · 上游可访问 |
| [lovstudio/skills](https://github.com/lovstudio/skills) | 65 | Lovstudio Claude Code 技能生态总索引（CJK/文档转换等） | Unknown | 多 | 仅索引 · 上游可访问 |
| [maxedapps/agent-skills](https://github.com/maxedapps/agent-skills) | 58 | Maxed Apps 可安装技能：测试/评审/计划/报告/造技能等 | MIT | 约 10+ | 仅索引 · 上游可访问 |
| [rustyrazorblade/skills](https://github.com/rustyrazorblade/skills) | 43 | Jon Haddad 数据库理解与 AI 驱动开发 Claude Skills | Unknown | 约 6+ | 仅索引 · 上游可访问 |
| [etr/groundwork](https://github.com/etr/groundwork) | 42 | Groundwork：Claude/Codex 规划·设计·TDD·调试技能库（30+） | Unknown | 约 30+ | 仅索引 · 上游可访问 |
| [chujianyun/skills](https://github.com/chujianyun/skills) | 733 | 无名（WuMing）的 Claude Skills 合集 | Unknown | 31 | 仅索引 · 上游可访问 |
| [naveedharri/benai-skills](https://github.com/naveedharri/benai-skills) | 61 | benai Claude/Agent Skills 合集 | MIT | 11 | 仅索引 · 上游可访问 |
| [drayline/rootnode-skills](https://github.com/drayline/rootnode-skills) | 40 | 27 个诊断/构建/优化 Claude 环境各架构层的 Skills | Apache-2.0 | 27 | 仅索引 · 上游可访问 |
| [tenequm/skills](https://github.com/tenequm/skills) | 36 | 构建、发布与增长软件产品的 Agent Skills | MIT | 约 1+ | 仅索引 · 上游可访问 |
| [transcendr/slopware-skills](https://github.com/transcendr/slopware-skills) | 36 | Slopware 便携 Agent Skills/插件（MSW Kernel / Minimum Sufficient Work） | Unknown | 8 | 仅索引 · 上游可访问 |
| [shipshitdev/skills](https://github.com/shipshitdev/skills) | 35 | Claude / Cursor / Codex 技能与命令合集 | Unknown | 188 | 仅索引 · 上游可访问 |
| [starslingdev/skills](https://github.com/starslingdev/skills) | 20 | StarSling 出品的 Agent Skills | MIT | 5 | 仅索引 · 上游可访问 |
| [bradfrost/skills](https://github.com/bradfrost/skills) | 11 | Brad Frost 工作与生活向 Agent Skills | MIT | 12 | 仅索引 · 上游可访问 |
| [Randroids-Dojo/skills](https://github.com/Randroids-Dojo/skills) | 46 | Randroids Dojo 的 Claude Code skills 合集 | MIT | 多 | 仅索引 · 上游可访问 |
| [CodeAlive-AI/ai-driven-development](https://github.com/CodeAlive-AI/ai-driven-development) | 136 | AI 驱动开发实践：跨工具 Agent Skills 与安全 hooks | MIT | 多 | 仅索引 · 上游可访问 |
| [JSONbored/awesome-claude](https://github.com/JSONbored/awesome-claude) | 297 | HeyClaude：Claude/Agent 资产注册与分发（agents/skills/MCP 等） | MIT | 多 | 仅索引 · 上游可访问 |
| [theneoai/awesome-skills](https://github.com/theneoai/awesome-skills) | 162 | 1000+ 专家型 AI Skills 合集 | MIT | 1000 | 仅索引 · 上游可访问 |
| [rohitg00/awesome-claude-code-toolkit](https://github.com/rohitg00/awesome-claude-code-toolkit) | 2,609 | Claude Code 综合工具箱：agents/skills/commands/plugins | Apache-2.0 | 35 | 仅索引 · 上游可访问 |
| [esurvanov/awesome-claude](https://github.com/esurvanov/awesome-claude) | 24 | 可直接克隆到 .claude/ 的 rules/skills/agents 合集 | MIT | 多 | 仅索引 · 上游可访问 |
| [xjtulyc/awesome-rosetta-skills](https://github.com/xjtulyc/awesome-rosetta-skills) | 34 | 跨学科研究向 all-in-one Agent Skills 合集 | MIT | 多 | 仅索引 · 上游可访问 |
| [ithiria894/awesome-claude-code-workflows](https://github.com/ithiria894/awesome-claude-code-workflows) | 120 | Claude Code 工作流菜谱：hooks+MCP+skills+agents | CC0-1.0 | 多 | 仅索引 · 上游可访问 |
| [artubss/SKILLS-CLAUDE-CODE](https://github.com/artubss/SKILLS-CLAUDE-CODE) | 11 | 大型 Claude Code skills/agents/hooks/MCP 策展合集 | Unknown | 833 | 仅索引 · 上游可访问 |
| [plushyta/Awesome-Marketing-Skills](https://github.com/plushyta/Awesome-Marketing-Skills) | 13 | 营销向 Agent Skills 合集（跨 Claude/Cursor/Codex） | Unknown | 多 | 仅索引 · 上游可访问 |
| [alexclowe/awesome-copilot-cowork-plugins](https://github.com/alexclowe/awesome-copilot-cowork-plugins) | 17 | Copilot Cowork 职业向 Agent Skills 插件目录 | MIT | 39 | 仅索引 · 上游可访问 |
| [rdmgator12/awesome-claude-plugins](https://github.com/rdmgator12/awesome-claude-plugins) | 17 | Anthropic Claude Plugins 目录镜像索引 | CC0-1.0 | 333 | 仅索引 · 上游可访问 |
| [gregoire-costory/awesome-agentic-finops](https://github.com/gregoire-costory/awesome-agentic-finops) | 29 | 云成本/FinOps 向 MCP 与 assistant skills 策展 | CC0-1.0 | 多 | 仅索引 · 上游可访问 |
| [sumsun-dev/awesome-web3-claude](https://github.com/sumsun-dev/awesome-web3-claude) | 13 | Web3 + Claude Code：MCP/skills/框架策展 | Unknown | 多 | 仅索引 · 上游可访问 |
| [mikiarlo3/awesome-growth-hacking-skills](https://github.com/mikiarlo3/awesome-growth-hacking-skills) | 709 | 精选增长黑客/营销 Agent Skills 目录（enso.bot 策展），按策略、获客、内容、RevOps 等分类 | MIT | 0 | 仅索引 · 上游可访问 |
| [scarletkc/agents](https://github.com/scarletkc/agents) | 213 | 跨代理共享标准与可复用 skills（AGENTS.md + SKILL.md），面向 Claude Code / Codex CLI | Apache-2.0 | 0 | 仅索引 · 上游可访问 |
| [serpro69/claude-toolbox](https://github.com/serpro69/claude-toolbox) | 149 | 精简多语言 Claude Code 配置与插件工具箱：MCP、skills、agents 等生产向工作流 | Other | 0 | 仅索引 · 上游可访问 |
| [simota/agent-skills](https://github.com/simota/agent-skills) | 77 | 90 个专科 AI agents + Nexus 编排的跨平台技能集合（Claude/Codex/Antigravity） | MIT | 90 | 仅索引 · 上游可访问 |
| [tmchow/agent-skills](https://github.com/tmchow/agent-skills) | 64 | 个人跨平台 Agent Skills 集合，可通过 npx skills 安装到 Claude/Cursor/Codex 等 | MIT | 0 | 仅索引 · 上游可访问 |
| [eai-org/agent-toolkit](https://github.com/eai-org/agent-toolkit) | 46 | 项目无关的工程 Agent Skills/规则工具包：文档压缩、技能创作与日常工程任务 | MIT | 0 | 仅索引 · 上游可访问 |
| [antonbabenko/agent-plugins](https://github.com/antonbabenko/agent-plugins) | 42 | Claude Code / Codex 插件市场与可执行纪律型 Agent Skills 集合 | MIT | 0 | 仅索引 · 上游可访问 |
| [heymegabyte/agent-skills](https://github.com/heymegabyte/agent-skills) | 21 | Emdash：面向 32+ AI 编码工具的 solo-SaaS 技能平台（一句话到 Cloudflare 部署） | MIT | 19 | 仅索引 · 上游可访问 |
| [beeyev/skills](https://github.com/beeyev/skills) | 16 | 小型 Agent Skills 集合，含 GitLab CI Handbook 等可安装技能 | MIT | 1 | 仅索引 · 上游可访问 |
| [agent-skills-hub/agent-skills-hub](https://github.com/agent-skills-hub/agent-skills-hub) | 92 | Agent Skills Hub：跨 Claude/Gemini/Cursor/Codex 等的技能注册表与 NPX 安装，约 790+ 技能。 | MIT | 约 790+ | 仅索引 · 上游可访问 |
| [tinh2/skills-hub-registry](https://github.com/tinh2/skills-hub-registry) | 16 | skills-hub.ai 官方技能集合：约 430 条覆盖研发全生命周期与垂直行业，日同步注册表。 | README 未单列 SPDX | 约 430 | 仅索引 · 上游可访问 |
| [Borda/AI-Rig](https://github.com/Borda/AI-Rig) | 27 | Python/ML/开源维护工作流：Claude Code 与 Codex 多插件包（foundry/oss/develop/research 等）。 | Apache-2.0 | 多插件数十技能 | 仅索引 · 上游可访问 |
| [smturtle2/codex-skills](https://github.com/smturtle2/codex-skills) | 13 | 面向 Codex 的可单独安装技能集：动画、EPUB 翻译、图像、播客文案、子代理创建等约 10 条。 | README 未单列 SPDX | 约 10 | 仅索引 · 上游可访问 |
| [ThomasMoreAI/legal-skills-open](https://github.com/ThomasMoreAI/legal-skills-open) | 74 | 开源法律 AI 技能库（SKILL.md）：39 法域、200+ practice plugins。 | Apache-2.0 | 3500+ | 仅索引 · 上游可访问 |
| [sanhuang520-ship-it/awesome-chinese-ai-tools](https://github.com/sanhuang520-ship-it/awesome-chinese-ai-tools) | 10 | 中文 Agent Skills 合集索引（含本站原创与多端实测记录）。 | MIT | 212 entries | 仅索引 · 上游可访问 |
| [shanraisshan/claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice) | 65,980 | 从 vibe coding 到 agentic engineering 的 Claude Code 最佳实践指南/技能。 | MIT | 指南 | 仅索引 · 上游可访问 |
| [VoltAgent/awesome-codex-subagents](https://github.com/VoltAgent/awesome-codex-subagents) | 6,113 | 175+ Codex 子代理精选列表（13 类）。 | MIT | 175+ | 仅索引 · 上游可访问 |
| [zebbern/claude-code-guide](https://github.com/zebbern/claude-code-guide) | 4,624 | Claude Code 社区指南：安装/命令/工作流/agents/skills 与技巧。 | MIT | 指南 | 仅索引 · 上游可访问 |
| [chaseai-yt/claudex-loop](https://github.com/chaseai-yt/claudex-loop) | 2,056 | Claude Code 四阶段计划硬化：侦察/质询/Codex 对抗审查/跨模型构建。 | MIT | 循环 | 仅索引 · 上游可访问 |
| [Pluviobyte/rnskill](https://github.com/Pluviobyte/rnskill) | 1,573 | 雪踏乌云维护的 57 个 Agent Skills（内容创作+工程/效率，SKILL.md）。 | NOASSERTION | 57 | 仅索引 · 上游可访问 |
| [MageByte-Zero/spec-superflow](https://github.com/MageByte-Zero/spec-superflow) | 803 | OpenSpec+Superpowers 融合的 Spec-first AI 编程工作流插件（多平台）。 | MIT | 9 skills | 仅索引 · 上游可访问 |
| [soumatheusgomes/vibe-coding-toolkit](https://github.com/soumatheusgomes/vibe-coding-toolkit) | 681 | Vibe Coding Toolkit：Claude Code/Codex 插件+子代理+质量门禁工具包。 | MIT | 工具包 | 仅索引 · 上游可访问 |
| [nWave-ai/nWave](https://github.com/nWave-ai/nWave) | 614 | nWave：七波次门禁式 Claude Code 交付流程（人工审批节点）。 | MIT | 7 waves | 仅索引 · 上游可访问 |
| [Zhiyuan-Fan/Awesome-DeepSeek-Harness-Plugins](https://github.com/Zhiyuan-Fan/Awesome-DeepSeek-Harness-Plugins) | 562 | DeepSeek Harness (DSH) 插件/技能/工具精选目录。 | NOASSERTION | 目录 | 仅索引 · 上游可访问 |
| [tzachbon/smart-ralph](https://github.com/tzachbon/smart-ralph) | 544 | Smart Ralph：Ralph Wiggum 循环 + 结构化规格驱动的 Claude Code 插件。 | MIT | 插件 | 仅索引 · 上游可访问 |
| [oprogramadorreal/optimus-claude](https://github.com/oprogramadorreal/optimus-claude) | 74 | optimus-claude：为项目调优 Claude Code 性能的插件集合。 | MIT | 插件 | 仅索引 · 上游可访问 |
| [suboss87/FDEOps](https://github.com/suboss87/FDEOps) | 824 | Forward Deployed Engineering 技能包：35 个任务技能 + fde 协调器，把客户约定/审批/交接写进编码代理工作流。 | MIT | 35+ | 仅索引 · 上游可访问 |
| [doncheli/don-cheli-sdd](https://github.com/doncheli/don-cheli-sdd) | 57 | Specification-Driven Development 框架：88+ 命令、51 skills、强制 TDD/OWASP，兼容 Claude Code/Cursor/Codex 等。 | Apache-2.0 | 51 | 仅索引 · 上游可访问 |
| [WYRE-AI/msp-claude-plugins](https://github.com/WYRE-AI/msp-claude-plugins) | 46 | 面向 MSP 的 Claude Code 插件市场：80+ PSA/RMM/安全/财务等供应商插件与跨工具工作流包。 | Apache-2.0 | 80+ | 仅索引 · 上游可访问 |
| [Shubhamsaboo/awesome-llm-apps](https://github.com/Shubhamsaboo/awesome-llm-apps) | 140,656 | 100+ 个 AI Agent、技能及 RAG 项目；主 agent_skills 目录提供 7 个可安装技能，涵盖稿件阅读与变更范围审查等工作流。 | Apache-2.0 | 7（主目录） | 仅索引 · 上游可访问 |
| [dzhng/skills](https://github.com/dzhng/skills) | 976 | 软件工厂通用 Agent Skills 合集：探索未知、自动研究、规格编写等可组合工作流，可用 npx 安装并兼容 Claude Code、Codex 等 harness。 | MIT | 30 | 仅索引 · 上游可访问 |
| [SkillMedev/skills](https://github.com/SkillMedev/skills) | 17 | 开放的 MIT 技能目录：475 个可移植 SKILL.md，支持 Claude Code、Cursor、Gemini CLI 与 Codex。 | MIT | 475 | 仅索引 · 上游可访问 |
| [shengyy/agent-skills](https://github.com/shengyy/agent-skills) | 2 | 可复用的 MIT 许可 AI Agent Skills，支持 Claude Code、Codex、Cursor 等工具，可用 npx skills 安装。 | MIT | 多技能 | 仅索引 · 上游可访问 |
| [sensein/agent_skills](https://github.com/sensein/agent_skills) | 1 | Apache-2.0 许可的 Agent Skills、工具与工作流合集，以可校验的 SKILL.md 目录组织。 | Apache-2.0 | 多技能 | 仅索引 · 上游可访问 |
| [smyrick/skills](https://github.com/smyrick/skills) | 1 | MIT 许可的 AI Agent Skills 库：11 个便携 SKILL.md 工作流，含插件打包、Codex/Claude 适配器与回归验证。 | MIT | 11 | 仅索引 · 上游可访问 |
| [pandoscope/skills](https://github.com/pandoscope/skills) | 1 | MIT 许可的 Agent 工程技能库：包含原创技能、精简派生技能与固定版本的上游引用，并可传播到消费仓库。 | MIT | 多技能 | 仅索引 · 上游可访问 |
| [ellmos-ai/skills](https://github.com/ellmos-ai/skills) | 6 | MIT 许可的可移植 SKILL.md 技能库，支持 Claude Code、Codex 兼容 Agent、BACH、Gemini 与本地优先 LLM 工作流。 | MIT | 多技能 | 仅索引 · 上游可访问 |
| [l3a0/claude-plugins](https://github.com/l3a0/claude-plugins) | 19 | 个人 Claude Code 插件市场（l3a0 命名空间），含 kindle-highlights 逐字导出/恢复技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [synthesisengineering/synthesis-skills](https://github.com/synthesisengineering/synthesis-skills) | 19 | Synthesis Engineering Agent Skills 包（约 63）：代码审查/内容/项目管理/协作，基于 agentskills.io，多客户端可装。 | Apache-2.0 | 63 | 仅索引 · 上游可访问 |
| [echoVic/boss-skill](https://github.com/echoVic/boss-skill) | 558 | 可审计的 BMAD 式多智能体研发流水线（9 角色、事件溯源门禁），适配 Claude/Codex/Hermes；npx skills add echoVic/boss-skill。 | MIT | marketplace | 仅索引 · 上游可访问 |
| [Albertchamberlain/Awesome-OKF](https://github.com/Albertchamberlain/Awesome-OKF) | 100 | YAML 驱动的 Awesome OKF 目录（工具/插件/Claude skills），含 CLI 与 MCP 检索；pipx install awesome-okf。 | MIT | catalog | 仅索引 · 上游可访问 |
| [nahid-sparktales/agent-dispatcher](https://github.com/nahid-sparktales/agent-dispatcher) | 16 | 能力感知 Claude/Codex 调度器：27 角色 + 79 本地技能 + recipes；claude plugin marketplace add nahid-sparktales/agent-dispatcher。 | MIT | 79 | 仅索引 · 上游可访问 |
| [wuyoscar/jev-skill](https://github.com/wuyoscar/jev-skill) | 462 | 精选 Awesome Jev Skills：围绕 TypeSafe Jev System One 的工作流与可安装 agent skills。 | MIT | many | 仅索引 · 上游可访问 |
| [modelscope/Awesome-Vibe-Research](https://github.com/modelscope/Awesome-Vibe-Research) | 439 | ModelScope 精选 vibe-research 目录：覆盖科研全流程的 agents、skills、workflows 与实践。 | Apache-2.0 | catalog | 仅索引 · 上游可访问 |
| [bubbleptr/awesome-pi](https://github.com/bubbleptr/awesome-pi) | 123 | Awesome Pi Coding Agent：精选扩展、主题、skills、提示词与社区资源。 | CC0-1.0 | catalog | 仅索引 · 上游可访问 |
| [TsCarpe/claude-sdlc-skills](https://github.com/TsCarpe/claude-sdlc-skills) | 63 | AI 原生 SDLC 技能：需求采集与审计、对抗审查门禁、AI 测试编排、发布配置审计；npx skills add。 | MIT | 7+ | 仅索引 · 上游可访问 |
| [minorun365/agent-builder-skills](https://github.com/minorun365/agent-builder-skills) | 40 | 在 AWS 上构建 AI Agent Web 应用的日文技能包（Bedrock AgentCore/CDK/Strands）；支持 Claude 市场安装。 | Apache-2.0 | 1+ | 仅索引 · 上游可访问 |
| [mizchi/skills](https://github.com/mizchi/skills) | 348 | mizchi 个人 Agent Skills，经 APM 分发；各技能 README 提供 npx skills add。 | Unknown | 12 | 仅索引 · 上游可访问 |
| [tronghieu/agent-skills](https://github.com/tronghieu/agent-skills) | 72 | 知识工作方法技能集：战略、研究、批判思维、数据；npx skills add 或 Claude 插件。 | MIT | 44 | 仅索引 · 上游可访问 |
| [Parcha-ai/parcha-skills](https://github.com/Parcha-ai/parcha-skills) | 62 | Parcha 长时编码代理技能集；npx skills add。 | MIT | 7 | 仅索引 · 上游可访问 |
| [alamops/skills](https://github.com/alamops/skills) | 54 | 个人开源 Agent Skills 合集，支持 Claude 插件或 npx skills 安装。 | MIT | 多 | 仅索引 · 上游可访问 |
| [mouadja02/skills](https://github.com/mouadja02/skills) | 10 | 约 790 条 Agent Skills、36 类的精选合集，含检索站与 curl/PowerShell 安装脚本。 | Unknown | 792 | 仅索引 · 上游可访问 |
| [LukeberryPi/skills](https://github.com/LukeberryPi/skills) | 24 | LukeberryPi 个人代理技能；npx skills add。 | Unknown | 8 | 仅索引 · 上游可访问 |
| [shadcn-labs/skills](https://github.com/shadcn-labs/skills) | 24 | Shadcn Labs 技能集；npx skills add。 | MIT | 多 | 仅索引 · 上游可访问 |
| [lycfyi/yskills](https://github.com/lycfyi/yskills) | 24 | 作者自用 Claude Code 技能逐个开源；插件市场安装。 | MIT | 多 | 仅索引 · 上游可访问 |
| [YPares/agent-skills](https://github.com/YPares/agent-skills) | 30 | YPares 多种 AI 编码助手技能；插件市场安装。 | MIT | 多 | 仅索引 · 上游可访问 |
| [Codagent-AI/agent-skills](https://github.com/Codagent-AI/agent-skills) | 30 | Codagent 面向 SDLC 各阶段的技能插件；插件市场安装。 | MIT | 多 | 仅索引 · 上游可访问 |
| [derailed-dash/dazbo-agent-skills](https://github.com/derailed-dash/dazbo-agent-skills) | 24 | Dazbo 代理技能合集；推荐 NPX 安装。 | MIT | 4+ | 仅索引 · 上游可访问 |
| [easychen/skills](https://github.com/easychen/skills) | 24 | 方糖（easychen）技能汇总，遵循 agentskills.io；npx skills add。 | AGPL-3.0 | 2+ | 仅索引 · 上游可访问 |
| [paulklayvc/skills](https://github.com/paulklayvc/skills) | 40 | 风投视角代理技能：公司研究、机会发掘；npx skills add。 | MIT | 多 | 仅索引 · 上游可访问 |
| [SkylarKitchen/skills](https://github.com/SkylarKitchen/skills) | 102 | 设计工作类代理技能（3D 搭建指南等）；插件市场安装。 | MIT | 3+ | 仅索引 · 上游可访问 |
| [yuanhao667/Skills](https://github.com/yuanhao667/Skills) | 10 | 产品/写作/AI 评测/文档类 Codex 技能集；npx skills add 按需安装。 | Unknown | 13 | 仅索引 · 上游可访问 |
| [leonvanzyl/skills](https://github.com/leonvanzyl/skills) | 88 | Leon van Zyl 四技能包；npx skills add。 | Unknown | 4 | 仅索引 · 上游可访问 |
| [Oscaner/skills](https://github.com/Oscaner/skills) | 81 | 以 cdd 方法论为核心的个人技能插件市场；/plugin marketplace add oscaner/skills。 | MIT | 12 | 仅索引 · 上游可访问 |
| [wlzh/skills](https://github.com/wlzh/skills) | 617 | 作者自用 Codex/Claude 技能集合；复制到 ~/.claude/skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [wwwzhouhui/skills_collection](https://github.com/wwwzhouhui/skills_collection) | 276 | 个人 Claude Code Skills 集合（公众号排版、视频工具等）；复制到 ~/.claude/skills。 | Unknown | 11+ | 仅索引 · 上游可访问 |
| [Luyu2026/Skill-Bible](https://github.com/Luyu2026/Skill-Bible) | 193 | Skill 宝典：精选好用技能目录，复制到 skills 目录即用。 | NOASSERTION | 多 | 仅索引 · 上游可访问 |
| [win4r/MuseAI-Skills](https://github.com/win4r/MuseAI-Skills) | 305 | muse.ai 技能与运行环境快照：68 技能、工作流指南、连接器清单；git clone。 | Unknown | 68 | 仅索引 · 上游可访问 |
| [Lynricsy/HyperSkills](https://github.com/Lynricsy/HyperSkills) | 25 | 整合型技能集：一个生态/任务类=一个技能，581 条上游精编；npx skills 安装。 | MIT | 81 | 仅索引 · 上游可访问 |
| [00200200/maintainer-skills-lab](https://github.com/00200200/maintainer-skills-lab) | 45 | 16 条可复用技能 + 6 个代理；插件市场安装。 | MIT | 16 | 仅索引 · 上游可访问 |
| [00200200/cinch](https://github.com/00200200/cinch) | 31 | 跨代理通用技能与代理，一次编写多处接入；README 含各宿主安装方式。 | MIT | 26 | 仅索引 · 上游可访问 |
| [softspark/ai-toolkit](https://github.com/softspark/ai-toolkit) | 177 | 专业 AI 编码工具包：94 技能、44 代理、多平台；npm 全局安装。 | Apache-2.0 | 94 | 仅索引 · 上游可访问 |
| [techwolf-ai/ai-first-toolkit](https://github.com/techwolf-ai/ai-first-toolkit) | 129 | TechWolf AI-first 工作技能（审计、重构、引导）；插件市场安装。 | MIT | 多 | 仅索引 · 上游可访问 |
| [xm1k3/ai-community-skills](https://github.com/xm1k3/ai-community-skills) | 10 | 聚合分散社区技能的目录工具；npm install -g ai-community-skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [zhuyansen/awesome-claude-video-skills](https://github.com/zhuyansen/awesome-claude-video-skills) | 307 | 让 Claude Code/Codex 做视频的技能与工具精选（180 仓库）；条目含 npx skills add。 | NOASSERTION | 精选列表 | 仅索引 · 上游可访问 |
| [xiaolai/claude-plugin-marketplace](https://github.com/xiaolai/claude-plugin-marketplace) | 80 | xiaolai 的 Claude Code 插件中央市场（marketplace.json）。 | ISC | marketplace | 仅索引 · 上游可访问 |
| [netresearch/claude-code-marketplace](https://github.com/netresearch/claude-code-marketplace) | 63 | Netresearch 精选 Agent Skills 市场（agentskills.io）；插件市场安装。 | MIT | marketplace | 仅索引 · 上游可访问 |
| [glincker/claude-code-marketplace](https://github.com/glincker/claude-code-marketplace) | 37 | 社区 Claude Code 市场：SDLC 代理与技能；插件市场安装。 | Apache-2.0 | marketplace | 仅索引 · 上游可访问 |
| [closedloop-ai/claude-plugins](https://github.com/closedloop-ai/claude-plugins) | 102 | ClosedLoop 开源 Claude Code 插件（先规划的多代理交付）；install.sh 或插件市场。 | Apache-2.0 | marketplace | 仅索引 · 上游可访问 |
| [2389-research/claude-plugins](https://github.com/2389-research/claude-plugins) | 95 | 28 个 Claude Code 插件与 MCP（TDD、编排、迭代）；npx skills add。 | MIT | 28 插件 | 仅索引 · 上游可访问 |
| [wigtn/wigtn-plugins](https://github.com/wigtn/wigtn-plugins) | 45 | 面向 AI 原生工程师的 Claude Code 插件；插件市场安装。 | Apache-2.0 | marketplace | 仅索引 · 上游可访问 |
| [laurigates/claude-plugins](https://github.com/laurigates/claude-plugins) | 59 | 开发工作流 Claude Code 插件集合；claude plugin install。 | MIT | marketplace | 仅索引 · 上游可访问 |
| [lahfir/claude-plugins](https://github.com/lahfir/claude-plugins) | 51 | Lahfir 的 Claude Code 插件市场；插件市场安装。 | MIT | marketplace | 仅索引 · 上游可访问 |
| [mukiwu/muki-ai-plugins](https://github.com/mukiwu/muki-ai-plugins) | 59 | QA 向 Claude Code 插件市场（视觉回归、测试评审）；插件市场安装。 | Unknown | marketplace | 仅索引 · 上游可访问 |
| [AI-Unified-Process/marketplace](https://github.com/AI-Unified-Process/marketplace) | 132 | AI Unified Process 插件市场；插件市场安装。 | Apache-2.0 | marketplace | 仅索引 · 上游可访问 |
| [ai-driven-dev/framework](https://github.com/ai-driven-dev/framework) | 492 | AI-Driven Dev 市场框架：插件、代理、技能、钩子、模板；插件市场安装。 | MIT | marketplace | 仅索引 · 上游可访问 |
| [waybarrios/opencode-power-pack](https://github.com/waybarrios/opencode-power-pack) | 529 | 54 条严谨技能（代码评审、安全审计、功能开发）；插件市场 + npm。 | MIT | 54 | 仅索引 · 上游可访问 |
| [mvanhorn/printing-press-library](https://github.com/mvanhorn/printing-press-library) | 2,044 | CLI Printing Press 生成的官方 CLI 库，500+ 技能文件；npx skills add。 | Unknown | 500+ | 仅索引 · 上游可访问 |
| [rmyndharis/antigravity-skills](https://github.com/rmyndharis/antigravity-skills) | 1,669 | 面向 Google Antigravity 的精选 Agent Skills 库，覆盖开发、基础设施、安全与工作流。 | Unknown | 多 | 仅索引 · 上游可访问 |
| [hashgraph-online/awesome-ai-plugins](https://github.com/hashgraph-online/awesome-ai-plugins) | 366 | 精选 AI 助手插件列表（Claude Code、Codex、Gemini、OpenClaw 等）。 | Unknown | 多 | 仅索引 · 上游可访问 |
| [Mathews-Tom/armory](https://github.com/Mathews-Tom/armory) | 327 | 生产级 Claude Code 技能军械库：90+ skills/agents/hooks，带评测用例，可按包安装。 | MIT | 92 | 仅索引 · 上游可访问 |
| [mizchi/explainer](https://github.com/mizchi/explainer) | 228 | 含 explainer 技能的 Claude Code 插件市场；也可用 npx skills add 安装。 | MIT | 多 | 仅索引 · 上游可访问 |
| [dengyie/awesome-skills](https://github.com/dengyie/awesome-skills) | 46 | 面向证据优先、生产向工作的可复用 Codex 技能包；按需安装单个包。 | Unknown | 多 | 仅索引 · 上游可访问 |
| [ZeroPointRepo/awesome-grok-bot](https://github.com/ZeroPointRepo/awesome-grok-bot) | 43 | Grok Bot 技能、插件与 MCP 精选列表，含已核验条目。 | Unknown | 多 | 仅索引 · 上游可访问 |
| [michielhdoteth/awesome-ai-agent-tools](https://github.com/michielhdoteth/awesome-ai-agent-tools) | 30 | 可安装 Agent 组件精选库：skills、MCP、工作流、hooks 与插件。 | Unknown | 多 | 仅索引 · 上游可访问 |
| [proxysoul/SoulStack](https://github.com/proxysoul/SoulStack) | 24 | ProxySoul 技能/代理栈，含面向编码代理的“免疫系统”习惯；npx skills add。 | Unknown | 多 | 仅索引 · 上游可访问 |
| [melodic-software/claude-code-plugins](https://github.com/melodic-software/claude-code-plugins) | 20 | Claude Code 插件市场：与仓库无关的 skills、hooks、agents 与 MCP。 | Unknown | 多 | 仅索引 · 上游可访问 |
| [motlin/claude-code-plugins](https://github.com/motlin/claude-code-plugins) | 19 | Claude Code/Codex 插件目录，含规划、讲解、朗读与报告等技能。 | Unknown | 多 | 仅索引 · 上游可访问 |
| [Serennity007/awesome-stock-quant-skills](https://github.com/Serennity007/awesome-stock-quant-skills) | 14 | 炒股/量化 Agent Skills 精选索引（A 股与海外），附合规说明。 | MIT | 多 | 仅索引 · 上游可访问 |
| [yzfly/awesome-dsh-skills](https://github.com/yzfly/awesome-dsh-skills) | 14 | 自动发现并实测的 DeepSeek Harness（DSH）技能榜，每日更新。 | Unknown | 28 | 仅索引 · 上游可访问 |
| [j0ruge/skills](https://github.com/j0ruge/skills) | 13 | Chewiesoft Claude Code 插件市场，含开发工作流技能与命令。 | Unknown | 多 | 仅索引 · 上游可访问 |
| [fengmo11/awesome-paper-research-skills](https://github.com/fengmo11/awesome-paper-research-skills) | 11 | 论文科研技能精选与编排器：选题→文献→写作→审稿流水线。 | Unknown | 20 | 仅索引 · 上游可访问 |
| [the911fund/skill-of-skills](https://github.com/the911fund/skill-of-skills) | 64 | 按质量排序的 Agent Skills 目录/站点（skill-of-skills），收录可安装技能列表。 | Unknown | 多 | 仅索引 · 上游可访问 |
| [michaelboeding/skills](https://github.com/michaelboeding/skills) | 29 | 个人大型 Agent Skills 市场包（MIT），面向 Claude Code / 编码代理。 | MIT | 多 | 仅索引 · 上游可访问 |
| [olddonkey/olddonkey-skills](https://github.com/olddonkey/olddonkey-skills) | 16 | 面向 Claude Code 的市场技能包（implementation-loop、web-slides 等）。 | MIT | 多 | 仅索引 · 上游可访问 |
| [Flagrare/agent-skills](https://github.com/Flagrare/agent-skills) | 11 | 37 个 Claude Code 生命周期 Agent Skills，覆盖 plan→build→review。 | Unknown | 37 | 仅索引 · 上游可访问 |
| [hanzhcn/laohan-skills](https://github.com/hanzhcn/laohan-skills) | 11 | 中文内容创作 Agent 技能包（选题→成片→多平台），适配 Claude Code/Codex/OpenClaw。 | MIT | 23 | 仅索引 · 上游可访问 |
| [ssheleg/sshlg-skills](https://github.com/ssheleg/sshlg-skills) | 10 | 多包系 Agent Skills 安装集合，面向 Claude Code / 编码代理（MIT）。 | MIT | 多 | 仅索引 · 上游可访问 |
| [yylo-dev/yylo-skills](https://github.com/yylo-dev/yylo-skills) | 1 | YYLO 跨代理技能源：Ledger 任务、Wiki、工作流、工件记录、项目理解、规划、基准研究与 Ralph 执行循环。 | MIT | 8 / 采编 5 | 已采编 · 上游可访问 |
| [pjt222/agent-almanac](https://github.com/pjt222/agent-almanac) | 37 | MIT 可执行技能、专家 Agent、团队与指南库，提供校验、可视化及跨客户端 Agent Skills 支持。 复审：19个i18n变动主要translation/fence provenance：setup-putior-ci元数据缩进且标untranslated stub、fence_basis_commit更新、嵌套markdown四反引号；部分zh代码注释/错误输出改回原英文以保持source fence。未据此宣称新增主skills或临床/统计算法变化。 | MIT | 373 canonical | 仅索引 · 上游可访问 |
| [TuringWorks/civstack](https://github.com/TuringWorks/civstack) | 1 | CivStack 公共经济角色与工作流库，涵盖政务、公用事业、工业、环境及人员责任边界。 | CC-BY-4.0 | 433 core (+30 views) | 仅索引 · 上游可访问 |
| [wentorai/research-plugins](https://github.com/wentorai/research-plugins) | 298 | 科研龙虾学术工作流库，含 433 条任务技能、40 条路由入口及单独计数的数据库工具集成。 | MIT | 433 tasks + 40 routers | 仅索引 · 上游可访问 |
| [Axect/skills](https://github.com/Axect/skills) | 3 | 面向研究者的技能集合，覆盖文献、论文审查、学术机会、科研图表、写作与研究运营。 复审：Overleap必须先resolve24-hex项目ID而非会随modified排序漂移的序号，写.env和.overleap-project绑定并检查Selected输出；临时日志/验证pull远离同步目录。更新LaTeX忽略清单，但.bbl/PDF仍会上传，错传需要按准确ID撤回并说明历史记录。 | MIT | 30 | 仅索引 · 上游可访问 |
| [nexu-io/open-design](https://github.com/nexu-io/open-design) | 101,359 | nexu-io/open-design 公开提供 549 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 复审：五个motion示例撤回“必须原demo音乐/时长、禁止用户其他音频”的约束，尊重当前brief、silent与no-background区分，先freeze实际本地资源。media-inputs新增authenticated stock-search批slot与限时fallback、保留来源/作者/许可，失败只补缺slot、成功图不重复付费。 | Apache-2.0 | 549 | 仅索引 · 上游可访问 |
| [ruvnet/RuView](https://github.com/ruvnet/RuView) | 98,217 | ruvnet/RuView 公开提供 54 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 | MIT | 54 | 仅索引 · 上游可访问 |
| [android/skills](https://github.com/android/skills) | 7,842 | android/skills：当前复审口径为 33，具体公开分发范围见固定版本证据。 复审：公开30→33，新增LiteRT-LM、ANR双路径诊断、XR projected硬件。LiteRT Runtime迁移强化golden输出/依赖替换/CPU fallback与真机验证；CLI内联layout/截图/ADB/journey协议，Adaptive补跨配置状态与媒体保存。16条里8条只有last-updated，Wear示例格式/服务类名及Glimmer路由边界另有小改。 | Apache-2.0 | 33 | 仅索引 · 上游可访问 |
| [mvschwarz/openrig](https://github.com/mvschwarz/openrig) | 7,513 | mvschwarz/openrig 公开提供 94 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 复审：28路径按17旧/新blob对读：queue新增summary/scope tags与回执足够则不重复read，未知写结果先按原IDreconcile；blocked改active state而非done；workspace投射改seat独立存储/插件。增加授权decision room、显式外部session attach/MCP与opt-in wake、subscription home整体轮换/实际tool turn验证；review按风险选深度、verification允许适用既有证据。rigs还明确启动副作用/默认权限与一次性命令allowance须现存授权，不能把技能文当授权。 | Apache-2.0 | 94 | 仅索引 · 上游可访问 |
| [maziyarpanahi/openmed](https://github.com/maziyarpanahi/openmed) | 5,693 | maziyarpanahi/openmed 公开提供 74 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 | Apache-2.0 | 74 | 仅索引 · 上游可访问 |
| [aipoch/open-science](https://github.com/aipoch/open-science) | 4,905 | aipoch/open-science 公开提供 25 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 | Apache-2.0 | 25 | 仅索引 · 上游可访问 |
| [Ar9av/obsidian-wiki](https://github.com/Ar9av/obsidian-wiki) | 3,576 | Ar9av/obsidian-wiki 公开提供 40 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 复审：增加易变数值的as-of日期与undated_claims警告、短期个人事实--until过期；wiki-query增加依据自己vault的反证挑战查询；setup补分类目录颜色和图谱排除默认，保留既有.obsidian配置。 | MIT | 40 | 仅索引 · 上游可访问 |
| [tamdogood/builder-essential-skills](https://github.com/tamdogood/builder-essential-skills) | 224 | 构建者工作流集合，覆盖规划、研究、学习、写作、测试、代码审查、营销素材与可复用手册。 | MIT | 18 | 仅索引 · 上游可访问 |
| [KalarisLabs/research-agent-skills](https://github.com/KalarisLabs/research-agent-skills) | 23 | 覆盖科学计算、学术写作、文献研究与实验方法的研究技能集合。 复审： 补充复审：158个已分发技能均只新增metadata.tags（关键词/学科标签）；逐文件去标签字段后全文严格相同，没有新增正文、算法、流程、依赖或权限。固定marketplace逐路径包含全部158项，公开技能集合仍281。根及已选嵌套MIT许可blob不变，出版商模板和第三方素材仍按自身条款。 | MIT (collection and skill instructions); bundled publisher templates and third-party materials retain their own terms | 281 | 仅索引 · 上游可访问 |
| [makukhin-ie/ai-toolbox](https://github.com/makukhin-ie/ai-toolbox) | 0 | 可复用的 Notion GTD 会话、印刷书籍排版、语言辅导与 PrusaSlicer 耗材配置工作流。 | MIT | 4 | 仅索引 · 上游可访问 |
| [thatrgbgamer/SuperClaude-FountEngine](https://github.com/thatrgbgamer/SuperClaude-FountEngine) | 0 | 共享偏好配置驱动的写作、邮件、调研、文档整理、仓库入门、调试与 Fount 游戏创作技能。 | MIT | 9 | 仅索引 · 上游可访问 |
| [BuildGreatProducts/builder-os](https://github.com/BuildGreatProducts/builder-os) | 230 | 产品构建技能集合：创意验证、产品规划、设计系统、MVP 执行、发布检查及不同 Harness 的构建循环。 | MIT | 7 tasks + 3 harness variants | 仅索引 · 上游可访问 |
| [21st-dev/registry](https://github.com/21st-dev/registry) | 10 | 通过 21st.dev 注册表发布、搜索和安装团队 React 组件，并提供内置 Agent Skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [CODE-SAURABH/OpenSkills](https://github.com/CODE-SAURABH/OpenSkills) | 3 | 面向记忆、后端、API、安全、QA、规划与复盘的可移植生产级 AI 工程技能。 | MIT | 49 | 仅索引 · 上游可访问 |
| [iam-niranjan/wcag-skills](https://github.com/iam-niranjan/wcag-skills) | 0 | 将 WCAG 2.2 A、AA、AAA 级成功标准核验后打包为无障碍审计 SKILL.md。 | MIT | 3 | 仅索引 · 上游可访问 |
| [arham777/ui-ux-kit](https://github.com/arham777/ui-ux-kit) | 3 | 以品味优先、反 AI 套路的界面设计工作流，并留下可复用 DESIGN_SYSTEM.md。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Armitanemati/liquid-glass-claude-skill](https://github.com/Armitanemati/liquid-glass-claude-skill) | 3 | 适用于 Web、SwiftUI、移动端的 Liquid Glass 与玻璃拟态设计推理，含对比度、性能和回退规则。 | MIT | 1 | 仅索引 · 上游可访问 |
| [manish1803/nextjs-fullstack-skills](https://github.com/manish1803/nextjs-fullstack-skills) | 2 | 覆盖 Next.js、React、R3F、动效、支付及 UX/UI 的多客户端全栈 Agent Skills。 | MIT | 23 | 仅索引 · 上游可访问 |
| [Taimoorkhan1122/boring-react](https://github.com/Taimoorkhan1122/boring-react) | 1 | 以可维护组件、生产模式、质量和动效纪律约束 React 工程实践，并附对抗性评测。 | MIT | 4 | 仅索引 · 上游可访问 |
| [weareoxd/design-skill-generator](https://github.com/weareoxd/design-skill-generator) | 1 | 从截图或 Figma URL 生成设计系统 SKILL.md，并附项目自身的功能规划/精炼技能。 | MIT | 3 | 仅索引 · 上游可访问 |
| [alfaris/Design-AI-Skills](https://github.com/alfaris/Design-AI-Skills) | 1 | 面向设计审查、演示与论证的英阿双语设计批评与说服思维技能。 | CC-BY-4.0 | 2 | 仅索引 · 上游可访问 |
| [scholay/skills](https://github.com/scholay/skills) | 141 | 发现文献、登记来源、构建可追溯证据语料库，并在科研写作前审查引文。 | MIT | 5 | 仅索引 · 上游可访问 |
| [wy51ai/edulab](https://github.com/wy51ai/edulab) | 1,587 | 把数学、物理和课堂化学题目转为交互教学页面与配音讲解视频。 复审：数学增加四种声明式板书加handdrawn共5模板，以及glm/doubao/minimax/edge/say共5引擎；把TTS key检查提前为第0步，缺key明确选择配置或say/edge fallback；物理视频同样把TTS key readiness前移，提供明确say/edge fallback，先交付HTML/字幕和题解，再由请求决定是否MP4，实际声学质量交用户试听。 | Apache-2.0 (own skills/code); optional libraries, TTS services and fonts retain their terms | 6 | 仅索引 · 上游可访问 |
| [zhinkgit/embeddedskills](https://github.com/zhinkgit/embeddedskills) | 757 | 围绕CAN、串口、Keil、GCC、J-Link、OpenOCD与probe-rs等接口开展嵌入式构建和调试。 | MIT (own wrappers/instructions); hardware tools and SDKs retain vendor licenses | 12 | 仅索引 · 上游可访问 |
| [American-Embedded/kistack](https://github.com/American-Embedded/kistack) | 408 | 编写和审查KiCad原理图、PCB布局、符号、封装、精确BOM零件、制造导出与Gerber。 | MIT-style source grant; American Embedded logo reproduction reserved | 10 | 仅索引 · 上游可访问 |
| [agodianel/esp32-claude-workbench](https://github.com/agodianel/esp32-claude-workbench) | 79 | 审查ESP32架构、引脚及硬件限制，分析日志和崩溃转储，并规划针对目标板的固件测试。 | MIT (own workflows); ESP-IDF and other tools retain their licenses | 6 | 仅索引 · 上游可访问 |
| [shangliny10-lab/embedded-skills](https://github.com/shangliny10-lab/embedded-skills) | 28 | 使用协议、Linux、Zephyr与调试参考流程开发STM32、Arduino/ESP32及RTOS项目。 | MIT (own guides/examples); SDKs and libraries retain their licenses | 8 | 仅索引 · 上游可访问 |
| [buildpad-ai/skills](https://github.com/buildpad-ai/skills) | 0 | 准入：Buildpad source-of-truth skills bundled in project starters and installable into compatible coding agents. 已读取 README、许可证和代表 SKILL/清单，固定对象证据完整；仅建议索引元数据。 | MIT | 62 | 仅索引 · 上游可访问 |
| [buriedsignals/spotlight](https://github.com/buriedsignals/spotlight) | 0 | 准入：OSINT investigation orchestrator with structured research and verification skills. 已读取 README、许可证和代表 SKILL/清单，固定对象证据完整；仅建议索引元数据。 | MIT | 26 | 仅索引 · 上游可访问 |
| [escoffier-labs/skillet](https://github.com/escoffier-labs/skillet) | 4 | 固定快照含 README、许可证及带 name/description 的公开 SKILL.md，可进入元数据候选；未执行技能。 | MIT | 56 | 仅索引 · 上游可访问 |
| [ramp-public/skills](https://github.com/ramp-public/skills) | 0 | 准入：Ramp-maintained portable skills for cards, bill pay, procurement, travel, banking and accounting via Ramp tools/MCP/CLI. 已读取 README、许可证和代表 SKILL/清单，固定对象证据完整；仅建议索引元数据。 | MIT | 56 | 仅索引 · 上游可访问 |
| [algibbawi-m/trust-but-verify](https://github.com/algibbawi-m/trust-but-verify) | 1 | 四条可移植技能帮助非程序员明确修改范围、获取独立评审、审核应用并检查设计。 | MIT | 4 | 仅索引 · 上游可访问 |
| [cendysaputra/agentic-weave](https://github.com/cendysaputra/agentic-weave) | 0 | Agentic Weave npm 技能集，提供 UI、文档、发布、邮件及印尼语文案的具体质量检查和可执行门禁。 | MIT | 14 | 仅索引 · 上游可访问 |
| [DraconDev/pi-plugins](https://github.com/DraconDev/pi-plugins) | 1 | Pi 插件集合，公开分发 Chrome 扩展开发和本地搜索技能，并提供单独配置的 Agent 扩展。 | MIT | 2 | 仅索引 · 上游可访问 |
| [h0ffmann/skills](https://github.com/h0ffmann/skills) | 1 | 跨领域技能市场，覆盖科研引用、科学写作、图表、Nix 运维和 WaveWatch 开发，并约束上下文预算。 | MPL-2.0 AND MIT | 48 | 仅索引 · 上游可访问 |
| [Hambaobao/hambaobao-skills](https://github.com/Hambaobao/hambaobao-skills) | 2 | 跨客户端的 PR 写作、阿里云 CLI 技能，以及单独说明的 Raft 技能维护和 Codex 配置工作流。 | MIT | 4 | 仅索引 · 上游可访问 |
| [kinqsradio/orbyn-fullstack-skills](https://github.com/kinqsradio/orbyn-fullstack-skills) | 2 | 可移植全栈工程技能库，连接架构、API、迁移、界面、评审和交付流程。 | MIT | 36 | 仅索引 · 上游可访问 |
| [knowledgeislands/ki-agentic-harness](https://github.com/knowledgeislands/ki-agentic-harness) | 1 | Knowledge Islands 工作框架分发治理与流程技能，包含运行时绑定、参考资料和证据规则。 | MIT | 65 | 仅索引 · 上游可访问 |
| [lgtm-hq/ai-skills](https://github.com/lgtm-hq/ai-skills) | 1 | 规范工程技能库，以原生插件和网关分发评审、Git/PR、测试与交付工作流。 | MIT | 39 | 仅索引 · 上游可访问 |
| [mlund/claude-skills](https://github.com/mlund/claude-skills) | 0 | 科研与复古计算插件市场，以同一份源码分发 11 条写作、绘图、教学、Faunus 仿真和 6502/MEGA65 技能。 | MIT | 11 | 仅索引 · 上游可访问 |
| [MrBinnacle/skills](https://github.com/MrBinnacle/skills) | 1 | 有证据关联的工程技能卡，记录具体智能体失败模式，并明确效果验证的限制。 | MIT | 14 | 仅索引 · 上游可访问 |
| [neverbiasu/awesome-research-skills](https://github.com/neverbiasu/awesome-research-skills) | 10 | 科研技能目录，按学术工作流链接 151 个具体外部技能入口，并提供机器可读审核索引。 | CC0-1.0 | 0 | 仅索引 · 上游可访问 |
| [pdugan20/skills](https://github.com/pdugan20/skills) | 1 | 代码原生设计与工程技能，覆盖界面构思、设计系统对齐、视频分析、交付及技术文档。 | MIT | 18 | 仅索引 · 上游可访问 |
| [rogerbucks/skillknot](https://github.com/rogerbucks/skillknot) | 0 | 供应商中立的 Gauntlet 质量迭代和私密词扫描技能，按独立 Claude 插件分发。 | MIT | 2 | 仅索引 · 上游可访问 |
| [timmo001/skills](https://github.com/timmo001/skills) | 2 | 可移植编码助手技能库，覆盖工作流编写、调查、交付与特定工具操作。 | Apache-2.0 AND MIT | 56 | 仅索引 · 上游可访问 |
| [zhanglunet/livepowers](https://github.com/zhanglunet/livepowers) | 0 | Livepowers 业务智能体技能集，覆盖本体化规划、确定性能力复用、留证探索和独立交付门禁。 | MIT | 21 | 仅索引 · 上游可访问 |
| [BeenLi/arch-reading-skills](https://github.com/BeenLi/arch-reading-skills) | 0 | 连接论文、书籍、Zotero、Obsidian与硬件图示的计算机体系结构/LLM系统阅读流程。 | Apache-2.0 AND MIT | 10 | 仅索引 · 上游可访问 |
| [boluopai-net/Yinyang](https://github.com/boluopai-net/Yinyang) | 0 | 围绕个人模型与工作环境，分发研究、教学及宿主操作等独立技能包。 | LicenseRef-Yinyang-Personal-Internal-Use-1.0 AND MIT | 22 | 仅索引 · 上游可访问 |
| [bompus/house-rules](https://github.com/bompus/house-rules) | 2 | 通过组合式代理规则分发38个可选择的工程、研究、写作与评审技能包。 | MIT | 38 | 仅索引 · 上游可访问 |
| [booi-gg/skills](https://github.com/booi-gg/skills) | 0 | booi-gg 的工程技能集覆盖代码审查、React 分层、重构计划、产品需求、SaaS 判断与 GitHub 评论工作流。 | MIT | 19 | 仅索引 · 上游可访问 |
| [Ceratops-Code/Ceratops-AI-Agents-Kit](https://github.com/Ceratops-Code/Ceratops-AI-Agents-Kit) | 0 | 覆盖仓库治理、自动化、设计文档与模型费用分析的 Ceratops 生命周期技能集。 | MIT | 11 | 仅索引 · 上游可访问 |
| [devduck123/swe-os](https://github.com/devduck123/swe-os) | 0 | 配套学习指南、按工程关注点组织交付的七个软件工程工作流。 | CC-BY-4.0 | 7 | 仅索引 · 上游可访问 |
| [EJRyan89/coding-agent-skills](https://github.com/EJRyan89/coding-agent-skills) | 2 | 通过受控部署器与客户端适配分发工程审计、评审等技能。 | MIT | 13 | 仅索引 · 上游可访问 |
| [esmailhussien/terraproof](https://github.com/esmailhussien/terraproof) | 0 | 结合原生证据分级数据检查、路由与来源归属的GIS/遥感技能集合。 | MIT AND BSD-3-Clause AND LicenseRef-Apache-2.0-Variant | 24 | 仅索引 · 上游可访问 |
| [GWeale/knackset](https://github.com/GWeale/knackset) | 1 | 具有安装包与来源边界的原创研究、创作和实务方法集合。 | MIT | 25 | 仅索引 · 上游可访问 |
| [haidashu79-prog/haidashu-ai-system](https://github.com/haidashu79-prog/haidashu-ai-system) | 2 | 覆盖短视频出片、专家团和知识治理的中文一人公司技能集。 | CC-BY-NC-SA-4.0 | 5 | 仅索引 · 上游可访问 |
| [imagewize/mistral-toolbox](https://github.com/imagewize/mistral-toolbox) | 0 | 保留上游声明并适配 WordPress、前端、审查和运维技能的 Mistral Vibe 工具箱。 | MIT | 42 | 仅索引 · 上游可访问 |
| [JhonHawk/tricell-hive](https://github.com/JhonHawk/tricell-hive) | 0 | Tricell Hive 为原生助手分发研究、规划、实现、验证、交付、项目约定和显式工作区记忆等流程技能。 | MIT | 16 | 仅索引 · 上游可访问 |
| [junkim100/dotfiles](https://github.com/junkim100/dotfiles) | 1 | 跨编码助手共享安装的技能集，覆盖会议论文评审、论文学习笔记、测验、假设核查、PR 评审和测试审计。 | Apache-2.0 | 10 | 仅索引 · 上游可访问 |
| [JUST-Limbo/limbo-ai-toolkit](https://github.com/JUST-Limbo/limbo-ai-toolkit) | 0 | 可复用工程工具库，涵盖编程教学、色板审计、图片准备与项目流程。 | MIT | 7 | 仅索引 · 上游可访问 |
| [kfangw/research-ops](https://github.com/kfangw/research-ops) | 0 | 涵盖问题界定、文献、独立复核、写作和投稿的科研运营技能。 | MIT | 19 | 仅索引 · 上游可访问 |
| [kzxl/z-plugin](https://github.com/kzxl/z-plugin) | 4 | 面向 Antigravity/ZCode 的插件技能套件，覆盖情景记忆、上下文检查、代码复用、界面制作和工程流程。 | MIT | 9 entries (includes policy/router) | 仅索引 · 上游可访问 |
| [m1nga/skills](https://github.com/m1nga/skills) | 0 | 发布任务、产品设计、研究与个人工作流技能的源登记库。 | MIT | 17 | 仅索引 · 上游可访问 |
| [MakeItEzzz555/Gridline](https://github.com/MakeItEzzz555/Gridline) | 33 | 覆盖设计、图纸、BIM/CAD协调及可审计专业交付的AEC技能集合。 | MIT AND GPL-2.0-or-later | 29 | 仅索引 · 上游可访问 |
| [maycuatroi1/agent-skills](https://github.com/maycuatroi1/agent-skills) | 0 | 通过 evo-agents hub 分发图像与幻灯片生成、编码框架、任务录入、凭据工具和语音等技能的集合。 | MIT | 18 | 仅索引 · 上游可访问 |
| [momori777/Artemis](https://github.com/momori777/Artemis) | 426 | 面向本地 OpenClaw 角色系统的语音、图像、角色行为和记忆集成流程。 | Apache-2.0 | 11 | 仅索引 · 上游可访问 |
| [msoltanov/hackernews-agent-skills](https://github.com/msoltanov/hackernews-agent-skills) | 0 | 七项基于公开信息的HN研究技能，覆盖发现、核源和人工撰写讨论的审阅。 | MIT | 7 | 仅索引 · 上游可访问 |
| [NguyenHuy190303/EEP](https://github.com/NguyenHuy190303/EEP) | 2 | EEP 为 Claude Code 与 Codex 分发十一项工程技能，覆盖调查、技术决策、PR 审查、资料检索、展示、文档卡与工具链。 | MIT | 11 | 仅索引 · 上游可访问 |
| [nstarman/skills](https://github.com/nstarman/skills) | 1 | 提供MIT集群混合计算、Diataxis文档和可复现论文工作流，并登记外部托管技能。 | MIT | 6 | 仅索引 · 上游可访问 |
| [ontology-of-everything/concept-skills](https://github.com/ontology-of-everything/concept-skills) | 13 | 包含概念设计、数据语义、个人知识管理和学习四类双语技能，保留理论来源。 | Apache-2.0 | 4 | 仅索引 · 上游可访问 |
| [skillsbyaya/developers-skill-system](https://github.com/skillsbyaya/developers-skill-system) | 1 | 面向单一负责人产品与工程协作的集成技能，涵盖迭代澄清、研究、设计、质量保证和持久项目上下文。 | MIT | 24 | 仅索引 · 上游可访问 |
| [SOFTURE/SKILLS](https://github.com/SOFTURE/SKILLS) | 0 | 串联发现、计划、实现、审查、归档及工作树编排的 SOFTURE 规格驱动交付技能集。 | MIT | 17 | 仅索引 · 上游可访问 |
| [uchicago-dsi/ai-sci-skills](https://github.com/uchicago-dsi/ai-sci-skills) | 20 | 包含最小实验、Slurm诊断、研究笔记、证据质疑和协作等可跨项目复用的科研工作流。 | MIT | 24 | 仅索引 · 上游可访问 |
| [wippa-studios/wippaAGENT](https://github.com/wippa-studios/wippaAGENT) | 1 | 面向 OpenCode 专家代理的隐私、合规、领域任务、自动化和协作检索技能集。 | MIT | 7 | 仅索引 · 上游可访问 |
| [workbench-soft/agent-skills](https://github.com/workbench-soft/agent-skills) | 0 | 覆盖 PR 反馈、审计、发布、写作和获客的编码及上线技能集。 | MIT | 27 | 仅索引 · 上游可访问 |
| [zelvet-velvet/agent-worklog-vault](https://github.com/zelvet-velvet/agent-worklog-vault) | 0 | 向用户分发日志、笔记、周报及工程工作流技能的Obsidian工作库。 | MIT | 10 | 仅索引 · 上游可访问 |
| [aaronguostudio/aaron-skills](https://github.com/aaronguostudio/aaron-skills) | 0 | 智能体交付方法，覆盖需求成形、构建、核验、录制演示及制作可审阅交接和可粘贴更新。 | MIT | 7 | 仅索引 · 上游可访问 |
| [Amitro123/claudemod](https://github.com/Amitro123/claudemod) | 2 | Claude Code mod 市场，结合状态与记忆界面，以及随插件分发的规格、构建、审查和审批技能。 | MIT | 6 | 仅索引 · 上游可访问 |
| [artheras/skills](https://github.com/artheras/skills) | 3 | Aria Code 技能目录，覆盖时点一致的量化研究、模拟委托风控、应用设计、房地产和物流。 | Apache-2.0 | 25 | 仅索引 · 上游可访问 |
| [byheaven/byheaven-skills](https://github.com/byheaven/byheaven-skills) | 2 | 跨客户端插件，提供任务负责、软件交付、内容写作、设计、调试和新项目创建工作流。 | MIT | 10 | 仅索引 · 上游可访问 |
| [codemirket/harness](https://github.com/codemirket/harness) | 0 | Mirket 智能体环境，提供可独立导出的工程、设计、记忆和生产工作流技能目录。 | MIT | 61 | 仅索引 · 上游可访问 |
| [daveey/hermes-mods](https://github.com/daveey/hermes-mods) | 1 | Hermes CLI、gateway 与 Desktop 插件及24个技能，覆盖 macOS、运维、生产力与开发。 | MIT | 24 | 仅索引 · 上游可访问 |
| [dceoy/pr-loop](https://github.com/dceoy/pr-loop) | 0 | 可组合的 GitHub 交付技能，覆盖 Issue 到 PR、固定提交审查、反馈分类和迭代闭环。 | AGPL-3.0-only | 4 | 仅索引 · 上游可访问 |
| [develeep/dev-gongbang](https://github.com/develeep/dev-gongbang) | 1 | 韩语 Claude Code 插件集，覆盖提示词设计、需求整理、文档、代码规范和任务交接，稳定版与开发版均有明确安装入口。 | MIT | 10 | 仅索引 · 上游可访问 |
| [egohygiene/aether](https://github.com/egohygiene/aether) | 0 | 第一方智能体技能正本库，提供确定性 schema、目录和产物生成工具。 | MIT | 36 | 仅索引 · 上游可访问 |
| [EvanMooreBI/agent-skills](https://github.com/EvanMooreBI/agent-skills) | 0 | 插件技能，覆盖智能体编排、持久计划文件和桌面战棋场景及地图准备。 | MIT | 4 | 仅索引 · 上游可访问 |
| [fahad-6sensehq/cursor-skills](https://github.com/fahad-6sensehq/cursor-skills) | 0 | Cursor 工程插件，提供 Jira 拆解、拉取请求创建、分级代码审查和系统设计技能。 | MIT | 4 | 仅索引 · 上游可访问 |
| [gmh5225/awesome-game-security](https://github.com/gmh5225/awesome-game-security) | 3,689 | 游戏安全资源库，提供平台边界、服务端与供应链安全及证据研究等公开主题技能。 | MIT | 12 | 仅索引 · 上游可访问 |
| [greenblacked/AI](https://github.com/greenblacked/AI) | 0 | 按 29 个插件发布的多领域代理流程集，覆盖开发、业务、研究和日常工作。 | MIT | 521 | 仅索引 · 上游可访问 |
| [Haruki1090/plumb](https://github.com/Haruki1090/plumb) | 0 | 以 Claude 为主的工程框架，提供任务、审查、决策、环境和验证技能，并附 Codex 适配。 | MIT | 11 | 仅索引 · 上游可访问 |
| [higherorderfunctor/nix-agentic-tools](https://github.com/higherorderfunctor/nix-agentic-tools) | 2 | 为多个编码宿主提供声明式技能分发，以及原子 Git 提交栈、测试、提交和协作沟通等七个入库工作流。 | Unlicense | 7 | 仅索引 · 上游可访问 |
| [jemings/skill](https://github.com/jemings/skill) | 0 | 八个可独立安装的 Claude 插件覆盖代理文档治理、委派、更新、PR 处理及技能优化。 | Apache-2.0 | 8 | 仅索引 · 上游可访问 |
| [JinukMoon/agent-skills](https://github.com/JinukMoon/agent-skills) | 4 | 科研与日常生活技能集，覆盖论文审阅、科学图形、演示文稿转换、二维码、转写和首尔大学工作流。 | MIT | 12 | 仅索引 · 上游可访问 |
| [Knapp-Kevin/skillz](https://github.com/Knapp-Kevin/skillz) | 2 | 带能力、来源与许可记录的被动技能库，区分本地任务技能和外部参考证据。 | MIT | 44 | 仅索引 · 上游可访问 |
| [knowttl/bstack](https://github.com/knowttl/bstack) | 0 | 17个可安装技能建立项目词汇、架构、计划、验证及带文件引用的解释。 | MIT | 17 | 仅索引 · 上游可访问 |
| [lightrivers/agent-orchestration](https://github.com/lightrivers/agent-orchestration) | 0 | 两个公开 Claude 技能与轻量 runner 定义主子会话分工、任务书、风险级别及交接。 | MIT | 2 | 仅索引 · 上游可访问 |
| [LorenzoBela/ultimate-workflows](https://github.com/LorenzoBela/ultimate-workflows) | 0 | 跨代理宿主的工程流程包，由统一源文件和清单生成 Codex 与 Claude SKILL 分发。 | MIT | 38 | 仅索引 · 上游可访问 |
| [MicrotronX/mxLore-skills](https://github.com/MicrotronX/mxLore-skills) | 4 | mxLore 工作流将规划、规格、ADR、代码审阅和会话知识连接到自托管 MCP/MariaDB 知识服务。 | BUSL-1.1 (declared; source-specific terms) | 13 | 仅索引 · 上游可访问 |
| [MikeMoore1337/ai-development-toolkit](https://github.com/MikeMoore1337/ai-development-toolkit) | 1 | 便携工程工具集，提供核心及扩展技能，覆盖交付、前后端、QA、运维和证据管理。 | MIT | 82 | 仅索引 · 上游可访问 |
| [MTGVim/tiger-kit](https://github.com/MTGVim/tiger-kit) | 1 | 跨 harness 韩国语套件覆盖开发、审阅、验证和写作，显式声明共享依赖闭包。 | MIT | 40 | 仅索引 · 上游可访问 |
| [nayanraj210401/flow-stack](https://github.com/nayanraj210401/flow-stack) | 1 | Claude Code 工作流插件，覆盖完成条件、证据交付、任务委派、预算和简洁的变更说明。 | MIT | 43 | 仅索引 · 上游可访问 |
| [nirecom/agents](https://github.com/nirecom/agents) | 3 | Nirecode 跨平台工程技能与 hooks 包含 Windows 原生安装及 AWS 只读盘点。 | MIT | 54 | 仅索引 · 上游可访问 |
| [o-m-a-r-k/agentic-workflow](https://github.com/o-m-a-r-k/agentic-workflow) | 0 | 供 Claude Code 与 Codex 使用的纯文本交付插件，提供项目接入、任务交付、测试和设计方法。 | MIT | 4 | 仅索引 · 上游可访问 |
| [oomol-lab/skills](https://github.com/oomol-lab/skills) | 2 | OOMOL app-skill 目录通过实时 schema 发现和服务器保存的账号凭证驱动服务连接器。 | MIT | 1704 | 仅索引 · 上游可访问 |
| [PramodDutta/qaskills](https://github.com/PramodDutta/qaskills) | 244 | QA 技能目录、CLI 与 MCP 服务，提供 seed-skills 中的测试工作流程。 | MIT | 440 | 仅索引 · 上游可访问 |
| [Pulsar-Programmer/pulsar-skills](https://github.com/Pulsar-Programmer/pulsar-skills) | 0 | 跨编码 agent 的可复用视觉功能审计、UI 复用、选择及创作技能。 | MIT | 6 | 仅索引 · 上游可访问 |
| [revenantworks/claude-skills](https://github.com/revenantworks/claude-skills) | 2 | Claude 技能市场，六个独立工作流包覆盖智能体基础、游戏开发、本地运维、写作、信任和生活任务。 | Apache-2.0 | 30 | 仅索引 · 上游可访问 |
| [shalintripathi/saas-marketing-agents](https://github.com/shalintripathi/saas-marketing-agents) | 30 | 十九个营销技能入口，组织客户项目、内容、产品营销、分析和客户运营等专门指导。 | MIT | 18 tasks + 1 router | 仅索引 · 上游可访问 |
| [shoji9x9/skills](https://github.com/shoji9x9/skills) | 0 | 多智能体工作流技能库，涵盖 Issue、实现、PR 跟进、发布、等价替换、架构图和写作。 | MIT | 22 | 仅索引 · 上游可访问 |
| [smileynet/grey-matter](https://github.com/smileynet/grey-matter) | 0 | 面向工程、游戏开发和工作表达的改编技能库，提供跨客户端部署器与导航入口。 | MIT AND Apache-2.0 | 47 | 仅索引 · 上游可访问 |
| [stancsz/northstar](https://github.com/stancsz/northstar) | 3 | 委派工作套件组合授权契约、顾问讨论、独立 QA、完成复核及可选持续测试工具。 | MIT | 7 | 仅索引 · 上游可访问 |
| [tammai/sdlc](https://github.com/tammai/sdlc) | 1 | SDLC 插件用规范源工作流及改写的项目宪章指导协调意图、构建、审阅和发布。 | MIT AND Apache-2.0 | 10 | 仅索引 · 上游可访问 |
| [Tcuzzo/backs-aios-skills](https://github.com/Tcuzzo/backs-aios-skills) | 2 | BACKS AIOS 可移植源套件规定有界循环、验证、操作者意图及代理工作流契约。 | MIT | 59 | 仅索引 · 上游可访问 |
| [theholocron/holocron](https://github.com/theholocron/holocron) | 1 | Holocron monorepo 通过共享注册表分发19个 ADR、规格、实现、验证及安全审阅工作流。 | MIT | 19 | 仅索引 · 上游可访问 |
| [Vumb-VibeCoder/hook-everything](https://github.com/Vumb-VibeCoder/hook-everything) | 2 | 文案与 UX 技能库，覆盖受众校准、营销与产品吸引点、信任、创意和反套话审查。 | MIT | 12 | 仅索引 · 上游可访问 |
| [yamat47/github-toolkit](https://github.com/yamat47/github-toolkit) | 0 | 可通过 gh 安装的工程技能与 GitHub Actions 工具集，附上游引入许可说明。 | MIT AND Apache-2.0 AND LicenseRef-Databricks | 32 | 仅索引 · 上游可访问 |
| [zululima/dotclaude](https://github.com/zululima/dotclaude) | 3 | 公开的 Claude Code 配置，包含可安装的提交说明、拉取请求和 Slack 草稿工作流。 | CC-BY-SA-4.0 AND AGPL-3.0-or-later | 3 | 仅索引 · 上游可访问 |
| [Abdullah1x2x/batbout](https://github.com/Abdullah1x2x/batbout) | 0 | 多语言教学技能，通过逐步交接、诚实点评和双语术语回顾辅助学习。 | Apache-2.0 | 2 teaching tasks + 1 conductor | 仅索引 · 上游可访问 |
| [alncat/opus-et-agent](https://github.com/alncat/opus-et-agent) | 1 | 冷冻电子断层技能套件，覆盖带门禁的处理、结果分析、可视化和只读运行状态。 | MIT; Apache-2.0 (opus-et-warp) | 3 tool workflows + 1 conductor + 1 status | 仅索引 · 上游可访问 |
| [ATR-Lab/agentic-robotics-workshop](https://github.com/ATR-Lab/agentic-robotics-workshop) | 0 | 机器人教学工作坊技能，覆盖环境定界、PR 解释、合成激光雷达回放和有限仿真。 | CC-BY-4.0 (skills/docs); MIT (code) | 4 | 仅索引 · 上游可访问 |
| [chrislacey89/skills](https://github.com/chrislacey89/skills) | 4 | 可组合的功能交付技能包，涵盖需求塑形、研究、实现、审查及持久项目知识。 | MIT | 35 installable entries | 仅索引 · 上游可访问 |
| [christofferbergj/agent-skills](https://github.com/christofferbergj/agent-skills) | 1 | Pstack 个人智能体技能结合软件规划、实现、审查、沟通、会话控制及工程原则。 | MIT | 106 catalog task/guidance entries | 仅索引 · 上游可访问 |
| [Ekos-Labs/skills](https://github.com/Ekos-Labs/skills) | 4 | Ekos 营销技能集合覆盖产品上下文、需求研究、内容、创意素材及外联工作流，并以 AI-CMO 路由选择任务。 | MIT | 31 workflows + 1 router | 仅索引 · 上游可访问 |
| [ethanlewisbaird/skills](https://github.com/ethanlewisbaird/skills) | 0 | 生物信息教学、持久 Slurm 分析会话及 Seurat 质控聚类技能，明确学习和科学证据边界。 | MIT | 3 | 仅索引 · 上游可访问 |
| [f2calv/.github](https://github.com/f2calv/.github) | 0 | 共享 Copilot 指令与任务技能通过工作区、固定 Spec Kit 扩展和版本化 Agent Plugin 包分发。 | MIT | 59 packaged workflow entries | 仅索引 · 上游可访问 |
| [gruia-app/skills](https://github.com/gruia-app/skills) | 0 | 西班牙语编程智能体工具包，包含并行协作、委派、缺陷诊断、交接、代码审查及共享智能体服务器流程。 | MIT | 6 | 仅索引 · 上游可访问 |
| [IgorACNC/skill-lib](https://github.com/IgorACNC/skill-lib) | 0 | 三条编排技能，用于配置多 CLI 智能体阵容、启动终端工作者并设置成员模型和思考强度。 | MIT | 3 | 仅索引 · 上游可访问 |
| [iuliandita/skills](https://github.com/iuliandita/skills) | 11 | 基础设施、安全与软件工程技能集，提供按智能体安装、明确任务边界及迁移通知。 | MIT | 40 | 仅索引 · 上游可访问 |
| [jeremylongworth-source/AgentAgriculture](https://github.com/jeremylongworth-source/AgentAgriculture) | 1 | 面向加拿大农业记录的便携技能，覆盖对账、作物畜牧观察、工作规划和本地顾问交接。 | MIT | 17 | 仅索引 · 上游可访问 |
| [Jeroen-G/skills](https://github.com/Jeroen-G/skills) | 1 | 精选智能体技能，覆盖领域建模、重构规划、Jira/Confluence 与 GitLab 操作、任务拆解及智能体文档。 | MIT | 13 | 仅索引 · 上游可访问 |
| [lawzava/megapowers](https://github.com/lawzava/megapowers) | 8 | Megapowers 编程智能体插件提供研究、规划、调试、测试优先实现及经验证交付的任务指南。 | MIT | 15 | 仅索引 · 上游可访问 |
| [lijinbio/aiscientist-skills](https://github.com/lijinbio/aiscientist-skills) | 0 | 科研分析技能注册表，覆盖 CRISPR 单细胞扰动、单细胞、文献恢复和变异分析。 | MIT | 18 | 仅索引 · 上游可访问 |
| [Mattie/mattie_skills](https://github.com/Mattie/mattie_skills) | 1 | 智能体技能与角色包，覆盖清晰写作、目标核对、项目流程、审查及上下文恢复。 | MIT | 22 catalog entries | 仅索引 · 上游可访问 |
| [mronkko/claude-academic-research](https://github.com/mronkko/claude-academic-research) | 29 | 科研插件，覆盖来源支撑引用、Zotero、系统综述、稿件修订和期刊编辑支持。 | MIT | 15 procedure/rulebook/helper entries | 仅索引 · 上游可访问 |
| [nanbada/muse-creative-skills](https://github.com/nanbada/muse-creative-skills) | 1 | Muse 创意集合分发图像/视频制作、虚拟角色账号和生产力工作流，配套韩国语语境参考。 | MIT | 36 mixed workflow entries | 仅索引 · 上游可访问 |
| [Node804/Agent804](https://github.com/Node804/Agent804) | 0 | Agent804 harness 套件公开十四个入口，覆盖接入、评估、规格、审阅、上下文、agent 工具运营及维护。 | MIT | 13 procedures + 1 routing guide | 仅索引 · 上游可访问 |
| [onetest-ai/applied_skills](https://github.com/onetest-ai/applied_skills) | 1 | 四组插件用于构建带引用的本地知识库、查询协作写作及基于会议追踪项目工作。 | MIT | 26 workflow/control entries | 仅索引 · 上游可访问 |
| [oumarkme/research_agents](https://github.com/oumarkme/research_agents) | 0 | 生物信息、遗传与育种实验室插件，提供研究设计、分析溯源、解释和科研沟通方法。 | MIT | 25 entries including routing/rules/update | 仅索引 · 上游可访问 |
| [pqowp90/zerodoc-skills](https://github.com/pqowp90/zerodoc-skills) | 0 | zerodocDesk 插件技能，提供 Windows 截图、UI 自动化、输入、视觉验证及分层 Markdown 知识维护。 | MIT | 8 | 仅索引 · 上游可访问 |
| [Suge8/friedbun](https://github.com/Suge8/friedbun) | 13 | FriedBun 智能体配置分发中文技能，覆盖 macOS 操作、工程、创作、浏览器任务及实现流程。 | MIT | 29 task/guidance entries | 仅索引 · 上游可访问 |
| [tonylofgren/aurora-smart-home](https://github.com/tonylofgren/aurora-smart-home) | 109 | 智能家居技能，覆盖 Home Assistant、ESPHome、Node-RED、面板、集成与外部 API，并由 Aurora 编排。 | MIT | 6 plugin tasks + 1 source coordinator | 仅索引 · 上游可访问 |
| [tyler-figureground/Atlas](https://github.com/tyler-figureground/Atlas) | 0 | 建筑工作室插件，覆盖纽约尽调、场地与分区、规范研究、材料规格、演示和项目档案。 | MIT | 45 tasks + 1 router + 1 help menu | 仅索引 · 上游可访问 |
| [vickydotbat/vicky-skills](https://github.com/vickydotbat/vicky-skills) | 0 | 编程智能体插件套件，涵盖经批准的样例、实现、审查、交接、研究、写作及交互产物。 | MIT | 48 installable entries | 仅索引 · 上游可访问 |
| [vllnt/skills](https://github.com/vllnt/skills) | 2 | Vstack 可移植工作流覆盖项目设置、事项交付、改进、解释及轻量会话原则。 | MIT | 26 workflows + 3 principles | 仅索引 · 上游可访问 |
| [xshi19/xshi-skills](https://github.com/xshi19/xshi-skills) | 0 | 面向 Cursor、Codex 和 Claude Code 的数学写作、技术决策与数值计算设计和复核技能。 | MIT | 12 | 仅索引 · 上游可访问 |
| [yasyf/cc-skills](https://github.com/yasyf/cc-skills) | 2 | Claude Code 插件市场，覆盖写作检查、仓库设置、CLI 演示、图片生成、审查及长任务流程。 | MIT | 23 installable entries | 仅索引 · 上游可访问 |
| [0xdonniechu/BYFA-skills](https://github.com/0xdonniechu/BYFA-skills) | 0 | Agent工作流集合，覆盖证据型市场研究、产品拆解、软件交付、团队协调、密钥与运维维护。 | MIT | 12 workflow/control entries | 仅索引 · 上游可访问 |
| [antick/skills](https://github.com/antick/skills) | 0 | 跨编码Agent的工程技能集合，覆盖审查、实现、安全/数据库/无障碍审计、CI、发布、文档和工作站维护。 | MIT | 24 workflow/guidance entries + 1 router | 仅索引 · 上游可访问 |
| [biliboss/skills](https://github.com/biliboss/skills) | 1 | 葡萄牙语Claude插件集合，涵盖Wiki与技能维护、任务协调、审查、成本、会话及个人运维工具。 | MIT | 22 workflow/control entries | 仅索引 · 上游可访问 |
| [blauwtje/exo](https://github.com/blauwtje/exo) | 1 | Exo工程工作流，覆盖规格、实现、分支门禁、交付、调试、重构、文档及会话接续。 | MIT | 20 workflow/control entries | 仅索引 · 上游可访问 |
| [buddypia/agent-skills](https://github.com/buddypia/agent-skills) | 1 | 八个可复用技能，结合跨厂商模型评审、反思、Agent循环与配置审计，以及离线HTML和规格预览。 | MIT | 8 workflow/guidance entries | 仅索引 · 上游可访问 |
| [cpalaka/agent-skills](https://github.com/cpalaka/agent-skills) | 0 | 手写编码Agent技能，涵盖简报驱动的里程碑开发、宿主失效经验、领域建模、Godot架构审查和受控技能更新。 | MIT | 5 authored workflow/guidance entries (scoped) | 仅索引 · 上游可访问 |
| [dlebech/skills](https://github.com/dlebech/skills) | 1 | 可共享的演示视频与PR工作流，并提供Herdr终端及应用中的队长、编排器协调变体。 | CC0-1.0 | 7 installable entries (3 tasks + 4 orchestration variants) | 仅索引 · 上游可访问 |
| [DongJinNam/dev-team-skills](https://github.com/DongJinNam/dev-team-skills) | 0 | 工程团队工作流套件，提供协作编排、头脑风暴、验证框架、角色化审查及英韩写作指导。 | MIT | 8 workflow/guidance entries | 仅索引 · 上游可访问 |
| [jiahao-shao1/sjh-skills](https://github.com/jiahao-shao1/sjh-skills) | 43 | 科研工作流集合，覆盖论文分析、BibTeX获取、实验注册、会话交接、GPU集群和文档知识运维。 | MIT | 16 research/coordination entries | 仅索引 · 上游可访问 |
| [memoryprismv1/cognitive-interface-ai-skills](https://github.com/memoryprismv1/cognitive-interface-ai-skills) | 0 | 八个认知界面与证据完整性指导技能，覆盖解释、协作、审查、备选方案和任务交付，并明确临时性状态边界。 | CC-BY-NC-4.0 | 8 cognitive/workflow guidance entries | 仅索引 · 上游可访问 |
| [miyabi-satoh/yorozuya](https://github.com/miyabi-satoh/yorozuya) | 0 | 日语Claude工作流技能，涵盖会话重启、用量节奏、重任务控制、磁盘清理、机器配置和可视比较决策。 | MIT | 6 operations/decision guides | 仅索引 · 上游可访问 |
| [mogudesu/antigravity-suite](https://github.com/mogudesu/antigravity-suite) | 0 | Antigravity插件套件，包含浏览器桥接/录放、Windows原生电脑控制、界面定制和分层本地记忆技能。 | MIT | 9 integration/operations guides | 仅索引 · 上游可访问 |
| [nshopik/dream-team](https://github.com/nshopik/dream-team) | 2 | 从工单到发布的工程插件，涵盖规格、里程碑、限定提交、独立审查、摩擦记录和故障实验计划审阅。 | MIT | 13 workflow/control entries | 仅索引 · 上游可访问 |
| [olivergg/savoir-faire](https://github.com/olivergg/savoir-faire) | 0 | 可公开安装的会话回顾、审阅、研究、基准和报告技能集合，也包含输出风格与token使用偏好。 | Apache-2.0 | 15 workflow/preference entries | 仅索引 · 上游可访问 |
| [phamtrungdungdhsp/groundwork](https://github.com/phamtrungdungdhsp/groundwork) | 0 | 小型工程工作流套件，串联需求发现、计划、测试计划与测试优先实现，并提供范围内纠错和角色测试。 | MIT | 6 workflow entries + 1 entry router | 仅索引 · 上游可访问 |
| [SipengXie2024/superpower-writing](https://github.com/SipengXie2024/superpower-writing) | 2 | 自包含学术写作插件，提供选题、主张、证据化起草、引文检查、绘图、回复审稿和论文状态归档等领域工作流。 | MIT | 20 manuscript workflow/control entries | 仅索引 · 上游可访问 |
| [srfinch17/peckworks-skills-laboratory](https://github.com/srfinch17/peckworks-skills-laboratory) | 0 | 公开Agent技能工坊，组合解释与课程迭代、审查纪律、CADQuery配方和操作保护流程，并保留实用记录来源。 | MIT | 20 workflow/guidance entries | 仅索引 · 上游可访问 |
| [Vaikri-costume/skills](https://github.com/Vaikri-costume/skills) | 0 | 写作、知识图谱及技能构建工作流，包含创建/排查/发布工具链和重证据的文稿审阅。 | MIT AND Apache-2.0 | 11 workflow/meta-tool entries | 仅索引 · 上游可访问 |
| [wheakerd/axiom](https://github.com/wheakerd/axiom) | 4 | Axiom编码Agent工作流，覆盖意图澄清、规划、委派、插件架构、可逆变更、完成验证及可追踪提交。 | MIT | 13 workflow/guidance routes + 1 bootstrap router | 仅索引 · 上游可访问 |
| [YasuakiOmokawa/skills](https://github.com/YasuakiOmokawa/skills) | 0 | 可独立安装的日语工程技能，覆盖审查修复、概念验证/原型、设计文档、建模、Figma/UI核验及计划执行。 | MIT | 14 | 仅索引 · 上游可访问 |
| [zyx1121/plugin](https://github.com/zyx1121/plugin) | 0 | 个人风格Claude插件集合，提供学术写作、项目文档、开发审查、幻灯片及媒体提示词工作流，并附本地MCP工具箱。 | MIT | 12 workflow/guidance entries | 仅索引 · 上游可访问 |
| [akshay-diwadkar/first-four-hours](https://github.com/akshay-diwadkar/first-four-hours) | 0 | 公开工程与学习技能套件，覆盖基于证据的诊断、规划、审阅、实施及原创考试练习。 | MIT | 14 workflow/setup entries + 1 router | 仅索引 · 上游可访问 |
| [AN0099/toothpaste-kit](https://github.com/AN0099/toothpaste-kit) | 1 | 前期Agent工作库，结合常驻指导、显式调用的审阅和日志流程以及跨平台接力协议。 | Apache-2.0 | 18 guidance/procedure/control entries | 仅索引 · 上游可访问 |
| [baodhg/FLOW](https://github.com/baodhg/FLOW) | 2 | 越南语编码工作流套件与CLI，覆盖探索、规划、实施、验证及仓库本地上下文学习。 | MIT | 13 workflow/setup entries + 1 orientation router | 仅索引 · 上游可访问 |
| [betsyhcamp/agent-skills](https://github.com/betsyhcamp/agent-skills) | 0 | 两项手动调用的工程指导技能，分别整理新会话交接材料与PR说明，通过本地技能目录链接分发。 | MIT | 2 handoff/PR-note guides | 仅索引 · 上游可访问 |
| [finolabs/finolabs-vibecode](https://github.com/finolabs/finolabs-vibecode) | 4 | 公开工程实践插件，提供任务路由、验证、独立建议、交接及可配置的设置和会话流程。 | MIT | 20 workflow/setup/control entries | 仅索引 · 上游可访问 |
| [helikos-labs/prompts](https://github.com/helikos-labs/prompts) | 0 | 面向小型应用工作流与QGIS图层发现的公开提示/技能集合，提供可安装技能ZIP并区分内容与代码许可。 | CC-BY-4.0 (content/skills); MIT (code/docs) | 7 workflow/guidance entries | 仅索引 · 上游可访问 |
| [khadinakbarlabs/citebase](https://github.com/khadinakbarlabs/citebase) | 0 | 公开SEO/GEO插件，提供品牌可见性测量、研究、内容规划与需授权的外联工作流。 | MIT | 10 workflows + 1 start router | 仅索引 · 上游可访问 |
| [kltng/humanities-skills](https://github.com/kltng/humanities-skills) | 9 | 人文研究技能市场，覆盖东亚传记与历史地理、历法、图书馆目录、学术元数据和研究评估工作流。 | MIT | 30 research/interface packages | 仅索引 · 上游可访问 |
| [sepsarip/agent-skills](https://github.com/sepsarip/agent-skills) | 0 | 六项规范工作流，覆盖源码业务流程报告、许可审阅、网页演示、用户手册、会议行动计划及路演材料。 | MIT | 6 canonical workflow paths (README lists 4) | 仅索引 · 上游可访问 |
| [Simon-Lind-glitch/ai-skills](https://github.com/Simon-Lind-glitch/ai-skills) | 0 | Claude工程插件，本批仅索引八项自有工作流与设置指导；捆绑的上游模块及尚不明确的授权范围单独保留。 | MIT (authored subset); upstream terms excluded | 8 authored guides (scoped) | 仅索引 · 上游可访问 |
| [This-HW/hiway-kit](https://github.com/This-HW/hiway-kit) | 3 | 公开工程Agent工具包，通过Claude主插件和部分替代平台提供规划、审阅、测试、调试及元工具工作流。 | MIT | 17 workflow/meta-tool entries | 仅索引 · 上游可访问 |
| [timothymeyers/discovery-tools](https://github.com/timothymeyers/discovery-tools) | 1 | 面向Microsoft Discovery的公开技能目录，覆盖科学数据来源、数据库访问、文献论文工作流及科研平台设置与观测。 | MIT | 17 research/platform/pointer entries | 仅索引 · 上游可访问 |
| [yyShine760/engineering-agent-skills](https://github.com/yyShine760/engineering-agent-skills) | 0 | 四项可移植工程Agent工作流，覆盖精简项目入门、定向知识维护、任务委派提示及内容探查。 | MIT | 4 canonical workflows | 仅索引 · 上游可访问 |
| [aoirint/skills](https://github.com/aoirint/skills) | 0 | 以 APM 打包和安装的三十三项规范技能，覆盖开发质量、依赖、云与密钥工具、日英写作和 Unity/游戏分析。 | MIT | 33 canonical APM skills | 仅索引 · 上游可访问 |
| [Art4/continuous-refactoring](https://github.com/Art4/continuous-refactoring) | 1 | 以工单和合并请求承载状态的三项持续重构、单轮执行与例行整理技能，支持通用/PHP/Twig 工具包。 | MIT | 3 | 仅索引 · 上游可访问 |
| [bitwise-media-group/skills](https://github.com/bitwise-media-group/skills) | 3 | 面向 Go、Python、Terraform、GitHub Actions 和研发流程的五组插件市场，多客户端共享原生技能正文。 | MIT | 23 | 仅索引 · 上游可访问 |
| [Dhananjay-JSR/skills](https://github.com/Dhananjay-JSR/skills) | 0 | 工程决策掌握、设计系统制定及基于仓库事实编写 README 的三项工作流。 | MIT | 3 | 仅索引 · 上游可访问 |
| [joeblackwaslike/agent-skills](https://github.com/joeblackwaslike/agent-skills) | 2 | 面向多种 Agent 客户端的技能插件，本轮仅准入已审的指令文件构建工作流，覆盖作用域、上下文与跨工具布局。 | MIT | 1 scoped instruction-builder workflow | 仅索引 · 上游可访问 |
| [jordimarsal/harness](https://github.com/jordimarsal/harness) | 1 | 面向编程代理的规格开发、派工、对抗审查、架构建议和人主导任务协议，附独立表达风格与 Wekan 流程。 | MIT | 7 canonical entries (6 workflows + 1 style) | 仅索引 · 上游可访问 |
| [Kanorin-chan/research-anything](https://github.com/Kanorin-chan/research-anything) | 0 | 十一个可组合科研与工程技能，覆盖领域建模、项目讨论、流程映射、调试及证据导向审查。 | MIT | 11 | 仅索引 · 上游可访问 |
| [kidow/skills](https://github.com/kidow/skills) | 2 | 公开分发的十八项技能，覆盖开源检索、Next.js 规格、创作、视觉协作和学习工作流。 | MIT | 18 | 仅索引 · 上游可访问 |
| [kiitdev/kiit-flow](https://github.com/kiitdev/kiit-flow) | 0 | 按 Fast、Flow、Focus 三种模式把工单推进到设计、实现、审核与验证的十一项命令技能，以 Markdown 保存交接状态。 | Apache-2.0 | 11 command skills | 仅索引 · 上游可访问 |
| [KILN-skills/kiln](https://github.com/KILN-skills/kiln) | 0 | 十八项工程与网站工作流，覆盖项目理解、动效、视觉验收、无障碍、性能、测试及发布。 | MIT | 18 | 仅索引 · 上游可访问 |
| [libedi/my-skills](https://github.com/libedi/my-skills) | 0 | 两项可复用研究与规格前讨论技能，附 Codex/Claude/Kiro 适配和按受管路径安装逻辑。 | MIT | 2 | 仅索引 · 上游可访问 |
| [liuhongjian0316/aopc-ai-tool](https://github.com/liuhongjian0316/aopc-ai-tool) | 0 | AOPC/ZCode 插件市场；本轮核实其中四项抖音运营技能的公开分发，覆盖数据复盘、排期、回复与内容编排。 | MIT | 4 scoped Douyin skills in 9-plugin marketplace | 仅索引 · 上游可访问 |
| [lwlee2608/agent-skills](https://github.com/lwlee2608/agent-skills) | 1 | 可复用的开发、审阅、交接和沟通工作流，含 ASCII 图对齐检查指南。 | MIT | 22 public entries | 仅索引 · 上游可访问 |
| [mattbutlerengineering/skills](https://github.com/mattbutlerengineering/skills) | 1 | 从想法到发布的 Claude/Grok/Pi 工作流集合，用项目产物串联规划、开发、审查、发布与维护，并提供路由和可视化工具。 | MIT | 36 typed entries | 仅索引 · 上游可访问 |
| [tomozard/agent-skills](https://github.com/tomozard/agent-skills) | 0 | 面向 Blender 平面图建模与全栈设计模式的两个可独立使用工作流；Herdr 团队项的外部 harness 依赖未闭合。 | MIT | 2 scoped workflows | 仅索引 · 上游可访问 |
| [tonylxm/skills](https://github.com/tonylxm/skills) | 0 | 个性化项目规划、交付与技能维护工作流，保留上游改编署名。 | MIT AND Apache-2.0 | 25 public entries | 仅索引 · 上游可访问 |
| [zydo/skills](https://github.com/zydo/skills) | 1 | 两项 Python/TypeScript 运行时 API 帮助与会话定时提醒技能，分别支持行为注记和各系统调度器。 | MIT | 2 | 仅索引 · 上游可访问 |
| [adeerkhan/vitruvius](https://github.com/adeerkhan/vitruvius) | 10 | 按工程学科提供证据来源、共享验证和提案流程的研究技能集，明确限定为研究用途。 | MIT | 27 public entries, including routes | 仅索引 · 上游可访问 |
| [ainiaa/skills-project-docs](https://github.com/ainiaa/skills-project-docs) | 4 | 面向项目入门、API、需求、图解和交付证据的文档技能集，另有统一路由入口。 | Apache-2.0 | 5 task skills + 1 router | 仅索引 · 上游可访问 |
| [chanmuzi/git-claw](https://github.com/chanmuzi/git-claw) | 7 | 涵盖提交、PR、Issue、审查回复、交接和可视化解释的 Git 与 GitHub 技能集，遵循项目语言约定。 | MIT | 10 | 仅索引 · 上游可访问 |
| [IO42630/skills](https://github.com/IO42630/skills) | 0 | 提供 Markdown 更新、逐问澄清、代码配方与会话检查点等可安装技能。 | Beerware | 7 | 仅索引 · 上游可访问 |
| [ji-hun-git/how-to-use-ai](https://github.com/ji-hun-git/how-to-use-ai) | 0 | 关联研究来源的任务澄清、需求覆盖、有据作答、独立审阅与辅导工作流。 | MIT | 10 | 仅索引 · 上游可访问 |
| [lamngockhuong/aiteamkit](https://github.com/lamngockhuong/aiteamkit) | 12 | 以产物负责人、审批人、项目内覆盖配置和可追溯交接为基础的团队交付技能集。 | MIT | 25 core + 2 optional companion entries | 仅索引 · 上游可访问 |
| [Melvynx/ai-maxxing-skills](https://github.com/Melvynx/ai-maxxing-skills) | 35 | 覆盖环境、托管、接入、支付、安全及可选项目记忆的个人 SaaS 开发与运营技能集。 | MIT | 35 primary + 6 optional brain entries | 仅索引 · 上游可访问 |
| [saksham-shr/athene](https://github.com/saksham-shr/athene) | 0 | 覆盖产品发现、开发、发布、仓库接管、续接、代码健康和按需 PR 审查的工程技能集。 | MIT | 7 | 仅索引 · 上游可访问 |
| [shkodnik1917/claude-brainlab](https://github.com/shkodnik1917/claude-brainlab) | 35 | 科研实验室 Claude 工具包，覆盖论文摄取、实验记录、科学审阅与共享知识流程。 | MIT (original instructions; bundled third-party components separately licensed) | 67 | 仅索引 · 上游可访问 |
| [ThomasMichon/copilot-extensions](https://github.com/ThomasMichon/copilot-extensions) | 4 | 分发可组合的 Copilot CLI 插件技能，覆盖工作树、会话协作、远程执行环境及 harness 操作。 | MIT | 90 | 仅索引 · 上游可访问 |
| [Traction-AI-Labs/skills](https://github.com/Traction-AI-Labs/skills) | 1 | 八项插件工作流，覆盖代码与文档审阅、角色体验测试、决策与阅读页面、通话准备、写作及任务深化。 | MIT | 8 public workflow skills | 仅索引 · 上游可访问 |
| [xuyewild/multi-ai-skills](https://github.com/xuyewild/multi-ai-skills) | 0 | 以文件交接和项目记忆为核心的多代理工作流，附有界审阅及付费动作台账指引。 | MIT | 2 task workflows; language copies excluded | 仅索引 · 上游可访问 |
| [ystory/pstack](https://github.com/ystory/pstack) | 0 | 把 pstack 工程流程适配到 Codex 与 Claude Code 的非官方项目，保留上游来源并提供工作器选择。 | MIT AND Apache-2.0 | 61 consumer instruction entries, 2 host variants | 仅索引 · 上游可访问 |
| [AtlasScope/agent-kit](https://github.com/AtlasScope/agent-kit) | 1 | 分发设计、工程、体验架构与协作风格四套工作流，并提供显式任务路由。 | Mixed: MIT (originals/scoped imports); CC-BY-4.0 (color-expert) | 59 task entries + 2 routers | 仅索引 · 上游可访问 |
| [bostonaholic/skills](https://github.com/bostonaholic/skills) | 2 | 涵盖工程评审、调试、文档和个人效率的智能体工作流技能集。 | MIT | 59 public skills; 1 repository-maintenance entry excluded | 仅索引 · 上游可访问 |
| [drsamonline/skills](https://github.com/drsamonline/skills) | 1 | 混合来源技能知识库，结合项目实践方法、带许可导入和主题合并包，并提供机器可读来源。 | Mixed: PolyForm-Noncommercial-1.0.0 / per-skill terms | 1558 top-level entries incl. 19 index packs; 83 nested source copies excluded | 仅索引 · 上游可访问 |
| [gusdecool/ai-skill](https://github.com/gusdecool/ai-skill) | 0 | 提供看板工单规格、无人值守工作交接、提供商额度分配与分支级 MySQL 工作流。 | MIT | 4 | 仅索引 · 上游可访问 |
| [Lusona/ai-skills](https://github.com/Lusona/ai-skills) | 3 | 覆盖产品界定、架构、实现、调查、评审和有限批次协调的工程工作流技能集。 | MIT | 14 | 仅索引 · 上游可访问 |
| [Miaoge-Ge/agent-skills](https://github.com/Miaoge-Ge/agent-skills) | 7 | 提供 C/C++ 规范、Git 工作流与 Windows 安装包处理三个技能，另列第三方精选目录。 | MIT | 3 native task skills | 仅索引 · 上游可访问 |
| [Morrison-Lab/ai-config](https://github.com/Morrison-Lab/ai-config) | 4 | 跨宿主代理配置库，涵盖 R、Quarto、写作与工程流程，计数排除别名与生成包装。 | MIT | 151 | 仅索引 · 上游可访问 |
| [Sapar-hub/sapar-skills](https://github.com/Sapar-hub/sapar-skills) | 0 | 涵盖 Moodle、求职和 Telegram 桥接的技能集，结合持久浏览器、定制申请及明确提交确认。 | MIT | 6 skills across 3 plugins | 仅索引 · 上游可访问 |
| [scottcrosby-securebine/doctrine-skills](https://github.com/scottcrosby-securebine/doctrine-skills) | 0 | 面向 Claude Code 和 Codex 的工作流技能集，以记录式证据、独立评审及显式门禁和循环状态组织审计和交付。 | MIT | 14 entries including 1 coordinating hub | 仅索引 · 上游可访问 |
| [siege-analytics/claude-configs-public](https://github.com/siege-analytics/claude-configs-public) | 1 | 可复用的 Claude/Craft 工程技能集合，含地理空间方法与发布流程。 | MIT | 70 | 仅索引 · 上游可访问 |
| [silkyland/deep-plan](https://github.com/silkyland/deep-plan) | 0 | 以证据为基础的规划和知识摄取技能，将已核实决策整理到项目规范、架构和路线图。 | MIT | 2 | 仅索引 · 上游可访问 |
| [XGENT-ai/skills](https://github.com/XGENT-ai/skills) | 1 | 分发中文工程、设计、产品及智能体工作流技能，并另行打包 Phoenix 工具。 | MIT (default original skills) AND AGPL-3.0-only (software-copyright-docs); Phoenix distributions retain separate notices | 67 | 仅索引 · 上游可访问 |
| [aglowinthefield/clearstack](https://github.com/aglowinthefield/clearstack) | 2 | 提供 CI 观察、发布证据、记忆审阅、沟通与测试审计等编码代理规程。 | MIT | 8 | 仅索引 · 上游可访问 |
| [AmirinNS/coding-agent-skills](https://github.com/AmirinNS/coding-agent-skills) | 0 | 涵盖脚手架、计划、缺陷修复、审阅、文档与网络研究，并提供多工具委派入口的编程技能集合。 | MIT | 25 | 仅索引 · 上游可访问 |
| [bitranox/bitranox-skills](https://github.com/bitranox/bitranox-skills) | 1 | 包含工程工作流、工具参考和记忆整理自动化的插件技能集合。 | MIT | 87 | 仅索引 · 上游可访问 |
| [Broville/skills](https://github.com/Broville/skills) | 0 | 整理工程、创作、教育与生产力任务包，提供分类及单项插件分发。 | MIT AND Apache-2.0 AND CC-BY-SA-4.0 | 135 | 仅索引 · 上游可访问 |
| [change-fabric/change-fabric](https://github.com/change-fabric/change-fabric) | 0 | 打包发布审计、PR 审阅、设计与创作命令，并附自动应用的工程规程。 | MIT | 63 | 仅索引 · 上游可访问 |
| [dpkingii/dpk-skills](https://github.com/dpkingii/dpk-skills) | 0 | 求职申请记录、需求访谈与面向读者的技术解释工作流。 | MIT | 3 workflows | 仅索引 · 上游可访问 |
| [evenweiss/ai-skills](https://github.com/evenweiss/ai-skills) | 0 | 公开分发的开发与 Git 工作流，区分命令、技能及身份路由入口。 | MIT | 1 command + 3 workflows + 1 role router | 仅索引 · 上游可访问 |
| [GarphenGate/moltline-oss](https://github.com/GarphenGate/moltline-oss) | 0 | 包含 138 个代理入口技能的目录，覆盖教育、公益运营、创作及日常业务任务。 | LicenseRef-Moltline-Free-Skills-v1 | 138 | 仅索引 · 上游可访问 |
| [Harish-here/maddog](https://github.com/Harish-here/maddog) | 3 | 提供顾问式任务委派、从需求到 PR 的产品流程及写作与会话记忆规程。 | MIT | 7 | 仅索引 · 上游可访问 |
| [Hive-Academy/PtahCode](https://github.com/Hive-Academy/PtahCode) | 34 | Ptah Angular 插件中的组件、动画和三维场景指南。 | MIT | 3 scoped Angular guides | 仅索引 · 上游可访问 |
| [jmagly/aiwg](https://github.com/jmagly/aiwg) | 229 | 限定审阅的 Civic Action 插件提供公共记录规划、会议核对、资源索引与基于证据的发布检查。 | MIT | 8 | 仅索引 · 上游可访问 |
| [narayana006/agent-skills-collection](https://github.com/narayana006/agent-skills-collection) | 0 | 涵盖发布、依赖迁移、安全审阅、SEO 与技能编写的工具无关工作流集合。 | MIT | 5 | 仅索引 · 上游可访问 |
| [nasimubd/skills](https://github.com/nasimubd/skills) | 0 | 分发自动化脚手架、状态栏、本地代理操作、Teams 草稿和 Typeless 归档流程插件。 | MIT | 13 | 仅索引 · 上游可访问 |
| [Rodert/awesome-skill](https://github.com/Rodert/awesome-skill) | 1 | 用于发现可复用编程代理技能仓库的自动维护多语言目录。 | Apache-2.0 | 0 | 仅索引 · 上游可访问 |
| [swarm-routing/skills](https://github.com/swarm-routing/skills) | 1 | 为 swarm-routing 项目打包基于脚本的协议研究、文档、仓库初始化及 PR 审阅规程。 | MIT OR GPL-2.0-only | 6 | 仅索引 · 上游可访问 |
| [SWEStash/swe-workflow-skills](https://github.com/SWEStash/swe-workflow-skills) | 1 | 按岗位分发的软件工程技能库，覆盖计划、实现、无障碍、测试、安全、交付和团队流程。 | MIT | 67 | 仅索引 · 上游可访问 |
| [VdustR/skills](https://github.com/VdustR/skills) | 1 | 覆盖开发、审阅、Git、浏览器会话和项目操作的可复用智能体工作流。 | MIT | 30 | 仅索引 · 上游可访问 |
| [alxn0/toolshed](https://github.com/alxn0/toolshed) | 0 | 小型插件市场，提供会话交接、收件处理、工作模式及 Python/Go 约定指南。 | MIT | 8 public guide files across 3 plugins | 仅索引 · 上游可访问 |
| [anoscranel/agent-skills-subskills](https://github.com/anoscranel/agent-skills-subskills) | 0 | 以路由索引搭配自包含子流程的公开技能集合，覆盖工程、写作及专业工作流。 | MIT | 210 routing indexes + 1,415 leaf-procedure files (inventory) | 仅索引 · 上游可访问 |
| [CaelanDrayer/cAgents](https://github.com/CaelanDrayer/cAgents) | 6 | cAgents 分发四份编排斜杠工作流，用于协调专门智能体角色、hooks、状态和审阅循环。 | MIT | 4 public orchestration workflows | 仅索引 · 上游可访问 |
| [charlesroper/skills](https://github.com/charlesroper/skills) | 0 | 小型公开写作与工作流集合，包含编辑风格、项目叙事及提交信息指南。 | MIT | 7 public writing/workflow guides (inventory) | 仅索引 · 上游可访问 |
| [DgxSparkLabs/professionals](https://github.com/DgxSparkLabs/professionals) | 0 | 由十份专门角色工作流和一个核心派发入口组成的插件市场，另有角色编写模板。 | MIT | 10 specialist workflows + 1 dispatcher; 1 template excluded | 仅索引 · 上游可访问 |
| [gcalacoci/second-brain-starter-kit](https://github.com/gcalacoci/second-brain-starter-kit) | 1 | 经设置过程渲染的本地知识库技能库，覆盖导入、查询、维护、会话记录和规划。 | MIT | 8 setup-rendered consumer workflow guides | 仅索引 · 上游可访问 |
| [geronco/commandvault-library](https://github.com/geronco/commandvault-library) | 1 | 分域许可的指令目录，提供十份任务指南、一个插件查询路由，并以链接列出第三方条目。 | CC-BY-4.0 AND MIT | 10 task guides + 1 plugin lookup router | 仅索引 · 上游可访问 |
| [iscvlab/xboost](https://github.com/iscvlab/xboost) | 0 | 可组合的智能体工作流套件，包含上下文诊断、规划、学习和发布指南及 Python 辅助程序。 | MIT | 15 public workflow/router guides | 仅索引 · 上游可访问 |
| [jcl2018/agent-workflow-template](https://github.com/jcl2018/agent-workflow-template) | 0 | 提供后台交付、设置、监控、回归、文档、发布及健康检查七类可安装工作流指南。 | MIT | 7 public workflow/orchestration guides | 仅索引 · 上游可访问 |
| [leadsets/leadsets-skills](https://github.com/leadsets/leadsets-skills) | 0 | Leadsets 的账号研究、线索查找、补充信息及 CRM 交接工作流集合。 | MIT | 50 public workflow guides; 1 template excluded | 仅索引 · 上游可访问 |
| [leejungmin91/engineering-workflow](https://github.com/leejungmin91/engineering-workflow) | 1 | 面向依赖规划、验证循环及 Git 发布门禁的一份工程工作流技能，附多客户端插件入口。 | MIT | 1 public workflow guide | 仅索引 · 上游可访问 |
| [linggan121/visual-fidelity](https://github.com/linggan121/visual-fidelity) | 0 | 以像素、几何及差异归因为证据进行前端视觉还原的技能，明确区分未验证状态。 | MIT | 1 public visual-validation workflow | 仅索引 · 上游可访问 |
| [mturac/local-advisor-suite](https://github.com/mturac/local-advisor-suite) | 0 | 局部目录 Local Advisor Suite 提供十八份可移植咨询工作流和离线工作台，与外围 Web 控制台分开标注。 | Apache-2.0 | 18 suite workflow/router guides | 仅索引 · 上游可访问 |
| [stounio/assisted-pr-review-skill](https://github.com/stounio/assisted-pr-review-skill) | 0 | 一份由人工主导的 PR 审阅技能，依据分支差异与代码证据逐题回答审阅者。 | Apache-2.0 | 1 public review workflow | 仅索引 · 上游可访问 |
| [tsukumogami/shirabe](https://github.com/tsukumogami/shirabe) | 0 | 结构化规划与交付插件，以父子工作流、验证门和会话状态组织需求、设计及发布。 | Apache-2.0 | 22 public workflow/router guides; 2 fixture guides excluded | 仅索引 · 上游可访问 |
| [vtmocanu/skills](https://github.com/vtmocanu/skills) | 3 | 面向 PRD 生命周期、智能体协作和会话运维的公开技能集合，已将旧 cmux 指南单列弃用目录。 | MIT | 24 current guides; 8 retired guides excluded | 仅索引 · 上游可访问 |
| [yacb2/aidex](https://github.com/yacb2/aidex) | 2 | 以单一 Claude 插件组织技能和项目上下文，覆盖需求记录、规划、审计，并提供被动规范中枢。 | MIT | 20 workflow/router guides + 1 passive canon hub | 仅索引 · 上游可访问 |
| [yumingtao/agent-skills](https://github.com/yumingtao/agent-skills) | 0 | 提供技术图表、需求澄清、发现项反证和工作流技能设计四类公开流程，并附 DSH 镜像分发包。 | MIT | 4 canonical workflows; 4 packaging mirrors excluded | 仅索引 · 上游可访问 |
| [behm/claude-marketplace](https://github.com/behm/claude-marketplace) | 0 | 小型 Claude 插件市场，提供仓库入门、插件脚手架、测试及自动门禁。 | MIT | 3 guide files across a4-plugin marketplace | 仅索引 · 上游可访问 |
| [chatmaxima-com/chatmaxima-skills](https://github.com/chatmaxima-com/chatmaxima-skills) | 0 | ChatMaxima 客户工作区指南，涵盖机器人设计、收件箱分诊及消息 API 模板。 | MIT | 9 public guides including setup and ground-rules router | 仅索引 · 上游可访问 |
| [double6-ai/double6-skills](https://github.com/double6-ai/double6-skills) | 40 | 中文任务技能集合，本条限定其 MIT 范围的研究、本地工作台及离线脱敏流程。 | MIT | 3 MIT-scoped workflows; 2 other top-level workflows +1 vendor entry excluded | 仅索引 · 上游可访问 |
| [gdcrosbie/agent-skills](https://github.com/gdcrosbie/agent-skills) | 0 | 包含随包参考和逐技能许可文件的四份可移植网站与写作指南。 | MIT | 4 public workflow/router guides | 仅索引 · 上游可访问 |
| [hxxnn/codemap](https://github.com/hxxnn/codemap) | 1 | 代码库映射插件，用证据链接组织架构、依赖及入门图文。 | MIT | 8 public mapping/presentation guides | 仅索引 · 上游可访问 |
| [KerryHuang/plugharbor](https://github.com/KerryHuang/plugharbor) | 0 | 由十一插件组成的市场，在多个智能体宿主间分发工程、生命周期、研究及工作区流程。 | MIT | 75 plugin guide paths; 4 maintainer guides excluded | 仅索引 · 上游可访问 |
| [MyDear1ove/reflection-log](https://github.com/MyDear1ove/reflection-log) | 0 | 反思日志工作流，将用户纠正整理成可检索规则，并明确晋升、重写和退役状态。 | MIT | 1 public reflection workflow | 仅索引 · 上游可访问 |
| [nainishshafi/developer-productivity-skills](https://github.com/nainishshafi/developer-productivity-skills) | 1 | 混合语言指南、任务路由、记忆工具和可选 MCP 辅助程序的开发工作流集合。 | MIT | 36 public workflow/role/utility entries (inventory) | 仅索引 · 上游可访问 |
| [NJ-Burrito/NJ-Kit](https://github.com/NJ-Burrito/NJ-Kit) | 1 | 阿英双语工作方法工具包，包含原生插件目录、随包指南及明确的图表工作流。 | MIT | 29 plugin guide paths +21 kit guide paths; overlapping PDF task distinguished | 仅索引 · 上游可访问 |
| [po4yka/rust-skills](https://github.com/po4yka/rust-skills) | 7 | 按主题包分发的 Rust 参考技能集合，覆盖语言、构建、测试、并发、生产及 FFI。 | BSD-3-Clause | 50 public reference guides in7 bundles (inventory) | 仅索引 · 上游可访问 |
| [Simon-GitHub-Code/ratchet](https://github.com/Simon-GitHub-Code/ratchet) | 0 | 为仓库引入规划、路由、采纳和防护流程的插件，分发七份混合工作流指南。 | MIT | 7 public workflow/router guides | 仅索引 · 上游可访问 |
| [steves460ng/clarity-toolkit-claude](https://github.com/steves460ng/clarity-toolkit-claude) | 1 | 提供需求访谈、问卷、独立成文和交接四类会话工作流。 | MIT | 4 public conversation workflows | 仅索引 · 上游可访问 |
| [tutict/LoopPilot](https://github.com/tutict/LoopPilot) | 0 | 复用宿主任务状态、证据循环及授权停止边界的无独立运行时执行控制协议。 | MIT | 1 public protocol +1 managed alias | 仅索引 · 上游可访问 |
| [vikneshchandrasekaran21/vibe-check](https://github.com/vikneshchandrasekaran21/vibe-check) | 0 | 面向 AI 构建应用的上线前审计与修复流程，要求证据状态并在修复前取得授权。 | MIT | 1 canonical workflow; generated text/zip views excluded | 仅索引 · 上游可访问 |
| [whichguy/skill-craft](https://github.com/whichguy/skill-craft) | 1 | 宿主中立的技能源仓库，提供实体插件视图及脚本支持的审阅评测工作流。 | MIT | 26 canonical guides; 26 plugin views +13 test entries excluded | 仅索引 · 上游可访问 |
| [whimzyLive/nightshift-ai](https://github.com/whimzyLive/nightshift-ai) | 3 | 协调工单、规格、实现、审阅及文档流程的 SDLC 插件市场。 | MIT | 11 scoped SDLC plugin guide paths;25 other paths excluded | 仅索引 · 上游可访问 |
| [ams-builds/responsible-agent-kit](https://github.com/ams-builds/responsible-agent-kit) | 0 | 九项消费者技能的治理套件，涵盖代理权限、事故响应和环境足迹，并逐套保留许可与署名。 | MIT AND Apache-2.0 AND CC-BY-4.0 AND CC-BY-SA-4.0 | 9 bundled consumer skills | 仅索引 · 上游可访问 |
| [bilus/skills](https://github.com/bilus/skills) | 0 | 八个可移植工程技能，覆盖分阶段交付、Haskell 架构、测试与本地任务跟踪。 | MIT | 8 | 仅索引 · 上游可访问 |
| [cardene777/agent-shuriken](https://github.com/cardene777/agent-shuriken) | 0 | 十三个跨智能体插件，处理账户清理、仓库盘点、文档、图表及开发杂务。 | MIT | 13 | 仅索引 · 上游可访问 |
| [galaykos/cc-marketplace](https://github.com/galaykos/cc-marketplace) | 1 | 模块化 Claude Code 市场，覆盖工程、设计、游戏工作流及受控插件更新。 | MIT AND Apache-2.0 AND MPL-2.0 AND ISC | 132 | 仅索引 · 上游可访问 |
| [kevinlin/skills](https://github.com/kevinlin/skills) | 5 | 十个软件交付技能，覆盖规格、需求缺口、审查、会议纪要与智能体使用分析。 | MIT | 10 | 仅索引 · 上游可访问 |
| [LawrenceHua/skills-log](https://github.com/LawrenceHua/skills-log) | 0 | 工程与智能体运营方法集合，覆盖证据门槛、变更审查和可复用交付流程。 | MIT | 146 | 仅索引 · 上游可访问 |
| [quark-sri/qestack](https://github.com/quark-sri/qestack) | 1 | 质量工程插件，结合 QA 技能库与独立审查的测试质量门控流程。 | Apache-2.0 | 47 | 仅索引 · 上游可访问 |
| [treflebonbon/skills](https://github.com/treflebonbon/skills) | 0 | 十二个跨客户端开发技能，涵盖函数式错误组合、模型审查及受保护的工作树清理。 | MIT | 12 | 仅索引 · 上游可访问 |
| [yuvrajangadsingh/brand-skills](https://github.com/yuvrajangadsingh/brand-skills) | 1 | 基于公开网站设计令牌快照的社区品牌设计技能包。 | Apache-2.0 | 5 | 仅索引 · 上游可访问 |
| [dvdsosa/scientific-writing-skills](https://github.com/dvdsosa/scientific-writing-skills) | 38 | 覆盖文风、IMRaD、写作过程、出版、申请和科普的六项科研写作技能。 | MIT | 6 | 仅索引 · 上游可访问 |
| [HiteSit/real-scientist-skills](https://github.com/HiteSit/real-scientist-skills) | 35 | 包含逐次实验探针、共享文献笔记与可复现实验台账的六项原创科研技能。 | MIT | 6 original science skills | 仅索引 · 上游可访问 |
| [jonfunk21/co-scientist](https://github.com/jonfunk21/co-scientist) | 4 | 提供证据台账、推理链、统计核查和可复现数据包的科研协作技能。 | MIT | 9 research entrypoints (8 workflows + 1 coordinator); 1 maintenance command excluded | 仅索引 · 上游可访问 |
| [matthewzammit/skills](https://github.com/matthewzammit/skills) | 4 | 面向产品团队的七项工作流，覆盖 Figma 同步、产品质量、开发审查与进度汇报。 | MIT | 7 public task skills | 仅索引 · 上游可访问 |
| [newfie-stack/survey-cad-skills](https://github.com/newfie-stack/survey-cad-skills) | 0 | 包含测量证据、地籍推理和CAD重建流程，并说明专业复核边界。 | MIT | 18 | 仅索引 · 上游可访问 |
| [Researchzy/Researchzy-academic-skills](https://github.com/Researchzy/Researchzy-academic-skills) | 0 | 包含需账号的文献工具，以及本机论文、语言和证据工作流的学术技能集。 | Apache-2.0 AND MIT | 25 task skills + 1 router | 仅索引 · 上游可访问 |
| [ssrjkk/agent-skills](https://github.com/ssrjkk/agent-skills) | 2 | 附 Python 检索、验证和目录 SDK 的英俄双语多领域 Agent Skills 集合。 | MIT | 120 English SKILL.md paths; 1 representative fully read; Russian parallel files not additional skills | 仅索引 · 上游可访问 |
| [SunflowersLwtech/sunkit](https://github.com/SunflowersLwtech/sunkit) | 15 | 集合设计、研究、技能流程和文档交付工具的 Claude Code 插件市场。 | Apache-2.0 | 44 raw SKILL.md files; 1 public representative reviewed; marketplace also links external plugins | 仅索引 · 上游可访问 |
| [Ayan-Jain-737/install-anything-skill](https://github.com/Ayan-Jain-737/install-anything-skill) | 1 | 发现、检查和安装 GitHub 技能或工具的公开路由技能及 Node CLI 包。 | MIT | 4 packaged SKILL.md entries including acronym/full-name aliases; 1 complete body reviewed | 仅索引 · 上游可访问 |
| [bradheitmann/model-tier-drop](https://github.com/bradheitmann/model-tier-drop) | 0 | 以证据记录和质量门槛进行分层模型路由的通用技能，支持本地 CLI 与托管 MCP。 | Apache-2.0 | 1 public skill; complete body and all 6 packaged references reviewed | 仅索引 · 上游可访问 |
| [diaryofamademan/skills](https://github.com/diaryofamademan/skills) | 3 | 重视证据的创业与商业手册，覆盖融资、决策、传播与仅起草的外联。 | MIT | 8 public playbook skills | 仅索引 · 上游可访问 |
| [Getty/skills](https://github.com/Getty/skills) | 4 | 跨项目技能库，涵盖 AI 工程、标准、智能体工具和系统运维，通过 skilletor 与插件分发。 | Artistic-2.0 | 115 public source skill entrypoints, including routing and house-convention skills; leaf-only total not asserted | 仅索引 · 上游可访问 |
| [jjfroehlich/agent-handbook-for-life-science-research](https://github.com/jjfroehlich/agent-handbook-for-life-science-research) | 3 | 包含本地手册参考包的实验性生命科学职业实践技能集。 | MIT | 10 task skills + 1 manual reference package | 仅索引 · 上游可访问 |
| [mtfuller/the-one-skill](https://github.com/mtfuller/the-one-skill) | 0 | 用于发现、配置和演化宿主指令包的控制面技能，附 Python 技能检查器。 | MIT | 1 public canonical control-plane skill; 8 raw SKILL.md paths include evaluation fixtures | 仅索引 · 上游可访问 |
| [mujakayadan/cursor-ops-plugins](https://github.com/mujakayadan/cursor-ops-plugins) | 0 | 面向运维、评审、研究与创作工作流并集成供应商 MCP 的 Cursor 插件市场套件。 | MIT | 20 marketplace plugins containing 34 public SKILL.md entries; 1 complete representative reviewed | 仅索引 · 上游可访问 |
| [nixwai/gu-mcp](https://github.com/nixwai/gu-mcp) | 0 | 通过 GitHub 和说明式 MCP 列举、读取、安装服务分发的六项开发工作流技能。 | MIT | 6 public skills; 1 representative body reviewed | 仅索引 · 上游可访问 |
| [nutdnuy/404-data-science-not-found](https://github.com/nutdnuy/404-data-science-not-found) | 0 | 强调防止数据泄漏、可追溯清洗和有证据报告的可组合数据科学技能。 | MIT | 11 task skills + 1 pipeline coordinator | 仅索引 · 上游可访问 |
| [peterbamuhigire/business-plan-skills](https://github.com/peterbamuhigire/business-plan-skills) | 4 | 东非商业计划技能集合，覆盖项目编排、计划章节、财务、营销及国家语境。 | MIT | 137 public source skills including orchestrators and 3 country overlays | 仅索引 · 上游可访问 |
| [peterbamuhigire/social-media-skills](https://github.com/peterbamuhigire/social-media-skills) | 2 | 东非营销与广告技能，覆盖简报、策略、文案、媒介计划、衡量和代理机构运营。 | MIT | 112 active public source skills; 83 retired alias routes excluded | 仅索引 · 上游可访问 |
| [photostructure/coding-skills](https://github.com/photostructure/coding-skills) | 5 | 跨智能体插件，覆盖有证据的规划、审查、Git 整理、安全、C++ 与 Rust 工作流。 | MIT AND CC-BY-SA-4.0 AND CC-BY-4.0 | 17 public source skills across 4 plugins | 仅索引 · 上游可访问 |
| [rafaelherik/agent-marketplace](https://github.com/rafaelherik/agent-marketplace) | 0 | 提供依赖版本文档核验和可复用 Terraform 模块流程的版本化开发技能注册表。 | MIT | 2 public skills; 1 representative plus required reference reviewed | 仅索引 · 上游可访问 |
| [samuhs/mad-science](https://github.com/samuhs/mad-science) | 3 | 包含实验契约、复核关口与导航目录的假设驱动笔记本科研技能。 | MIT | 12 scientific/task utilities + 1 router; notification excluded | 仅索引 · 上游可访问 |
| [sreedhararolla/enterprise-data-science-skill](https://github.com/sreedhararolla/enterprise-data-science-skill) | 0 | 覆盖分析、受约束优化和假设驱动指标调查的三项企业数据科学技能。 | MIT | 3 standalone skills | 仅索引 · 上游可访问 |
| [akontadakis/paper-skills](https://github.com/akontadakis/paper-skills) | 0 | 覆盖研究设计、保全证据的论文写作及审稿回复的论文生命周期技能。 | MIT | 3 | 仅索引 · 上游可访问 |
| [EduardMock/research-skills](https://github.com/EduardMock/research-skills) | 0 | 科学计算与分子工作流技能，包含化学指令及一个随附 TikZ 技能入口。 | MIT | 27 repository entries + 1 vendored OpenTikZ entry | 仅索引 · 上游可访问 |
| [Goodsmileduck/claude-registry](https://github.com/Goodsmileduck/claude-registry) | 1 | 分发 DevOps、云平台、绘图、项目技能安装和凭据处理技能包的 Claude Code 市场。 | MIT | 24 local skills in 10 local plugins; 2 upstream plugin references separate | 仅索引 · 上游可访问 |
| [HolobiomicsLab/asb-skills-agentic-ai](https://github.com/HolobiomicsLab/asb-skills-agentic-ai) | 0 | 带文献溯源、离线检索与组合工作流的科学智能体技能集合。 | CC-BY-4.0 AND Apache-2.0 | 668 leaves + 2 composites; 2 routers excluded | 仅索引 · 上游可访问 |
| [lukapiskorec/craftbot](https://github.com/lukapiskorec/craftbot) | 180 | 用可执行 Blender CAD 开展建筑设计及复用施工建模工作流的智能体工具箱。 | MIT | 12 task skills + 1 experiment orchestrator; 4 host wrappers excluded | 仅索引 · 上游可访问 |
| [patkusch/askwell](https://github.com/patkusch/askwell) | 0 | 业务分析技能，覆盖需求访谈、文档、建模、优先级、决策与验收，并配有 Python 检查器。 | MIT | 32 task skills + 1 start router + 1 domain-reference entrypoint | 仅索引 · 上游可访问 |
| [PeterWar/Agentic-Eclipse-Library](https://github.com/PeterWar/Agentic-Eclipse-Library) | 4 | 提供本地 AEL 日食照片处理工作流并保留独立研究档案的技能库。 | MIT | 7 research-source entries + 7 guided tasks in 14 client views; no cross-layer unique total | 仅索引 · 上游可访问 |
| [RolnickLab/lab-starter-skills](https://github.com/RolnickLab/lab-starter-skills) | 0 | 面向实验室的地理分析、机器学习、规划与代码审阅技能包。 | MIT | 6 | 仅索引 · 上游可访问 |
| [stefanoskarakasis/Product-Marketing-Skills](https://github.com/stefanoskarakasis/Product-Marketing-Skills) | 16 | 产品营销技能市场，涵盖定位、竞争情报、GTM、销售研究、增长与执行。 | MIT | 44 business tasks + 1 context foundation + 1 orchestrator + 4 public meta skills | 仅索引 · 上游可访问 |
| [CCBG-Lab/VirtualLab_CC](https://github.com/CCBG-Lab/VirtualLab_CC) | 5 | 通过人工关卡管理科研、文献、集群与论文流程的虚拟计算化学实验室技能库。 | MIT | 22 task skills + 1 router + 2 schemas | 仅索引 · 上游可访问 |
| [CodySwannGT/lisa](https://github.com/CodySwannGT/lisa) | 6 | 研究、规划、实施和验证治理技能源码，以及面向多客户端的生成插件分发。 | MIT | 268 authored source packages; client views excluded | 仅索引 · 上游可访问 |
| [d4mp3/geostack](https://github.com/d4mp3/geostack) | 0 | 包含 PostGIS、QGIS、网页地图与平台开发技能的 GIS 工程插件。 | MIT | 18 task skills + 1 router | 仅索引 · 上游可访问 |
| [damianvtran/local-operator](https://github.com/damianvtran/local-operator) | 229 | Local Operator 技能消费端，随包分发十四项内建技能并支持根目录优先级和延迟加载。 | MIT | 14 | 仅索引 · 上游可访问 |
| [edtechdev/aied](https://github.com/edtechdev/aied) | 11 | 用于文献摄取、证据核查、编辑与发布的可迁移科研知识库工作流技能集合。 | CC0-1.0 AND MIT | 88 research workflows + 1 pipeline guide | 仅索引 · 上游可访问 |
| [fworks-tech/agenthood](https://github.com/fworks-tech/agenthood) | 2 | 便携工程团队与工具技能集合，附可选 TypeScript 运行时及 CLI 安装器。 | MIT | 43 | 仅索引 · 上游可访问 |
| [liuhlab/liulab-skills](https://github.com/liuhlab/liulab-skills) | 1 | 结合实验室 HPC、容器、Jupyter、科研与科学写作流程的刘课题组技能市场。 | MIT | 38 distributed entries | 仅索引 · 上游可访问 |
| [marlonbaltodano11/apocryphon-registry](https://github.com/marlonbaltodano11/apocryphon-registry) | 0 | 面向 Apocryphon 的西语技能注册表，提供平面标识、领域包及生成元数据。 | MIT | 42 reusable packages; 1 catalog-maintenance package excluded | 仅索引 · 上游可访问 |
| [mcox3406/claude-comp-chem-skills](https://github.com/mcox3406/claude-comp-chem-skills) | 2 | 覆盖分子工具库、模拟及 MIT Engaging HPC 工作流的计算化学技能集合。 | MIT | 10 | 仅索引 · 上游可访问 |
| [musicalbee/design-ontology](https://github.com/musicalbee/design-ontology) | 0 | 由结构化数据编译的设计、建筑、摄影、电影及绘画风格智能体指令。 | CC-BY-4.0 | 222 generated public style entries; not 222 independently authored workflows | 仅索引 · 上游可访问 |
| [nipreps/skills-comm](https://github.com/nipreps/skills-comm) | 16 | 覆盖 DataLad、nipoppy、脑提取、功能连接、配准与任务监控的社区神经影像技能库。 | Apache-2.0 | 30 active skills | 仅索引 · 上游可访问 |
| [t968rs/operator-straps](https://github.com/t968rs/operator-straps) | 0 | Claude Code 工作流市场，包含审阅/提交技能、压缩书签及可选 ArcGIS 帮助工具。 | MIT | 36 distributed plugin skill packages | 仅索引 · 上游可访问 |
| [TeFuirnever/azhou-ai-hub](https://github.com/TeFuirnever/azhou-ai-hub) | 3 | 模型中立的技能中心，提供证据驱动创作、文档流程及明确的托管安装边界。 | MIT | 16 canonical root skill packages | 仅索引 · 上游可访问 |
| [wxxb789/hoa](https://github.com/wxxb789/hoa) | 3 | 跨运行时代理工作技能，区分入口、控制器和内部机制，提供修订契约与明确安装链。 | MIT | 45 distributed packages; mixed entry/controller/mechanism | 仅索引 · 上游可访问 |
| [ahmadibrahim4geo/GIS-Development-Skills](https://github.com/ahmadibrahim4geo/GIS-Development-Skills) | 6 | 覆盖 QGIS/ArcGIS、地理应用、数据流水线与证据交付的 GIS 工程技能套件。 | MIT | 35 source entry points; mixed GIS and orchestration/quality roles | 仅索引 · 上游可访问 |
| [cybercoretech/cybercore-agent-skills](https://github.com/cybercoretech/cybercore-agent-skills) | 2 | 将统一工程技能投影到多种智能体，并提供可选 Omarchy 技能包。 | MIT | 46 canonical packages:42 default +4 optional | 仅索引 · 上游可访问 |
| [doyled-it/doyled-it-skills](https://github.com/doyled-it/doyled-it-skills) | 0 | 在 AGPL 加 Commons Clause 条款下分发开发、写作、制造与桌游组合插件。 | LicenseRef-AGPL-3.0-only-with-Commons-Clause-1.0 | 21 distributed entries including orchestrators | 仅索引 · 上游可访问 |
| [go-sphere/skills](https://github.com/go-sphere/skills) | 1 | 带任务路由与智能体委派流程的 Go / go-sphere 交付技能。 | MIT; review-loop adaptation permission unresolved | 17 task/helper packages + 1 lifecycle router | 仅索引 · 上游可访问 |
| [jqaisystems/jqai-ai-skills](https://github.com/jqaisystems/jqai-ai-skills) | 3 | JQ AI 研究、发布、客户交付与本地工作流指令集合。 | MIT | 51 public source skills + 1 authoring template excluded | 仅索引 · 上游可访问 |
| [jtavizon98/scientific-agents](https://github.com/jtavizon98/scientific-agents) | 0 | 包含来源引用、科研代码、绘图、报告与会话流程及路由原则的科研插件。 | MIT | 26 distributed entries: 19 workflows + 1 router + 6 principles | 仅索引 · 上游可访问 |
| [juninmd/skills](https://github.com/juninmd/skills) | 2 | 以客户端链接与领域插件分发四十项规范工程技能。 | MIT | 40 canonical +40 plugin views excluded | 仅索引 · 上游可访问 |
| [kvngnsn/no-slop](https://github.com/kvngnsn/no-slop) | 0 | 覆盖编辑、解释、说服、分析、教程和通信的六种写作模式。 | MIT | 6 | 仅索引 · 上游可访问 |
| [luongnv89/skills](https://github.com/luongnv89/skills) | 147 | 分工程核心和可选扩展两层，覆盖交付、产品设计及智能体配置流程。 | MIT | 17 core +32 extras; router/member roles retained | 仅索引 · 上游可访问 |
| [mnaimfaizy/agent-kit](https://github.com/mnaimfaizy/agent-kit) | 1 | 将便携审查、测试与编排技能配合固定标签的 GitHub 自动化交付。 | MIT | 11 portable skills;7 pattern skeletons excluded | 仅索引 · 上游可访问 |
| [ryanduguid/github-agent-skills](https://github.com/ryanduguid/github-agent-skills) | 0 | 采用额外公开署名及竞争用途限制条款的 GitHub 证据工作流技能。 | LicenseRef-Duguid-Public-Attribution-1.0 | 13 canonical skills;13 client copies +1 fixture excluded | 仅索引 · 上游可访问 |
| [shubhamtaywade82/ruby-agent-skills](https://github.com/shubhamtaywade82/ruby-agent-skills) | 0 | 带路由、实现模式与验证契约的 Ruby / Rails 工程技能包。 | MIT | 104 distributed packages; includes operating workflow | 仅索引 · 上游可访问 |
| [Siam-449840/q1-research-os](https://github.com/Siam-449840/q1-research-os) | 1 | 提供证据台账、人工关卡及文献、提案、验证、审查五个入口的科研框架。 | MIT | 4 task skills + 1 pipeline orchestrator | 仅索引 · 上游可访问 |
| [sigmastudioz/agent-skills](https://github.com/sigmastudioz/agent-skills) | 1 | 覆盖领域设计、可视化、产品留存与老年数字课堂的独立版本插件。 | MIT; CC-BY-3.0/CC-BY-4.0 bundled geometry | 10 | 仅索引 · 上游可访问 |
| [theonezozo/research-skills](https://github.com/theonezozo/research-skills) | 0 | 包含证据、隐私和启动边界的研究方法与可视化技能集合。 | MIT | 10 | 仅索引 · 上游可访问 |
| [vib795/agent-memory](https://github.com/vib795/agent-memory) | 1 | 以本地 Markdown 记忆库提供交接、持久记忆与召回技能。 | MIT | 3 | 仅索引 · 上游可访问 |
| [2023violet/deciding-and-executing](https://github.com/2023violet/deciding-and-executing) | 0 | 将决策到交付与基于证据的仓库收尾连接起来的两个配套技能。 | MIT | 2 default skill entries; 1 experimental outside default | 仅索引 · 上游可访问 |
| [abhijitbansal/portable-artifacts](https://github.com/abhijitbansal/portable-artifacts) | 0 | 五项本地制品工作流，生成仪表盘、图解、讲解页、三维场景及视频。 | MIT | 5 | 仅索引 · 上游可访问 |
| [AndresDelascio/llm-plan-challenge](https://github.com/AndresDelascio/llm-plan-challenge) | 0 | 请另一个智能体质询拟定的实现计划，并保留未解决的发现。 | MIT | 1 | 仅索引 · 上游可访问 |
| [cogover/cogover-skills](https://github.com/cogover/cogover-skills) | 17 | 25 项越南语优先的 Cogover 技能，覆盖平台导览与工作区操作。 | MIT | 25 | 仅索引 · 上游可访问 |
| [dreambel-tech/ai-studio](https://github.com/dreambel-tech/ai-studio) | 0 | 面向 Agent 的意图澄清、证据交付、界面设计、React 与会话工作技能，附宿主适配。 | MIT | 7 | 仅索引 · 上游可访问 |
| [FrankXLT/quiet-ui-skills](https://github.com/FrankXLT/quiet-ui-skills) | 1 | 三项互补技能，分别用于设计系统、证据图形和面向不同受众的技术表达。 | Apache-2.0 core with attribution notice; MIT customizations | 3 | 仅索引 · 上游可访问 |
| [mvibraim/codehelm](https://github.com/mvibraim/codehelm) | 0 | 为 Claude Code 提供人工确认的需求、任务规划、增量实现和证据审查流程。 | MIT | 4 | 仅索引 · 上游可访问 |
| [rodrigohighermind/highermind-skills](https://github.com/rodrigohighermind/highermind-skills) | 0 | 葡语产品开发技能集，覆盖工程、设计、产品决策与多模型讨论。 | MIT | 4 | 仅索引 · 上游可访问 |
| [sentifold/skills](https://github.com/sentifold/skills) | 1 | 面向显式跨模型协作、审查和 PR 的工程技能，配有共享目录与不同客户端的智能体视图。 | MIT | 6 public package entries | 仅索引 · 上游可访问 |
| [spongetimblin/claude-skill-library](https://github.com/spongetimblin/claude-skill-library) | 1 | 可逐项安装的 Claude Code 个人工作流集合，涵盖会话记录、本地文件整理和任务收尾。 | MIT | 12 | 仅索引 · 上游可访问 |
| [tamaraw01/jeda](https://github.com/tamaraw01/jeda) | 0 | 面向多步骤任务的证据复用、时效核查和减少重复工作的指令技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [techczech/dominiks-agent-skills](https://github.com/techczech/dominiks-agent-skills) | 1 | 面向科研、教学可视化、写作、软件工作流和本地视频分析的公开技能集合。 | MIT | 39 | 仅索引 · 上游可访问 |
| [youngjunning/skills](https://github.com/youngjunning/skills) | 2 | 中文技能集，涵盖工程、设计、写作、发布与本地资料工作台。 | MIT with skill-specific licenses | 17 | 仅索引 · 上游可访问 |
| [anilcancakir/ai](https://github.com/anilcancakir/ai) | 3 | 面向 Magic 与 Wind 项目的 Flutter 工具，提供原创二次代码审查流程及上游技能注册表。 | MIT | 1 | 仅索引 · 上游可访问 |
| [arthurcyf/coding-plugin](https://github.com/arthurcyf/coding-plugin) | 0 | 含六个编程工作流的 Claude Code 插件，借助项目级多层检查约束命令、文件和验证。 | MIT | 6 | 仅索引 · 上游可访问 |
| [baratadiego/ecological-agent-skills](https://github.com/baratadiego/ecological-agent-skills) | 6 | 生态分析技能库，覆盖环境时间序列、监测、空间建模和不确定性评估。 | GPL-3.0-or-later | 17 | 仅索引 · 上游可访问 |
| [bobbyZhong10/empirical-workflow-kit](https://github.com/bobbyZhong10/empirical-workflow-kit) | 0 | 用于实证研究、计量方法、稿件、文献和复现材料的工作流工具包。 | MIT | 30 skill entry paths including compatibility routes | 仅索引 · 上游可访问 |
| [cnkang/skills](https://github.com/cnkang/skills) | 0 | 可单独分发的开发技能集合，本次抽读 Conventional Commits 分批整理流程。 | MIT | 5 | 仅索引 · 上游可访问 |
| [coastdigitalgroup/coastai-skills](https://github.com/coastdigitalgroup/coastai-skills) | 2 | 以源码目录及支持检索的 MCP 包分发网站设计、开发与增长技能。 | MIT | 311 | 仅索引 · 上游可访问 |
| [CoffeeCat3912/image-to-3d-model](https://github.com/CoffeeCat3912/image-to-3d-model) | 0 | 根据参考图准备中性 3D 模型的单项技能，包含确认尺寸、建模和网格检查。 | MIT | 1 | 仅索引 · 上游可访问 |
| [CYoJkoY/AzSkills](https://github.com/CYoJkoY/AzSkills) | 1 | 覆盖界面打磨、设计系统、视觉预设与无障碍的 AzSkills 可安装设计插件技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [dennisonbertram/developer-skill-pack](https://github.com/dennisonbertram/developer-skill-pack) | 24 | 可按需选择的开发工作流，本次核查限时技术比较与研究笔记技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ericgandrade/claude-superskills](https://github.com/ericgandrade/claude-superskills) | 92 | 多端工作流集合，本次核查用于组织演示、演讲与简报结构的叙事技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [fleetregistry/fleet-academy](https://github.com/fleetregistry/fleet-academy) | 1 | 公开可安装的智能体课程技能目录，单列教学大纲、考试与资历记录。 | Apache-2.0 AND CC-BY-4.0 | 147 | 仅索引 · 上游可访问 |
| [goiltpatpat/patpat](https://github.com/goiltpatpat/patpat) | 1 | 以证据为基础的工程工作流，本次核查只读仓库解释与诊断入口。 | MIT | 1 | 仅索引 · 上游可访问 |
| [guilherme-iaparaagronomos/claude-plugin-agronomo10x](https://github.com/guilherme-iaparaagronomos/claude-plugin-agronomo10x) | 0 | 面向农场地图、天气、卫星和无人机分析的 Claude 市场插件，连接 agrônomo10X 服务。 | MIT | 13 task skills + 1 router | 仅索引 · 上游可访问 |
| [Hooie/TH-agents-skills](https://github.com/Hooie/TH-agents-skills) | 0 | 韩语软件工程技能，覆盖问题定义、交付审查和会话交接，并说明上游归属。 | MIT | 7 | 仅索引 · 上游可访问 |
| [Impertio-Studio/QGIS-Claude-Skill-Package](https://github.com/Impertio-Studio/QGIS-Claude-Skill-Package) | 40 | 覆盖 PyQGIS 基础、语法、空间分析、排错以及组合工作流的技能包。 | MIT | 17 guides + 2 agent workflow entries | 仅索引 · 上游可访问 |
| [ktr218/civil-engineer-tone](https://github.com/ktr218/civil-engineer-tone) | 6 | 面向韩国土木工程实务文档的起草、润色与文体术语检查。 | MIT | 1 | 仅索引 · 上游可访问 |
| [laulauraluo/looks-good-to-ai](https://github.com/laulauraluo/looks-good-to-ai) | 112 | 为 AI 编写的 PR 提供独立缺陷审查、项目背景核对和人工签核流程。 | MIT | 1 | 仅索引 · 上游可访问 |
| [lordnukem/photo-to-3d](https://github.com/lordnukem/photo-to-3d) | 0 | 根据照片在本地 Blender 建模普通物品，并生成对照渲染及 GLB、OBJ 或 Blender 文件。 | MIT | 1 | 仅索引 · 上游可访问 |
| [madhvantyagi/Gnos](https://github.com/madhvantyagi/Gnos) | 348 | 具备课程规划、教学产物、过程证据和续学能力的教学技能套装。 | MIT | 11 support/workflow entries + 1 orchestrator + 1 compatibility route | 仅索引 · 上游可访问 |
| [MELSIDI/MindStream](https://github.com/MELSIDI/MindStream) | 1 | 面向 IDE 结对编程的法英双语语音技能，配有工作区上下文和本地语音路径。 | MIT | 1 | 仅索引 · 上游可访问 |
| [mojomanyana/principal-pi-skills](https://github.com/mojomanyana/principal-pi-skills) | 4 | 面向 Pi 编码智能体的架构、计划、实施、证据评审等工程技能组。 | MIT | 10 | 仅索引 · 上游可访问 |
| [rzhang569/study-guide](https://github.com/rzhang569/study-guide) | 1 | 把课程材料制成交互式复习网页，提供带出处的笔记、练习、限时模拟考和按进度生成的加练。 | MIT | 1 | 仅索引 · 上游可访问 |
| [s1vh/sdd-bootstrap-skill](https://github.com/s1vh/sdd-bootstrap-skill) | 0 | 把初步软件想法整理为可追踪的需求、架构决策和实现交接材料。 | MIT | 1 | 仅索引 · 上游可访问 |
| [stealth-factory/skills](https://github.com/stealth-factory/skills) | 4 | 可按需单独选择的开发技能集，本次核查项目指令文件统一维护技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Tacuchi/agent-skills](https://github.com/Tacuchi/agent-skills) | 0 | 按独立标签分发的开发和文档技能，附索引和单项获取路径，本次抽读技能编写流程。 | MIT | 22 | 仅索引 · 上游可访问 |
| [taylee9809/qgis-water-sewer-kit](https://github.com/taylee9809/qgis-water-sewer-kit) | 2 | 面向污水管网的 QGIS 工作流，覆盖数据导入、路线比较、交付审核和制图。 | AGPL-3.0 | 10 sewer tasks + 2 onboarding/feedback entries | 仅索引 · 上游可访问 |
| [Yeshwanthyk/agent-skills](https://github.com/Yeshwanthyk/agent-skills) | 0 | 可单独选择的开发流程技能，本次抽读按需细化任务并验证结果的技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [zeta92/atrezzo](https://github.com/zeta92/atrezzo) | 2 | 从固定随机种子的应用场景生成确定性 API 模拟，并检查预期页面状态。 | MIT | 6 | 仅索引 · 上游可访问 |
| [Aitherium/awskills](https://github.com/Aitherium/awskills) | 1 | 面向 Aither 工作区的 Agent 工具和运维指南，也含数据图表技能。 | MIT | 101 regular skill paths | 仅索引 · 上游可访问 |
| [andredezzy/maccing](https://github.com/andredezzy/maccing) | 4 | 跨客户端的推理、研发与商务集成技能集，另有 Claude Code 插件。 | MIT | 17 | 仅索引 · 上游可访问 |
| [ArLeyar/skills](https://github.com/ArLeyar/skills) | 0 | 跨智能体技能集，覆盖本地语音转写、研究综合与受约束的提示工作流。 | MIT | 5 | 仅索引 · 上游可访问 |
| [AyeJK/phase-runner](https://github.com/AyeJK/phase-runner) | 30 | 产品规划、设计和受监督分阶段研发插件，另提供本地构建状态查看器。 | MIT | 4 | 仅索引 · 上游可访问 |
| [bext1998/maze-skills](https://github.com/bext1998/maze-skills) | 0 | 繁体中文开发工作流，包含规格、设计评审、质量验证和交接。 | MIT | 26 core paths plus 2 optional adapters | 仅索引 · 上游可访问 |
| [bryanus1/agent-skills](https://github.com/bryanus1/agent-skills) | 0 | 跨智能体的软件研发技能集，覆盖架构图文档、工程实践与意图驱动的项目工作流。 | MIT | 22 | 仅索引 · 上游可访问 |
| [CowDogMoo/squad-skills](https://github.com/CowDogMoo/squad-skills) | 1 | 工程、写作和音乐类技能集合，另有音乐 Claude 插件，并提供带测试门槛的 Go 质量流程。 | MIT | 45 public source paths across 2 plugins | 仅索引 · 上游可访问 |
| [crissmoldovan/agent-skills](https://github.com/crissmoldovan/agent-skills) | 2 | 可移植研发技能集，覆盖子智能体状态、代码上下文、变更评审、发布与项目协作。 | MIT | 41 | 仅索引 · 上游可访问 |
| [DreamSoul-AI/knowledge](https://github.com/DreamSoul-AI/knowledge) | 10 | 面向工作文档与调研的技能集合，涵盖有界 Agent 实验、会议记录、论文阅读和架构分析。 | MIT | 18 public source entries | 仅索引 · 上游可访问 |
| [envoy1084/skills](https://github.com/envoy1084/skills) | 0 | 面向 Effect 工作区的依赖、包开发及发布说明技能，并独立打包第三方合集。 | MIT | 5 first-party public entries | 仅索引 · 上游可访问 |
| [flipbook-labs/agent-skills](https://github.com/flipbook-labs/agent-skills) | 0 | 按 Lute 版本固定发布的 Flipbook 研发技能集，覆盖 Luau、技术文档与 Roblox Studio 工作流。 | MIT | 18 | 仅索引 · 上游可访问 |
| [ghchinoy/agent-skills](https://github.com/ghchinoy/agent-skills) | 1 | Agent 插件合集，涵盖 macOS 界面规范、编辑流程、自动化治理和仓库维护。 | Apache-2.0 | 42 source paths | 仅索引 · 上游可访问 |
| [JQ-WCoding/devkit](https://github.com/JQ-WCoding/devkit) | 1 | 面向开发团队的 Claude Code 插件，按阶段处理需求分析、实现、验证、仓库规范与 Git 发布。 | MIT | 14 | 仅索引 · 上游可访问 |
| [kendrick/skills](https://github.com/kendrick/skills) | 0 | 可单独安装的开发技能，覆盖问题处理、简明表达、笔记整理以及多个 Databricks 接口领域。 | MIT | 24 | 仅索引 · 上游可访问 |
| [kristianbonnici/agent-skills](https://github.com/kristianbonnici/agent-skills) | 0 | 涵盖长周期任务、审核和证据留存的技能，其中一项用于向远程用户交付可核对的结果。 | MIT | 11 public source entries | 仅索引 · 上游可访问 |
| [lossless-group/lossless-agent-skills](https://github.com/lossless-group/lossless-agent-skills) | 4 | Lossless 团队公开技能集，覆盖发布、设计系统、研究运营和工程文档。 | MIT | 42 | 仅索引 · 上游可访问 |
| [Mr-Hodler/Exec-OS](https://github.com/Mr-Hodler/Exec-OS) | 0 | 面向管理团队的插件，依据已记录证据制作推介材料、资料室、软件档案与团队工作流。 | MIT | 7 | 仅索引 · 上游可访问 |
| [openasocket/NeckBeard](https://github.com/openasocket/NeckBeard) | 1 | 供多种编码智能体使用的插件，围绕正确性、信任边界和已声明负载组织工程评审。 | MIT | 5 | 仅索引 · 上游可访问 |
| [openwizdev/WizSkills](https://github.com/openwizdev/WizSkills) | 1 | OpenWiz 工作流插件，记录设计决定，并支持拆解、实现和审核任务跟踪条目。 | Apache-2.0 | 18 | 仅索引 · 上游可访问 |
| [orchnesai/orchnes-360](https://github.com/orchnesai/orchnes-360) | 0 | 跨客户端的业务与产品工作流，包括项目策划、开发、业务运营和上下文用量控制。 | MIT | 26 shipped skill paths | 仅索引 · 上游可访问 |
| [z0lw/codex-skills](https://github.com/z0lw/codex-skills) | 0 | 日语 Codex 技能集合，涵盖权限确认、任务台账、资料查证、幻灯片写作和笔记。 | MIT | 10 public source entries | 仅索引 · 上游可访问 |
| [brenbuilds1/skills](https://github.com/brenbuilds1/skills) | 2 | Claude 插件与便携技能合集，包含以证据为先的工程评审、记忆核验和编辑质检。 | MIT | 9 | 仅索引 · 上游可访问 |
| [byoverseas/knacco-free-skills](https://github.com/byoverseas/knacco-free-skills) | 3 | Knacco 开放技能集合，支持项目记忆审计、品牌指南、内容规划和创意提示词。 | MIT | 6 | 仅索引 · 上游可访问 |
| [jara-r-k/claude-code-skills](https://github.com/jara-r-k/claude-code-skills) | 1 | 可复用的 Claude Code 技能，涉及设计交接、PR 评审、Gmail 工作流和技能规范检查。 | MIT | 4 | 仅索引 · 上游可访问 |
| [JovianOps/cortex](https://github.com/JovianOps/cortex) | 0 | 可安装的核心与扩展工作流合集，涉及写作、证据核验、建模、代码评审和日常开发。 | MIT | 24 source paths | 仅索引 · 上游可访问 |
| [MichaelYcJo/AgenticSeal](https://github.com/MichaelYcJo/AgenticSeal) | 1 | 用于可核对工程变更、分阶段评审和提交绑定证据记录的 Claude Code 插件。 | MIT | 12 source paths incl. command/contract helpers | 仅索引 · 上游可访问 |
| [piomin/claude-ai-spring-boot](https://github.com/piomin/claude-ai-spring-boot) | 1,468 | Spring Boot 与现代 Java 技能包，覆盖项目约定、持久层、测试和代码审阅。 | Apache-2.0 | 9 | 仅索引 · 上游可访问 |
| [ScaleDockHQ/scaledock-skills](https://github.com/ScaleDockHQ/scaledock-skills) | 3 | 面向 Web 和软件标准的技能合集，包含来源版本与实现检查清单。 | MIT | 494 skills-tree paths | 仅索引 · 上游可访问 |
| [sivaprasadreddy/sivalabs-agent-skills](https://github.com/sivaprasadreddy/sivalabs-agent-skills) | 196 | 面向 Java 与 Spring Boot 的项目搭建、代码审阅、空值标注及模块化检查技能。 | MIT | 7 | 仅索引 · 上游可访问 |
| [srimon12/duckdb-2-skills](https://github.com/srimon12/duckdb-2-skills) | 1 | 面向 DuckDB 的文件导入、SQL、dbt、性能分析及数据湖仓目录技能。 | MIT | 15 | 仅索引 · 上游可访问 |
| [stephenrogan/augmented-csm](https://github.com/stephenrogan/augmented-csm) | 4 | 面向账户洞察、客户生命周期编排、支持交接及人工决策的相互依赖客户成功技能规范。 | MIT | 38 | 仅索引 · 上游可访问 |
| [stephenrogan/csm-skills](https://github.com/stephenrogan/csm-skills) | 0 | 客户成功技能库，支持独立运行的账户规划、沟通草稿、入驻和复盘工作表。 | MIT | 58 | 仅索引 · 上游可访问 |
| [Stukongeluk/the-human-c-suite](https://github.com/Stukongeluk/the-human-c-suite) | 2 | 面向组织战略、技术、财务、产品及人事决策的五个管理角色技能，强调证据与人工复核。 | MIT | 5 | 仅索引 · 上游可访问 |
| [VoxTechnologies/transmute-framework](https://github.com/VoxTechnologies/transmute-framework) | 5 | 从业务需求推进到实现、无障碍评审与发布核对的 Claude 插件。 | MIT | 23 source paths | 仅索引 · 上游可访问 |
| [Yomudogly/oh-my-agy](https://github.com/Yomudogly/oh-my-agy) | 4 | Antigravity 工作流插件，提供项目知识管理、规划与评审技能及宿主适配。 | MIT | 23 source paths | 仅索引 · 上游可访问 |
| [Agile-V/agile_v_skills](https://github.com/Agile-V/agile_v_skills) | 56 | 用于需求追踪、架构决策、独立验证与人工审批门槛的 Agent Skills 集合。 | CC-BY-SA-4.0 | 49 | 仅索引 · 上游可访问 |
| [chicogong/aimake-creator](https://github.com/chicogong/aimake-creator) | 2 | 以 Markdown 为中心的创作工作室与 CLI，提供内容交付和工作区来源管理的 Agent 技能。 | MIT | 10 source cards; Claude entry and 7 workspace presets | 仅索引 · 上游可访问 |
| [Felo-Inc/agent-video-skills](https://github.com/Felo-Inc/agent-video-skills) | 0 | Meltica 团队发布的视频策划、生成、剪辑、字幕、本地化和动效技能集。 | MIT | 23 | 仅索引 · 上游可访问 |
| [gamemun01/ai-design-engineer](https://github.com/gamemun01/ai-design-engineer) | 0 | 包含界面设计核心技能、无障碍审查扩展和动效扩展的设计工程工作流。 | MIT | 11 core cards + 2 community extensions | 仅索引 · 上游可访问 |
| [jrgilbertson/the-rookery](https://github.com/jrgilbertson/the-rookery) | 16 | 跨 Agent 框架的工作手册技能，涵盖安装包可移植性、任务协作、议题、会议及学习记录复盘。 | MIT | 8 | 仅索引 · 上游可访问 |
| [kdy1/kdy1-scripts](https://github.com/kdy1/kdy1-scripts) | 34 | 适用于 T3 Chat 和编程 Agent 的独立技能，涵盖 GitHub 评审、项目文档、产品设计与写作。 | Apache-2.0 | 34 | 仅索引 · 上游可访问 |
| [make-pictures/make-pictures-studio](https://github.com/make-pictures/make-pictures-studio) | 1 | 面向代码化视频制作的工作室，提供导演、摄影、动画、数据叙事和声音等九个 Agent 技能入口。 | MIT | 9 named cards including director | 仅索引 · 上游可访问 |
| [maple52046/rag-init](https://github.com/maple52046/rag-init) | 0 | 提供知识治理规则与规范提交两项可复用技能，以及适合团队知识库的起步模板。 | MIT | 2 | 仅索引 · 上游可访问 |
| [mguhlin/vcc](https://github.com/mguhlin/vcc) | 1 | 面向教育工作者的工作坊设计、无障碍网页和学习流程集合，提供公开的技能导出。 | CC-BY-4.0 | 31 named exports, 29 with explicit terms | 仅索引 · 上游可访问 |
| [noppu-labs/ai-toolkit](https://github.com/noppu-labs/ai-toolkit) | 1 | Noppu Labs 为 Laravel、Inertia React、代码评审和技术调查提供的工具包，包含路由绑定和授权模式。 | MIT | 31 | 仅索引 · 上游可访问 |
| [phazurlabs/sumi](https://github.com/phazurlabs/sumi) | 60 | Claude Code 设计插件，收录无障碍、字体排版、用户体验研究、界面模式和设计系统技能。 | Apache-2.0 | 44 specialist skills + 1 router | 仅索引 · 上游可访问 |
| [POWR-DATA/mtx-skills](https://github.com/POWR-DATA/mtx-skills) | 0 | Matrix Skills 应用交付、数据工程、网页部署与基础设施技能库，包含端到端数据管线设计。 | MIT | 46 | 仅索引 · 上游可访问 |
| [RLealz/ai-design-playbook](https://github.com/RLealz/ai-design-playbook) | 3 | 面向界面、动效、3D 和编辑设计的工作流编排卡，附起步模板和上游技能安装器。 | MIT | 15 combination workflows + 1 router | 仅索引 · 上游可访问 |
| [robertoDon/studio](https://github.com/robertoDon/studio) | 0 | Claude Code 艺术指导市场，提供按受众选择视觉流派并生成产品设计规则的插件。 | MIT | 45 focused cards + 2 routers | 仅索引 · 上游可访问 |
| [Smirnov-Labs/claude-skills](https://github.com/Smirnov-Labs/claude-skills) | 6 | Smirnov Labs 的 Claude Code 技能，覆盖 PR 与发布检查、本地故障排除、文档及工具辅助验收。 | MIT | 21 | 仅索引 · 上游可访问 |
| [stdevMac/maintainer-skills](https://github.com/stdevMac/maintainer-skills) | 0 | 仓库维护技能套件，覆盖议题分流、可复现修复、绑定提交的评审及获授权的合并。 | MIT | 6 | 仅索引 · 上游可访问 |
| [suraajsamanta/fieldwork](https://github.com/suraajsamanta/fieldwork) | 0 | 六项产品与系统设计工作流，涵盖问题界定、流程诊断、MVP 取舍、设计、评估和交付。 | MIT | 6 | 仅索引 · 上游可访问 |
| [xnyzer/coding-kit](https://github.com/xnyzer/coding-kit) | 0 | 面向 Claude Code 的德语工作流套件，覆盖项目脚手架、需求、增量实现、复查和交接。 | Apache-2.0 | 19 | 仅索引 · 上游可访问 |
| [yoonhwan/aifp](https://github.com/yoonhwan/aifp) | 0 | 偏重 macOS 的 Agent 功能包，提供终端图表、会话上下文及部分开发工具的技能。 | MIT | 16 | 仅索引 · 上游可访问 |
| [adnanmokhtar/refract](https://github.com/adnanmokhtar/refract) | 2 | Refract 编程 Agent 配置源，按角色选择技能包，包括工程校验与可复用开发流程。 | MIT | 234 | 仅索引 · 上游可访问 |
| [ajitta/know-your-unknowns](https://github.com/ajitta/know-your-unknowns) | 2 | 十一项插件工作流，帮助识别未知信息、绘制方案图、采访参与者并保留决策证据。 | MIT | 11 | 仅索引 · 上游可访问 |
| [featherweight-design/fwd-stack](https://github.com/featherweight-design/fwd-stack) | 0 | 公开的 Claude Code 插件，分发设计、评审、交付及本地使用量分析工作流。 | MIT | 24 | 仅索引 · 上游可访问 |
| [hootener/brain](https://github.com/hootener/brain) | 1 | 为项目维护决策、计划和证据的知识图谱与技能包，支持代码评审及任务状态核对。 | MIT | 13 | 仅索引 · 上游可访问 |
| [int-brain-lab/ibl-ai-agent](https://github.com/int-brain-lab/ibl-ai-agent) | 58 | 面向 International Brain Laboratory 数据的项目技能，覆盖探索、指标核验和可复现报告。 | MIT | 7 | 仅索引 · 上游可访问 |
| [jawadamjadbajwa/content-creator-skills](https://github.com/jawadamjadbajwa/content-creator-skills) | 4 | 十项内容创作工作流，涵盖品牌语气、选题规划、视频与社交内容，以及平台导出数据分析。 | MIT | 10 | 仅索引 · 上游可访问 |
| [k97/skills](https://github.com/k97/skills) | 2 | 六项开发技能，涵盖发布质量门禁、应用图标、站点可发现性、macOS 性能、硬件概念研究与会话迁移。 | MIT | 6 | 仅索引 · 上游可访问 |
| [kat-minh/enterprise-admin-architect](https://github.com/kat-minh/enterprise-admin-architect) | 2 | 面向后台管理系统的工作流，覆盖需求梳理、信息架构、设计系统、模块实现和交付质检。 | MIT | 6 | 仅索引 · 上游可访问 |
| [lzwei196/KISS-Knowledge-Infrastructure-for-Scientific-Simulation](https://github.com/lzwei196/KISS-Knowledge-Infrastructure-for-Scientific-Simulation) | 231 | 面向水文、气候及科学模拟的模型知识库，提供分阶段可复核工作流。 | MIT | 127 | 仅索引 · 上游可访问 |
| [modulestf/modulestf](https://github.com/modulestf/modulestf) | 382 | 六项以模块规则为依据的 Terraform 技能，覆盖范围判定、本地维护和 PR 评审与处理。 | Apache-2.0 | 6 | 仅索引 · 上游可访问 |
| [Nitestack/agent-playbook](https://github.com/Nitestack/agent-playbook) | 1 | 包含十项流程的工程手册，覆盖任务实现、浏览器验证、评审、仓库初始化与受控清理。 | Apache-2.0 | 10 | 仅索引 · 上游可访问 |
| [OstenHun/danseo](https://github.com/OstenHun/danseo) | 23 | 建立论文关系图、练习证据解读，并将论文方法同项目条件作对照。 | MIT | 3 | 仅索引 · 上游可访问 |
| [protomota/skills](https://github.com/protomota/skills) | 0 | Protomota 的可移植技能集合，涵盖简明汇报、多 Agent 讨论与其生产力产品连接器。 | MIT | 8 | 仅索引 · 上游可访问 |
| [ralvarez-ai/ralvaskills](https://github.com/ralvarez-ai/ralvaskills) | 4 | 公开开发技能集合与 Go 注册表工具，涵盖架构模式、语言工作流和数据库设计。 | GPL-3.0 | 55 | 仅索引 · 上游可访问 |
| [slobbie/task-report-kit](https://github.com/slobbie/task-report-kit) | 0 | 三项韩语工作流，用于梳理当前产品行为、做前后对比并生成简洁的 HTML 工作报告。 | MIT | 3 | 仅索引 · 上游可访问 |
| [soreavis/ai-docent](https://github.com/soreavis/ai-docent) | 0 | 面向 AI 工具学习的多课时技能包，含八门导师课程及一项跨课程复习流程。 | MIT | 9 | 仅索引 · 上游可访问 |
| [Timonwa/content-writing-skills](https://github.com/Timonwa/content-writing-skills) | 1 | 可安装的编辑工作流集合，涵盖博客与通讯的调研、撰稿、编辑、无障碍和维护。 | MIT | 20 | 仅索引 · 上游可访问 |
| [tondevrel/scientific-agent-skills](https://github.com/tondevrel/scientific-agent-skills) | 25 | 面向数值方法、可视化与数据工程的科学编程技能，代表抽样为 JAX 偏微分方程。 | Apache-2.0 | 61 | 仅索引 · 上游可访问 |
| [wanghao9610/STORY](https://github.com/wanghao9610/STORY) | 2 | 按证据组织的学位论文工作流，覆盖章节起草、引用核对、论点追踪、图表、修订和提交准备。 | MIT | 16 | 仅索引 · 上游可访问 |
| [WeiLab4Research/StatsVisual-Skill](https://github.com/WeiLab4Research/StatsVisual-Skill) | 17 | 用 R 绘制统计图，并用 Python 生成可编辑的研究流程图。 | MIT | 3 | 仅索引 · 上游可访问 |
| [wollemiahq/skills](https://github.com/wollemiahq/skills) | 2 | Cavuno 团队公开的技能集合，覆盖基于证据的进度汇报、工程评审、性能优化与结构化讨论。 | MIT | 5 | 仅索引 · 上游可访问 |
| [xixu-me/skills](https://github.com/xixu-me/skills) | 79 | 面向工程实践的技能合集，覆盖技能管理、文档、本地运行和开发工作流。 | MIT | 12 | 仅索引 · 上游可访问 |
| [AchsDCerrillo/tezca_android_plugin](https://github.com/AchsDCerrillo/tezca_android_plugin) | 0 | Android 开发插件支持应用架构、Hilt 依赖注入、存储、界面、数据层与测试。 | MIT | 13 | 仅索引 · 上游可访问 |
| [alphazede/bearing-lite](https://github.com/alphazede/bearing-lite) | 3 | Bearing Lite 按范围分发交付流程，包含接收、规划、实现和复核角色。 | Apache-2.0 | 16 | 仅索引 · 上游可访问 |
| [Astorian-J/Open-Gwent-Translation-Skill](https://github.com/Astorian-J/Open-Gwent-Translation-Skill) | 2 | 独立维护的昆特牌粉丝翻译工具包，提供英汉术语核对及文章和聊天翻译工作流。 | GPL-3.0 | 3 | 仅索引 · 上游可访问 |
| [aviviben/hebrew-agent-skills](https://github.com/aviviben/hebrew-agent-skills) | 0 | 面向希伯来语的 Agent Skills 合集，提供从右向左排版、界面、课堂规划与创作工作流。 | CC-BY-4.0 | 23 | 仅索引 · 上游可访问 |
| [baney75/myelinate](https://github.com/baney75/myelinate) | 10 | 面向课堂与自主学习的公开导师技能包，覆盖教学辅导、按评分规则评估、练习及复习。 | MIT | 21 | 仅索引 · 上游可访问 |
| [coroboros/agent-skills](https://github.com/coroboros/agent-skills) | 5 | 涵盖开发规划、代理配置、设计、写作与可选媒体制作的公开技能集合。 | MIT | 20 | 仅索引 · 上游可访问 |
| [danielmsrodrigues/project-kickstart](https://github.com/danielmsrodrigues/project-kickstart) | 1 | Claude Code 插件，提供项目初始化及设计令牌导入或同步两项工作流。 | MIT | 2 | 仅索引 · 上游可访问 |
| [dikaofcx/kill-ai-slop](https://github.com/dikaofcx/kill-ai-slop) | 0 | 以印尼语提供的设计审查与实施工具包，包含界面、文案、移动端、无障碍和前端专项技能。 | MIT | 6 | 仅索引 · 上游可访问 |
| [enis027/charity-sites](https://github.com/enis027/charity-sites) | 0 | 面向公益组织网站的公开工作流，涵盖现状盘点、无障碍重建和经机构确认的交付。 | MIT | 3 | 仅索引 · 上游可访问 |
| [ethereumdegen/web-design-engineer-skills](https://github.com/ethereumdegen/web-design-engineer-skills) | 0 | 覆盖产品审查、美术方向、设计系统、素材、界面实现与视觉质检的可移植前端设计合集。 | MIT | 7 | 仅索引 · 上游可访问 |
| [fredfortier/orchestral-midi-workbench](https://github.com/fredfortier/orchestral-midi-workbench) | 1 | 面向 Bitwig Studio 的乐谱准备与管弦乐编辑工作流。 | MIT | 14 | 仅索引 · 上游可访问 |
| [Gold-Hand/vietnamese-teacher-ai-skills](https://github.com/Gold-Hand/vietnamese-teacher-ai-skills) | 0 | 面向越南中学信息技术与 AI 教育的技能集合，涵盖教案、评估与教学媒体。 | MIT | 9 | 仅索引 · 上游可访问 |
| [IdeatorlabsAB/groundwork](https://github.com/IdeatorlabsAB/groundwork) | 1 | 在可版本化的工作区中记录需求、产品风险与证据的 Groundwork 工作流。 | Apache-2.0 | 3 | 仅索引 · 上游可访问 |
| [igapyon/igapyon-agent-skills](https://github.com/igapyon/igapyon-agent-skills) | 2 | 包括日语写作、发布准备、项目状态记录和视听素材整理的原创工作流。 | Apache-2.0 | 12 | 仅索引 · 上游可访问 |
| [jpantsjoha/ai-native-developer-experience](https://github.com/jpantsjoha/ai-native-developer-experience) | 13 | DevEx Charter 分发团队交付框架，涵盖工作流、产品、架构与发布角色。 | Apache-2.0 | 27 | 仅索引 · 上游可访问 |
| [LeoLin990405/oral-interview-transcription-skill](https://github.com/LeoLin990405/oral-interview-transcription-skill) | 19 | 两项口述史编辑技能，分别用于忠实整理转写和独立的交付前保真审查。 | MIT | 2 | 仅索引 · 上游可访问 |
| [Lubonch/Video-Translation-Skill](https://github.com/Lubonch/Video-Translation-Skill) | 0 | 八项可复用的视频字幕工作流，涵盖来源、保留时间轴的翻译、验证、渲染和交付登记。 | MIT | 8 | 仅索引 · 上游可访问 |
| [MeiChen-ai/soil-deck-skills](https://github.com/MeiChen-ai/soil-deck-skills) | 0 | 三项课堂简报技能，分别支持交互 HTML、教学投影片及图像型简报制作。 | MIT | 3 | 仅索引 · 上游可访问 |
| [Mikefluff/skills](https://github.com/Mikefluff/skills) | 28 | 面向 Claude Code 的公开内容创作合集，涵盖文字编辑和视听制作准备，并提供音频混合等本地工具。 | MIT | 46 | 仅索引 · 上游可访问 |
| [milad-ahmd/agent-skills](https://github.com/milad-ahmd/agent-skills) | 7 | 开发与写作流程技能目录，可按项安装，也可通过市场分组安装。 | MIT | 67 | 仅索引 · 上游可访问 |
| [naimkatiman/premium-agent-skills](https://github.com/naimkatiman/premium-agent-skills) | 0 | 小型公开插件用于基于证据的仓库改进、头像动效构思及工作区协调。 | MIT | 3 | 仅索引 · 上游可访问 |
| [ratherlegit/english-teaching](https://github.com/ratherlegit/english-teaching) | 0 | 五项英语教学技能，涵盖备课、练习单、课堂分析及离线学生进度看板。 | MIT | 5 | 仅索引 · 上游可访问 |
| [stonegiantstudio/skills](https://github.com/stonegiantstudio/skills) | 3 | Stone Giant Studio 通过插件与便携安装分发开发、设计、数据与文档工作流。 | Apache-2.0 | 37 | 仅索引 · 上游可访问 |
| [Thatalent/learning-loop](https://github.com/Thatalent/learning-loop) | 0 | 四项用于 AI 协作中的学习、理解检验与团队知识留存的技能。 | MIT | 4 | 仅索引 · 上游可访问 |
| [uncovertechtalent/cto-powersuit](https://github.com/uncovertechtalent/cto-powersuit) | 8 | CTO Powersuit 市场中可独立安装的 Vault 模块，用于初始化和维护 Markdown 知识库。 | MIT | 4 | 仅索引 · 上游可访问 |
| [winmetta/agent-skills](https://github.com/winmetta/agent-skills) | 0 | 跨客户端技能涵盖 PR 描述、变更评审、依赖维护和开发工具使用。 | MIT | 11 | 仅索引 · 上游可访问 |
| [zyadhajaji/forge-skills](https://github.com/zyadhajaji/forge-skills) | 0 | 五项前端工作流，涵盖美术方向、设计系统、动效、视觉检查与交付截图。 | MIT | 5 | 仅索引 · 上游可访问 |
| [AbdulDevHub/Agent-Skills-Factory](https://github.com/AbdulDevHub/Agent-Skills-Factory) | 1 | 面向项目上下文、提交、文案、界面指导和 Markdown 维护的开发技能集合。 | MIT AND Apache-2.0 | 12 | 仅索引 · 上游可访问 |
| [AI-ModCon/genesis-skills](https://github.com/AI-ModCon/genesis-skills) | 41 | 面向 HPC、科研数据、模型评测和等离子体仿真的可移植技能集合，附目录检索技能。 | BSD-2-Clause; Apache-2.0; scoped upstream exceptions | 36 catalog entries + 1 discovery helper | 仅索引 · 上游可访问 |
| [BaranziniLab/biorouter-skills](https://github.com/BaranziniLab/biorouter-skills) | 1 | BAAM/Biorouter 科研技能目录，将实验室原创流程与附来源声明的生物医学、开发技能包结合。 | Apache-2.0; MIT; BSD-3-Clause; CC-BY-4.0; CC0-1.0 | 689 active entries in 133 packages | 仅索引 · 上游可访问 |
| [bezmoradi/knackpack](https://github.com/bezmoradi/knackpack) | 0 | Claude Code 工程插件，涵盖需求、计划、事故分析、文档和协同专长评审。 | MIT | 18 | 仅索引 · 上游可访问 |
| [BytePioneer-AI/agent-skills](https://github.com/BytePioneer-AI/agent-skills) | 0 | 三项工程技能用于有证据地简化代码、清理实现叙述及委派多代理工作。 | MIT | 3 | 仅索引 · 上游可访问 |
| [ghuron/skills](https://github.com/ghuron/skills) | 1 | 面向荷兰家庭服务、银行导出、企业卡与家居设备的 Agent 技能及 Node.js CLI。 | MIT-0 | 14 | 仅索引 · 上游可访问 |
| [ianzepp/shipyard](https://github.com/ianzepp/shipyard) | 0 | 围绕 GitHub 的工程工作流，用于规划问题、实现有界变更及评审交付证据。 | MIT | 15 | 仅索引 · 上游可访问 |
| [ITZSHOAIB/dev-skills](https://github.com/ITZSHOAIB/dev-skills) | 0 | 开发工作流涵盖问题梳理、变更实现、PR 评审及陌生读者文档核查。 | MIT | 7 | 仅索引 · 上游可访问 |
| [Kasakir-AI/agent-sync-skills](https://github.com/Kasakir-AI/agent-sync-skills) | 0 | 通过 agent-sync 和 skills CLI 分发的二十五项开发技能，涵盖语言、测试、容器和文档。 | MIT | 25 | 仅索引 · 上游可访问 |
| [kpatryk/skills](https://github.com/kpatryk/skills) | 1 | 用于原子提交、历史整理、macOS 排障及共享工具配置的开发技能。 | MIT | 6 | 仅索引 · 上游可访问 |
| [nc9/skills](https://github.com/nc9/skills) | 4 | 具备明确 CLI 和外部服务前提的工程、检索、图像及内容技能集合。 | MIT | 20 | 仅索引 · 上游可访问 |
| [outcomeeng/plugins](https://github.com/outcomeeng/plugins) | 1 | 面向 Claude Code 与 Codex 的 Outcome Engineering 插件市场，覆盖产品规格、语言工程、Agent 工作流与办公交付。 | MIT AND Apache-2.0 | 119 instructions + 12 plugin routers | 仅索引 · 上游可访问 |
| [PapiScholz/SDLC-Assist](https://github.com/PapiScholz/SDLC-Assist) | 0 | 识别仓库开发阶段的 SDLC 路由器，附带规格、规划、排障、测试和发布工作流。 | MIT | 7 task skills + 1 router | 仅索引 · 上游可访问 |
| [product-on-purpose/critique-skills](https://github.com/product-on-purpose/critique-skills) | 2 | 七项基于评审量规的技能，输出包含证据、严重度及人工处置要求的结构化发现。 | Apache-2.0 AND CC-BY-4.0 | 7 | 仅索引 · 上游可访问 |
| [QiNuoTu/pixel-creative-taste-suite](https://github.com/QiNuoTu/pixel-creative-taste-suite) | 4 | DeepSeek Harness 插件包，含六项可配置的游戏美术、像素素材、动画及程序音频技能。 | MIT | 6 | 仅索引 · 上游可访问 |
| [ratava/videoexpress-scripting-skill](https://github.com/ratava/videoexpress-scripting-skill) | 14 | 面向 VideoExpress 单镜头与多片段流程的提示规划技能，提供各平台分发包。 | CC-BY-NC-4.0 | 2 | 仅索引 · 上游可访问 |
| [saizul/accessibility-a11y-skills](https://github.com/saizul/accessibility-a11y-skills) | 0 | 八项无障碍技能，结合离线 HTML/CSS 检查、人工测试指导和基于证据的声明草拟。 | MIT | 8 | 仅索引 · 上游可访问 |
| [tarek-zy/anti-slopware](https://github.com/tarek-zy/anti-slopware) | 1 | 用于有界重构、文档、测试质量、依赖检查和 PR 范围整理的代码清理与评审技能。 | MIT | 10 | 仅索引 · 上游可访问 |
| [tonyghiani/ai-essentials](https://github.com/tonyghiani/ai-essentials) | 7 | 可移植的交付和评审技能配有可选委派工具，并单独说明个人配置。 | MIT | 26 plugin skills; 30 source entries | 仅索引 · 上游可访问 |
| [truonggiang0111/b2b-ai-mcp-skills](https://github.com/truonggiang0111/b2b-ai-mcp-skills) | 0 | 通过 MCP 服务开展招聘信号、产品评论、公共采购、广告研究与新闻检索的 B2B 调研技能集合。 | MIT | 15 | 仅索引 · 上游可访问 |
| [Venkateshvenki404224/shipcraft-skills](https://github.com/Venkateshvenki404224/shipcraft-skills) | 2 | 带阶段规划、实现、评审、截图和本地进度控制台的工程团队工作流。 | MIT | 11 source skills; 10 plugin entries | 仅索引 · 上游可访问 |
| [vijayphd/ai-for-educators](https://github.com/vijayphd/ai-for-educators) | 0 | 面向高校教学案例、课程目标映射、试卷、评分量规及审稿回复草稿的技能集。 | CC-BY-4.0 | 6 | 仅索引 · 上游可访问 |
| [webkubor/ui-craft](https://github.com/webkubor/ui-craft) | 1 | 结合统一设计入口、专项工作流、浏览器复核和可选证据检查 CLI 的 UI 技能包。 | MIT | 10 documented entries | 仅索引 · 上游可访问 |
| [wilbeibi/wilbeibi-skills](https://github.com/wilbeibi/wilbeibi-skills) | 2 | 可按需选择的开发与研究技能，配有校验和路由、项目评审及证据驱动的设计工作流。 | MIT | 33 task skills + 1 router | 仅索引 · 上游可访问 |
| [zivtech/accessibility-skills](https://github.com/zivtech/accessibility-skills) | 16 | 无障碍规划、测试与评审套件，提供职责归属、合规报告草稿及人工测试缺口说明。 | GPL-3.0-or-later AND Apache-2.0 AND MIT | 8 task skills + 1 workflow router | 仅索引 · 上游可访问 |
| [zstvns/design-skills](https://github.com/zstvns/design-skills) | 61 | 十一项协同设计技能，覆盖品牌诊断、策略、视觉方向、设计体系基础及多媒介应用。 | MIT | 11 | 仅索引 · 上游可访问 |
| [AntJanus/skillbox](https://github.com/AntJanus/skillbox) | 2 | 实用技能集合，覆盖软件工作流、研究、设计、会话跟踪与技能编写。 | MIT | 16 | 仅索引 · 上游可访问 |
| [bassemZohdy/todo-skills](https://github.com/bassemZohdy/todo-skills) | 0 | 以本地文件保存任务树的编码待办技能，覆盖规划、执行验收、状态报告和变更日志发布。 | MIT | 8 command skills + 1 core | 仅索引 · 上游可访问 |
| [khjia/bioinformatics-skills](https://github.com/khjia/bioinformatics-skills) | 0 | 生物信息学集合，本次仅索引明确标注 CC-BY-4.0 的分析报告与时序共表达指令入口。 | CC-BY-4.0 | 2 | 仅索引 · 上游可访问 |
| [ssinder/bioinformatics-agent-skills](https://github.com/ssinder/bioinformatics-agent-skills) | 77 | 计算生物学技能集合，覆盖转录组、蛋白结构、分子动力学、肽设计、文献检索与科研绘图。 | MIT | 17 | 仅索引 · 上游可访问 |
| [theafh/ai-modules](https://github.com/theafh/ai-modules) | 40 | 跨 Agent 宿主的技能插件，覆盖 Git 工作流、本地任务、持久 Markdown 知识库及文案和代码格式。 | MIT | 34 | 仅索引 · 上游可访问 |
| [17krishna8/setu-multi-domain-agent-framework](https://github.com/17krishna8/setu-multi-domain-agent-framework) | 0 | 含六个领域包的代理框架，覆盖带置信度关口的作物建议及本地反馈记忆。 | MIT | 6 domain packs + 1 router | 仅索引 · 上游可访问 |
| [camauger/ludomancien-skills](https://github.com/camauger/ludomancien-skills) | 2 | 以法语为重点、分为五个插件的桌面角色扮演创作、编辑审阅与印刷工作流。 | MIT | 27 | 仅索引 · 上游可访问 |
| [harshsinghmp/muse-skills](https://github.com/harshsinghmp/muse-skills) | 1 | 面向代理机构的技能目录，覆盖交付、设计、工程、运营与上下文编排，并提供模式路由和客户端导出配置。 | MIT | 45 | 仅索引 · 上游可访问 |
| [HolobiomicsLab/asb-skills-genomics](https://github.com/HolobiomicsLab/asb-skills-genomics) | 0 | 含 3,246 个叶技能、两个组合工作流及离线检索的证据关联基因组集合。 | CC-BY-4.0 AND Apache-2.0 | 3246 leaf skills + 2 workflows | 仅索引 · 上游可访问 |
| [jpoehnelt/skills](https://github.com/jpoehnelt/skills) | 23 | 支持配置组合与同步的工程、沟通和平台技能集合。 | MIT | 46 | 仅索引 · 上游可访问 |
| [logosur/openspec-skills-toolkit](https://github.com/logosur/openspec-skills-toolkit) | 2 | OpenSpec 工作流目录，提供规格验收、限定范围实施、项目导出及可选的本地会话管理模块。 | MIT | 37 catalog entries + 3 optional meta-skills | 仅索引 · 上游可访问 |
| [nigelng/nng-kit](https://github.com/nigelng/nng-kit) | 2 | 公开插件快照，提供计划执行、委派编码审查、GitHub 开发生命周期与跨会话交接技能。 | MIT | 19 | 仅索引 · 上游可访问 |
| [Reactive-Skills/skills](https://github.com/Reactive-Skills/skills) | 1 | 以状态图、确定性守卫与交付投影组织流程的响应式智能体技能注册表。 | MIT | 22 | 仅索引 · 上游可访问 |

## 3. 垂直领域技能包

| 仓库 | Stars | README 摘要 | 许可 | 技能数 | 采编 |
|---|---:|---|---|---|---|
| [vostride/agent-qa](https://github.com/vostride/agent-qa) | 914 | [agent-qa](https://vostride.com) 官方技能包：编写网页和移动端测试、基于证据排障、检查 memidex 记忆；QA 运行器保留经验证的经验并淘汰过时知识。 | FSL-1.1-ALv2 (commercial competition restricted) | 4 | 仅索引 · 上游可访问 |
| [inference-sh/skills](https://github.com/inference-sh/skills) | 722 | inference.sh 官方技能：图像/视频生成、LLM、搜索、SDK/UI 组件。 | MIT | 工具+指南技能包 | 仅索引 · 上游可访问 |
| [giuseppe-trisciuoglio/developer-kit](https://github.com/giuseppe-trisciuoglio/developer-kit) | 337 | 模块化 Claude Code 插件市场：150+ 技能、45+ 代理，覆盖 Java/TS/Python/PHP/AWS。 | MIT | 150+ | 仅索引 · 上游可访问 |
| [try-works/recursive-mode](https://github.com/try-works/recursive-mode) | 129 | 文件化递归工程工作流技能包：requirements→plan→TDD→review→memory；Show HN。 | README 未单列 SPDX | 9 | 仅索引 · 上游可访问 |
| [jnMetaCode/superpowers-zh](https://github.com/jnMetaCode/superpowers-zh) | 7,944 | obra/superpowers 中文增强版：14 翻译 + 6 中国特色技能，npx superpowers-zh 适配 23 款编码代理。 | MIT | 20 | 仅索引 · 上游可访问 |
| [MengTo/Skills](https://github.com/MengTo/Skills) | 5,726 | Meng To 设计/游戏/Web 技能库：123 条 SKILL.md（Codex 工作流、Three.js 游戏、落地页动效）。 | MIT | 123 | 仅索引 · 上游可访问 |
| [SamurAIGPT/Generative-Media-Skills](https://github.com/SamurAIGPT/Generative-Media-Skills) | 4,205 | 生成式媒体 Agent Skills：MuAPI CLI + 41 条图像/视频/社交配方，npx skills add SamurAIGPT/Generative-Media-Skills。 | MIT | 41+ 配方 | 仅索引 · 上游可访问 |
| [ScrapeCreators/social-media-research-skills](https://github.com/ScrapeCreators/social-media-research-skills) | 1,973 | 社交研究技能 13 条：outlier/transcript/comments/ads/trends/influencer 等，npx skills add。 | README 未单列 SPDX | 13 | 仅索引 · 上游可访问 |
| [AIDevGTM/gtm-cofounder](https://github.com/AIDevGTM/gtm-cofounder) | 261 | Product Hunt #1：开发者工具 GTM 技能（定位/首批用户/发布/定价），npx skills add AIDevGTM/gtm-cofounder。 | MIT | 约 18 | 仅索引 · 上游可访问 |
| [SkyworkAI/Skywork-Skills](https://github.com/SkyworkAI/Skywork-Skills) | 203 | 天工办公技能 6 条：PPT/文档/Excel/图像/搜索/音乐；npx skills add SkyworkAI/Skywork-Skills。 | MIT | 6 | 仅索引 · 上游可访问 |
| [internet-court/internet-court-skill](https://github.com/internet-court/internet-court-skill) | 5,323 | Agent 间交易信任层总技能：路由 + 91 个 vendored 协议技能；插件市场 / `npx skills add`。 | MIT（vendored 各遵上游） | 1 + 91 vendored | 仅索引 · 上游可访问 |
| [s1dashu/ip-as-logo-skill](https://github.com/s1dashu/ip-as-logo-skill) | 4,787 | 极简 IP 吉祥物 Logo Agent Skill；`npx skills add s1dashu/ip-as-logo-skill`。 | MIT | 1 | 仅索引 · 上游可访问 |
| [larashero3-dotcom/lieflat-charts](https://github.com/larashero3-dotcom/lieflat-charts) | 3,751 | 编辑向数据可视化 Agent Skill（Lupi/Glance + 12 套报告模板）；`npx skills add`。 | PolyForm Noncommercial 1.0.0 | 1 | 仅索引 · 上游可访问 |
| [isjiamu/gzh-design-skill](https://github.com/isjiamu/gzh-design-skill) | 3,472 | 微信公众号 Markdown→内联 HTML 排版技能；6 主题 + 校验脚本；`npx skills add`。 | AGPL-3.0 | 1 | 仅索引 · 上游可访问 |
| [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) | 3,202 | Cloudflare 开源的多阶段安全审计 Agent Skill；`npx skills add`，产出 findings.json。 | MIT | 1 | 仅索引 · 上游可访问 |
| [karanb192/itr-wala](https://github.com/karanb192/itr-wala) | 846 | 印度 ITR 报税 Agent Skill：确定性 Python 税引擎 + AI 读单；插件 / `npx skills add`。 | MIT | 1 | 仅索引 · 上游可访问 |
| [amElnagdy/guard-skills](https://github.com/amElnagdy/guard-skills) | 1,221 | 编码代理质检闸门 5 条：clean-code/test/docs/wp/woo-guard；npx skills add amElnagdy/guard-skills。 | MIT | 5 | 仅索引 · 上游可访问 |
| [SeanJ1ang/design-judge-skills](https://github.com/SeanJ1ang/design-judge-skills) | 1,022 | 设计奖申报证据驱动技能 6 条：search/evaluation/match/prep/check/pipeline；npx skills add SeanJ1ang/design-judge-skills。 | Apache-2.0 | 6 | 仅索引 · 上游可访问 |
| [Kulaxyz/self-learning-skills](https://github.com/Kulaxyz/self-learning-skills) | 945 | 元技能：把会话里验证过的 golden path 收成 SKILL.md / Cursor rule；npx skills add kulaxyz/self-learning-skills。 | MIT | 1 元技能 | 仅索引 · 上游可访问 |
| [BBuf/AI-Infra-Auto-Driven-SKILLS](https://github.com/BBuf/AI-Infra-Auto-Driven-SKILLS) | 783 | LLM serving / SGLang / vLLM 基建技能 11 条 + 72 份模型 PR 史；Claude 插件市场安装。 | README 未单列 SPDX | 11 | 仅索引 · 上游可访问 |
| [lllllllama/RigorPilot-Skills](https://github.com/lllllllama/RigorPilot-Skills) | 481 | 深度学习实验可复现研究技能 11 条（trusted/explore 双车道）；npx skills add lllllllama/rigorpilot-skills。 | MIT | 11 | 仅索引 · 上游可访问 |
| [web-infra-dev/midscene-skills](https://github.com/web-infra-dev/midscene-skills) | 305 | Midscene 视觉驱动跨平台 UI 自动化 7 条（browser/desktop/Android/iOS/Harmony/E2E）；npx skills add web-infra-dev/midscene-skills。 | MIT | 7 | 仅索引 · 上游可访问 |
| [KKKKhazix/human-writing](https://github.com/KKKKhazix/human-writing) | 3,398 | 卡兹克「活人感写作」中文写作技能：材料门槛 + 去模型腔；MIT，SKILL.md 可装 ~/.agents/skills。 | MIT | 1 | 仅索引 · 上游可访问 |
| [danyuchn/asd-ste100-skill](https://github.com/danyuchn/asd-ste100-skill) | 1,747 | ASD-STE100 简化技术英语技能（面向 agent 间文本消歧）；npx skills add danyuchn/asd-ste100-skill。与 AminBlg/SimpleEnglish 独立实现。 | MIT | 1 | 仅索引 · 上游可访问 |
| [titanwings/ex-skill](https://github.com/titanwings/ex-skill) | 1,073 | Distilly 作者：把聊天记录蒸馏成数字人格 Skill（/create-ex）；Claude/OpenClaw/DSH。 | MIT | 1 元技能 | 仅索引 · 上游可访问 |
| [JimLiu/Illustrated-Agent-Skills](https://github.com/JimLiu/Illustrated-Agent-Skills) | 677 | 宝玉《图解 Skill》配套仓：book-illustrator 等可安装技能 + 附录。 | 书籍授权（学习参考） | 约 7 | 仅索引 · 上游可访问 |
| [JimLiu/baocut](https://github.com/JimLiu/baocut) | 478 | 宝玉 BaoCut 字幕/转写/剪辑 Agent Skill；npx skills add JimLiu/baocut。 | MIT | 1 | 仅索引 · 上游可访问 |
| [obra/superpowers-lab](https://github.com/obra/superpowers-lab) | 423 | Superpowers 实验技能 4 条：语义重复检测、mcp-cli、tmux 交互、windows-vm。 | MIT | 4 | 仅索引 · 上游可访问 |
| [KKKKhazix/sun-style-writing](https://github.com/KKKKhazix/sun-style-writing) | 365 | 卡兹克「孙割写作」白描/留白叙事技能；SKILL.md 可装 ~/.agents/skills。 | MIT | 1 | 仅索引 · 上游可访问 |
| [geekjourneyx/md2wechat-skill](https://github.com/geekjourneyx/md2wechat-skill) | 3,616 | 微信公众号 Markdown→排版/草稿 CLI + Agent Skill（skills/md2wechat）；`md2wechat skills` discovery，适配 Claude/Codex/OpenClaw。 | Source Available（商业需授权） | 1+ 平台变体 | 仅索引 · 上游可访问 |
| [prompt-security/clawsec](https://github.com/prompt-security/clawsec) | 1,097 | OpenClaw/Hermes/NanoClaw/PicoClaw 安全技能套件：签名情报、漂移检测、安装闸门；`npx skills add prompt-security/clawsec`。 | AGPL-3.0 | suite + 多平台包 | 仅索引 · 上游可访问 |
| [XiaoMaColtAI/math-modeling-skill](https://github.com/XiaoMaColtAI/math-modeling-skill) | 1,057 | 数学建模三阶段技能（建模/编程/论文）+ DSH 插件；`npx skills add` math-modeling。 | README 未单列 SPDX | 1 主技能 + 角色/工具 | 仅索引 · 上游可访问 |
| [alchaincyf/huashu-md-html](https://github.com/alchaincyf/huashu-md-html) | 896 | 花叔 md↔html/docx 四向流水线 Agent Skill（4 主题反 AI-slop）；`npx skills add alchaincyf/huashu-md-html`。 | MIT | 1 | 仅索引 · 上游可访问 |
| [product-on-purpose/pm-skills](https://github.com/product-on-purpose/pm-skills) | 642 | 产品管理 Agent Skills 68 条（Triple Diamond 全生命周期）+ 插件；skills.sh / agentskills.io。 | Apache-2.0 | 68 | 仅索引 · 上游可访问 |
| [michaelshimeles/skills](https://github.com/michaelshimeles/skills) | 576 | Claude Code 工作流技能包 6 条（worktree/证据测试/Greptile 循环等）+ AGENTS.md。 | README 未单列 SPDX | 6 | 仅索引 · 上游可访问 |
| [saurabhkumar8112/cyclomatic-complexity-skill](https://github.com/saurabhkumar8112/cyclomatic-complexity-skill) | 367 | 降低圈复杂度重构 Claude 技能；`/plugin marketplace add saurabhkumar8112/cyclomatic-complexity-skill`。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [arpitg1304/robotics-agent-skills](https://github.com/arpitg1304/robotics-agent-skills) | 353 | 机器人学 Agent Skills 10 条（ROS1/ROS2/感知/测试/安全）；SKILL.md 集合 + install.sh。 | Apache-2.0 | 10 | 仅索引 · 上游可访问 |
| [tigerless-labs/design-harness](https://github.com/tigerless-labs/design-harness) | 215 | 证据驱动系统设计 Agent Skill（sources/ideas 画布）；Claude/Codex 插件市场。 | MIT | 1 | 仅索引 · 上游可访问 |
| [lornshrimp/Lorn.NovelWriteSkills](https://github.com/lornshrimp/Lorn.NovelWriteSkills) | 202 | 长篇网文写作工作流技能库（题材/大纲/章节/多平台分发）+ CommonSkills。 | README 未单列 SPDX | 多题材技能包 | 仅索引 · 上游可访问 |
| [Agents365-ai/video-podcast-maker](https://github.com/Agents365-ai/video-podcast-maker) | 1,601 | 主题→4K口播视频Agent Skill（研究/脚本/TTS/Remotion）；经365-skills市场安装。 | CC BY-NC 4.0 | 4 | 仅索引 · 上游可访问 |
| [yushui2022/MathModel-Skill](https://github.com/yushui2022/MathModel-Skill) | 352 | 数学建模全流程Skills（赛题→建模→代码→论文）；Trae/Claude/Codex安装包。异于XiaoMaColtAI同主题仓。 | MIT | 30 | 仅索引 · 上游可访问 |
| [ascend-ai-coding/awesome-ascend-skills](https://github.com/ascend-ai-coding/awesome-ascend-skills) | 168 | 昇腾NPU开发Skills知识库；npx按域安装；skills.sh收录。 | None | 231 | 仅索引 · 上游可访问 |
| [DoHyun468/claw-hwp](https://github.com/DoHyun468/claw-hwp) | 158 | 韩文HWP读写Claude/Codex插件技能；plugin marketplace add。 | MIT | 1 | 仅索引 · 上游可访问 |
| [maplibre/maplibre-agent-skills](https://github.com/maplibre/maplibre-agent-skills) | 143 | MapLibre GL JS社区Skills；npx skills add maplibre/maplibre-agent-skills。 | NOASSERTION | 9 | 仅索引 · 上游可访问 |
| [Azhi-ss/academic-figure-skills](https://github.com/Azhi-ss/academic-figure-skills) | 98 | 学术论文配图Skills 5条；npx skills add -g --all。 | MIT | 5 | 仅索引 · 上游可访问 |
| [0731coderlee-sudo/wechat-publisher](https://github.com/0731coderlee-sudo/wechat-publisher) | 46 | Markdown→微信公众号草稿OpenClaw Skill；npx skills add。V2EX。 | MIT | 1 | 仅索引 · 上游可访问 |
| [prime-skills/runcomfy-agent-skills](https://github.com/prime-skills/runcomfy-agent-skills) | 42 | RunComfy媒体生成Skills；skills.sh热榜；agentspace-so别名指向本仓。 | MIT | 30 | 仅索引 · 上游可访问 |
| [Tetra-Research/dangerous-professional-plugin](https://github.com/Tetra-Research/dangerous-professional-plugin) | 10 | Patio11 Dangerous Professional沟通风格插件/Skill；HN Show。 | MIT | 1 | 仅索引 · 上游可访问 |
| [virgiliojr94/book-to-skill](https://github.com/virgiliojr94/book-to-skill) | 28,582 | 技术书PDF→Claude Code Skill；可学习/引用的知识技能包。`npx skills add virgiliojr94/book-to-skill`。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [Agents365-ai/drawio-skill](https://github.com/Agents365-ai/drawio-skill) | 9,049 | 自然语言/资料→可维护.drawio架构图Skill（Diagram IR）；经365市场安装。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [chuspeeism/dashi-ppt-skill](https://github.com/chuspeeism/dashi-ppt-skill) | 7,522 | 多视觉主题、浏览器可编辑演示文稿生成Agent Skill（大师PPT）。 | MIT | 1 | 仅索引 · 上游可访问 |
| [op7418/guizang-social-card-skill](https://github.com/op7418/guizang-social-card-skill) | 6,850 | 小红书轮播/微信封面图生成Claude/Codex Skill。`npx skills add op7418/guizang-social-card-skill`。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ningzimu/codex-ppt-skill](https://github.com/ningzimu/codex-ppt-skill) | 5,606 | Codex/Claude等GPT-Image-2图片风PPT生成Skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [wuyoscar/GPT-Image2-Skill](https://github.com/wuyoscar/GPT-Image2-Skill) | 5,155 | GPT Image 2提示词库+Agent Skill/CLI；插件市场安装。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [coleam00/excalidraw-diagram-skill](https://github.com/coleam00/excalidraw-diagram-skill) | 4,688 | 让Claude Code等生成美观实用Excalidraw图的Skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [twostraws/SwiftUI-Agent-Skill](https://github.com/twostraws/SwiftUI-Agent-Skill) | 4,650 | SwiftUI专家指导Agent Skill（Claude/Codex等）。`npx skills add`。 | MIT | 1 | 仅索引 · 上游可访问 |
| [0x0funky/agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) | 3,999 | 2D精灵表/地图透明PNG帧生成Agent Skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [muxuuu/serenity-skill](https://github.com/muxuuu/serenity-skill) | 3,952 | 供应链瓶颈选股研究Agent Skill（半导体/算力/创新药等）。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [HughYau/qiushi-skill](https://github.com/HughYau/qiushi-skill) | 3,766 | 求是式调研Agent Skill：先调查、抓主要矛盾、实践验证。插件市场安装。 | MIT | 1 | 仅索引 · 上游可访问 |
| [lackeyjb/playwright-skill](https://github.com/lackeyjb/playwright-skill) | 3,101 | 面向编码Agent的通用Playwright自动化Skill。`npx skills add lackeyjb/playwright-skill`。 | MIT | 1 | 仅索引 · 上游可访问 |
| [NarratorAI-Studio/narrator-ai-cli-skill](https://github.com/NarratorAI-Studio/narrator-ai-cli-skill) | 2,537 | AI解说大师：封装narrator-ai-cli供Claude/Codex调用的Skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [yanliudesign/mono-color-skill](https://github.com/yanliudesign/mono-color-skill) | 2,520 | 单色/双色编辑印刷风图像Skill（海报/杂志/肖像）。 | MIT | 1 | 仅索引 · 上游可访问 |
| [amElnagdy/delegate-skills](https://github.com/amElnagdy/delegate-skills) | 1,673 | 把编码任务委派给独立CLI Agent并审diff落地。`npx skills add amElnagdy/delegate-skills`。 | MIT | 多 | 仅索引 · 上游可访问 |
| [AvdLee/Swift-Concurrency-Agent-Skill](https://github.com/AvdLee/Swift-Concurrency-Agent-Skill) | 1,641 | Swift Concurrency专家Agent Skill（开源Agent Skills格式）。 | MIT | 1 | 仅索引 · 上游可访问 |
| [LottieFiles/motion-design-skill](https://github.com/LottieFiles/motion-design-skill) | 1,526 | 通用动效设计原则Agent Skill（timing/easing等）。`npx skills add LottieFiles/motion-design-skill`。 | MIT | 1 | 仅索引 · 上游可访问 |
| [conorluddy/ios-simulator-skill](https://github.com/conorluddy/ios-simulator-skill) | 1,242 | iOS Simulator Claude插件Skill。`/plugin marketplace add conorluddy/ios-simulator-skill`。 | MIT | 1 | 仅索引 · 上游可访问 |
| [AvdLee/Xcode-Build-Optimization-Agent-Skill](https://github.com/AvdLee/Xcode-Build-Optimization-Agent-Skill) | 1,212 | Xcode增量/清洁构建优化Agent Skill。`npx skills add`。 | MIT | 1 | 仅索引 · 上游可访问 |
| [imxv/Pretty-mermaid-skills](https://github.com/imxv/Pretty-mermaid-skills) | 1,182 | 美化Mermaid→SVG/终端ASCII的Agent Skill。`npx skills add imxv/pretty-mermaid-skills`。 | MIT | 1 | 仅索引 · 上游可访问 |
| [itsmostafa/aws-agent-skills](https://github.com/itsmostafa/aws-agent-skills) | 1,150 | AWS场景Agent Skills合集。 | MIT | 多 | 仅索引 · 上游可访问 |
| [bevibing/tutor-skills](https://github.com/bevibing/tutor-skills) | 1,130 | PDF/文档/代码库→Obsidian学习库的Claude Skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [adithya-s-k/manim_skill](https://github.com/adithya-s-k/manim_skill) | 1,089 | Manim/3Blue1Brown风格动画Agent Skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [rorkai/app-store-connect-cli-skills](https://github.com/rorkai/app-store-connect-cli-skills) | 1,005 | App Store Connect CLI自动化Skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [Spielewoy/autoprompt-skill](https://github.com/Spielewoy/autoprompt-skill) | 990 | 降低agentic任务失败率的Autoprompt编码Skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [boyang-hu/website-rebuild-skill](https://github.com/boyang-hu/website-rebuild-skill) | 916 | 只读镜像抓取+压缩代码还原网站复刻Agent Skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Sushegaad/Claude-Skills-Governance-Risk-and-Compliance](https://github.com/Sushegaad/Claude-Skills-Governance-Risk-and-Compliance) | 876 | GRC治理风险合规Claude Skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [Gabberflast/academic-pptx-skill](https://github.com/Gabberflast/academic-pptx-skill) | 842 | 学术会议答辩PPTX生成Claude Skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [JeffLi1993/seo-audit-skill](https://github.com/JeffLi1993/seo-audit-skill) | 750 | 单页SEO审计Agent Skill；输出结构化HTML报告。V2EX。`npx skills add JeffLi1993/seo-audit-skill`。 | MIT | 1 | 仅索引 · 上游可访问 |
| [tourmind-com/Tourmind-Booking-Skills](https://github.com/tourmind-com/Tourmind-Booking-Skills) | 690 | 酒店搜索预订端到端AI Agent Skill。 | MIT | 多 | 仅索引 · 上游可访问 |
| [leenbj/novel-creator-skill](https://github.com/leenbj/novel-creator-skill) | 620 | 小说创作Agent Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [aldefy/compose-skill](https://github.com/aldefy/compose-skill) | 577 | Jetpack Compose Agent Skill（真实API知识）。 | MIT | 1 | 仅索引 · 上游可访问 |
| [op7418/guizang-yingzao-skill](https://github.com/op7418/guizang-yingzao-skill) | 327 | 中国传统营造/建筑文化图像生成Claude/Codex Skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [AvdLee/Core-Data-Agent-Skill](https://github.com/AvdLee/Core-Data-Agent-Skill) | 303 | Apple Core Data框架Agent Skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ZeKaiNie/universal-examprep-skill](https://github.com/ZeKaiNie/universal-examprep-skill) | 280 | 考前突击教练Claude Agent Skill（课件→复习）。 | MIT | 1 | 仅索引 · 上游可访问 |
| [zouchenzhen/thesis-defense-pptx-skill](https://github.com/zouchenzhen/thesis-defense-pptx-skill) | 255 | PDF/LaTeX→可编辑答辩PPTX的Codex/Claude Skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [zarazhangrui/frontend-slides](https://github.com/zarazhangrui/frontend-slides) | 28,749 | 用编码 Agent 生成精美 HTML 演示文稿的 Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [AgriciDaniel/claude-seo](https://github.com/AgriciDaniel/claude-seo) | 16,325 | 开源 SEO 分析 Claude 插件/技能包。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [AgriciDaniel/claude-obsidian](https://github.com/AgriciDaniel/claude-obsidian) | 14,635 | Obsidian + Claude 自组织第二大脑技能包。 | MIT | 多 | 仅索引 · 上游可访问 |
| [AgriciDaniel/claude-ads](https://github.com/AgriciDaniel/claude-ads) | 8,735 | 跨 12 广告平台的付费媒体运营 Claude Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [eugeniughelbur/obsidian-second-brain](https://github.com/eugeniughelbur/obsidian-second-brain) | 4,324 | Obsidian 明文第二大脑：跨 CLI Agent 持久记忆技能包。 | MIT | 3 | 仅索引 · 上游可访问 |
| [AvdLee/SwiftUI-Agent-Skill](https://github.com/AvdLee/SwiftUI-Agent-Skill) | 3,491 | SwiftUI 专家 Agent Skill（marketplace/npx）。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [vuejs-ai/skills](https://github.com/vuejs-ai/skills) | 2,822 | Vue 3 开发 Agent Skills 集合。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [indranilbanerjee/digital-marketing-pro](https://github.com/indranilbanerjee/digital-marketing-pro) | 793 | 数字营销专业 Agent Skills。 | MIT | 163 | 仅索引 · 上游可访问 |
| [GarethManning/education-agent-skills](https://github.com/GarethManning/education-agent-skills) | 731 | 教育领域 Agent Skills。 | NOASSERTION | 20 | 仅索引 · 上游可访问 |
| [onmax/nuxt-skills](https://github.com/onmax/nuxt-skills) | 706 | Nuxt 前端 Agent Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [Orkas-AI/Orkas-VideoStudio](https://github.com/Orkas-AI/Orkas-VideoStudio) | 491 | Orkas 视频工作室 Agent Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [educlopez/ui-craft](https://github.com/educlopez/ui-craft) | 313 | UI Craft 设计质量系统 Agent Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [Infrasity-Labs/dev-gtm-claude-skills](https://github.com/Infrasity-Labs/dev-gtm-claude-skills) | 122 | 开发者 GTM Claude Skills。 | MIT | 3 | 仅索引 · 上游可访问 |
| [emaynard/claude-family-history-research-skill](https://github.com/emaynard/claude-family-history-research-skill) | 108 | 家族史/谱系研究 Claude Skill。 | NOASSERTION | 1+ | 仅索引 · 上游可访问 |
| [kgraph57/mckinsey-style-visualization-skill](https://github.com/kgraph57/mckinsey-style-visualization-skill) | 94 | 麦肯锡风格可视化 Agent Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [shepsci/kaggle-skill](https://github.com/shepsci/kaggle-skill) | 85 | Kaggle 竞赛工作流 Agent Skill。 | MIT | 3 | 仅索引 · 上游可访问 |
| [longsizhuo/openInvest](https://github.com/longsizhuo/openInvest) | 83 | 金融/投资研究 Agent Skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [plasma-ai/wiki](https://github.com/plasma-ai/wiki) | 82 | Plasma Wiki 第二大脑 Agent 技能包。 | GPL-3.0 | 多 | 仅索引 · 上游可访问 |
| [mykpono/ultimate-seo-geo](https://github.com/mykpono/ultimate-seo-geo) | 74 | 面向 AI Agent 的 SEO/GEO 分析与优化技能包。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [TomGranot/hubspot-admin-skills](https://github.com/TomGranot/hubspot-admin-skills) | 70 | HubSpot CRM 管理 Agent Skills。 | MIT | 37 | 仅索引 · 上游可访问 |
| [dreamrec/LivePilot](https://github.com/dreamrec/LivePilot) | 67 | Ableton Live 音乐制作 Agent/MCP 技能插件。 | NOASSERTION | 1+ | 仅索引 · 上游可访问 |
| [muthuishere/hand-drawn-diagrams](https://github.com/muthuishere/hand-drawn-diagrams) | 65 | 手绘风格图表生成 Agent Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [AlterLab-IEU/AlterLab-Academic-Skills](https://github.com/AlterLab-IEU/AlterLab-Academic-Skills) | 64 | 学术研究 AlterLab Agent Skills。 | MIT | 20 | 仅索引 · 上游可访问 |
| [Ericyoung-183/alpha-insights](https://github.com/Ericyoung-183/alpha-insights) | 59 | Alpha Insights 投资洞察 Agent Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [sergebulaev/x-skills](https://github.com/sergebulaev/x-skills) | 56 | X/Twitter 相关 Agent Skills。 | MIT | 9 | 仅索引 · 上游可访问 |
| [dembrandt/dembrandt-skills](https://github.com/dembrandt/dembrandt-skills) | 52 | Dembrandt 设计向 Agent Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [JanYork/llm-wiki-cli](https://github.com/JanYork/llm-wiki-cli) | 52 | LLM Wiki CLI 第二大脑/知识库 Agent 技能。 | Apache-2.0 | 1+ | 仅索引 · 上游可访问 |
| [takechanman1228/claude-ecom](https://github.com/takechanman1228/claude-ecom) | 49 | 电商运营 Claude Agent Skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [liuyuexi1987/shenlun-review-pro](https://github.com/liuyuexi1987/shenlun-review-pro) | 44 | 申论材料解析/作答批改 Claude 插件。 | NOASSERTION | 多 | 仅索引 · 上游可访问 |
| [naorsabag/openhop](https://github.com/naorsabag/openhop) | 42 | OpenHop 动画数据流图 Claude Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [brycewang-stanford/many-ppt-skills](https://github.com/brycewang-stanford/many-ppt-skills) | 40 | AI 幻灯片 Skill 对比选型注册表。 | Apache-2.0 | 1+ | 仅索引 · 上游可访问 |
| [jinwx/weather-data-skills](https://github.com/jinwx/weather-data-skills) | 37 | 气象数据 Agent Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [SupercmoHQ/superCMO-skills](https://github.com/SupercmoHQ/superCMO-skills) | 33 | SuperCMO 营销 Agent Skills。 | Apache-2.0 | 1+ | 仅索引 · 上游可访问 |
| [hugohe3/ppt-master](https://github.com/hugohe3/ppt-master) | 52,076 | 文档/主题一键生成原生 PowerPoint 的 AI PPT Agent Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [alchaincyf/huashu-design](https://github.com/alchaincyf/huashu-design) | 23,887 | 花书设计：Claude Code 里 HTML 原生高保真原型/幻灯片/动画 Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [teng-lin/notebooklm-py](https://github.com/teng-lin/notebooklm-py) | 19,152 | NotebookLM 非官方 Python API + 可安装 agentic Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [FreedomIntelligence/OpenClaw-Medical-Skills](https://github.com/FreedomIntelligence/OpenClaw-Medical-Skills) | 2,992 | 大型开源医疗 AI Skills 库（OpenClaw）。 | MIT | 多 | 仅索引 · 上游可访问 |
| [Agentchengfeng/chengfeng-videocut-skills](https://github.com/Agentchengfeng/chengfeng-videocut-skills) | 2,971 | 用 Claude Code Skills 做的视频剪辑 Agent。 | Apache-2.0 | 1+ | 仅索引 · 上游可访问 |
| [AgriciDaniel/claude-blog](https://github.com/AgriciDaniel/claude-blog) | 2,057 | 博客写作 Claude 插件/技能套件（多 sub-skills + agents）。 | MIT | 2 | 仅索引 · 上游可访问 |
| [appeeky/aso-skills](https://github.com/appeeky/aso-skills) | 1,826 | App Store Optimization / 应用营销 Agent Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [tigerless-labs/autoharness](https://github.com/tigerless-labs/autoharness) | 1,682 | 从真实会话蒸馏并自我更新的 Claude Code Skill 层。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [BehiSecc/VibeSec-Skill](https://github.com/BehiSecc/VibeSec-Skill) | 1,260 | 安全优先编码 Skill：把漏洞狩猎经验注入写作流程（防御向）。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [JuneYaooo/gpt-image2-ppt-skills](https://github.com/JuneYaooo/gpt-image2-ppt-skills) | 1,247 | 用 gpt-image-2 仿制/生成 PPT 版式的 Skills。 | Apache-2.0 | 1+ | 仅索引 · 上游可访问 |
| [GPTomics/bioSkills](https://github.com/GPTomics/bioSkills) | 1,199 | 生物信息学 Agent Skills（SKILL.md 集合）。 | MIT | 1+ | 仅索引 · 上游已归档 |
| [alchaincyf/x-mentor-skill](https://github.com/alchaincyf/x-mentor-skill) | 1,194 | X/Twitter 运营方法论主题 Skill（女娲非人类蒸馏作品）。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [coji/natural-japanese](https://github.com/coji/natural-japanese) | 965 | 让日文职场写作更自然易读的 Agent Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [alchaincyf/steve-jobs-skill](https://github.com/alchaincyf/steve-jobs-skill) | 944 | 乔布斯认知操作系统 Skill（女娲蒸馏，含心智模型与启发式）。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [Raymondhou0917/speak-human-tw](https://github.com/Raymondhou0917/speak-human-tw) | 932 | 繁中去 AI 腔改写 Skill（含中国用语/标点校正）。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [Anionex/dsh-vision-toolkit](https://github.com/Anionex/dsh-vision-toolkit) | 853 | DeepSeek Harness 视觉工具箱 Skill/插件。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [zenstory-ai/novel-to-game](https://github.com/zenstory-ai/novel-to-game) | 755 | 小说改编为可玩游戏的 Agent Skills 套件。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [LB623/no-negative-echo](https://github.com/LB623/no-negative-echo) | 741 | 减少被否决方案残留于标题/commit/PR 的 Codex Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [AmazingAng/old-coder](https://github.com/AmazingAng/old-coder) | 710 | 证据优先的老派工程策略 Skill（先跑验收再读代码）。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [heliocosta-dev/revenue-centric-design](https://github.com/heliocosta-dev/revenue-centric-design) | 669 | 面向 SaaS 转化与行为科学的产品设计 Skills。 | Other | 1+ | 仅索引 · 上游可访问 |
| [chubbyguan/chubbyskills](https://github.com/chubbyguan/chubbyskills) | 657 | 中文全渠道内容采集进个人知识库的 13 个 AI Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [sparklabx/drawio-ai-kit](https://github.com/sparklabx/drawio-ai-kit) | 638 | 教 Agent 画正确美观 draw.io 图的 Skill 工具包。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [Light0305/Light-skills](https://github.com/Light0305/Light-skills) | 589 | 科研/竞赛/创新项目工作流 Skill 包。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [ayi-ai/nie-grassroots-logic](https://github.com/ayi-ai/nie-grassroots-logic) | 544 | 聂·基层运行逻辑方法论工具箱 Agent Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [NoizAI/skills](https://github.com/NoizAI/skills) | 524 | 让 Agent 以更自然语音说话/喊话的 Skills。 | Other | 6+ | 仅索引 · 上游可访问 |
| [Jaycheng1103/chatgpt-video-editing-skills](https://github.com/Jaycheng1103/chatgpt-video-editing-skills) | 518 | ChatGPT/Codex 可验证短影音剪辑环境 Skills。 | MIT | 2 | 仅索引 · 上游可访问 |
| [Johell1NS/browser-search](https://github.com/Johell1NS/browser-search) | 513 | SearXNG + 浏览器自动化的 Agent 联网搜索 Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [alchaincyf/elon-musk-skill](https://github.com/alchaincyf/elon-musk-skill) | 503 | 马斯克认知操作系统 Skill（女娲蒸馏）。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [OSideMedia/higgsfield-ai-prompt-skill](https://github.com/OSideMedia/higgsfield-ai-prompt-skill) | 493 | Higgsfield 电影级视频提示词 Skill（多子技能）。 | MIT | 多 | 仅索引 · 上游可访问 |
| [Yuzzyuk/marketing-os](https://github.com/Yuzzyuk/marketing-os) | 475 | 一整套营销部门能力封装为单个 Claude Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [yanhua1010/self-media-content-workflow](https://github.com/yanhua1010/self-media-content-workflow) | 474 | 模块化自媒体内容生产与经营 Skills。 | MIT | 9+ | 仅索引 · 上游可访问 |
| [bitwize-music-studio/claude-ai-music-skills](https://github.com/bitwize-music-studio/claude-ai-music-skills) | 471 | Suno 人机音乐制作工作流 Claude Skills。 | Other | 1+ | 仅索引 · 上游可访问 |
| [limingrui679-design/high-stakes-analytics-decision-lab](https://github.com/limingrui679-design/high-stakes-analytics-decision-lab) | 452 | 高风险决策的数据剖析与可视化分析 Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [tt-a1i/simplify-codebase](https://github.com/tt-a1i/simplify-codebase) | 437 | 证明并移除代码库偶然复杂度的 Agent Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [EvoScientist/EvoSkills](https://github.com/EvoScientist/EvoSkills) | 434 | 为 EvoScientist 扩展的可安装科研 Skill/知识包。 | Apache-2.0 | 1+ | 仅索引 · 上游可访问 |
| [reticlehq/reticle](https://github.com/reticlehq/reticle) | 433 | 给 Agent 运行时感知 Web/桌面应用的验证 Skills。 | Apache-2.0 | 1+ | 仅索引 · 上游可访问 |
| [rollingSirius/equity-research-skill](https://github.com/rollingSirius/equity-research-skill) | 430 | 深度个股/财报研究与可复现估值 Skill（美/港/A）。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [Adkid-Zephyr/anti-defensive-writing-Skill](https://github.com/Adkid-Zephyr/anti-defensive-writing-Skill) | 396 | 学术论文去防御性写作的轻量 Skill。 | MIT | 2 | 仅索引 · 上游可访问 |
| [DougTrajano/pydantic-ai-skills](https://github.com/DougTrajano/pydantic-ai-skills) | 368 | 在 pydantic-ai 中接入 Agent Skills 标准。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [alchaincyf/munger-skill](https://github.com/alchaincyf/munger-skill) | 358 | 芒格多元思维模型 Skill（女娲蒸馏）。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [AlmogBaku/debug-skill](https://github.com/AlmogBaku/debug-skill) | 317 | 调试向 Agent Skill（npx/skills.sh）。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [EveryInc/charlie-cfo-skill](https://github.com/EveryInc/charlie-cfo-skill) | 309 | 面向创业公司的 CFO 财务管理 Claude Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [Lupynow/math-modeling-skills](https://github.com/Lupynow/math-modeling-skills) | 305 | 数学建模竞赛全流程工具链 Skills（国赛/美赛）。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [alchaincyf/karpathy-skill](https://github.com/alchaincyf/karpathy-skill) | 298 | Karpathy 认知操作系统 Skill（女娲蒸馏）。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [alchaincyf/trump-skill](https://github.com/alchaincyf/trump-skill) | 265 | 特朗普谈判与权力分析框架 Skill（女娲蒸馏）。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [alchaincyf/feynman-skill](https://github.com/alchaincyf/feynman-skill) | 264 | 费曼学习/教学思维 Skill（女娲蒸馏）。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [andylizf/nonstop](https://github.com/andylizf/nonstop) | 263 | Claude Code 持续自主工作模式插件/Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [alchaincyf/naval-skill](https://github.com/alchaincyf/naval-skill) | 242 | Naval 财富/杠杆人生哲学 Skill（女娲蒸馏）。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [Aboudjem/humanizer-skill](https://github.com/Aboudjem/humanizer-skill) | 214 | 开源去 AI 写作痕迹/检测 Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [rileyhilliard/rr](https://github.com/rileyhilliard/rr) | 195 | 远端同步跑命令的 Claude 插件/Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [Bomx/distribb-skill](https://github.com/Bomx/distribb-skill) | 185 | AI SEO 写作 Distribb CLI/多 Agent Skill。 | Other | 多 | 仅索引 · 上游可访问 |
| [mattgierhart/PRD-driven-context-engineering](https://github.com/mattgierhart/PRD-driven-context-engineering) | 182 | PRD 驱动上下文工程 / Memory 基建 Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [leeguooooo/cross-request-master](https://github.com/leeguooooo/cross-request-master) | 171 | YApi 浏览器插件 + YApi Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [alchaincyf/zhang-yiming-skill](https://github.com/alchaincyf/zhang-yiming-skill) | 167 | 张一鸣认知操作系统 Skill（女娲蒸馏）。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [Square-Zero-Labs/video-prompting-skill](https://github.com/Square-Zero-Labs/video-prompting-skill) | 165 | 视频模型提示词 Agent Skill。 | Apache-2.0 | 1+ | 仅索引 · 上游可访问 |
| [bartekpucek/miodkuj](https://github.com/bartekpucek/miodkuj) | 161 | 含 marketplace 的 Claude 插件技能包。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [Digidai/product-manager-skills](https://github.com/Digidai/product-manager-skills) | 157 | SaaS 指标诊断等 PM Skills（多 Agent）。 | Other | 1+ | 仅索引 · 上游可访问 |
| [Mark393295827/third-brain-v7-skills](https://github.com/Mark393295827/third-brain-v7-skills) | 139 | Agent Wiki + 工程 Skills 第三脑包。 | MIT | 13+ | 仅索引 · 上游可访问 |
| [Alisa0808/vibe-creating-skill](https://github.com/Alisa0808/vibe-creating-skill) | 137 | 双语 AI 视频提示词改写 Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [0xE1337/thesis-figure-skill](https://github.com/0xE1337/thesis-figure-skill) | 130 | 论文文本自动生成投稿级 LaTeX 图 Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [alchaincyf/taleb-skill](https://github.com/alchaincyf/taleb-skill) | 119 | 塔勒布反脆弱/风险思维 Skill（女娲蒸馏）。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [alchaincyf/mrbeast-skill](https://github.com/alchaincyf/mrbeast-skill) | 109 | MrBeast 内容创造方法论 Skill（女娲蒸馏）。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [obra/claude-session-driver](https://github.com/obra/claude-session-driver) | 107 | 启动/控制/监控其他 Claude Code 会话的 Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [opentrace/opentrace](https://github.com/opentrace/opentrace) | 106 | 知识图谱平台附带的 Agent marketplace Skills。 | Apache-2.0 | 1+ | 仅索引 · 上游可访问 |
| [bmad-code-org/bmad-method-test-architecture-enterprise](https://github.com/bmad-code-org/bmad-method-test-architecture-enterprise) | 96 | BMAD 方法测试架构企业增强 Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [alchaincyf/paul-graham-skill](https://github.com/alchaincyf/paul-graham-skill) | 95 | Paul Graham 认知操作系统 Skill（女娲蒸馏）。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [nathankim0/clean-architecture-skills](https://github.com/nathankim0/clean-architecture-skills) | 88 | 整洁架构评审与设计 Claude Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [KerberosClaw/kc_ai_skills](https://github.com/KerberosClaw/kc_ai_skills) | 79 | 中文优先的 Claude/Codex 实用 AI Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [crittylabs/critty](https://github.com/crittylabs/critty) | 79 | 评审 AI 生成代码/方案的 TUI（含 marketplace）。 | Other | 1+ | 仅索引 · 上游可访问 |
| [Ashutos1997/claude-design-auditor-skill](https://github.com/Ashutos1997/claude-design-auditor-skill) | 75 | 按 19 条设计规则审计界面的 Claude Skill。 | Other | 1+ | 仅索引 · 上游可访问 |
| [ujjwalredd/Dopamine](https://github.com/ujjwalredd/Dopamine) | 69 | 仿人类多巴胺调度的 Agent Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [HeshamFS/materials-simulation-skills](https://github.com/HeshamFS/materials-simulation-skills) | 66 | 计算材料学 Agent Skills。 | Apache-2.0 | 1+ | 仅索引 · 上游可访问 |
| [Dianel555/DSkills](https://github.com/Dianel555/DSkills) | 64 | CLI 工具类 AI 编程助手 Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [heleninsights-dot/phd-deepread-workflow](https://github.com/heleninsights-dot/phd-deepread-workflow) | 61 | 博士生精读文献 CLI 工作流 Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [KieranGao/general-readme-skill](https://github.com/KieranGao/general-readme-skill) | 61 | 为任意项目生成专业 README 的 Skill。 | MIT | 1+ | 仅索引 · 不可访问，保留历史 |
| [Equilateral-AI/equilateral-agents-open-core](https://github.com/Equilateral-AI/equilateral-agents-open-core) | 59 | 多 Agent 编排开源核心（含可安装 Skills）。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [btachinardi/church](https://github.com/btachinardi/church) | 58 | 整洁代码「教团」式 subagents/插件包。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [suntay44/buildable-plugin-skills](https://github.com/suntay44/buildable-plugin-skills) | 53 | 本地优先 AI 应用构建脑（Claude 插件 Skills）。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [Rtur2003/Claude-Code-Promts-Skills](https://github.com/Rtur2003/Claude-Code-Promts-Skills) | 50 | 面向 Claude 编程 Agent 的生产级提示词/Skills 库。 | MIT | 5+ | 仅索引 · 上游可访问 |
| [alchaincyf/ilya-sutskever-skill](https://github.com/alchaincyf/ilya-sutskever-skill) | 49 | Ilya Sutskever 研究品味/AI 安全思维 Skill（女娲蒸馏）。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [memi-design/memi](https://github.com/memi-design/memi) | 40 | 面向 Agent 的设计上下文层 Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [latentwill/ideonomy-skill](https://github.com/latentwill/ideonomy-skill) | 39 | Patrick 创意展开方法论 Claude Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [powerofjinbo/phdtaketaketake](https://github.com/powerofjinbo/phdtaketaketake) | 32 | 博士导师匹配导向的连接优先 Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [reqvire-org/reqvire](https://github.com/reqvire-org/reqvire) | 19 | 语义工程框架附带的 marketplace Skills。 | Apache-2.0 | 1+ | 仅索引 · 上游可访问 |
| [bmad-labs/skills](https://github.com/bmad-labs/skills) | 15 | 可安装 Agent Skill/插件包（README 含安装证明）。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd) | 27,134 | ADHD 友好输出 Skill：减少废话、把答案前置。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [wanshuiyin/Auto-claude-code-research-in-sleep](https://github.com/wanshuiyin/Auto-claude-code-research-in-sleep) | 15,741 | ARIS：睡眠/后台自动科研的轻量 Markdown Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [Zeejay0/gathered-scenes-zine-skill](https://github.com/Zeejay0/gathered-scenes-zine-skill) | 4,811 | 收集场景并生成 zine/小册的 Agent Skill。 | Other | 1+ | 仅索引 · 上游可访问 |
| [vinvcn/mattpocock-skills-zh-CN](https://github.com/vinvcn/mattpocock-skills-zh-CN) | 3,972 | mattpocock/skills 简体中文本地化 Skills。 | Other | 1+ | 仅索引 · 上游可访问 |
| [nowork-studio/notfair-plugin](https://github.com/nowork-studio/notfair-plugin) | 3,452 | 开源 SEO/GEO/营销 Agent Skills 插件。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [Sahir619/fable-method](https://github.com/Sahir619/fable-method) | 2,274 | Claude Fable 工作流蒸馏为可安装 Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [HUANGCHIHHUNGLeo/claude-real-video](https://github.com/HUANGCHIHHUNGLeo/claude-real-video) | 2,119 | 让 Agent 真正「看懂」视频的场景化 Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [feiskyer/claude-code-settings](https://github.com/feiskyer/claude-code-settings) | 1,646 | Claude Code 技能/子代理与配置模板合集。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [Klotzkette/claude-fuer-deutsches-recht](https://github.com/Klotzkette/claude-fuer-deutsches-recht) | 1,551 | 面向德国法律场景的实验性 Claude Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [skills-directory/skill-codex](https://github.com/skills-directory/skill-codex) | 1,424 | 把提示委托给 Codex 的 Claude Code Skill。 | Other | 1+ | 仅索引 · 上游可访问 |
| [mem9-ai/mem9](https://github.com/mem9-ai/mem9) | 1,206 | OpenClaw 无限记忆官方插件/Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [ClawBio/ClawBio](https://github.com/ClawBio/ClawBio) | 1,125 | 生物信息学原生 AI Agent Skills 库。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [Bhanunamikaze/Agentic-SEO-Skill](https://github.com/Bhanunamikaze/Agentic-SEO-Skill) | 890 | 面向 Antigravity/Codex/Claude 的 LLM 优先 SEO 分析 Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [plugin87/ux-ui-agent-skills](https://github.com/plugin87/ux-ui-agent-skills) | 879 | 高级设计架构师 UX/UI Agent Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [nexscope-ai/eCommerce-Skills](https://github.com/nexscope-ai/eCommerce-Skills) | 861 | 电商研究/营销自动化 Agent Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [ZhangHanDong/makepad-skills](https://github.com/ZhangHanDong/makepad-skills) | 747 | Makepad/Robius/MolyKit 应用开发 Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [learnwithu/mingli-master](https://github.com/learnwithu/mingli-master) | 713 | 紫微斗数命盘解读与可视化 HTML Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [rshankras/claude-code-apple-skills](https://github.com/rshankras/claude-code-apple-skills) | 700 | Apple 平台（iOS/macOS）开发 Claude Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [evanca/flutter-ai-rules](https://github.com/evanca/flutter-ai-rules) | 633 | Flutter AI Skills/Rules（多 Agent）。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [memvid/claude-brain](https://github.com/memvid/claude-brain) | 575 | Memvid 官方 Claude Code 记忆插件 Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [axtonliu/smart-illustrator](https://github.com/axtonliu/smart-illustrator) | 553 | 文章智能配图与位置检测 Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [24kchengYe/human-skill-tree](https://github.com/24kchengYe/human-skill-tree) | 545 | 终身学习技能树（30+ human skills）Agent Skills。 | MIT | 30+ | 仅索引 · 上游可访问 |
| [michalparkola/tapestry-skills](https://github.com/michalparkola/tapestry-skills) | 538 | 下载文章/PDF/YouTube 等资料的 Tapestry Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [joeseesun/qiaomu-design](https://github.com/joeseesun/qiaomu-design) | 532 | 乔木设计：反 AI 味设计与风格系统 Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [ancoleman/ai-design-components](https://github.com/ancoleman/ai-design-components) | 518 | AI 辅助 UI/UX 与后端组件设计 Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [zenstory-ai/video-recap-skills](https://github.com/zenstory-ai/video-recap-skills) | 495 | 视频剪辑成解说回顾的 Claude Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [Ryze-AI-Adgent/open-seo-mcp-skills](https://github.com/Ryze-AI-Adgent/open-seo-mcp-skills) | 476 | 开源 SEO/GEO Claude Skills（含关键词/排名）。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [geekjourneyx/claude-design-card](https://github.com/geekjourneyx/claude-design-card) | 466 | 14 种版式设计卡片生成 Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [YurunChen/repo-docs-skills](https://github.com/YurunChen/repo-docs-skills) | 460 | 为编码 Agent 维护活文档/进度日志的 Skills。 | Other | 1+ | 仅索引 · 上游可访问 |
| [ViryaZheng/recomby-geo](https://github.com/ViryaZheng/recomby-geo) | 453 | GEO 领域 AI 员工开源 Skills 方案。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [jabrena/plinth](https://github.com/jabrena/plinth) | 435 | 现代 Java 企业工程 AI 原生工具包 Skills。 | Other | 1+ | 仅索引 · 上游可访问 |
| [geekjourneyx/hyperframes-motion-director](https://github.com/geekjourneyx/hyperframes-motion-director) | 433 | 中文优先 HyperFrames 动态视频 Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [boshu2/agentops](https://github.com/boshu2/agentops) | 433 | Agent 工程运维层便携 Skills。 | Apache-2.0 | 1+ | 仅索引 · 上游可访问 |
| [evolsb/claude-legal-skill](https://github.com/evolsb/claude-legal-skill) | 431 | 合同审查/CUAD 风险检测法律 Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [gcpdev/llm-council-skill](https://github.com/gcpdev/llm-council-skill) | 430 | 多 LLM 理事会头脑风暴 Skill。 | Other | 1+ | 仅索引 · 上游可访问 |
| [appautomaton/latex-arxiv-SKILL](https://github.com/appautomaton/latex-arxiv-SKILL) | 423 | 面向 arXiv 就绪论文的 LaTeX/科研 Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [seo-skills/seo-audit-skill](https://github.com/seo-skills/seo-audit-skill) | 415 | 332 条规则的综合 SEO 审计 CLI Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [waynesutton/builder-skills](https://github.com/waynesutton/builder-skills) | 404 | Convex 后端开发 Agent Skills。 | Apache-2.0 | 1+ | 仅索引 · 上游可访问 |
| [leopard627/fire-your-seo-agency](https://github.com/leopard627/fire-your-seo-agency) | 394 | 可替代 SEO 代理的 Agent Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [LukasNiessen/kubernetes-skill](https://github.com/LukasNiessen/kubernetes-skill) | 392 | Kubernetes 运维 Agent Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [jamditis/claude-skills-journalism](https://github.com/jamditis/claude-skills-journalism) | 386 | 新闻采写 Claude Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [fcakyon/phd-skills](https://github.com/fcakyon/phd-skills) | 385 | 博士研究工作流 Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [yanliudesign/offer-toolkit-skill](https://github.com/yanliudesign/offer-toolkit-skill) | 385 | 求职 Offer 工具箱 Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [dogwood-policy/dogwood](https://github.com/dogwood-policy/dogwood) | 383 | 政策/合规相关 Dogwood Claude 插件。 | Apache-2.0 | 1+ | 仅索引 · 上游可访问 |
| [testdino-hq/playwright-skill](https://github.com/testdino-hq/playwright-skill) | 359 | Playwright 测试 Agent Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [staskh/trading_skills](https://github.com/staskh/trading_skills) | 355 | 交易/量化相关 Agent Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [zhoushoujianwork/easyeda-agent](https://github.com/zhoushoujianwork/easyeda-agent) | 353 | EasyEDA 电路设计 Agent Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [athola/claude-night-market](https://github.com/athola/claude-night-market) | 335 | Claude 夜市 Skills 市场合集。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [joeseesun/qiaomu-cut-skill](https://github.com/joeseesun/qiaomu-cut-skill) | 330 | 乔木剪辑/视频剪 Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [cosai-oasis/project-codeguard](https://github.com/cosai-oasis/project-codeguard) | 329 | 安全 AI 编码 Project CodeGuard 插件。 | Other | 1+ | 仅索引 · 上游可访问 |
| [AThevon/genjutsu](https://github.com/AThevon/genjutsu) | 325 | Genjutsu Agent Skills 插件包。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [codeswithroh/tastemaker](https://github.com/codeswithroh/tastemaker) | 322 | 品味/设计品味 Agent Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [tachikomared/character-animation-creator-skill](https://github.com/tachikomared/character-animation-creator-skill) | 317 | 角色动画创建 Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [LukasNiessen/terrashark](https://github.com/LukasNiessen/terrashark) | 316 | Terraform/IaC Shark Skills（Claude/Codex）。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [datadrivenconstruction/DDC_Skills_for_AI_Agents_in_Construction](https://github.com/datadrivenconstruction/DDC_Skills_for_AI_Agents_in_Construction) | 303 | 建筑业 AI Agent Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [bevibing/socrates-skill](https://github.com/bevibing/socrates-skill) | 300 | 苏格拉底式提问/思辨 Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [BeamusWayne/simp-skill](https://github.com/BeamusWayne/simp-skill) | 300 | Simp 简化工作流 Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [sv-number/skills](https://github.com/sv-number/skills) | 296 | 可安装 Agent Skills 合集。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [AaravKashyap12/safe-project-approach](https://github.com/AaravKashyap12/safe-project-approach) | 293 | 可移植的项目规划 Skill（Codex/Claude）。 | MIT | 1+ | 仅索引 · 不可访问，保留历史 |
| [smixs/visual-skills](https://github.com/smixs/visual-skills) | 292 | 视觉设计 Agent Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [coldteadotai/pr-lens](https://github.com/coldteadotai/pr-lens) | 290 | PR 评审视角 Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [Rimagination/good-question](https://github.com/Rimagination/good-question) | 289 | 高质量提问 Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [likaku/Mck-ppt-design-skill](https://github.com/likaku/Mck-ppt-design-skill) | 268 | McKinsey 风格 PPT 设计 Skill。 | Other | 1+ | 仅索引 · 上游可访问 |
| [membranedev/application-skills](https://github.com/membranedev/application-skills) | 266 | 应用开发 Skills（含 ClawHub）。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [Bomx/super-video-maker-skill](https://github.com/Bomx/super-video-maker-skill) | 260 | 超级视频制作 Skill。 | Other | 1+ | 仅索引 · 上游可访问 |
| [Yeachan-Heo/My-Jogyo](https://github.com/Yeachan-Heo/My-Jogyo) | 244 | 科研目标→可复现 Jupyter 的科学研究插件。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [jiabaobei/skills-constitution](https://github.com/jiabaobei/skills-constitution) | 222 | Skills 宪章/规范合集。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [OrangeViolin/content-pipeline](https://github.com/OrangeViolin/content-pipeline) | 217 | 内容流水线 Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [kharmanskyi/open-steps](https://github.com/kharmanskyi/open-steps) | 216 | 开放步骤/流程 Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [luoling8192/technical-writing](https://github.com/luoling8192/technical-writing) | 212 | 技术写作 Agent Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [Wholiver/swiftui-design-skill](https://github.com/Wholiver/swiftui-design-skill) | 184 | SwiftUI 设计 Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [alexgreensh/repo-forensics](https://github.com/alexgreensh/repo-forensics) | 169 | 仓库取证/分析 Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [dbwls99706/ros2-engineering-skills](https://github.com/dbwls99706/ros2-engineering-skills) | 162 | ROS2 工程 Skills。 | Apache-2.0 | 1+ | 仅索引 · 上游可访问 |
| [csthink/dashmotion](https://github.com/csthink/dashmotion) | 160 | DashMotion 动效 Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [dososo/blcaptain-style-skill](https://github.com/dososo/blcaptain-style-skill) | 154 | BL Captain 风格写作 Skill。 | Other | 1+ | 仅索引 · 上游可访问 |
| [oil-oil/vibe-hub-skill](https://github.com/oil-oil/vibe-hub-skill) | 154 | Vibe Hub 设计/氛围 Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [jdforsythe/forge](https://github.com/jdforsythe/forge) | 151 | 科学组队：Mission/Agent/Skill Creator 套件。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [RollingGo-AI/rollinggo-hotel-skill-cn](https://github.com/RollingGo-AI/rollinggo-hotel-skill-cn) | 149 | 酒店运营中文 RollingGo Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [mujingquan835/Dawang-ppt](https://github.com/mujingquan835/Dawang-ppt) | 146 | 大石 AI PPT 生成 Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [op7418/guizang-sports-skill](https://github.com/op7418/guizang-sports-skill) | 137 | 归藏运动/体育主题 Skill。 | GPL-3.0 | 1+ | 仅索引 · 上游可访问 |
| [cognyai/claude-code-marketing-skills](https://github.com/cognyai/claude-code-marketing-skills) | 96 | Cogny 营销 Claude Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [Xquik-dev/tweetclaw](https://github.com/Xquik-dev/tweetclaw) | 91 | X/Twitter 相关 OpenClaw Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [wakatime/claude-code-wakatime](https://github.com/wakatime/claude-code-wakatime) | 91 | WakaTime Claude Code 用时追踪插件。 | Other | 1+ | 仅索引 · 上游可访问 |
| [eduardo-sl/go-agent-skills](https://github.com/eduardo-sl/go-agent-skills) | 71 | Go 语言工程 Agent Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [salespeak-ai/buyer-eval-skill](https://github.com/salespeak-ai/buyer-eval-skill) | 67 | 买方评估 Salespeak Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [typefully/agent-skills](https://github.com/typefully/agent-skills) | 57 | Typefully 官方写作/社交 Agent Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [scdenney/open-science-skills](https://github.com/scdenney/open-science-skills) | 54 | 社会科学开放科学方法 Agent Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [hanhuark/mechanical-engineering-research-skill](https://github.com/hanhuark/mechanical-engineering-research-skill) | 16 | 机械工程研究 Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [ariaxhan/kernel-claude](https://github.com/ariaxhan/kernel-claude) | 12 | Kernel Claude 插件 Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [brandondees/code-quality-atlas](https://github.com/brandondees/code-quality-atlas) | 9 | 代码质量地图 Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [bcanfield/agentic-tech-debt](https://github.com/bcanfield/agentic-tech-debt) | 8 | 技术债治理 Agent Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [lnvestor/twitr-skills](https://github.com/lnvestor/twitr-skills) | 8 | Twitter/X 相关 Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [tartinerlabs/skills](https://github.com/tartinerlabs/skills) | 7 | 可安装 Agent Skills 包。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [lltx/skills](https://github.com/lltx/skills) | 6 | 可安装 Agent Skills（npx）。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [Maksim-Burtsev/simple-man](https://github.com/Maksim-Burtsev/simple-man) | 5 | 可安装简易 Agent Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [axtonliu/axton-obsidian-visual-skills](https://github.com/axtonliu/axton-obsidian-visual-skills) | 3,568 | Axton Obsidian 可视化 Skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [jakubkrehel/make-interfaces-feel-better](https://github.com/jakubkrehel/make-interfaces-feel-better) | 3,329 | 界面细节打磨 Skill：动效/字体/触控热区/光学对齐等。 | Other | 1 | 仅索引 · 上游可访问 |
| [YouMind-OpenLab/nano-banana-pro-prompts-recommend-skill](https://github.com/YouMind-OpenLab/nano-banana-pro-prompts-recommend-skill) | 1,848 | Nano Banana Pro 提示词推荐 Skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [feichanggege/ecommerce-visual-copywriting-skill](https://github.com/feichanggege/ecommerce-visual-copywriting-skill) | 700 | 电商视觉文案设计 Skill：主图/详情分镜/图内文案与生图 Prompt。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [analogjs/angular-skills](https://github.com/analogjs/angular-skills) | 591 | Analog/Angular Agent Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [badseal/ssh-skill](https://github.com/badseal/ssh-skill) | 500 | 跨平台 SSH 工作流 Skill（Codex/Claude Code）。 | Other | 1+ | 仅索引 · 上游可访问 |
| [cookjohn/gs-skills](https://github.com/cookjohn/gs-skills) | 500 | Google Scholar 检索/引用/全文/Zotero 导出 Claude Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [skydoves/compose-performance-skills](https://github.com/skydoves/compose-performance-skills) | 496 | Jetpack Compose 性能优化 Agent Skills 合集。 | Other | 多 | 仅索引 · 上游可访问 |
| [agentenatalie/get-job.skill](https://github.com/agentenatalie/get-job.skill) | 494 | 求职实习 Skill：改简历、抠面经、面试准备。 | Other | 1+ | 仅索引 · 上游可访问 |
| [alonw0/web-asset-generator](https://github.com/alonw0/web-asset-generator) | 492 | 网站图标/App Icon/社媒图生成 Claude Skill。 | Other | 1+ | 仅索引 · 上游可访问 |
| [archlizheng/frontend-slides-editable](https://github.com/archlizheng/frontend-slides-editable) | 487 | 可编辑 HTML 演示文稿 Skill（拖拽缩放/导出）。 | Other | 1+ | 仅索引 · 上游可访问 |
| [leonardomso/rust-skills](https://github.com/leonardomso/rust-skills) | 486 | Rust 惯用写法 Agent Skills（多分类规则）。 | Other | 多 | 仅索引 · 上游可访问 |
| [aj-geddes/claude-code-bmad-skills](https://github.com/aj-geddes/claude-code-bmad-skills) | 485 | BMAD Method 的 Claude Code Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [Boom5426/Nature-Paper-Skills](https://github.com/Boom5426/Nature-Paper-Skills) | 481 | Nature 风格论文撰写/修订/审计 Agent Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [bentossell/visualise](https://github.com/bentossell/visualise) | 480 | 对话内联交互可视化（SVG/HTML/图表）Agent Skill。 | Other | 1 | 仅索引 · 上游可访问 |
| [blacktwist/social-media-skills](https://github.com/blacktwist/social-media-skills) | 480 | 社交媒体内容策略/创作/分析 Agent Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [yzddmr6/repo-analyzer](https://github.com/yzddmr6/repo-analyzer) | 479 | 开源项目深度架构分析 Agent Skill。 | Other | 1+ | 仅索引 · 上游可访问 |
| [claesbackman/AI-research-feedback](https://github.com/claesbackman/AI-research-feedback) | 477 | 学术研究评审 Claude Code Skills 合集。 | Other | 多 | 仅索引 · 上游可访问 |
| [managedcode/dotnet-skills](https://github.com/managedcode/dotnet-skills) | 477 | .NET 可安装技能目录与 CLI（Codex/Claude/Copilot/Gemini）。 | Other | 多 | 仅索引 · 上游可访问 |
| [himself65/trade-skills](https://github.com/himself65/trade-skills) | 449 | AI 交易相关 Skills 合集。 | Other | 多 | 仅索引 · 上游可访问 |
| [AvdLee/Swift-Testing-Agent-Skill](https://github.com/AvdLee/Swift-Testing-Agent-Skill) | 446 | Swift Testing 专注 Agent Skill（迁移/架构/现代测试）。 | Other | 1+ | 仅索引 · 上游可访问 |
| [waditu-tushare/skills](https://github.com/waditu-tushare/skills) | 445 | Tushare 金融数据 Skills 包。 | Other | 多 | 仅索引 · 上游可访问 |
| [bahayonghang/academic-writing-skills](https://github.com/bahayonghang/academic-writing-skills) | 441 | 学术写作后处理 Skills（格式/语法/去AI味/审稿）。 | Other | 5 | 仅索引 · 上游可访问 |
| [wyh0626/resume-optimizer](https://github.com/wyh0626/resume-optimizer) | 436 | 面向求职者的简历优化 Skill。 | Other | 1 | 仅索引 · 上游可访问 |
| [secondsky/sap-skills](https://github.com/secondsky/sap-skills) | 434 | SAP 开发生产级 Skills（BTP/CAP/Fiori/ABAP 等）。 | Other | 多 | 仅索引 · 上游可访问 |
| [palkan/layered-rails-skills](https://github.com/palkan/layered-rails-skills) | 428 | Layered Rails 架构实践 Agent Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [twostraws/Swift-Testing-Agent-Skill](https://github.com/twostraws/Swift-Testing-Agent-Skill) | 423 | Swift Testing Agent Skill（Claude/Codex 等）。 | Other | 1+ | 仅索引 · 上游可访问 |
| [BrianRWagner/ai-marketing-claude-code-skills](https://github.com/BrianRWagner/ai-marketing-claude-code-skills) | 408 | AI 营销 Claude Code Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [cclank/lanshu-awesome-ai-video-kit](https://github.com/cclank/lanshu-awesome-ai-video-kit) | 387 | 揽书 AI 视频工具包 Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [tizzy916/humanities-writing-companion](https://github.com/tizzy916/humanities-writing-companion) | 379 | 人文学科写作陪伴 Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [Kiterlin/anti-defensive-writing](https://github.com/Kiterlin/anti-defensive-writing) | 372 | 去防御性写作 Skill。 | Other | 1+ | 仅索引 · 上游可访问 |
| [zexuanw958-svg/travel-plan-viz](https://github.com/zexuanw958-svg/travel-plan-viz) | 362 | 旅行计划可视化 Skill。 | Other | 1+ | 仅索引 · 上游可访问 |
| [AgriciDaniel/claude-youtube](https://github.com/AgriciDaniel/claude-youtube) | 350 | YouTube 相关 Claude Skills。 | Other | 1+ | 仅索引 · 上游可访问 |
| [AlpacaLabsLLC/skills-for-architects](https://github.com/AlpacaLabsLLC/skills-for-architects) | 342 | 建筑/地产/职场策略 Claude Skills。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [Mr-funny/hbg-classical-poem-silk-video](https://github.com/Mr-funny/hbg-classical-poem-silk-video) | 324 | 古典诗词丝绸视频生成 Skill。 | Other | 1+ | 仅索引 · 上游可访问 |
| [jzOcb/writing-style-skill](https://github.com/jzOcb/writing-style-skill) | 264 | 写作风格 Skill 模板，内置从修改中自动学习规则。 | Other | 1+ | 仅索引 · 上游可访问 |
| [WenyuChiou/ai-research-skills](https://github.com/WenyuChiou/ai-research-skills) | 239 | 科研工作流通用 SKILL.md 目录（文献/设计/写作等）。 | Other | 多 | 仅索引 · 上游可访问 |
| [jakubkrehel/oklch-skill](https://github.com/jakubkrehel/oklch-skill) | 235 | OKLCH 颜色工作流 Agent Skill。 | Other | 1 | 仅索引 · 上游可访问 |
| [Kyure-A/agent-skills-nix](https://github.com/Kyure-A/agent-skills-nix) | 225 | Nix 相关 Agent Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [AgriciDaniel/claude-shorts](https://github.com/AgriciDaniel/claude-shorts) | 204 | 短视频 Shorts Claude Skills。 | Other | 1+ | 仅索引 · 上游可访问 |
| [ai4s-research/ai4s-skills](https://github.com/ai4s-research/ai4s-skills) | 204 | AI for Science 科研 Agent Skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [ahmedasmar/devops-claude-skills](https://github.com/ahmedasmar/devops-claude-skills) | 199 | DevOps Claude Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [anildash/better-documents](https://github.com/anildash/better-documents) | 162 | 商业文档沟通最佳实践 Claude Skill。 | Other | 1 | 仅索引 · 上游可访问 |
| [adaptyvbio/protein-design-skills](https://github.com/adaptyvbio/protein-design-skills) | 158 | 蛋白质设计 Agent Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [O0000-code/paper-search-pro](https://github.com/O0000-code/paper-search-pro) | 155 | 学术文献发现 Skill（多源检索与报告）。 | Other | 1+ | 仅索引 · 上游可访问 |
| [Yusuke710/manim-skill](https://github.com/Yusuke710/manim-skill) | 150 | Manim 动画制作 Agent Skill。 | Other | 1 | 仅索引 · 上游可访问 |
| [AIwithhassan/lets-scroll](https://github.com/AIwithhassan/lets-scroll) | 119 | 滚动驱动飞越落地页 Agent Skill。 | Other | 1+ | 仅索引 · 上游可访问 |
| [pillar-labs/sail-skill](https://github.com/pillar-labs/sail-skill) | 118 | SAIL AI 安全生命周期评估 Skill。 | Other | 1+ | 仅索引 · 上游可访问 |
| [DogInfantry/claude-skill-management-consultant-B1](https://github.com/DogInfantry/claude-skill-management-consultant-B1) | 110 | MBB 级管理咨询 Claude Skill/插件。 | Apache-2.0 | 3 | 仅索引 · 上游可访问 |
| [beiyuii/personal-api-skill](https://github.com/beiyuii/personal-api-skill) | 73 | 个人 API Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [fivetaku/claude-office-skills](https://github.com/fivetaku/claude-office-skills) | 70 | Excel/PowerPoint 办公建模 Claude Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [Yuki001/game-dev-skills](https://github.com/Yuki001/game-dev-skills) | 67 | 游戏开发 Agent Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [erfnzdeh/arvancloud-agent-skill](https://github.com/erfnzdeh/arvancloud-agent-skill) | 59 | ArvanCloud API Agent Skill（非官方）。 | Other | 1+ | 仅索引 · 上游可访问 |
| [mrSutivu/Unreal-Engine-5-C-Expert-Skills](https://github.com/mrSutivu/Unreal-Engine-5-C-Expert-Skills) | 59 | UE5 C++ 专家级 Agent Skills（大量 SKILL.md）。 | Other | 多 | 仅索引 · 上游可访问 |
| [Desko77/claude-code-skills-1c](https://github.com/Desko77/claude-code-skills-1c) | 55 | 1C 平台 Claude Code Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [ningzimu/codex-gpt-image](https://github.com/ningzimu/codex-gpt-image) | 55 | Codex OAuth 驱动 gpt-image 的 OpenClaw/Claude Skill。 | Other | 1 | 仅索引 · 上游可访问 |
| [ElmatadorZ/Money-Atlas-Intelligence-OS](https://github.com/ElmatadorZ/Money-Atlas-Intelligence-OS) | 54 | 金融宏观/地缘 Money Atlas Claude Skill。 | Other | 1+ | 仅索引 · 上游可访问 |
| [jeremylongshore/excel-analyst-pro-skill-md](https://github.com/jeremylongshore/excel-analyst-pro-skill-md) | 54 | 专业财务建模 Excel Claude Skill。 | Other | 1+ | 仅索引 · 上游可访问 |
| [tikoci/routeros-skills](https://github.com/tikoci/routeros-skills) | 53 | MikroTik RouterOS v7 Agent Skills。 | Other | 1+ | 仅索引 · 上游可访问 |
| [AVGVSTVS96/better-github-skill](https://github.com/AVGVSTVS96/better-github-skill) | 49 | 精简 GitHub 工作流 Agent Skill（少工具调用）。 | Other | 6 | 仅索引 · 上游可访问 |
| [LeadMagic/gtm-skills](https://github.com/LeadMagic/gtm-skills) | 48 | GTM 获客/增长 Agent Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [XieWxx/maxhub-api-skills](https://github.com/XieWxx/maxhub-api-skills) | 45 | MAXHUB API Skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [DeliciousBuding/xiaohongshu-skill](https://github.com/DeliciousBuding/xiaohongshu-skill) | 44 | 小红书浏览器工具箱 Skill（搜索/发布/互动等）。 | Other | 1+ | 仅索引 · 上游可访问 |
| [haidrrrry/compose-kotlin-agent-skills](https://github.com/haidrrrry/compose-kotlin-agent-skills) | 43 | Jetpack Compose/Kotlin Agent Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [kunhai1994/xhs-research](https://github.com/kunhai1994/xhs-research) | 42 | 小红书调研 Skill。 | Other | 1+ | 仅索引 · 上游可访问 |
| [EodHistoricalData/eodhd-claude-skills](https://github.com/EodHistoricalData/eodhd-claude-skills) | 38 | EODHD 金融数据 Claude Skills。 | Other | 1+ | 仅索引 · 上游可访问 |
| [skywain/trip-planner-skill](https://github.com/skywain/trip-planner-skill) | 37 | 可核验可预订行程规划 Agent Skill。 | Other | 1+ | 仅索引 · 上游可访问 |
| [matteotitta/genesys-skills](https://github.com/matteotitta/genesys-skills) | 36 | B2B SaaS GTM Claude Skills（内容/获客/SEO 等）。 | Other | 多 | 仅索引 · 上游可访问 |
| [AugustusW/audio-tldr-skill](https://github.com/AugustusW/audio-tldr-skill) | 35 | 音视频/播客本地转写摘要 Claude Skill。 | MIT | 4 | 仅索引 · 上游可访问 |
| [malkreide/socratic-method-skill](https://github.com/malkreide/socratic-method-skill) | 34 | 苏格拉底教学法 Claude Skill。 | Other | 1 | 仅索引 · 上游可访问 |
| [ilindaniel/impeccable-lite](https://github.com/ilindaniel/impeccable-lite) | 33 | 轻量 UI 品味约束 Skill（单 SKILL.md）。 | Other | 1 | 仅索引 · 上游可访问 |
| [tcsenpai/specification-website-skill](https://github.com/tcsenpai/specification-website-skill) | 27 | specification.website 离线打包 Agent Skill。 | Other | 1 | 仅索引 · 上游可访问 |
| [CrowdStrike/foundry-skills](https://github.com/CrowdStrike/foundry-skills) | 25 | CrowdStrike Falcon Foundry 应用构建 Skills。 | Other | 3 | 仅索引 · 上游可访问 |
| [Leehyunbin0131/claude-ros2-skills](https://github.com/Leehyunbin0131/claude-ros2-skills) | 19 | ROS2 Claude Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [novoads/agent-skills](https://github.com/novoads/agent-skills) | 14 | 营销向 AI 视频/图片广告 Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [EmblemCompany/Agent-skills](https://github.com/EmblemCompany/Agent-skills) | 12 | EmblemAI 官方 Agent Skills（多链加密工具）。 | MIT | 2 | 仅索引 · 上游可访问 |
| [Alexeyisme/hermes-spotify-skill](https://github.com/Alexeyisme/hermes-spotify-skill) | 11 | Hermes Agent 的 Spotify 播放控制 Skill。 | Other | 6 | 仅索引 · 上游可访问 |
| [AlterLab-IEU/AlterLab-FC-Skills](https://github.com/AlterLab-IEU/AlterLab-FC-Skills) | 11 | 传播学学生向 72 个 Claude Skills（公关/广告等）。 | MIT | 12 | 仅索引 · 上游可访问 |
| [0xArchiveIO/0xarchive-skill](https://github.com/0xArchiveIO/0xarchive-skill) | 10 | 0xArchive 市场数据 Skill（Hyperliquid/Lighter）。 | Other | 13 | 仅索引 · 上游可访问 |
| [Aznatkoiny/zAI-Skills](https://github.com/Aznatkoiny/zAI-Skills) | 9 | Claude Code 插件市场：AI/ML 与咨询框架 Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [CoinLobster/agent-skills](https://github.com/CoinLobster/agent-skills) | 9 | 加密货币鲸鱼流向解读 Agent Skills（无需 API Key）。 | MIT | 4 | 仅索引 · 上游可访问 |
| [BuildShipGrowRepeat/nextjs-sanity-blog-skill](https://github.com/BuildShipGrowRepeat/nextjs-sanity-blog-skill) | 8 | Next.js + Sanity SEO 博客 Claude Skill。 | Other | 1+ | 仅索引 · 上游可访问 |
| [Deibler/universal-design-principles](https://github.com/Deibler/universal-design-principles) | 8 | 42 条通用设计原则的可组合 Claude 插件/Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [kali20gakki/mindstudio-skills](https://github.com/kali20gakki/mindstudio-skills) | 8 | MindStudio Skills 包。 | Other | 多 | 仅索引 · 上游可访问 |
| [Amey-Thakur/AI-SKILLS](https://github.com/Amey-Thakur/AI-SKILLS) | 7 | 即插即用 AI 编程助手 Skills/提示词。 | MIT | 多 | 仅索引 · 上游可访问 |
| [AndreaBozzo/Ceres-Claude-Skill](https://github.com/AndreaBozzo/Ceres-Claude-Skill) | 7 | Ceres 相关 Claude Code Skill。 | Apache-2.0 | 2 | 仅索引 · 上游可访问 |
| [Benknightdark/neo-skills](https://github.com/Benknightdark/neo-skills) | 7 | 可安装 AI Agent 技能模组（语言/框架/DevOps/治理等）。 | Other | 2 | 仅索引 · 上游可访问 |
| [DotDebian/asd-ste100-skill](https://github.com/DotDebian/asd-ste100-skill) | 7 | 软件文档简化技术英语（STE）Claude Skill。 | MIT | 3 | 仅索引 · 上游可访问 |
| [IcyCreamDAS/shidi-skill](https://github.com/IcyCreamDAS/shidi-skill) | 7 | 师弟风格写作 Skill。 | Other | 1 | 仅索引 · 上游可访问 |
| [JohnWayneeee/casely-qa-skill](https://github.com/JohnWayneeee/casely-qa-skill) | 7 | Casely 问答/质检 Skill。 | Other | 1 | 仅索引 · 上游可访问 |
| [Aarvion-AI/stackwise-skills](https://github.com/Aarvion-AI/stackwise-skills) | 5 | Stackwise 技术栈 Agent Skills。 | MIT | 9 | 仅索引 · 上游可访问 |
| [Cristhianzl/claude-skills-czl](https://github.com/Cristhianzl/claude-skills-czl) | 5 | 实战 Claude Code 配置与 Skills 基线。 | MIT | 多 | 仅索引 · 上游可访问 |
| [HiMyNameIsDavidKim/prompt-triwizard-skill](https://github.com/HiMyNameIsDavidKim/prompt-triwizard-skill) | 5 | Prompt Triwizard 提示工程 Skill。 | Other | 1 | 仅索引 · 上游可访问 |
| [HideinbushZY/boss-zhipin-skill](https://github.com/HideinbushZY/boss-zhipin-skill) | 5 | BOSS 直聘求职相关 Skill。 | Other | 1 | 仅索引 · 上游可访问 |
| [Jason-chen-coder/dev-skills](https://github.com/Jason-chen-coder/dev-skills) | 5 | 开发向 Agent Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [KKenny0/card-skill](https://github.com/KKenny0/card-skill) | 5 | 卡片设计/生成 Skill。 | Other | 1 | 仅索引 · 上游可访问 |
| [Aident-AI/aident-skill](https://github.com/Aident-AI/aident-skill) | 4 | Aident Loadout：连接千级应用的 Agent Skill。 | MIT | 2 | 仅索引 · 上游可访问 |
| [Basic-XYZ/baku-skills](https://github.com/Basic-XYZ/baku-skills) | 2 | 我自己在真实工作流里跑过、觉得值得留下的 Agent Skills。 | MIT | 37 | 仅索引 · 上游可访问 |
| [ASOScan/aso-skills](https://github.com/ASOScan/aso-skills) | 1 | ASO（应用商店优化）Agent Skills。 | MIT | 20 | 仅索引 · 上游可访问 |
| [Imbad0202/academic-research-skills-codex](https://github.com/Imbad0202/academic-research-skills-codex) | 10,028 | Codex 原生学术研究 Skills 套件（人机协同科研工作流）。 | Other | 多 | 仅索引 · 上游可访问 |
| [op7418/NanoBanana-PPT-Skills](https://github.com/op7418/NanoBanana-PPT-Skills) | 3,235 | NanoBanana PPT Skills：AI 生成高质量 PPT 图/视频。 | MIT | 多 | 仅索引 · 上游可访问 |
| [op7418/Youtube-clipper-skill](https://github.com/op7418/Youtube-clipper-skill) | 2,176 | YouTube 剪辑/切片相关 Agent Skill。 | MIT | 多 | 仅索引 · 上游可访问 |
| [truongduy2611/app-store-preflight-skills](https://github.com/truongduy2611/app-store-preflight-skills) | 1,353 | App Store 上架预检 Agent Skills（拒审风险扫描）。 | Other | 多 | 仅索引 · 上游可访问 |
| [wshuyi/x-article-publisher-skill](https://github.com/wshuyi/x-article-publisher-skill) | 863 | 将 Markdown 文章发布到 X（Twitter）的 Claude Skill。 | Other | 多 | 仅索引 · 上游可访问 |
| [aiworkskills/wechat-article-skills](https://github.com/aiworkskills/wechat-article-skills) | 557 | 微信公众号全流程运营 Skills（选题/写稿/审稿/排版/配图/发布）。 | Apache-2.0 | 多 | 仅索引 · 上游可访问 |
| [codejunkie99/graph-engineering](https://github.com/codejunkie99/graph-engineering) | 478 | 知识图谱/任务图工程 Skill（9 阶段流水线与教学模式）。 | MIT | 多 | 仅索引 · 上游可访问 |
| [agiprolabs/claude-trading-skills](https://github.com/agiprolabs/claude-trading-skills) | 342 | 交易/DeFi/量化金融 Agent Skills（68+）。 | MIT | 68 | 仅索引 · 上游可访问 |
| [ognjengt/founder-skills](https://github.com/ognjengt/founder-skills) | 289 | 面向创始人的 Claude Skills 合集。 | Other | 多 | 仅索引 · 上游可访问 |
| [CosmoBlk/email-marketing-bible](https://github.com/CosmoBlk/email-marketing-bible) | 286 | 邮件营销 Claude Code Skill（大型资料库）。 | Other | 精选列表 | 仅索引 · 上游可访问 |
| [angieruiz17/claude-fintech-skills](https://github.com/angieruiz17/claude-fintech-skills) | 144 | 金融科技/交易与经纪基础设施 Claude Skills。 | MIT | 精选列表 | 仅索引 · 上游可访问 |
| [Hao0321/claude-skill-code-cleanup](https://github.com/Hao0321/claude-skill-code-cleanup) | 73 | 代码/Skill 清理与基准驱动研发 Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [robzolkos/skill-rails-upgrade](https://github.com/robzolkos/skill-rails-upgrade) | 54 | Rails 升级相关 Agent Skill。 | Other | 多 | 仅索引 · 上游可访问 |
| [modem-dev/skills](https://github.com/modem-dev/skills) | 53 | Modem Agent Skills（含可发现内容写作等）。 | MIT | 多 | 仅索引 · 上游可访问 |
| [moonlight-lupin/agent-skills](https://github.com/moonlight-lupin/agent-skills) | 51 | Hermes Agent Skills（研究/创意/生产力/DevOps）。 | MIT | 多 | 仅索引 · 上游可访问 |
| [Linked-API/linkedin-skills](https://github.com/Linked-API/linkedin-skills) | 48 | LinkedIn 自动化 Agent Skills（销售/社媒）。 | MIT | 多 | 仅索引 · 上游可访问 |
| [levineam/lastXdays-skill](https://github.com/levineam/lastXdays-skill) | 46 | 近 X 天主题调研 Claude Skill。 | MIT | 多 | 仅索引 · 上游可访问 |
| [shinpr/codex-workflows](https://github.com/shinpr/codex-workflows) | 37 | Codex 开发工作流 Skills/编排。 | MIT | 20 | 仅索引 · 上游可访问 |
| [Natan-Mohart/24-strategy-skills-for-claude](https://github.com/Natan-Mohart/24-strategy-skills-for-claude) | 37 | 24 个战略分析 Claude Skills。 | Other | 24 | 仅索引 · 上游可访问 |
| [WenyuChiou/agent-collab-skills](https://github.com/WenyuChiou/agent-collab-skills) | 25 | 多智能体协作 Claude Code marketplace Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [1102tools-dev/federal-contracting-skills](https://github.com/1102tools-dev/federal-contracting-skills) | 25 | 美国联邦采购/合同 Agent Skills。 | Other | 6 | 仅索引 · 不可访问，保留历史 |
| [marceloeatworld/nixos-ai-skill](https://github.com/marceloeatworld/nixos-ai-skill) | 22 | NixOS/Nix 生态文档驱动 Agent Skill。 | Other | 多 | 仅索引 · 上游可访问 |
| [KirKruglov/claude-skills-kit](https://github.com/KirKruglov/claude-skills-kit) | 18 | Claude Skills 工具包。 | MIT | 精选列表 | 仅索引 · 上游可访问 |
| [TheColliery/CoalMine](https://github.com/TheColliery/CoalMine) | 12 | 九项质量金丝雀 Skills + 自动节奏 hooks。 | Apache-2.0 | 6 | 仅索引 · 上游可访问 |
| [ciberjohn/Hermes-Skills](https://github.com/ciberjohn/Hermes-Skills) | 11 | Hermes Agent Skills（内容/图示/社媒/业务等）。 | Other | 多 | 仅索引 · 上游可访问 |
| [thatmike1/claude-skills](https://github.com/thatmike1/claude-skills) | 8 | 可复用情境化 Claude Skills。 | Other | 多 | 仅索引 · 上游可访问 |
| [lcrawfurd/claude-skills](https://github.com/lcrawfurd/claude-skills) | 8 | 学术论文/代码审阅与可复现审计 Skills。 | Other | 7 | 仅索引 · 上游可访问 |
| [Tygb99/claude-code-session-skills](https://github.com/Tygb99/claude-code-session-skills) | 8 | Claude Code 会话交接/查询/日志还原 Skills。 | MIT | 多 | 仅索引 · 不可访问，保留历史 |
| [Natan-Mohart/24-finance-skills-for-claude](https://github.com/Natan-Mohart/24-finance-skills-for-claude) | 7 | 24 个金融向 Claude Skills。 | MIT | 24 | 仅索引 · 上游可访问 |
| [obra/superpowers](https://github.com/obra/superpowers) | 280,619 | 方法论技能包：TDD、头脑风暴、子代理驱动开发等可组合工程纪律。 | MIT | 方法论技能包 | 仅索引 · 上游可访问 |
| [affaan-m/ECC](https://github.com/affaan-m/ECC) | 245,944 | Everything Claude Code 后继：技能/代理/命令/钩子插件市场。原名 everything-claude-code。 | MIT | 插件市场 / 采编 31 | 已采编 · 上游可访问 |
| [mattpocock/skills](https://github.com/mattpocock/skills) | 244,460 | Matt Pocock 给真工程师的可组合技能：grill-me、TDD、架构深化、分诊与规格化。 | MIT | 工程+生产力约 25+ | 仅索引 · 上游可访问 |
| [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | 91,569 | Addy Osmani 生产工程技能 25 条 + 9 条斜杠命令。 | MIT | 25 技能 + 9 命令 | 仅索引 · 上游可访问 |
| [kepano/obsidian-skills](https://github.com/kepano/obsidian-skills) | 47,713 | Obsidian 创始人维护：Markdown、Bases、JSON Canvas、CLI、Defuddle。 | MIT | 5 | 仅索引 · 上游可访问 |
| [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) | 46,549 | 营销向 Agent Skills（内容、SEO、增长等），README 列出约 50 条。 | MIT | 约 50 / 采编 14 | 已采编 · 上游可访问 |
| [K-Dense-AI/scientific-agent-skills](https://github.com/K-Dense-AI/scientific-agent-skills) | 41,900 | 科学计算技能库 v2.65.0：163 条技能 + 100+ 数据库/工具连接。 | MIT | 163 / 采编 41 | 已采编 · 上游可访问 |
| [wshobson/agents](https://github.com/wshobson/agents) | 39,345 | Claude Code 插件超集：94 插件、202 代理、183 技能、105 命令。 | MIT | 183 / 采编 29 | 已采编 · 上游可访问 |
| [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills) | 25,399 | 企业级 Claude 技能/代理/工具包，README 宣称 388 技能、118 代理、13 工具。 | MIT | 388 / 采编 158 | 已采编 · 上游可访问 |
| [phuryn/pm-skills](https://github.com/phuryn/pm-skills) | 25,913 | 产品经理技能市场：9 插件、68 技能与 42 条链式工作流。 | MIT | 68 | 仅索引 · 上游可访问 |
| [Orchestra-Research/AI-Research-SKILLs](https://github.com/Orchestra-Research/AI-Research-SKILLs) | 12,246 | AI 研究从选题到论文的开源技能库，README 宣称 98 条、23 个类别。 | MIT | 98 | 仅索引 · 上游可访问 |
| [Jeffallan/claude-skills](https://github.com/Jeffallan/claude-skills) | 11,292 | 全栈工程技能与工作流（README：67 技能、9 工作流）。 | MIT | 67 / 采编 4 | 已采编 · 上游可访问 |
| [deanpeters/Product-Manager-Skills](https://github.com/deanpeters/Product-Manager-Skills) | 6,783 | 77 条教学向 PM 框架技能 + 6 命令工作流；许可非商用共享。 | CC BY-NC-SA 4.0 | 77 | 仅索引 · 上游可访问 |
| [trailofbits/skills](https://github.com/trailofbits/skills) | 6,940 | Trail of Bits 安全工程技能（代码审计、威胁建模等）。 | CC-BY-SA-4.0 | 采编 12 | 已采编 · 上游可访问 |
| [antfu/skills](https://github.com/antfu/skills) | 5,829 | Anthony Fu 的 Vite/Nuxt/Vue 意见向技能集：手维护 + 文档生成 + 上游 vendored。 | MIT | 约 18 | 仅索引 · 上游可访问 |
| [tech-leads-club/agent-skills](https://github.com/tech-leads-club/agent-skills) | 5,107 | 经过校验的技能注册表 + CLI；引擎 MIT，TLC 技能 CC-BY-4.0。 | MIT / CC-BY-4.0 | 注册表+官方技能 | 仅索引 · 上游可访问 |
| [tradermonty/claude-trading-skills](https://github.com/tradermonty/claude-trading-skills) | 2,759 | 交易/量化工作流 Claude 技能包。 | MIT | 采编 16 | 已采编 · 上游可访问 |
| [aaron-he-zhu/aaron-marketing-skills](https://github.com/aaron-he-zhu/aaron-marketing-skills) | 2,713 | 120 条营销技能伞仓（叙事/SEO-GEO/社交/邮件/付费/达人/发布）。 | Apache-2.0 | 120 | 仅索引 · 上游可访问 |
| [aaron-he-zhu/seo-geo-claude-skills](https://github.com/aaron-he-zhu/seo-geo-claude-skills) | 185 | 路标仓：16 条 SEO/GEO 技能已迁入 aaron-marketing-skills；独立 20 技能线冻结于 v9.9.12。 | Apache-2.0 | 16 现行 / 采编 12 | 已采编 · 上游可访问 |
| [aklofas/kicad-happy](https://github.com/aklofas/kicad-happy) | 1,063 | KiCad PCB 设计 Agent Skills。 | MIT | 11 / 采编 8 | 已采编 · 上游可访问 |
| [jaechang-hits/SciAgent-Skills](https://github.com/jaechang-hits/SciAgent-Skills) | 359 | 生物医学科研技能，README 称 199 条生物技能，BixBench 约 92%。 | CC-BY-4.0 | 199 / 采编 77 | 已采编 · 上游可访问 |
| [OctagonAI/skills](https://github.com/OctagonAI/skills) | 125 | Octagon 金融分析技能 + Octagon MCP。 | MIT | 约 46 / 采编 46 | 已采编 · 上游可访问 |
| [voidful/academic-skills](https://github.com/voidful/academic-skills) | 126 | 学术研究技能（文献、写作、投稿等）。 | MIT | 7 / 采编 7 | 已采编 · 上游可访问 |
| [findscripter/everything-skills](https://github.com/findscripter/everything-skills) | 2 | 本项目：中文优先类书式技能大典，1108 条技能、11 卷插件市场。 | 混合（见 NOTICE） | 1108 | 本项目 · 上游可访问 |
| [JimLiu/baoyu-skills](https://github.com/JimLiu/baoyu-skills) | 25,579 | 宝玉自用内容创作技能集合（公众号、Markdown、小红书图文、PPT 等），带 .claude-plugin 与 skills/ 目录。 | MIT | 内容创作技能包 | 仅索引 · 上游可访问 |
| [EveryInc/compound-engineering-plugin](https://github.com/EveryInc/compound-engineering-plugin) | 24,771 | Compound Engineering：brainstorm→plan→work→review→compound 循环的 33 条技能，覆盖 Claude Code、Cursor、Codex、Copilot、OpenCode 等 14 宿主。 | MIT | 33 | 仅索引 · 上游可访问 |
| [rjs/shaping-skills](https://github.com/rjs/shaping-skills) | 1,425 | Basecamp Shape Up 方法论技能：framing-doc、kickoff-doc、shaping、breadboarding，给 Claude Code 做需求塑形。 | README 未单列 SPDX | 4 | 仅索引 · 上游已归档 |
| [himself65/finance-skills](https://github.com/himself65/finance-skills) | 3,278 | 金融分析/交易 Agent Skills：估值、财报、期权、社交只读源、TradingView/Hyperliquid 等插件组。 | MIT | 约 26 | 仅索引 · 上游可访问 |
| [samber/cc-skills-golang](https://github.com/samber/cc-skills-golang) | 3,143 | 生产级 Go 专用技能（风格、并发、测试、安全、samber/* 库等），评测宣称有技能 98% vs 无技能 57%。 | MIT | 约 46 | 仅索引 · 上游可访问 |
| [RKiding/Awesome-finance-skills](https://github.com/RKiding/Awesome-finance-skills) | 2,835 | AlphaEar 金融技能：新闻、行情、情绪、Kronos 预测、逻辑链可视化、研报；npx skills add。 | README 未单列 SPDX | 8 | 仅索引 · 上游可访问 |
| [eternityspring/shuohao-skills](https://github.com/eternityspring/shuohao-skills) | 2,535 | AI 短剧制作五段技能：大纲、角色、美术、剧本、分镜，软链到 Claude Code 与 Codex。 | Apache-2.0 | 5 | 仅索引 · 上游可访问 |
| [badlogic/pi-skills](https://github.com/badlogic/pi-skills) | 2,478 | pi-coding-agent 技能集，兼容 Claude Code/Codex/Amp/Droid：Brave 搜索、浏览器、Gmail/Calendar/Drive、转录等。 | MIT | 8 | 仅索引 · 上游可访问 |
| [wondelai/skills](https://github.com/wondelai/skills) | 2,079 | 畅销书框架蒸馏成商业/营销/UX/编码技能，README 宣称 50 技能 + 12 引导旅程。 | README 未单列 SPDX | 50 | 仅索引 · 上游可访问 |
| [emilkowalski/skills](https://github.com/emilkowalski/skills) | 34,707 | animations.dev 作者的设计/动效技能：emil-design-eng、animate、review-animations、apple-design 等。 | README 未单列 SPDX | 12 | 仅索引 · 上游可访问 |
| [titanwings/distilly](https://github.com/titanwings/distilly) | 24,265 | Distilly（原 Colleague Skill）：把人的经验蒸馏成可安装 Person Profile 技能，覆盖同事/关系/名人三族。 | MIT | 1 元技能（生成人设技能） | 仅索引 · 上游可访问 |
| [KKKKhazix/khazix-skills](https://github.com/KKKKhazix/khazix-skills) | 20,356 | 数字生命卡兹克自用 6 条技能：leader/storage-analyzer/aihot/neat-freak/hv-analysis/khazix-writer。 | MIT | 6 | 仅索引 · 上游可访问 |
| [Vincentwei1021/video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) | 7,064 | 电影感产品视频 Agent Skill：157 镜配方卡 + Remotion 模板，面向 Claude Code/Codex。 | README 未单列 SPDX | 1（配方库技能） | 仅索引 · 上游可访问 |
| [JimLiu/baoyu-design](https://github.com/JimLiu/baoyu-design) | 3,805 | 把 Claude Design 封装为本地 Agent Skill：高保真 UI/原型/PPT 输出独立 HTML，Cursor/Claude/Codex。 | MIT | 1（内置多工作流） | 仅索引 · 上游可访问 |
| [mohitagw15856/pm-claude-skills](https://github.com/mohitagw15856/pm-claude-skills) | 1,330 | 1153 条专业 Agent Skills（PRD/复盘到生活工作流），MIT，在 Anthropic 官方插件目录。 | MIT | 1153 | 仅索引 · 上游可访问 |
| [fivetaku/gptaku_plugins](https://github.com/fivetaku/gptaku_plugins) | 1,101 | GPTaku Claude Code 插件市场：17 插件（insane-search/design/review/research 等），韩英中日西多语 README。 | MIT | 17 插件 | 仅索引 · 上游可访问 |
| [BagelHole/DevOps-Security-Agent-Skills](https://github.com/BagelHole/DevOps-Security-Agent-Skills) | 944 | DevOps/安全/基础设施/合规 Agent Skills，README 宣称 160+。 | MIT | 160+ | 仅索引 · 上游可访问 |
| [data-goblin/power-bi-agentic-development](https://github.com/data-goblin/power-bi-agentic-development) | 887 | Power BI / Fabric 插件市场：11 插件（semantic-models/reports/pbip/fabric-cli 等），Claude Code 与 Copilot CLI。 | GPL-3.0 | 11 插件 | 仅索引 · 上游可访问 |
| [Neeeophytee/finding-unknowns-skills](https://github.com/Neeeophytee/finding-unknowns-skills) | 322 | Thariq Shihipar 未知项方法论 11 条技能；npx skills add + Claude/Codex 插件。非 Anthropic 官方。 | MIT | 11 | 仅索引 · 上游可访问 |
| [CloudWave818/ieee-skills](https://github.com/CloudWave818/ieee-skills) | 253 | 非官方 IEEE 论文工作流 10 条 Codex skills（summarize/writing/reviewer/experiment/figure 等）。 | MIT | 10 | 仅索引 · 上游可访问 |
| [JimLiu/science-skills](https://github.com/JimLiu/science-skills) | 225 | 宝玉 Claude Science 风格科学技能：alphafold/boltz/文献/单细胞/远程计算等。 | README 未单列 SPDX | 科学技能目录 | 仅索引 · 上游可访问 |
| [crawfordxx/xiaoma-durex-copywriter](https://github.com/crawfordxx/xiaoma-durex-copywriter) | 572 | 杜蕾斯式双层语义文案与海报 Skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Kronop/vibe-aso](https://github.com/Kronop/vibe-aso) | 349 | iOS App Store 优化与多语言 ASO 技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [carnot-tech/jinba-consulting-pptx-skill](https://github.com/carnot-tech/jinba-consulting-pptx-skill) | 239 | 咨询风 PPTX：62 型幻灯片目录与机械校验。 | MIT | 1 | 仅索引 · 上游可访问 |
| [GaZmagik/iso-24495](https://github.com/GaZmagik/iso-24495) | 171 | ISO 24495 简明语言写作与审计技能/插件。 | MIT | 7 | 仅索引 · 上游可访问 |
| [tigerless-labs/influencer-discovery](https://github.com/tigerless-labs/influencer-discovery) | 178 | 影响者发现与联系人富化管线技能。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [tigerless-labs/paper-radar](https://github.com/tigerless-labs/paper-radar) | 169 | 28 家科技公司 arXiv 论文雷达技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [phileiny/h3-storyboard-skill](https://github.com/phileiny/h3-storyboard-skill) | 154 | MiniMax H3 分镜与角色表演技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [machina-exm/film-studio-skills](https://github.com/machina-exm/film-studio-skills) | 111 | AI 影视制片管线：7 个可安装技能。 | 其他 | 7 | 仅索引 · 上游可访问 |
| [wanshuiyin/HERO-Anti-OverDefense](https://github.com/wanshuiyin/HERO-Anti-OverDefense) | 417 | HERO 反过度防御：粘贴式编码 Agent 契约。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [chrichuang218/ai-learning-coach](https://github.com/chrichuang218/ai-learning-coach) | 213 | Codex 项目制 AI 私教学习教练技能。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [T8mars/minimax-h3-prompt-skill-T8](https://github.com/T8mars/minimax-h3-prompt-skill-T8) | 197 | MiniMax H3/Seedance 2.0 创意 DNA 视频技能。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [appautomaton/document-SKILLs](https://github.com/appautomaton/document-SKILLs) | 157 | PDF/Excel/Word/PPTX 文档操作 Claude/Codex Skills。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [SerhiiKorniienko/bullshit-detector](https://github.com/SerhiiKorniienko/bullshit-detector) | 140 | 逐条核验音视频/文章的事实核查 Agent Skills。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [godot-fun/gai](https://github.com/godot-fun/gai) | 139 | 轻量 Godot 框架 + 出游戏 Agent Skills。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [Ovid/paad](https://github.com/Ovid/paad) | 110 | PAAD：把工程实践带回 AI 速度的 Claude 插件技能。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [LiarMTTT/TavernWeave](https://github.com/LiarMTTT/TavernWeave) | 105 | SillyTavern 角色卡工程非商业 Agent Skills。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [v2space-labs/shader-for-interfaces](https://github.com/v2space-labs/shader-for-interfaces) | 105 | 产品界面 GPU 特效设计/校验 Agent Skill。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [drpwchen/lecture-to-notes](https://github.com/drpwchen/lecture-to-notes) | 101 | 讲座录音→带时间戳结构化笔记+HTML 查看器。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [kwhi6693-web/photo-abstract-editorial](https://github.com/kwhi6693-web/photo-abstract-editorial) | 97 | 照片→忠实编辑风抽象艺术作品 Agent Skill。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [ahacker-1/cre-agent-skills](https://github.com/ahacker-1/cre-agent-skills) | 92 | 商业地产承销/尽调/融资工作流 Agent Skills。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [wuwangzhang1216/DirectorSKILL](https://github.com/wuwangzhang1216/DirectorSKILL) | 83 | AI 影视分镜/关键帧提示词（十位导演风）。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [aurorascharff/nextjs-app-architecture-skill](https://github.com/aurorascharff/nextjs-app-architecture-skill) | 82 | Next.js 16+ App Router 构建与审计技能。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [Ronvaknins/ableton-extensions-skill](https://github.com/Ronvaknins/ableton-extensions-skill) | 80 | Ableton Live 扩展脚手架/打包 Agent Skill。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [moonlin1213/muted-zine-poster-v01](https://github.com/moonlin1213/muted-zine-poster-v01) | 79 | 低饱和 zine 风纸海报图像生成 Agent Skill。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [jiankang1991/nsfc-benzi-audit](https://github.com/jiankang1991/nsfc-benzi-audit) | 78 | 国自然申请书初稿诊断 Agent Skill。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [mcpads/create-retro-game-kr-patch](https://github.com/mcpads/create-retro-game-kr-patch) | 78 | 复古游戏韩语同人补丁全流程 Agent Skill。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [LeeHueeng/store-screenshots](https://github.com/LeeHueeng/store-screenshots) | 77 | App Store/Play 营销截图自动生成 Agent Skill。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [nuyoah-ai-works/nuyoah-image-reverse-prompt](https://github.com/nuyoah-ai-works/nuyoah-image-reverse-prompt) | 77 | 南鸢：参考图结构字段与中文提示词反推技能。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [heyman333/agent-notion-template-docs](https://github.com/heyman333/agent-notion-template-docs) | 76 | 锁定 Notion 文档结构与视觉风格的写作技能。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [akii-technologies-ltd/akii-seo-ai-search-optimizer](https://github.com/akii-technologies-ltd/akii-seo-ai-search-optimizer) | 75 | 免费 SEO/AEO/GEO Claude 插件：审计与 AI 可见度。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [gongnyang/deck-factory](https://github.com/gongnyang/deck-factory) | 75 | 一句话意图→暗色编辑风 HTML 演示稿技能。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [Zsun79/ConferenceWatch](https://github.com/Zsun79/ConferenceWatch) | 75 | 盯 AI 会议截稿日期的 Agent Skill。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [Timefiles404/lean-mode-skill](https://github.com/Timefiles404/lean-mode-skill) | 74 | 节制工程：何时防御性代码与压缩构建耗时。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [liangdabiao/weekend-city-trip](https://github.com/liangdabiao/weekend-city-trip) | 73 | 中国城市周末微旅行深度调研 Agent Skill。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [trussary/vietnamese-language-skill](https://github.com/trussary/vietnamese-language-skill) | 73 | 让 Claude 写出可交付越南语专业文案的技能。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [JangHyun-bin/korean-report-skills](https://github.com/JangHyun-bin/korean-report-skills) | 72 | 韩语文档表达与设计补强 Agent Skills。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [JuneYaooo/self-media-compliance-review](https://github.com/JuneYaooo/self-media-compliance-review) | 72 | 自媒体发布前违规风险五级审核技能。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [madebypan/threads-api-skill](https://github.com/madebypan/threads-api-skill) | 70 | Threads API 发帖/串帖/图片全流程技能。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [morankor/theorist-toolbox](https://github.com/morankor/theorist-toolbox) | 70 | 经济理论证明/对抗校验 Claude 技能工具箱。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [ricmmartins/azure-sre-agent-skills](https://github.com/ricmmartins/azure-sre-agent-skills) | 70 | Azure SRE Agent 治理/成本/架构质量技能。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [ZeoxCode/gaokao-advisor-skill](https://github.com/ZeoxCode/gaokao-advisor-skill) | 68 | 站在学生家长一侧的高考志愿决策技能。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [dripips/plain-prose](https://github.com/dripips/plain-prose) | 67 | 英/俄/德散文去 AI 味写作 Agent Skill。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [xiaofeng-928/chinese-longnovel-skill](https://github.com/xiaofeng-928/chinese-longnovel-skill) | 67 | 中文长篇网文：分层上下文与伏笔追踪技能。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [anshaneja5/markscrub](https://github.com/anshaneja5/markscrub) | 66 | 清洗文本/文件中 AI 出处标记的 CLI+技能。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [millwright-labs/minto-pyramid-skill](https://github.com/millwright-labs/minto-pyramid-skill) | 66 | Barbara Minto 金字塔原理写作 Agent Skill。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [ZongziForu/cn-law-hub](https://github.com/ZongziForu/cn-law-hub) | 66 | 中国法条检索与现行有效核验 Agent Skill。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [kangarooking/director-skills](https://github.com/kangarooking/director-skills) | 65 | AI 视频创作导演技能包（开源）。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [Songzhi-lab/chinese-font-selector](https://github.com/Songzhi-lab/chinese-font-selector) | 65 | 可商用中文字体选字与中英混排知识包技能。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [op7418/Humanizer-zh](https://github.com/op7418/Humanizer-zh) | 16,729 | 中文去 AI 味 Humanizer 技能。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [zubair-trabzada/geo-seo-claude](https://github.com/zubair-trabzada/geo-seo-claude) | 10,310 | GEO/AI 搜索优化向 Claude SEO 技能包。 | MIT | 1 | 仅索引 · 上游可访问 |
| [nicobailon/visual-explainer](https://github.com/nicobailon/visual-explainer) | 9,657 | 生成图解/幻灯/差异评审等富 HTML 的 Agent Skill。 | MIT | 10 | 仅索引 · 上游可访问 |
| [eze-is/web-access](https://github.com/eze-is/web-access) | 8,862 | 为 Claude Code 提供联网检索与浏览器能力的 skill。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [ibelick/ui-skills](https://github.com/ibelick/ui-skills) | 8,164 | UI/界面构建向 Agent Skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [Master-cai/Research-Paper-Writing-Skills](https://github.com/Master-cai/Research-Paper-Writing-Skills) | 6,577 | ML/CV/NLP 论文写作技能包（适配 Codex/Claude/Gemini）。 | MIT | 多 | 仅索引 · 上游可访问 |
| [uditgoenka/autoresearch](https://github.com/uditgoenka/autoresearch) | 6,193 | Claude Autoresearch：自主迭代研究/优化 skill。 | MIT | 3 | 仅索引 · 上游可访问 |
| [zLanqing/codex-claude-academic-skills](https://github.com/zLanqing/codex-claude-academic-skills) | 3,580 | 面向中文科研：文献阅读/论文写作/科学计算 Skills（Claude+Codex）。 | MIT | 3 | 仅索引 · 上游可访问 |
| [op7418/Claude-to-IM-skill](https://github.com/op7418/Claude-to-IM-skill) | 2,874 | 把 Claude Code/Codex 桥接到 Telegram/Discord 等 IM。 | MIT | 1 | 仅索引 · 上游可访问 |
| [asuojun/claude-vision-skill](https://github.com/asuojun/claude-vision-skill) | 2,267 | Claude 视觉相关 skill。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [aiwithremy/claude-skills-llm-council](https://github.com/aiwithremy/claude-skills-llm-council) | 1,841 | 多模型顾问团决策 skill（LLM Council）。 | 其他 | 3 | 仅索引 · 上游可访问 |
| [adamlyttleapps/claude-skill-aso-appstore-screenshots](https://github.com/adamlyttleapps/claude-skill-aso-appstore-screenshots) | 1,711 | App Store 截图/ASO 相关 Claude skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [adamlyttleapps/claude-skill-app-onboarding-questionnaire](https://github.com/adamlyttleapps/claude-skill-app-onboarding-questionnaire) | 1,192 | 问卷式 App onboarding 设计/生成 skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [dgreenheck/webgpu-claude-skill](https://github.com/dgreenheck/webgpu-claude-skill) | 1,184 | Three.js WebGPU 开发 Claude skill。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [am-will/codex-skills](https://github.com/am-will/codex-skills) | 1,028 | Codex skills 集合。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [199-biotechnologies/claude-deep-research-skill](https://github.com/199-biotechnologies/claude-deep-research-skill) | 1,013 | 企业级深度研究流水线 Claude skill。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [Jane-xiaoer/claude-skill-web-clone](https://github.com/Jane-xiaoer/claude-skill-web-clone) | 986 | 高保真网站克隆方法论 skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [komal-SkyNET/claude-skill-homeassistant](https://github.com/komal-SkyNET/claude-skill-homeassistant) | 955 | Home Assistant 工作流 Claude skill。 | MIT | 3 | 仅索引 · 上游可访问 |
| [simonw/claude-skills](https://github.com/simonw/claude-skills) | 928 | Claude 代码解释器 /mnt/skills 内容镜像。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [sunbigfly/ppt-agent-skills](https://github.com/sunbigfly/ppt-agent-skills) | 889 | 代码驱动演示文稿生成框架与 Agent Skills。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [WJZ-P/gemini-skill](https://github.com/WJZ-P/gemini-skill) | 830 | 浏览器驱动的 Gemini 绘图 MCP/skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [tfriedel/claude-office-skills](https://github.com/tfriedel/claude-office-skills) | 821 | Office 文档创建/编辑 Claude skills（PPTX/DOCX/XLSX/PDF）。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [thedivergentai/Game-Dev-Agentic-Skills](https://github.com/thedivergentai/Game-Dev-Agentic-Skills) | 664 | Godot 4.7+ AI Agent 高密度技能库。 | LGPL-3.0 | 98 | 仅索引 · 上游可访问 |
| [Hao0321/claude-skill-social-post](https://github.com/Hao0321/claude-skill-social-post) | 660 | 学习风格并自动发 FB/IG/Threads 的社交发帖 skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [sleekdotdesign/agent-skills](https://github.com/sleekdotdesign/agent-skills) | 572 | 设计向 Agent Skills 集合。 | MIT | 多 | 仅索引 · 上游可访问 |
| [HoangNguyen0403/agent-skills-standard](https://github.com/HoangNguyen0403/agent-skills-standard) | 562 | 多语言/框架 Agent Skills 标准与最佳实践合集。 | MIT | 280 | 仅索引 · 上游可访问 |
| [AAASS554/codex-academic-paper-skills](https://github.com/AAASS554/codex-academic-paper-skills) | 529 | 软工论文规划与修订 Codex skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [njzjz/nsfc-agent-skills](https://github.com/njzjz/nsfc-agent-skills) | 528 | 撰写 NSFC 本子的 Agent Skills。 | 其他 | 4 | 仅索引 · 上游可访问 |
| [cosmicstack-labs/mercury-agent-skills](https://github.com/cosmicstack-labs/mercury-agent-skills) | 471 | Mercury/OpenClaw/Hermes 可复用技能注册表。 | MIT | 132 | 仅索引 · 上游可访问 |
| [alirezarezvani/claude-code-aso-skill](https://github.com/alirezarezvani/claude-code-aso-skill) | 430 | Claude Code AEO/ASO 自动化框架 skill。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [chenxiachan/xhs-claude-skills](https://github.com/chenxiachan/xhs-claude-skills) | 413 | 小红书内容提取到 Obsidian 的 Claude skills。 | MIT | 4 | 仅索引 · 上游可访问 |
| [HuangYuChuh/ComfyUI_Skills_OpenClaw](https://github.com/HuangYuChuh/ComfyUI_Skills_OpenClaw) | 401 | 面向 OpenClaw/Hermes/Codex 的 ComfyUI 工作流 skills。 | MIT | 1 | 仅索引 · 上游可访问 |
| [LeoYeAI/teammate-skill](https://github.com/LeoYeAI/teammate-skill) | 257 | Distill a teammate into an AI Skill. Auto-collect Slack/Teams/GitHub d… | MIT | 7 | 仅索引 · 上游可访问 |
| [provencher/codex-skills](https://github.com/provencher/codex-skills) | 244 | Reusable skills for ChatGPT work and Codex. | MIT | 多 | 仅索引 · 上游可访问 |
| [Spark-To-Paper-Skills/paperjury-codex](https://github.com/Spark-To-Paper-Skills/paperjury-codex) | 216 | Codex-first port of PaperJury, a pre-submission CS paper review and ed… | MIT | 1 | 仅索引 · 上游可访问 |
| [Vivixiao980/xhs-cover-skill](https://github.com/Vivixiao980/xhs-cover-skill) | 183 | 灏忕孩涔﹀皝闈㈢敓鎴愬櫒 - Claude Code Skill锛屾敮鎸?8绉嶉璁鹃鏍硷紝鍛戒护琛岀洿鎺ョ敓鎴愬皬绾… | 其他 | 1 | 仅索引 · 上游可访问 |
| [Impertio-Studio/Frappe_Claude_Skill_Package](https://github.com/Impertio-Studio/Frappe_Claude_Skill_Package) | 176 | 60 deterministic Claude AI skills for Frappe Framework & ERPNext v14-v… | 其他 | 61 | 仅索引 · 上游可访问 |
| [EXboys/skilllite](https://github.com/EXboys/skilllite) | 167 | A lightweight secure Self-evolution engine built in Rust, featuring a … | MIT | 3 | 仅索引 · 上游可访问 |
| [simbajigege/book2skills](https://github.com/simbajigege/book2skills) | 159 | Create best skills based on best books | MIT | 2 | 仅索引 · 上游可访问 |
| [moonlarry/codex-paper-skills](https://github.com/moonlarry/codex-paper-skills) | 158 | Codex杩愯瑙勮寖鍙婂啓璁烘枃浣跨敤鐨勫涓猻kills | 其他 | 多 | 仅索引 · 上游可访问 |
| [proflead/codex-skills-library](https://github.com/proflead/codex-skills-library) | 141 | Codex Skills Library is a curated library of reusable Codex skills for… | 其他 | 13 | 仅索引 · 上游可访问 |
| [lokikill123/codex-token-skills](https://github.com/lokikill123/codex-token-skills) | 111 | 鈿?Cut 60-80% token cost for DeepSeek V4 Pro on Codex CLI. to… | MIT | 多 | 仅索引 · 上游可访问 |
| [rbrown101010/codex-marketing-skills](https://github.com/rbrown101010/codex-marketing-skills) | 95 | Private team repo for Codex creator and marketing skills | 其他 | 1 | 仅索引 · 上游可访问 |
| [JustSteveKing/api-skill](https://github.com/JustSteveKing/api-skill) | 82 | An opinionated agent skill that encodes production-ready patterns for … | MIT | 1 | 仅索引 · 上游可访问 |
| [grp06/useful-codex-skills](https://github.com/grp06/useful-codex-skills) | 77 | Agent Skills 仓库：useful-codex-skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [mmiani/kotlin-kmp-claude-agent-skills](https://github.com/mmiani/kotlin-kmp-claude-agent-skills) | 73 | Public AI agent skills for Kotlin Multiplatform projects, grounded in … | 其他 | 17 | 仅索引 · 上游可访问 |
| [AsyrafHussin/agent-skills](https://github.com/AsyrafHussin/agent-skills) | 72 | Skills for AI coding agents 鈥?Laravel, PHP, React, TypeScrip… | MIT | 1 | 仅索引 · 上游可访问 |
| [wangjinger1218/nsfc-skills](https://github.com/wangjinger1218/nsfc-skills) | 68 | Agent Skills 仓库：nsfc-skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [ziho7/agnes-skills](https://github.com/ziho7/agnes-skills) | 64 | Claude Code skills for Agnes AI image and video generation APIs | 其他 | 多 | 仅索引 · 上游可访问 |
| [DwDestiny/codex-visual-asset-skills](https://github.com/DwDestiny/codex-visual-asset-skills) | 60 | Codex skills for transparent image assets and animation sprite sets | MIT | 4 | 仅索引 · 上游可访问 |
| [sechiro/VRCUdonSkills-for-Codex](https://github.com/sechiro/VRCUdonSkills-for-Codex) | 58 | VRCUdonSkills-for-Codex | MIT | 1 | 仅索引 · 上游可访问 |
| [LinklyAI/linkly-ai-skills](https://github.com/LinklyAI/linkly-ai-skills) | 55 | Agent Skills for Linkly AI 鈥?search, browse, and read your l… | Apache-2.0 | 多 | 仅索引 · 上游可访问 |
| [Rylaispirit/rylai-codex-hermes-skills](https://github.com/Rylaispirit/rylai-codex-hermes-skills) | 55 | 35 portable Agent Skills for Codex, Hermes, and Claude, maintained by … | MIT | 3 | 仅索引 · 上游可访问 |
| [Job-Yang/jobyang-ai-skills](https://github.com/Job-Yang/jobyang-ai-skills) | 52 | Job Yang's AI Agent Skills: writing, video reading, and reusable agent… | MIT | 多 | 仅索引 · 上游可访问 |
| [zhangpeicheng8788-ux/xhs-skill](https://github.com/zhangpeicheng8788-ux/xhs-skill) | 46 | xhs-skill锛岃嚜鍔ㄥ彂甯冪瑪璁帮細鏍囬銆傛鏂囷紝閰嶅浘鍒板皬绾功 | 其他 | 5 | 仅索引 · 上游可访问 |
| [jefflester/claude-skills-supercharged](https://github.com/jefflester/claude-skills-supercharged) | 42 | A "supercharged" implementation of Claude Code Skills 鈥撀爑sin… | MIT | 3 | 仅索引 · 上游可访问 |
| [YeyeQian/codex-thesis-review-skills](https://github.com/YeyeQian/codex-thesis-review-skills) | 42 | Codex skills for master's and doctoral thesis review | MIT | 多 | 仅索引 · 上游可访问 |
| [cfh-7598/cnki-codex-skills](https://github.com/cfh-7598/cnki-codex-skills) | 34 | Codex-native CNKI skills with Playwright/CDP automation and Zotero exp… | MIT | 1 | 仅索引 · 上游可访问 |
| [Echo-aloha/asphalt-codex-skills-5](https://github.com/Echo-aloha/asphalt-codex-skills-5) | 26 | Codex Skills for version-pure PFC2D/PFC3D 5.0 asphalt-mixture modeling… | MIT | 1 | 仅索引 · 上游可访问 |
| [zx1160763849-hash/codex-cost-router-skills](https://github.com/zx1160763849-hash/codex-cost-router-skills) | 26 | Codex Cost Router Skills - preflight task routing skills for Codex to … | MIT | 多 | 仅索引 · 上游可访问 |
| [pimenov/codex-first-skills-pack](https://github.com/pimenov/codex-first-skills-pack) | 23 | 袩褍斜谢懈褔薪褘泄 锌邪泻械褌 懈薪卸械薪械褉薪褘褏 skills 写谢褟 Codex | 其他 | 8 | 仅索引 · 上游可访问 |
| [PureTokens/andrej-karpathy-skills-codex](https://github.com/PureTokens/andrej-karpathy-skills-codex) | 21 | Codex-compatible package for Forrest Chang's Karpathy coding guideline… | 其他 | 多 | 仅索引 · 不可访问，保留历史 |
| [Interstellar-code/claud-skills](https://github.com/Interstellar-code/claud-skills) | 17 | Production-ready Claude Code framework with 13 agents, 9 skills, and a… | 其他 | 10 | 仅索引 · 上游可访问 |
| [teixasalone/UnrealEngine5-Skills](https://github.com/teixasalone/UnrealEngine5-Skills) | 17 | Provide reusable workflows for Unreal Engine 5.6/5.7 to simplify Bluep… | MIT | 多 | 仅索引 · 上游可访问 |
| [Sermilion/SkillBill](https://github.com/Sermilion/SkillBill) | 16 | SkillBill packages your engineering judgment into governed skills, the… | 其他 | 1 | 仅索引 · 上游可访问 |
| [wanshuiyin/ALIGN-Agentic-Loop-Image-GeneratioN](https://github.com/wanshuiyin/ALIGN-Agentic-Loop-Image-GeneratioN) | 15 | Agentic loop image generation without diffusion or autoregressive imag… | MIT | 多 | 仅索引 · 上游可访问 |
| [yalishevant/kotlin-backend-agent-skills](https://github.com/yalishevant/kotlin-backend-agent-skills) | 15 | Agent Skills 仓库：kotlin-backend-agent-skills。 | MIT | 25 | 仅索引 · 上游可访问 |
| [av/skills](https://github.com/av/skills) | 14 | Agent skills for Claude Code, Codex, OpenCode & Cursor 鈥?aut… | MIT | 26 | 仅索引 · 上游可访问 |
| [girish6055/NanoBanana-PPT-Skills](https://github.com/girish6055/NanoBanana-PPT-Skills) | 14 | 馃帹 Generate high-quality PPTs with AI, featuring smart trans… | 其他 | 多 | 仅索引 · 上游可访问 |
| [idea2go2go/smartfolder-skill](https://github.com/idea2go2go/smartfolder-skill) | 13 | A Claude skill that turns a folder into a collaboration knowledge base… | CC-BY-4.0 | 20 | 仅索引 · 上游可访问 |
| [kanfu-panda/pdlc-skills](https://github.com/kanfu-panda/pdlc-skills) | 12 | 38 slash commands that turn Claude Code into a real PDLC wor… | MIT | 1 | 仅索引 · 上游可访问 |
| [noartem/skills](https://github.com/noartem/skills) | 12 | Collection of Agents Skill for Laravel, Vue | 其他 | 多 | 仅索引 · 上游可访问 |
| [PauloFelipeM/agent-laravel-skills](https://github.com/PauloFelipeM/agent-laravel-skills) | 12 | A structured repository for creating and maintaining Laravel Best Prac… | 其他 | 1 | 仅索引 · 上游可访问 |
| [kurone-kito/idd-skill](https://github.com/kurone-kito/idd-skill) | 11 | 馃 An automated setup kit for implementing loop engineering … | MIT | 1 | 仅索引 · 上游可访问 |
| [techjanitor/botmaker](https://github.com/techjanitor/botmaker) | 210 | Hermes Agent 专精「造专科 bot」的 skill + SOUL | MIT | 1 | 仅索引 · 上游可访问 |
| [alchaincyf/huashu-mac-use](https://github.com/alchaincyf/huashu-mac-use) | 66 | 让 Agent 操控 macOS 无 API 原生 app 的 computer-use skill | MIT | 1 | 仅索引 · 上游可访问 |
| [bangtutorial/bang-motion](https://github.com/bangtutorial/bang-motion) | 56 | 浏览器动效 / 开场片头类 Agent Skill（单页 HTML 输出） | MIT | 1 | 仅索引 · 上游可访问 |
| [wbso-ai/omarchy-plugin-security-skill](https://github.com/wbso-ai/omarchy-plugin-security-skill) | 55 | Omarchy 插件市场上架安全陷阱审查 skill | MIT | 1 | 仅索引 · 上游可访问 |
| [manavmishra/ZeroSlop](https://github.com/manavmishra/ZeroSlop) | 112 | AI 文风去味评分与本地改写 Agent Skill | MIT | 1 | 仅索引 · 上游可访问 |
| [jvogan/a-fable-of-codexes](https://github.com/jvogan/a-fable-of-codexes) | 47 | Claude 指挥并行 Codex 舰队的编排 skills | MIT | 多 | 仅索引 · 上游可访问 |
| [ultimatile/arxiv-skills](https://github.com/ultimatile/arxiv-skills) | 41 | arXiv 检索与文档构建 Claude skills | MIT | 2 | 仅索引 · 上游可访问 |
| [Servosity/msp-skills](https://github.com/Servosity/msp-skills) | 36 | MSP 工具（PSA/RMM/M365）本地优先 MCP + Skills | Apache-2.0 | 多 | 仅索引 · 上游可访问 |
| [sakhadib/IUT-Thesis-Skill-for-AI](https://github.com/sakhadib/IUT-Thesis-Skill-for-AI) | 32 | IUT 本科论文起草与维护可复用 Agent Skill | MIT | 1 | 仅索引 · 上游可访问 |
| [Daqi029/saas-onboarding-diagnosis](https://github.com/Daqi029/saas-onboarding-diagnosis) | 24 | SaaS 新用户引导 / 激活 / Aha Moment 诊断 skill | CC-BY-NC-4.0 | 1 | 仅索引 · 上游可访问 |
| [DenisSergeevitch/game-sensitivity-coach](https://github.com/DenisSergeevitch/game-sensitivity-coach) | 23 | 游戏鼠标灵敏度调校与跨游戏换算 Agent Skill | MIT | 1 | 仅索引 · 上游可访问 |
| [MohgaNabil/deutsch-lernpaket](https://github.com/MohgaNabil/deutsch-lernpaket) | 22 | 德语 B2 周练三件套 Claude skills（会话/测验/翻译） | MIT | 3 | 仅索引 · 上游可访问 |
| [Romandredan/1c-quality-gate](https://github.com/Romandredan/1c-quality-gate) | 22 | 1C:Enterprise 开发质量门禁 Claude Code 插件/skills | MIT | 多 | 仅索引 · 上游可访问 |
| [Alchemist-Jo/textbook-anything](https://github.com/Alchemist-Jo/textbook-anything) | 20 | 大学 STEM 教材讲解与连通习题生成 Agent Skill | MIT | 1 | 仅索引 · 上游可访问 |
| [MO7YW4NG/openscite](https://github.com/MO7YW4NG/openscite) | 16 | 学术 PDF 入链引用分析 Agent Skill（Scite 替代向） | MIT | 1 | 仅索引 · 上游可访问 |
| [0nicell/data-deletion-skill](https://github.com/0nicell/data-deletion-skill) | 13 | 个人数据经纪商清除与隐私请求流程 Claude skill | CC-BY-NC-SA-4.0 | 1 | 仅索引 · 上游可访问 |
| [TokenHungryMash/personalized-travel-guide-skill](https://github.com/TokenHungryMash/personalized-travel-guide-skill) | 13 | 个性化旅行手册网页生成 Agent Skill | MIT | 1 | 仅索引 · 上游可访问 |
| [kpab/seo-mastery-agent-skills](https://github.com/kpab/seo-mastery-agent-skills) | 12 | 基于官方检索文档的 SEO Agent Skills（英日） | MIT | 多 | 仅索引 · 上游可访问 |
| [Latifox/find-me-saas](https://github.com/Latifox/find-me-saas) | 10 | SaaS 点子调研 / 打分 / 枢轴分析 skills 包 | MIT | 10+ | 仅索引 · 上游可访问 |
| [kennyzir/7deer_skills](https://github.com/kennyzir/7deer_skills) | 311 | 可审计的 Roblox 游戏站增长 Agent Skills 工作流 | MIT | 15+ | 仅索引 · 上游可访问 |
| [machina-sports/sports-skills](https://github.com/machina-sports/sports-skills) | 215 | 体育数据与预测市场开源 Agent Skills（足球/F1/Kalshi 等） | MIT | 多 | 仅索引 · 上游可访问 |
| [johnpapa/ai-ready](https://github.com/johnpapa/ai-ready) | 189 | 扫描仓库并生成 AGENTS.md/Copilot/CI 等 AI-ready 配置的 Skill | MIT | 1 | 仅索引 · 上游可访问 |
| [addyosmani/clarity](https://github.com/addyosmani/clarity) | 181 | 面向更清晰写作的 Agent Skill（Clarity） | MIT | 1 | 仅索引 · 上游可访问 |
| [calesthio/generative-media-skills](https://github.com/calesthio/generative-media-skills) | 170 | 生成式图像/视频/音频制作研究型 Agent Skills 套件 | MIT | 150+ | 仅索引 · 上游可访问 |
| [kitze/council](https://github.com/kitze/council) | 169 | 强制多 Agent CLI 会商后再给计划的协作 Skill | MIT | 1 | 仅索引 · 上游可访问 |
| [guiguiyan930-source/game-ui-design-workflow](https://github.com/guiguiyan930-source/game-ui-design-workflow) | 164 | Cursor 游戏 UI 设计 Agent Skills（策划→规范→延展→拆解） | MIT | 8 | 仅索引 · 上游可访问 |
| [Blotato-Inc/blotato-skills](https://github.com/Blotato-Inc/blotato-skills) | 158 | Blotato 社媒发布 Claude Skills 插件市场（空白到排期） | NOASSERTION | 8 | 仅索引 · 上游可访问 |
| [aronhy/tiktok-agent-skills](https://github.com/aronhy/tiktok-agent-skills) | 152 | TikTok Shop 运营 Agent Skills（选品/店铺/达人/字幕+方案） | MIT | 多 | 仅索引 · 上游可访问 |
| [aleksandr-alhoff/seo-landing](https://github.com/aleksandr-alhoff/seo-landing) | 145 | 技术 SEO 落地页 Agent Skill（CWV/PageSpeed/Schema） | MIT | 1 | 仅索引 · 上游可访问 |
| [firefly-hefeng/VESTI-SKILLS](https://github.com/firefly-hefeng/VESTI-SKILLS) | 143 | VESTI 记忆与交接 Agent Skills（跨 coding agent 工作延续） | MIT | 2 | 仅索引 · 上游可访问 |
| [open-infra-skills/infra-skills](https://github.com/open-infra-skills/infra-skills) | 140 | AI 基础设施构建/运维/性能优化的便携 Agent Skills | Apache-2.0 | 多 | 仅索引 · 上游可访问 |
| [N1arko/redaktura-skills](https://github.com/N1arko/redaktura-skills) | 135 | 俄语编辑政策/文案/UX 文案 Agent Skills 套件 | NOASSERTION | 多 | 仅索引 · 上游可访问 |
| [netresearch/agent-rules-skill](https://github.com/netresearch/agent-rules-skill) | 74 | 按 agents.md 规范生成/维护 AGENTS.md 的 Agent Skill | NOASSERTION | 1 | 仅索引 · 上游可访问 |
| [getaero-io/gtm-eng-skills](https://github.com/getaero-io/gtm-eng-skills) | 55 | GTM 工程 Agent Skills（TAM、线索富化、信号、outbound） | MIT | 10 | 仅索引 · 上游可访问 |
| [yha9806/academic-writing-toolkit](https://github.com/yha9806/academic-writing-toolkit) | 36 | 证据可控的学术写作 Agent Skills（修订边界与发布治理） | MIT | 多 | 仅索引 · 上游可访问 |
| [PyModel/css-pro-tips](https://github.com/PyModel/css-pro-tips) | 21 | 面向现代 CSS Baseline 的跨 Agent 单一 SKILL.md | MIT | 1 | 仅索引 · 上游可访问 |
| [GabrielOnDelphi/Claude-Tools-for-Delphi](https://github.com/GabrielOnDelphi/Claude-Tools-for-Delphi) | 17 | Delphi 商业开发 Claude Code Skills/Agents | MPL-2.0 | 32 | 仅索引 · 上游可访问 |
| [a-attia/scicomp-research-skills](https://github.com/a-attia/scicomp-research-skills) | 11 | 科学计算科研论文与软件工作流 Agent Skills | MIT | 多 | 仅索引 · 上游可访问 |
| [HKUSTDial/Supervisor-Skills](https://github.com/HKUSTDial/Supervisor-Skills) | 6,670 | 将博导科研经验蒸馏为可执行 AI Skills（Idea评估、论文写作、审稿、作图等） | CC-BY-NC-SA-4.0 | ~12 | 仅索引 · 上游可访问 |
| [rrezartprebreza/spring-boot-skills](https://github.com/rrezartprebreza/spring-boot-skills) | 259 | Spring Boot 3/4 生产级 Claude Code & Codex Skills（含 marketplace） | MIT | 33×2 | 仅索引 · 上游可访问 |
| [techygarg/lattice](https://github.com/techygarg/lattice) | 185 | 可组合工程纪律 Skills（设计→实现→评审流水线），兼容 Claude/Codex/Cursor | MIT | atoms+molecules | 仅索引 · 上游可访问 |
| [meshy-dev/meshy-3d-agent](https://github.com/meshy-dev/meshy-3d-agent) | 88 | Meshy AI 3D 生成/打印 Agent Skills（Cursor/Claude/OpenClaw） | MIT | 3 | 仅索引 · 上游可访问 |
| [See-Sol-Lab/private-house-code-v2.5](https://github.com/See-Sol-Lab/private-house-code-v2.5) | 88 | Codex 全局编码约束 Skill：抑制过度工程与 token 浪费 | CC-BY-NC-SA-4.0 | 1–2 | 仅索引 · 上游可访问 |
| [kcchien/model-thinking](https://github.com/kcchien/model-thinking) | 75 | 心智模型思考 Agent Skill（决策/系统/统计等十大领域） | MIT | 1 | 仅索引 · 上游可访问 |
| [Desko77/cursor-1c-skills](https://github.com/Desko77/cursor-1c-skills) | 55 | Cursor 1C:Enterprise 开发 Skills/规则/命令（元数据、表单、扩展） | MIT | 115 | 仅索引 · 上游可访问 |
| [respira-press/agent-skills-wordpress](https://github.com/respira-press/agent-skills-wordpress) | 42 | WordPress 站点审计/迁移/SEO 等社区 Agent Skills 枢纽 | MIT | 20+ | 仅索引 · 上游可访问 |
| [Djarvur/go-ultimate](https://github.com/Djarvur/go-ultimate) | 22 | 意见化 Go 编程 Agent Skill（架构/测试/MCP/生产就绪） | MIT | 1 | 仅索引 · 上游可访问 |
| [geekjourneyx/geekx-skills](https://github.com/geekjourneyx/geekx-skills) | 20 | 工程裁决/追问/实现约束 Agent Skills（geekx-gate 等） | MIT | 3 | 仅索引 · 上游可访问 |
| [zhu-hailin/cumcm-modeling-analyst](https://github.com/zhu-hailin/cumcm-modeling-analyst) | 17 | CUMCM 数学建模竞赛协作 Skill（读题、求解、验证、论文） | NOASSERTION | 1 | 仅索引 · 上游可访问 |
| [aiopshwang/data-analysis-ml-agent-skills](https://github.com/aiopshwang/data-analysis-ml-agent-skills) | 12 | 证据优先的数据分析/ML Agent Skills 套件 | MIT | 7 | 仅索引 · 上游可访问 |
| [bitdezi/claude-skill-product-optimize](https://github.com/bitdezi/claude-skill-product-optimize) | 13 | 产品打磨 Skill：主动发现视觉/逻辑/代码质量问题并逐项讨论-实施-验收-提交 | MIT | 1 | 仅索引 · 上游可访问 |
| [achimala/dream-loop](https://github.com/achimala/dream-loop) | 378 | 用图像生成目标图+子代理评审闭环做高视觉质量场景的 Agent Skill | Unknown | 1 | 仅索引 · 上游可访问 |
| [daishuge/pcb-skill](https://github.com/daishuge/pcb-skill) | 78 | 从创意到可下单 PCB 的 EasyEDA MCP 驱动 Agent Skill | MIT | 1 | 仅索引 · 上游可访问 |
| [adand-91/gpt-6-astra-skill](https://github.com/adand-91/gpt-6-astra-skill) | 117 | 把纠错沉淀为可追溯需求与修复计划的隐私优先反馈 Skill | Unknown | 1 | 仅索引 · 上游可访问 |
| [gviiisen/repo-context-ledger](https://github.com/gviiisen/repo-context-ledger) | 105 | 用 Git 保存可验证功能说明，跨会话交接上下文的 Agent Skill | Unknown | 1 | 仅索引 · 上游可访问 |
| [nwiizo/oi-owarasero](https://github.com/nwiizo/oi-owarasero) | 98 | 《おい、とりあえず終わらせろ》五步收尾流程的 Claude/Codex Skill | Unknown | 1 | 仅索引 · 上游可访问 |
| [guinacio/claude-image-gen](https://github.com/guinacio/claude-image-gen) | 62 | 经 Skills/MCP 调用 Gemini/OpenAI 图像生成 | Unknown | 多 | 仅索引 · 上游可访问 |
| [KeWang0622/kaogong-skill](https://github.com/KeWang0622/kaogong-skill) | 56 | 公务员考试（行测/申论/面试）AI 辅导 Agent Skill | Unknown | 多 | 仅索引 · 上游可访问 |
| [netresearch/git-workflow-skill](https://github.com/netresearch/git-workflow-skill) | 48 | Git 分支/提交/PR 工作流最佳实践 Agent Skill | Unknown | 1 | 仅索引 · 上游可访问 |
| [netresearch/php-modernization-skill](https://github.com/netresearch/php-modernization-skill) | 44 | PHP 8.x 现代化（类型/属性/PHPStan）Agent Skill | Unknown | 1 | 仅索引 · 上游可访问 |
| [Jakeschincariol/linkedin-agent-skill](https://github.com/Jakeschincariol/linkedin-agent-skill) | 34 | 运营 LinkedIn 账号的 11 个免费 Claude Skills | Unknown | 11 | 仅索引 · 上游可访问 |
| [cth9191/motion-design](https://github.com/cth9191/motion-design) | 34 | 经 Higgsfield 改编运动设计成片的 Codex/Claude Skill | Unknown | 1 | 仅索引 · 上游可访问 |
| [CreateLafont/dnr-flat-pic](https://github.com/CreateLafont/dnr-flat-pic) | 16 | 照片转扁平矢量插画的跨平台 Agent Skill | Unknown | 1 | 仅索引 · 上游可访问 |
| [hope138/enterprise-ai-project-assessor](https://github.com/hope138/enterprise-ai-project-assessor) | 10 | 企业 AI 立项/POC/试点方案评审 Agent Skill | Unknown | 1 | 仅索引 · 上游可访问 |
| [Gracker/Perfetto-Skills](https://github.com/Gracker/Perfetto-Skills) | 25 | Android/Linux/Chromium Perfetto 证据分析便携 Skill | Unknown | 多 | 仅索引 · 上游可访问 |
| [Shehabov/pm-resume-builder-skill](https://github.com/Shehabov/pm-resume-builder-skill) | 29 | 产品经理简历 ATS 友好生成 Claude Skill | MIT | 1 | 仅索引 · 上游可访问 |
| [javen-wangjunren/elementor-website-skill](https://github.com/javen-wangjunren/elementor-website-skill) | 26 | 用可维护 Elementor 组件规划/搭建 B2B 站点的技能套件 | Unknown | 多 | 仅索引 · 上游可访问 |
| [nevertoday/xxd-strip-ai-meta](https://github.com/nevertoday/xxd-strip-ai-meta) | 26 | 批量剥离 AI 溯源与图片元数据的 CLI+Agent Skill | Unknown | 1 | 仅索引 · 上游可访问 |
| [ALLENLION35/geo-first-principles](https://github.com/ALLENLION35/geo-first-principles) | 15 | 面向企业负责人的 GEO 第一性原理分析 Skill | Unknown | 1 | 仅索引 · 上游可访问 |
| [ahmedyehya92/saas-platform-teardown-kit](https://github.com/ahmedyehya92/saas-platform-teardown-kit) | 14 | 输入 SaaS URL 输出尽调级平台拆解的 Claude Skill | Unknown | 1 | 仅索引 · 上游可访问 |
| [DogukanK/claude-pc-cleanup](https://github.com/DogukanK/claude-pc-cleanup) | 14 | macOS 磁盘清理（分级确认）Claude Skill | Unknown | 1 | 仅索引 · 上游可访问 |
| [mikefutia/ad-multiplier](https://github.com/mikefutia/ad-multiplier) | 10 | 保留镜头与成片结构仅替换出镜人的视频广告复用 Skill | Unknown | 1 | 仅索引 · 上游可访问 |
| [icesixgod/awesome-astra-blender-characters](https://github.com/icesixgod/awesome-astra-blender-characters) | 12 | Blender 角色创建/修复与九视图校验 Agent Skill | Unknown | 1 | 仅索引 · 上游可访问 |
| [QingYunA/agent-html](https://github.com/QingYunA/agent-html) | 12 | 零依赖单文件 HTML 设计系统与 Agent Skill | Unknown | 1 | 仅索引 · 上游可访问 |
| [qqyumidi/eli5-plus](https://github.com/qqyumidi/eli5-plus) | 11 | 分层可视化独立 HTML 讲解页 Agent Skill | Unknown | 1 | 仅索引 · 上游可访问 |
| [enwong93-sketch/video-to-3d](https://github.com/enwong93-sketch/video-to-3d) | 11 | 转台/多视角证据驱动的 Blender 角色重建 Skill | Unknown | 1 | 仅索引 · 上游可访问 |
| [fatdog-pro/Comsol-automatic-wwj](https://github.com/fatdog-pro/Comsol-automatic-wwj) | 11 | 真实 COMSOL 计算与 Desktop 可视化的配套 Skill/MCP 环境 | Unknown | 1 | 仅索引 · 上游可访问 |
| [Warlord-K/visual-thinking](https://github.com/Warlord-K/visual-thinking) | 20 | 视觉设计与产品视频向 Agent Skill | Unknown | 多 | 仅索引 · 上游可访问 |
| [momotarabitch2/write-in-pencil](https://github.com/momotarabitch2/write-in-pencil) | 15 | 把 UI/幻灯/图示探索成铅笔草图的 Agent Skill | Unknown | 1 | 仅索引 · 上游可访问 |
| [shir-danishyar/humanize](https://github.com/shir-danishyar/humanize) | 15 | 去除 AI 写作痕迹的双模式 Skill（含确定性检查） | Unknown | 1 | 仅索引 · 上游可访问 |
| [uxuiprinciples/agent-skills](https://github.com/uxuiprinciples/agent-skills) | 15 | 五份 UX 评估/气味检测/流程检查 SKILL.md | Unknown | 5 | 仅索引 · 上游可访问 |
| [88lin/computer-repair-skill](https://github.com/88lin/computer-repair-skill) | 11 | 跨平台电脑维修诊断 Playbook Agent Skill | Unknown | 约 62 | 仅索引 · 上游可访问 |
| [zimodzh/dsh-plugin-dev-skills](https://github.com/zimodzh/dsh-plugin-dev-skills) | 14 | 开发 DeepSeek Harness 插件的 Agent Skill 标准 | Unknown | 1 | 仅索引 · 上游可访问 |
| [mcdenil-skills/razbor-servisa](https://github.com/mcdenil-skills/razbor-servisa) | 16 | 把无 API 服务逆向成 Agent 可调用 CLI 的 Claude Skill | Unknown | 1 | 仅索引 · 上游可访问 |
| [harebeats/cannonball](https://github.com/harebeats/cannonball) | 10 | 复用既有站点组件再生成的跨 Agent Skills | Unknown | 多 | 仅索引 · 不可访问，保留历史 |
| [afrozahmad07/excalidraw-board](https://github.com/afrozahmad07/excalidraw-board) | 10 | 从 JSON 规格生成可编辑 Excalidraw 图的 Claude Skill | Unknown | 1 | 仅索引 · 上游可访问 |
| [irinabuht12-oss/email-campaigns-claude](https://github.com/irinabuht12-oss/email-campaigns-claude) | 156 | 用 Resend 做 HTML 邮件活动的 Claude Skill | Unknown | 1 | 仅索引 · 上游可访问 |
| [jaccen/Awesome-Gaussian-Skills](https://github.com/jaccen/Awesome-Gaussian-Skills) | 149 | 3DGS/NeRF/图形学科研 Agent Skills | Unknown | 约 12 | 仅索引 · 上游可访问 |
| [fallow-rs/fallow-skills](https://github.com/fallow-rs/fallow-skills) | 121 | fallow 代码库智能（死代码/复杂度）Agent Skills | Unknown | 多 | 仅索引 · 上游可访问 |
| [appeeky/ua-skills](https://github.com/appeeky/ua-skills) | 55 | 移动应用付费增长 UA Agent Skills（APPEEKY） | Unknown | 约 24 | 仅索引 · 上游可访问 |
| [Tranz007/ux-skills](https://github.com/Tranz007/ux-skills) | 41 | 面向 UX 设计师的 Agent Skills | Unknown | 若干 | 仅索引 · 上游可访问 |
| [RandalSchwartz/dart-sdk-skills](https://github.com/RandalSchwartz/dart-sdk-skills) | 29 | Dart/Flutter SDK 与迁移相关 Agent Skills | Unknown | 若干 | 仅索引 · 上游可访问 |
| [K-Dense-AI/drug-discovery-agent-skills](https://github.com/K-Dense-AI/drug-discovery-agent-skills) | 25 | 小分子/蛋白药物发现 Agent Skills | Unknown | 约 37 | 仅索引 · 上游可访问 |
| [PranavNagrecha/AwesomeSalesforceSkills](https://github.com/PranavNagrecha/AwesomeSalesforceSkills) | 17 | Salesforce 知识层 Skills/MCP 大包 | Unknown | 约 1000 | 仅索引 · 上游可访问 |
| [XPOZpublic/xpoz-agent-skills](https://github.com/XPOZpublic/xpoz-agent-skills) | 15 | 社交媒体情报 Xpoz Agent Skills | Unknown | 若干 | 仅索引 · 上游可访问 |
| [l2461090/Literature-monitor-skills](https://github.com/l2461090/Literature-monitor-skills) | 14 | 课题组文献监控与周报 Skills | Unknown | 若干 | 仅索引 · 上游可访问 |
| [seoskillsai/seo-skills-ai](https://github.com/seoskillsai/seo-skills-ai) | 14 | 跨工具 SEO/技术优化 Agent Skills | Unknown | 约 20 | 仅索引 · 上游可访问 |
| [gongyijie85/mattpocock-skills-dsh](https://github.com/gongyijie85/mattpocock-skills-dsh) | 13 | mattpocock/skills 的 DSH 适配版 | Unknown | 约 4 | 仅索引 · 上游可访问 |
| [JunSeo99/claude-skill-codex-imagegen](https://github.com/JunSeo99/claude-skill-codex-imagegen) | 12 | Claude Code 借 Codex 做图像生成/编辑 Skill | Unknown | 约 3 | 仅索引 · 上游可访问 |
| [sixblade325/WaterHand-Processor-Development-Skills](https://github.com/sixblade325/WaterHand-Processor-Development-Skills) | 12 | Chisel/RISC-V 处理器开发 Codex Skills | Unknown | 若干 | 仅索引 · 上游可访问 |
| [ConnorRX56/presentation-delivery-skills](https://github.com/ConnorRX56/presentation-delivery-skills) | 11 | 一句话生成可编辑 PPTX 的演示 Skills | Unknown | 若干 | 仅索引 · 上游可访问 |
| [msdanyg/humanize-pro](https://github.com/msdanyg/humanize-pro) | 11 | 去 AI 痕迹并按渠道改写的 Claude Skill | Unknown | 若干 | 仅索引 · 上游可访问 |
| [SPYfighting/my-academic-skills](https://github.com/SPYfighting/my-academic-skills) | 11 | 学术研究用 Claude/Codex/OpenCode Skills | Unknown | 约 4 | 仅索引 · 上游可访问 |
| [EverettFish/holo-card-studio](https://github.com/EverettFish/holo-card-studio) | 1,335 | Codex Skill：一句话生成可交互 3D 全息闪卡（Blender+Three.js） | Unknown | 1 | 仅索引 · 上游可访问 |
| [kajisho5/ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill) | 936 | 本地 FFmpeg 视频编辑 Agent Skill（Claude/Cursor/Codex/MCP） | Unknown | 1 | 仅索引 · 上游可访问 |
| [larashero3-dotcom/lieflat-gongwen](https://github.com/larashero3-dotcom/lieflat-gongwen) | 739 | 102 万字语料蒸馏的中文公文写作 Skill（7 类文体） | Unknown | 1 | 仅索引 · 上游可访问 |
| [Vincentwei1021/anything2explainer](https://github.com/Vincentwei1021/anything2explainer) | 713 | 主题→Remotion 讲解视频 Skill（TTS/字幕/章节进度条） | Unknown | 1 | 仅索引 · 上游可访问 |
| [larashero3-dotcom/lieflat-less-ai-tone](https://github.com/larashero3-dotcom/lieflat-less-ai-tone) | 712 | 283 万字语料统计的去 AI 味写作 Skill | Unknown | 1 | 仅索引 · 上游可访问 |
| [jtydhr88/screenwriting-skills](https://github.com/jtydhr88/screenwriting-skills) | 568 | 编剧/剧本创作向 Agent Skills 包 | Unknown | 多 | 仅索引 · 上游可访问 |
| [mizzlelover/gongwen-gbt9704-skill](https://github.com/mizzlelover/gongwen-gbt9704-skill) | 335 | 按 GB/T 9704-2012 生成可编辑公文 DOCX 的跨平台 Skill | Unknown | 1 | 仅索引 · 上游可访问 |
| [vaibhavarora14/job-application-agent](https://github.com/vaibhavarora14/job-application-agent) | 145 | 隐私优先求职申请 Codex/Claude Skill（发现/填表/跟踪） | Unknown | 约 9 | 仅索引 · 上游可访问 |
| [viettranx/3dviz-pro-max](https://github.com/viettranx/3dviz-pro-max) | 136 | 创意 3D 可视化 Agent Skill（Three.js/Blender，含配方与知识库） | MIT | 1 | 仅索引 · 上游可访问 |
| [unclecatvn/agent-skills](https://github.com/unclecatvn/agent-skills) | 132 | Odoo 开发与专业工作流 AI 技能包（CLI 可装） | MIT | 多 | 仅索引 · 上游可访问 |
| [jaakla/openmapstack-skills](https://github.com/jaakla/openmapstack-skills) | 69 | 可复现 GIS 分析 Agent Skill（OSM/STAC/DuckDB/PostGIS/MapLibre） | Unknown | 多 | 仅索引 · 上游可访问 |
| [gl0bal01/malware-analysis-claude-skills](https://github.com/gl0bal01/malware-analysis-claude-skills) | 46 | 蓝队恶意软件分析 Claude Skills（分诊/动态分析/检测工程/报告） | Unknown | 约 5 | 仅索引 · 上游可访问 |
| [CBirkbeck/mathlib-quality](https://github.com/CBirkbeck/mathlib-quality) | 33 | Lean 4/mathlib 代码质量与 golf Claude Code 技能插件 | Unknown | 多 | 仅索引 · 上游可访问 |
| [DailybotHQ/deepworkplan-skill](https://github.com/DailybotHQ/deepworkplan-skill) | 20 | 可恢复多小时 Deep Work Plan 的可安装 Agent Skill（Markdown-only） | MIT | 约 12 | 仅索引 · 上游可访问 |
| [jeffy-Peng/jeffy-skills](https://github.com/jeffy-Peng/jeffy-skills) | 20 | 可追溯深度研究与职场消息写作个人 Skill 仓（npx skills add） | Unknown | 2 | 仅索引 · 上游可访问 |
| [AgriciDaniel/chatgpt-seo](https://github.com/AgriciDaniel/chatgpt-seo) | 707 | Codex 优先 SEO 技能套件：26 工作流 + TOML agents 与数据集成 | MIT | 26 | 仅索引 · 上游可访问 |
| [adrianpunk/punk-ip-illustrations](https://github.com/adrianpunk/punk-ip-illustrations) | 188 | 个人 IP 文章配图 Agent Skill | MIT | 多 | 仅索引 · 上游可访问 |
| [ojiudezue/productmind-skills](https://github.com/ojiudezue/productmind-skills) | 76 | 产品思维与工程严谨结合的开源 Claude Code skills | Unknown | 约 1+ | 仅索引 · 上游可访问 |
| [k7cfo/remove-your-data](https://github.com/k7cfo/remove-your-data) | 51 | 从数据经纪商删除个人数据的 Agent-first Skill | AGPL-3.0 | 约 1+ | 仅索引 · 上游可访问 |
| [LycheeAILab/avatar-forge](https://github.com/LycheeAILab/avatar-forge) | 46 | 人物图+参考声+口播稿 → 数字人口播视频的开源 Agent Skill | MIT | 多 | 仅索引 · 上游可访问 |
| [newbanser/pristine-skill](https://github.com/newbanser/pristine-skill) | 41 | First-Time Principle 元技能：每次重生按首次原则开工 | MIT | 约 1+ | 仅索引 · 上游可访问 |
| [MoizIbnYousaf/marketing-cli](https://github.com/MoizIbnYousaf/marketing-cli) | 31 | Agent-native 营销 CLI：76 skills + 研究/审阅 agents | MIT | 76 | 仅索引 · 上游可访问 |
| [ptreezh/sscisubagent-skills](https://github.com/ptreezh/sscisubagent-skills) | 28 | 中文社会科学研究 Subagent 与 Skills 集合 | Unknown | 66 | 仅索引 · 上游可访问 |
| [fourleaf13-hue/decision-first-dashboard](https://github.com/fourleaf13-hue/decision-first-dashboard) | 23 | 把 KPI 仪表盘改成决策优先仪表盘的 Agent Skill | MIT | 约 1+ | 仅索引 · 上游可访问 |
| [zxc663/shisan-xinuo-workflow](https://github.com/zxc663/shisan-xinuo-workflow) | 23 | 十三希诺可审计工程治理 Skill（三级跑道与渐进披露） | MIT | 约 1+ | 仅索引 · 上游可访问 |
| [sunniie/nexcanvas-drawio](https://github.com/sunniie/nexcanvas-drawio) | 22 | 可编辑、证据锚定的 Draw.io 架构图 Agent Skill | MIT | 20 | 仅索引 · 上游可访问 |
| [autolab-ai/hills](https://github.com/autolab-ai/hills) | 19 | 为每个问题创建 hill-to-climb 的 agentic skill | MIT | 约 1+ | 仅索引 · 上游可访问 |
| [riekelt/technical-writer](https://github.com/riekelt/technical-writer) | 16 | 工程写作技能：规格、ADR、changelog、runbook、迁移指南 | MIT | 12 | 仅索引 · 上游可访问 |
| [Abolfazlshahi/claude-capability-bridge-skill](https://github.com/Abolfazlshahi/claude-capability-bridge-skill) | 15 | 教自定义模型发现/使用 Claude Desktop 工具的程序性 Skill | MIT | 20 | 仅索引 · 上游可访问 |
| [andykear/FileMaker-XMLsnippet-Layout-Claude-Skill](https://github.com/andykear/FileMaker-XMLsnippet-Layout-Claude-Skill) | 15 | FileMaker 布局 XML 逆向规格 + 可粘贴布局生成 Claude Skill | Unknown | 约 1+ | 仅索引 · 上游可访问 |
| [ilyautov/small-business-ru](https://github.com/ilyautov/small-business-ru) | 15 | 俄罗斯小企业税务/现金流/对手方核查等 34 个开源 AI skills | Apache-2.0 | 34 | 仅索引 · 上游可访问 |
| [product-on-purpose/thinking-framework-skills](https://github.com/product-on-purpose/thinking-framework-skills) | 15 | 63 个证据分级、可执行的思维框架 Agent Skills | Apache-2.0 | 63 | 仅索引 · 上游可访问 |
| [scrollmark/social-skills](https://github.com/scrollmark/social-skills) | 15 | 理解社交媒体的 Claude Code skills | MIT | 约 1+ | 仅索引 · 上游可访问 |
| [ejklock/living-docs-skill](https://github.com/ejklock/living-docs-skill) | 13 | 文档即活系统：constitution/ADR/PRD 治理不漂移 Skill | MIT | 5 | 仅索引 · 上游可访问 |
| [gxCaesar/open-research-skills](https://github.com/gxCaesar/open-research-skills) | 11 | 科研全流程十个可独立安装的 agent skills（论文/绘图/基金等） | Apache-2.0 | 10 | 仅索引 · 上游可访问 |
| [wyuzhi/qisi-video-remix](https://github.com/wyuzhi/qisi-video-remix) | 10 | 视频创意改编 Agent Skill：参考视频→剧本→分镜→提示词 | MIT | 2 | 仅索引 · 上游可访问 |
| [praneybehl/llm-wiki-plugin](https://github.com/praneybehl/llm-wiki-plugin) | 102 | Karpathy LLM Wiki 模式的 skill/插件：自维护 Markdown 知识库 | MIT | 1 | 仅索引 · 上游可访问 |
| [hmohamed01/powershell-expert](https://github.com/hmohamed01/powershell-expert) | 47 | PowerShell 开发 Claude Code skill | MIT | 1 | 仅索引 · 上游可访问 |
| [crealwork/ai-marketing-kit](https://github.com/crealwork/ai-marketing-kit) | 18 | 10 个营销 Agent skills（SEO/邮件/CRM 等）+ Claude 插件 | MIT | 10 | 仅索引 · 上游可访问 |
| [dan-blanchard/mtg-skills](https://github.com/dan-blanchard/mtg-skills) | 13 | 万智牌（MTG）Claude Code skills | Other | 多 | 仅索引 · 上游可访问 |
| [UniM0cha/self-improving-skills](https://github.com/UniM0cha/self-improving-skills) | 34 | Hermes 风格自改进 skills（Claude Code 插件） | MIT | 多 | 仅索引 · 上游可访问 |
| [warith-harchaoui/sprezzature](https://github.com/warith-harchaoui/sprezzature) | 11 | 前端设计系统向 Claude/OpenCode skills（UI/UX/无障碍） | BSD-3-Clause | 多 | 仅索引 · 上游可访问 |
| [jsChen-biostat/math-modelCN](https://github.com/jsChen-biostat/math-modelCN) | 10 | 数学建模中文 skills（建模/编程/论文/降 AIGC） | MIT | 多 | 仅索引 · 上游可访问 |
| [Qovery/qovery-skills](https://github.com/Qovery/qovery-skills) | 11 | Qovery/K8s 部署 Agent Skills | Unknown | 多 | 仅索引 · 上游可访问 |
| [inhai-wiki/video-highlight-skill](https://github.com/inhai-wiki/video-highlight-skill) | 24 | 视频高光剪辑 Agent skill（FFmpeg+字幕+回顾页） | MIT | 1 | 仅索引 · 上游可访问 |
| [DonkeyKing01/tasteful-ui-skill](https://github.com/DonkeyKing01/tasteful-ui-skill) | 12 | 品味优先的 UI 设计 Agent skill | MIT | 1 | 仅索引 · 上游可访问 |
| [chengyi-ai/native-subtitle-quote-image](https://github.com/chengyi-ai/native-subtitle-quote-image) | 662 | 保留内嵌字幕取帧并生成社交长图的 Agent Skill | MIT | 1 | 仅索引 · 上游可访问 |
| [franklinxkk/ai-delivery-spec](https://github.com/franklinxkk/ai-delivery-spec) | 31 | 需求管理 Skill：PRD/原型/追溯/验收基线 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [forjd/better-writing](https://github.com/forjd/better-writing) | 31 | 更清晰具体的人类文风 Agent skill | MIT | 1 | 仅索引 · 上游可访问 |
| [eugenelim/agent-ready-repo](https://github.com/eugenelim/agent-ready-repo) | 22 | 团队 AI 作业系统：skills/subagents/hooks 一键安装包 | MIT | 多 | 仅索引 · 上游可访问 |
| [netresearch/go-development-skill](https://github.com/netresearch/go-development-skill) | 12 | 企业级 Go 开发模式 Agent Skill | MIT | 1 | 仅索引 · 上游可访问 |
| [flaqai/backlink_skills](https://github.com/flaqai/backlink_skills) | 709 | Codex 驱动的外链提交与 SEO 内容生产技能包：目录提交、写作与多平台分发工作流 | MIT | 0 | 仅索引 · 上游可访问 |
| [eternityspring/reelbench-skills](https://github.com/eternityspring/reelbench-skills) | 534 | AI 视频侧 Claude/Codex 技能：成片拉片（video-shots）与分镜信息合成（video-sync） | Apache-2.0 | 2 | 仅索引 · 上游可访问 |
| [hyperfx-ai/marketing-skills](https://github.com/hyperfx-ai/marketing-skills) | 87 | 面向营销的 Agent Skills（广告/社媒/SEO/邮件等），配合 Hyper MCP 工具背包 | MIT | 0 | 仅索引 · 上游可访问 |
| [eldermoraes/quarkus-agentic-scaffolding](https://github.com/eldermoraes/quarkus-agentic-scaffolding) | 26 | Quarkus + LangChain4j 智能体脚手架技能与约定（CLAUDE.md/AGENTS.md） | MIT | 3 | 仅索引 · 上游可访问 |
| [Jobo16/ielts-buddy](https://github.com/Jobo16/ielts-buddy) | 21 | 雅思学习本地 Agent Skills：计划、作文批改、口语陪练、听力阅读复盘与模考 | MIT | 0 | 仅索引 · 上游可访问 |
| [JellyBrick/korean-prose-skill](https://github.com/JellyBrick/korean-prose-skill) | 20 | 韩语撰写与校对 Agent Skill，清理翻译腔与不自然文风 | Unknown | 1 | 仅索引 · 上游可访问 |
| [CodeAlive-AI/codealive-skills](https://github.com/CodeAlive-AI/codealive-skills) | 14 | CodeAlive 语义代码搜索与代码库问答的官方 Agent Skills / 插件 | MIT | 1 | 仅索引 · 上游可访问 |
| [OpenGHz/embodied-ai-paper-writer](https://github.com/OpenGHz/embodied-ai-paper-writer) | 14 | 具身智能顶会论文写作便携 Agent Skill（SKILL.md + 参考剧本） | MIT | 1 | 仅索引 · 上游可访问 |
| [axisvela/ea-harness](https://github.com/axisvela/ea-harness) | 12 | 企业架构设计与校验技能包/CLI（需求、设计、图表校验与门禁） | MIT | 0 | 仅索引 · 上游可访问 |
| [mixocreative/ecommerce-cia](https://github.com/mixocreative/ecommerce-cia) | 12 | 台湾电商金流串接与完整性审查 AI skill（蓝新/绿界等），支持 Claude/Codex/Cursor | MIT | 1 | 仅索引 · 上游可访问 |
| [romainsimon/skills-for-decision-making](https://github.com/romainsimon/skills-for-decision-making) | 11 | 基于《Algorithms for Decision Making》的决策理论 Agent Skills 与计算器 | MIT | 8 | 仅索引 · 上游可访问 |
| [ponomr/thinking-toolkit](https://github.com/ponomr/thinking-toolkit) | 10 | 30 个思维模型打包为可移植 Agent Skill（决策矩阵/因果图/预检表等），纯 Markdown 零依赖。 | README 未单列 SPDX | 1（含 30 模型） | 仅索引 · 上游可访问 |
| [anilcancakir/laravel-ai-sdk-skills](https://github.com/anilcancakir/laravel-ai-sdk-skills) | 25 | Laravel AI SDK 的可复用能力系统：用 SKILL.md 定义代理技能并接入 Laravel 应用。 | MIT | 技能系统/多技能 | 仅索引 · 上游可访问 |
| [dzcmemory-web/bazi-ziwei-skills](https://github.com/dzcmemory-web/bazi-ziwei-skills) | 27 | 八字+紫微斗数排盘与印证 Skill（mingpan/iztro）：算法排盘与水墨风 HTML 海报，兼容多 Agent。 | README 未单列 SPDX | 约 2+ | 仅索引 · 上游可访问 |
| [alvindemesadev/boring-engineering](https://github.com/alvindemesadev/boring-engineering) | 11 | 反过度工程 SKILL.md：把 KISS/YAGNI/DRY 落成可执行决策系统，适用于多编码代理。 | README 未单列 SPDX | 1 | 仅索引 · 上游可访问 |
| [anasfik/FlutterGuard](https://github.com/anasfik/FlutterGuard) | 25 | Flutter APK/AAB 安全审计 Agent Skill：面向 OpenClaw/Codex/Claude Code 等的防御性检查清单。 | README 未单列 SPDX | 1 | 仅索引 · 上游可访问 |
| [ericluo04/claude-academic-workflow](https://github.com/ericluo04/claude-academic-workflow) | 13 | 学术研究工作流约 20 技能：因果推断、文献、Bib 审计、复现包、LaTeX/TikZ、Quarto 幻灯片门禁。 | README 未单列 SPDX | 约 20 | 仅索引 · 上游可访问 |
| [maton-ai/api-gateway-skill](https://github.com/maton-ai/api-gateway-skill) | 29 | 托管鉴权 API 网关 Skill：一键把代理接到 Slack/HubSpot/Salesforce/Google Workspace 等。 | README 未单列 SPDX | 1 + 插件 | 仅索引 · 上游可访问 |
| [johnnydecimal/skills](https://github.com/johnnydecimal/skills) | 10 | Johnny.Decimal 文件组织体系的 Agent Skills，帮助代理按 JD 编号管理资料。 | README 未单列 SPDX | 少量 | 仅索引 · 上游可访问 |
| [netresearch/docker-development-skill](https://github.com/netresearch/docker-development-skill) | 22 | Netresearch Docker 开发 Skill：Dockerfile 最佳实践、CI 测试与 Compose 编排模式。 | README 未单列 SPDX | 1 | 仅索引 · 上游可访问 |
| [uxKero/anydesign](https://github.com/uxKero/anydesign) | 190 | 从图片/网站/Figma 提取设计系统并生成 design.md（token、组件清单、重建笔记）的 Claude Skill。 | README 未单列 SPDX | 1 | 仅索引 · 上游可访问 |
| [xr843/Master-skill](https://github.com/xr843/Master-skill) | 394 | FoJin 驱动的佛教 AI 人格框架 Skill：源典 grounding、边界意识与保真测试，可运行。 | README 未单列 SPDX | 人格/技能包 | 仅索引 · 上游可访问 |
| [guramzhgamadze/WordPress-Elementor-Skill](https://github.com/guramzhgamadze/WordPress-Elementor-Skill) | 25 | WordPress + Elementor Pro 生产级开发标准 Skill：插件/组件/REST/性能实践。 | README 未单列 SPDX | 1 | 仅索引 · 上游可访问 |
| [maxrave-dev/kotlin-footguns](https://github.com/maxrave-dev/kotlin-footguns) | 387 | 从生产级音乐 App 提炼的 Kotlin/Compose Multiplatform/桌面 JVM 踩坑 Agent Skills（约 224）。 | GPL-3.0 | 约 224 | 仅索引 · 上游可访问 |
| [jentic/jentic-api-scorecard](https://github.com/jentic/jentic-api-scorecard) | 21 | OpenAPI AI 就绪度评分：CLI/GitHub Action + Agent Skills，输出 HTML 与 Overlay。 | README 未单列 SPDX | 含 agent skills | 仅索引 · 上游可访问 |
| [tigerless-labs/seo-ops](https://github.com/tigerless-labs/seo-ops) | 236 | SEO 基础结构检查 Agent Skill：给 URL 做 26 项确定性 crawler 视角 pass/fail 报告，零 LLM。 | README 未单列 SPDX | 1 + 26 checks | 仅索引 · 上游可访问 |
| [ZSeven-W/craft-skills](https://github.com/ZSeven-W/craft-skills) | 153 | 研究驱动/评测驱动设计向 Skills：Logo 语义融合、日记漫画、透明图生成、微缩流程剧场等。 | README 未单列 SPDX | 约 4 | 仅索引 · 上游可访问 |
| [GENEXIS-AI/gpt-image-skill](https://github.com/GENEXIS-AI/gpt-image-skill) | 166 | 用 ChatGPT 订阅在 Codex/Claude Code 等本地代理中生成/编辑 GPT 图像（不走 Images API 单独计费）。 | README 未单列 SPDX | 1 | 仅索引 · 上游可访问 |
| [yaojingang/GEOHub](https://github.com/yaojingang/GEOHub) | 161 | 开源 GEO/SEO Agent Skill Hub：发现、诊断、内容、度量与策略优化等协议化技能包。 | README 未单列 SPDX | 约 8+ | 仅索引 · 上游可访问 |
| [zenstory-ai/oh-story-dsh](https://github.com/zenstory-ai/oh-story-dsh) | 346 | DeepSeek Harness 社区插件：小说/短剧/互动游戏/视频解说创作 Skills 与工作台（非 DeepSeek 官方）。 | MIT | 多工作台技能 | 仅索引 · 上游可访问 |
| [Alexwtlf/agentic-product-demo](https://github.com/Alexwtlf/agentic-product-demo) | 249 | 用编码代理 + Remotion 做产品演示视频的 Agent Skill：UI 是代码而非录屏。 | README 未单列 SPDX | 1 | 仅索引 · 上游可访问 |
| [Colinjqq/content-forecast](https://github.com/Colinjqq/content-forecast) | 173 | 创作者优先的选题/脚本评审/拍摄指导与播放预测 Agent Skill（先问为何你适合讲）。 | MIT | 1 | 仅索引 · 上游可访问 |
| [yizhiyanhua-ai/fireworks-open-eli5](https://github.com/yizhiyanhua-ai/fireworks-open-eli5) | 189 | 把复杂系统做成可离线交互可视化 ELI5 故事的可移植 Agent Skill（证据阶梯 + 单文件 HTML）。 | README 未单列 SPDX | 1 | 仅索引 · 上游可访问 |
| [moskoo/xxg-portrait-rebuild-light](https://github.com/moskoo/xxg-portrait-rebuild-light) | 197 | 人像重打光图像编辑 Skill：保留身份与构图，分离光位/曝光/肤质微细节（Codex/Claude/OpenClaw）。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Eriemon/verilog-generator](https://github.com/Eriemon/verilog-generator) | 282 | Verilog-2001 RTL / FPGA 设计工作流 Agent Skill。 | Apache-2.0 | 1+ | 仅索引 · 上游可访问 |
| [jherrodthomas/robotics-skills-suite](https://github.com/jherrodthomas/robotics-skills-suite) | 241 | 工业机器人/Cobot/AMR/ROS2/IEC 等 76 条审计向 Claude 技能。 | MIT | 76 | 仅索引 · 上游可访问 |
| [Senpi-ai/senpi-skills](https://github.com/Senpi-ai/senpi-skills) | 124 | Hyperliquid 自主交易 Agent Skills + 80+ 策略模板。 | MIT | skills+80 tpl | 仅索引 · 上游可访问 |
| [joshua-zyy/academic-paper-writer](https://github.com/joshua-zyy/academic-paper-writer) | 111 | 面向 CS/AI/ML 的证据驱动、分节推进论文写作 Agent Skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [breath57/dingtalk-skills](https://github.com/breath57/dingtalk-skills) | 101 | 钉钉文档/知识库/多维表/日程/通讯录等企业 Skill 库（curl 轻量）。 | NOASSERTION | 10+ | 仅索引 · 上游可访问 |
| [ilang-ai/Imprint](https://github.com/ilang-ai/Imprint) | 101 | 跨平台「AI DNA」综合 Skill：记忆/压缩/评审/调试/规划/测试/git/SEO。 | MIT | 1 mega | 仅索引 · 上游可访问 |
| [ilang-ai/autocode](https://github.com/ilang-ai/autocode) | 86 | AutoCode：一句话到部署的 48 条零依赖会话技能。 | MIT | 48 | 仅索引 · 上游可访问 |
| [motiful/product-shots](https://github.com/motiful/product-shots) | 63 | 单张产品图→电商主图/A+/多角度/社媒广告的 Claude Code 技能。 | MIT | 7 | 仅索引 · 上游可访问 |
| [MiaoQichuan/new-litigation-visualization](https://github.com/MiaoQichuan/new-litigation-visualization) | 56 | 诉讼可视化与庭前材料（时间轴/对抗图等）Claude 技能工具集。 | MIT | bundle | 仅索引 · 上游可访问 |
| [chengzhi-c/natural-talk](https://github.com/chengzhi-c/natural-talk) | 54 | 让 AI 像人说话与创作的规则/技能集。 | MIT | rules+skills | 仅索引 · 上游可访问 |
| [xxyshawn-creator/yuge-overseas-sales-research](https://github.com/xxyshawn-creator/yuge-overseas-sales-research) | 32 | 海外销售公司调研 Claude Skill（五看六定报告）。 | MIT | 1 | 仅索引 · 上游可访问 |
| [averma416/consulting-gauntlet](https://github.com/averma416/consulting-gauntlet) | 29 | 咨询全栈 Claude 技能：策略框架与财务建模。 | NOASSERTION | 6 agents+ | 仅索引 · 上游可访问 |
| [ilang-ai/ilang-openclaw](https://github.com/ilang-ai/ilang-openclaw) | 29 | I-Lang 动词技能包，面向 OpenClaw/Hermes 等代理。 | MIT | 88 verbs | 仅索引 · 上游可访问 |
| [Eriemon/hls-generator](https://github.com/Eriemon/hls-generator) | 28 | AMD/Xilinx Vitis HLS 生成与 FPGA 工作流 Agent Skill。 | Apache-2.0 | 1+ | 仅索引 · 上游可访问 |
| [florianbonnet14/ThePowerOfAnalytics_ClaudeSkills](https://github.com/florianbonnet14/ThePowerOfAnalytics_ClaudeSkills) | 28 | North Star / KPI Tree 与复杂分析规划 Claude Skills。 | NOASSERTION | bundle | 仅索引 · 上游可访问 |
| [ColinEberhardt/claude-running-coach](https://github.com/ColinEberhardt/claude-running-coach) | 25 | 跑步教练训练计划与训练分析 Claude Skills。 | NOASSERTION | bundle | 仅索引 · 上游可访问 |
| [cyijun/agent-smith](https://github.com/cyijun/agent-smith) | 25 | 递归拆任务执行的 Claude Code 插件/技能（Agent Smith）。 | MIT | plugin+skills | 仅索引 · 上游可访问 |
| [anyshift-io/sre-skills](https://github.com/anyshift-io/sre-skills) | 17 | 面向 AI 代理的方法论型 SRE 技能库（Apache-2.0）。 | Apache-2.0 | library | 仅索引 · 上游可访问 |
| [lsj4232/KR_PATENT_SKILL](https://github.com/lsj4232/KR_PATENT_SKILL) | 15 | 韩国专利实务 Claude 技能：发明人沟通到说明书/docx。 | NOASSERTION | bundle | 仅索引 · 上游可访问 |
| [Renakoni/note-organizer](https://github.com/Renakoni/note-organizer) | 15 | 课程/PDF/PPT/题库整理为 Markdown/Obsidian 复习笔记 Skill。 | NOASSERTION | 1 | 仅索引 · 上游可访问 |
| [voidmatcha/e2e-skills](https://github.com/voidmatcha/e2e-skills) | 15 | Playwright/Cypress E2E：生成/审查/调试可靠测试的 Agent Skills。 | MIT | 4 | 仅索引 · 上游可访问 |
| [Wayne2Wang/codex-skills-zilin](https://github.com/Wayne2Wang/codex-skills-zilin) | 13 | Codex 自动化忙活技能包（腾出时间做想法）。 | MIT | 4 | 仅索引 · 上游可访问 |
| [kuya-egg/Monozukuri](https://github.com/kuya-egg/Monozukuri) | 11 | 日式工艺风格：简单正确可验证的编码 Agent Skill。 | NOASSERTION | 1 | 仅索引 · 上游可访问 |
| [egalano/build-a-skill](https://github.com/egalano/build-a-skill) | 10 | 交互式 Skill：按 Anthropic 指南带你做出可工作的 SKILL.md。 | NOASSERTION | 1 | 仅索引 · 上游可访问 |
| [Luciole-Studio/apostle-skills](https://github.com/Luciole-Studio/apostle-skills) | 10 | 严谨思考/阅读/研究/翻译向 Agent Skills。 | AGPL-3.0 | bundle | 仅索引 · 上游可访问 |
| [Spark-To-Paper-Skills/paperjury](https://github.com/Spark-To-Paper-Skills/paperjury) | 1,188 | PaperJury：论文投稿前 AI 评审压力测试 Claude Code skill（due-process）。 | MIT | 1 | 仅索引 · 上游可访问 |
| [jwangkun/claude-for-financial-services-cn](https://github.com/jwangkun/claude-for-financial-services-cn) | 748 | Anthropic 金融服务 Skills 的 A 股/国内市场深度适配（63 skills）。 | NOASSERTION | 63 | 仅索引 · 上游可访问 |
| [arnabbagxd/Brand-building-skills](https://github.com/arnabbagxd/Brand-building-skills) | 657 | 品牌建设 Agent Skills：策略/命名/身份/声音/定位/信息与发布。 | MIT | 多 | 仅索引 · 上游可访问 |
| [addsumtech/slides_maker](https://github.com/addsumtech/slides_maker) | 518 | slide-maker：把论文/代码/文档变成可编辑 PPTX 的 Agent Skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [tryproduck/produck-skills](https://github.com/tryproduck/produck-skills) | 511 | 以用户体验为中心的产品构建 Agent Skills 文档驱动集合。 | Apache-2.0 | 多 | 仅索引 · 上游可访问 |
| [iart-ai/motion-skills](https://github.com/iart-ai/motion-skills) | 463 | 50+ 动效/动画/视频 Agent Skills（14–15 可安装包，Remotion/Manim/WebGL）。 | MIT | 50+ | 仅索引 · 上游可访问 |
| [cookiy-ai/sell-sessions-skill](https://github.com/cookiy-ai/sell-sessions-skill) | 210 | 出售/打包 Claude Code 与 Codex 会话的开源 Skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [sergebulaev/instagram-skills](https://github.com/sergebulaev/instagram-skills) | 94 | Instagram 营销 Agent Skills（9）：文案/Reels hooks/标签/轮播与周计划，approve-before-publish。 | MIT | 9 | 仅索引 · 上游可访问 |
| [sergebulaev/facebook-skills](https://github.com/sergebulaev/facebook-skills) | 43 | Facebook Pages 营销 Agent Skills（8）：发帖/互动回复/周计划，linkedin-skills 同系。 | MIT | 8 | 仅索引 · 上游可访问 |
| [sergebulaev/threads-skills](https://github.com/sergebulaev/threads-skills) | 41 | Threads 营销 Agent Skills（8）：帖子/多帖线程/hooks/回复与周计划。 | MIT | 8 | 仅索引 · 上游可访问 |
| [sergebulaev/tiktok-skills](https://github.com/sergebulaev/tiktok-skills) | 38 | TikTok 营销 Agent Skills（8）：3 秒钩子脚本/字幕/趋势与周计划（不生成视频）。 | MIT | 8 | 仅索引 · 上游可访问 |
| [sergebulaev/youtube-skills](https://github.com/sergebulaev/youtube-skills) | 31 | YouTube/Shorts 营销 Agent Skills（9）：高 CTR 标题/SEO 描述/留存钩子/缩略图简报。 | MIT | 9 | 仅索引 · 上游可访问 |
| [lbiz-partners/hometax-doum](https://github.com/lbiz-partners/hometax-doum) | 51 | 韩国 HomeTax 税务助手技能 6 种：增值税/综合所得税/电子发票等，面向小商户口语化引导。 | Other | 6 | 仅索引 · 上游可访问 |
| [axelfreeman/marketing-mindset](https://github.com/axelfreeman/marketing-mindset) | 31 | 营销心智 OS 单技能：量门槛/淘汰规则/定位与出价决策，而非文案模板库。 | MIT | 1 | 仅索引 · 不可访问，保留历史 |
| [VonTerraProject501c3/slushpile](https://github.com/VonTerraProject501c3/slushpile) | 22 | 对抗式求职技能包：池化匹配打分、简历/求职信、七评审盲审后再合成，本地可安装。 | MIT | 10+ | 仅索引 · 上游可访问 |
| [upex-galaxy/agentic-qa-boilerplate](https://github.com/upex-galaxy/agentic-qa-boilerplate) | 22 | Agentic QA 样板：Playwright+KATA+agentskills.io 多技能覆盖规划/在测/回归与 GO/NO-GO。 | MIT | 多技能 | 仅索引 · 上游可访问 |
| [alexex1993/mcu-skills](https://github.com/alexex1993/mcu-skills) | 17 | MCU 固件 Agent Skills：按板级（STM32/ESP32/RP2040/nRF/AVR 等）一板一 SKILL.md。 | MIT | 19 | 仅索引 · 上游可访问 |
| [fal3/claude-skills-collection](https://github.com/fal3/claude-skills-collection) | 16 | Swift/Apple 平台可安装技能集（SwiftUI/并发/无障碍/测试等），带跨代理安装脚本。 | MIT | 13 | 仅索引 · 上游可访问 |
| [Faizalimam990/Startup_builder_pro](https://github.com/Faizalimam990/Startup_builder_pro) | 20 | 把产品想法/已有仓库做成可上线 SaaS 的单技能工作流（栈偏好问询 + 渐进披露 references）。 | NOASSERTION | 1 | 仅索引 · 不可访问，保留历史 |
| [calesthio/OpenMontage](https://github.com/calesthio/OpenMontage) | 62,740 | 开源视频制作工作流，提供 Agent 技能、工具与制作参考资料，覆盖研究、脚本、素材、剪辑和渲染；知识文件数量不作为技能数。 | AGPL-3.0 | 多技能/知识库 | 仅索引 · 上游可访问 |
| [genspark-ai/genoffice](https://github.com/genspark-ai/genoffice) | 8,551 | 开源 AI Office 套件：提供 CLI、MCP 服务与可安装 Agent Skill，可在本地创建/读取/编辑 DOCX、XLSX、PPTX、PDF。 | Apache-2.0 | 1+MCP | 仅索引 · 上游可访问 |
| [jherrodthomas/automotive-skills-suite](https://github.com/jherrodthomas/automotive-skills-suite) | 3,022 | 汽车工程技能套件：152 个可安装 Claude 技能，覆盖安全、网络安全、质量、通信协议、AUTOSAR、MBSE 与验证确认。 | MIT | 152 | 仅索引 · 上游可访问 |
| [LeonChaoX/qinyan-academic-skills](https://github.com/LeonChaoX/qinyan-academic-skills) | 931 | 多语言学术研究技能库：187 个技能、18 个领域，覆盖文献、写作、基金、生物信息、临床、机器学习与数据分析。 | MIT | 187 | 仅索引 · 上游可访问 |
| [Seahan1/kicad-agent](https://github.com/Seahan1/kicad-agent) | 2 | 面向 Codex 与 Claude Code 的 KiCad 原理图设计技能，包含封装核验、ERC 检查、网表审计与渲染图复核。 | MIT | 1 | 仅索引 · 上游可访问 |
| [BrunoMiguens/translating-products-skill](https://github.com/BrunoMiguens/translating-products-skill) | 4 | 便携产品翻译技能套件：通过编排器组合语言专家、软件/移动端/网页本地化及翻译质量审查。 | MIT | 23 | 仅索引 · 上游可访问 |
| [labarba/abet-clo-mapper](https://github.com/labarba/abet-clo-mapper) | 8 | 工程教育认证技能：将课程学习成果映射至 ABET EAC 学生成果，生成对齐表与逐项理由。 | CC-BY-4.0 | 1 | 仅索引 · 上游可访问 |
| [gordonmurray/data-engineering-skills](https://github.com/gordonmurray/data-engineering-skills) | 39 | 数据工程技能库，涵盖 Iceberg、Paimon、Fluss、Flink、Iggy、Lance、Firn 与 Docker Compose，并配备技能校验 CI。 | MIT | 8 | 仅索引 · 上游可访问 |
| [longhang2004/vietnamese-humanizer](https://github.com/longhang2004/vietnamese-humanizer) | 48 | 越南语写作与译文润色技能，覆盖语法、自然表达、术语与风格一致性，并提供 Python 文本检查 CLI。 | MIT | 4 | 仅索引 · 上游可访问 |
| [agentii-ai/agentii-investment-intelligence](https://github.com/agentii-ai/agentii-investment-intelligence) | 203 | 股权研究 Agent Skills 包（14 垂直共 80 技能），对接 agentii MCP/SEC+XBRL；Claude 市场与本地 copy-skills 安装。 | Apache-2.0 | 80 | 仅索引 · 上游可访问 |
| [jtydhr88/music-composition-skills](https://github.com/jtydhr88/music-composition-skills) | 96 | 流行编曲 29 个 Agent Skills：ARR-SPEC 工作流可编译到 Suno/YuE2/MIDI；Claude/Codex 插件市场。 | MIT | 29 | 仅索引 · 上游可访问 |
| [netresearch/jira-skill](https://github.com/netresearch/jira-skill) | 82 | Jira Claude 插件：jira-communication + jira-syntax 两技能（CLI 脚本，Cloud/Server-DC）；npx skills add。 | Other | 2 | 仅索引 · 上游可访问 |
| [jtydhr88/lyric-writing-skills](https://github.com/jtydhr88/lyric-writing-skills) | 72 | 歌词写作 18 技能：产出 LYR-SPEC（声调/押韵/结构），覆盖普通话/粤语/英/日；与 music-composition-skills 配套。 | MIT | 18 | 仅索引 · 上游可访问 |
| [getcargohq/cargo-skills](https://github.com/getcargohq/cargo-skills) | 18 | Cargo GTM 工程技能（19）：线索列表/富化/CRM 同步/购买信号；npx skills add 与 Claude 插件。 | MIT | 19 | 仅索引 · 上游可访问 |
| [dmoshehun-prog/learn-from-materials](https://github.com/dmoshehun-prog/learn-from-materials) | 370 | 跨代理学习技能：PDF/EPUB/DOCX/PPT 转可追溯 .learnkb 与离线交互 HTML；克隆到 ~/.agents/skills。 | MIT | 1 | 仅索引 · 上游可访问 |
| [georgeguimaraes/elixir-agent-tools](https://github.com/georgeguimaraes/elixir-agent-tools) | 177 | 五个精炼 Elixir/Phoenix/Ecto/OTP/Oban Agent Skills，可选 Mix 钩子；npx skills add georgeguimaraes/elixir-agent-tools。 | Apache-2.0 | 5 | 仅索引 · 上游可访问 |
| [op7418/guizang-product-video-skill](https://github.com/op7418/guizang-product-video-skill) | 152 | 软件更新宣传片 Agent Skill（接入真实组件、代码驱动动画与配乐），适配 Claude/Codex；npx skills add … --skill guizang-product-video-skill。 | AGPL-3.0 | 1 | 仅索引 · 上游可访问 |
| [joeseesun/qiaomu-download](https://github.com/joeseesun/qiaomu-download) | 130 | 基于 yt-dlp 的媒体下载 Agent Skill（YouTube/B站/X/视频号等 + ffprobe 验真）；npx skills add joeseesun/qiaomu-download。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Oldcircle/geo-sleuth](https://github.com/Oldcircle/geo-sleuth) | 114 | 照片地理定位 Agent Skill（OSM/高程/天际线/街景证据链），适配 Claude/Codex/Cursor；npx skills add Oldcircle/geo-sleuth。 | MIT | 1 | 仅索引 · 上游可访问 |
| [gongyu0918-debug/chinese-official-writing-skill](https://github.com/gongyu0918-debug/chinese-official-writing-skill) | 95 | 中文公文与正式材料写作 Agent Skill v2（通知/请示/方案/新闻评论 + 篇幅/文稿检查）；将 chinese-official-writing/ 复制到技能目录。 | MIT | 1 | 仅索引 · 上游可访问 |
| [hexiaofeier/hehe-industry-research-skill-pack](https://github.com/hexiaofeier/hehe-industry-research-skill-pack) | 88 | 14 个中文行业/企业研究 Agent Skills（市场规模、产业链、财务、估值等）含证据门禁；克隆 skills/ 目录。 | MIT | 14 | 仅索引 · 上游可访问 |
| [minorun365/minorun-marp-skill](https://github.com/minorun365/minorun-marp-skill) | 370 | Marp 登坛幻灯片技能包：故事/图示/设计平衡技能、深色主题与检查工具；复制到 ~/.claude/skills。 | Apache-2.0 | pack | 仅索引 · 上游可访问 |
| [JourniOne-ai/JourniOne-Planning-Skills](https://github.com/JourniOne-ai/JourniOne-Planning-Skills) | 185 | 旅行规划 Agent Skill：从灵感与逐日路线到可分享 Travel Journal，并可按需衔接酒店与航班。 | NOASSERTION | 1 | 仅索引 · 上游可访问 |
| [Michael-Jiahao-Zhang/game-the-llm-reviewer](https://github.com/Michael-Jiahao-Zhang/game-the-llm-reviewer) | 149 | 学术写作技能：在保持语义的前提下改写，抵御 LLM 审稿偏见；npx skills add。 | MIT | 1 | 仅索引 · 上游可访问 |
| [beyondtahir/beyondseo](https://github.com/beyondtahir/beyondseo) | 110 | SEO/AEO/GEO agent skill 全家桶：原生爬取、内容、竞品、口碑与外链计划，核心引擎可不依赖 API Key。 | MIT | 1 | 仅索引 · 上游可访问 |
| [lxsssssss/pdf-translate](https://github.com/lxsssssss/pdf-translate) | 101 | 保版式 PDF 翻译 Agent Skill，适配 Claude/Codex/Cursor/Antigravity/WorkBuddy。 | MIT | 1 | 仅索引 · 上游可访问 |
| [mizzlelover/cida](https://github.com/mizzlelover/cida) | 95 | 辞达 Cídá：现代中文高质量表达 Agent Skill，适配 Claude/Codex/OpenCode；克隆到 ~/.claude/skills/cida。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ljx-chase/research-field-onboarding](https://github.com/ljx-chase/research-field-onboarding) | 64 | 可复用的研究领域入门技能，适配 Claude/ChatGPT/Codex 等；npx skills add -g。 | MIT | 1 | 仅索引 · 上游可访问 |
| [mirage-hq/Tesseract](https://github.com/mirage-hq/Tesseract) | 59 | Mirage Tesseract：CLI 发行与创建/编辑视频的 agent skills；npx skills add mirage-hq/Tesseract。 | NOASSERTION | 1+ | 仅索引 · 上游可访问 |
| [socai-io/jev-social](https://github.com/socai-io/jev-social) | 50 | Jev×socai 社媒研究技能：Instagram/TikTok/LinkedIn，浏览器取证与带引用报告；npx skills add。 | MIT | 1 | 仅索引 · 上游可访问 |
| [alexgreensh/anidoodle](https://github.com/alexgreensh/anidoodle) | 43 | 确定性手绘风艺术/动画即代码的 Agent Skill（九种风格）；克隆到 ~/.claude/skills/anidoodle。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [anticipate218/math-modeling-skill](https://github.com/anticipate218/math-modeling-skill) | 43 | 数学建模竞赛技能（国赛/华为杯/美赛）：选题、建模、检验与论文自检；安装到 .agents/skills。 | MIT | 1 | 仅索引 · 上游可访问 |
| [yaojingang/yao-geo-skills](https://github.com/yaojingang/yao-geo-skills) | 798 | GEO 内容与工作流开源技能集，持续更新；git clone 安装。 | MIT | 多 | 仅索引 · 上游可访问 |
| [cat-xierluo/legal-skills](https://github.com/cat-xierluo/legal-skills) | 705 | 面向法律人的技能集合（合同审查等）；复制到 ~/.claude/skills。 | Unknown | 多 | 仅索引 · 上游可访问 |
| [Nikolay-Shirokov/cc-1c-skills](https://github.com/Nikolay-Shirokov/cc-1c-skills) | 648 | 覆盖 1C 全开发周期的 AI 技能集；复制 .claude/skills/ 使用。 | MIT | 55 | 仅索引 · 上游可访问 |
| [growthenginenowoslawski/coldoutboundskills](https://github.com/growthenginenowoslawski/coldoutboundskills) | 734 | 冷邮件与外呼销售 Claude Code 技能；git clone。 | MIT | 8 | 仅索引 · 上游可访问 |
| [xjli360/sealeap-ecommerce-skills](https://github.com/xjli360/sealeap-ecommerce-skills) | 50 | 194 条 MIT 电商技能（Shopify/Etsy/eBay/TikTok Shop/Walmart 等）；git clone。 | MIT | 194 | 仅索引 · 上游可访问 |
| [xjli360/sealeap-amazon-skills](https://github.com/xjli360/sealeap-amazon-skills) | 204 | 亚马逊选品、Listing、广告、库存与运营技能；git clone。 | MIT | 多 | 仅索引 · 上游可访问 |
| [danjdewhurst/story-skills](https://github.com/danjdewhurst/story-skills) | 253 | 端到端故事写作技能，含 Codex/Claude 插件；插件市场安装。 | MIT | 多 | 仅索引 · 上游可访问 |
| [fugazi/test-automation-skills-agents](https://github.com/fugazi/test-automation-skills-agents) | 243 | 面向 QA 自动化工程师的代理/指令/技能库；插件市场安装。 | MIT | 11 | 仅索引 · 上游可访问 |
| [emotixco/claude-skills-founder](https://github.com/emotixco/claude-skills-founder) | 310 | 创业者 Claude Code 技能：产品简报、竞品、定价、路演；插件市场安装。 | MIT | 3+ | 仅索引 · 上游可访问 |
| [markfulton/ai-employees](https://github.com/markfulton/ai-employees) | 476 | 开源 AI 员工：8 个定时业务角色、60 个例程；插件市场安装。 | MIT | 60 | 仅索引 · 上游可访问 |
| [Barty-Bart/motion-graphics](https://github.com/Barty-Bart/motion-graphics) | 349 | Claude Code/Codex 动效图形技能；npx skills add。 | NOASSERTION | 5 | 仅索引 · 上游可访问 |
| [Jakeschincariol/youtube-agent-skill](https://github.com/Jakeschincariol/youtube-agent-skill) | 218 | 11 条运营 YouTube 频道的 Claude 技能；git clone。 | MIT | 11 | 仅索引 · 上游可访问 |
| [Jakeschincariol/instagram-agent-skill](https://github.com/Jakeschincariol/instagram-agent-skill) | 212 | 13 条运营 Instagram 的 Claude 技能；git clone。 | MIT | 13 | 仅索引 · 上游可访问 |
| [openqa-cn/codexqa](https://github.com/openqa-cn/codexqa) | 80 | CodexQA：11 条本地优先 QA 技能；npx skills add openqa-cn/codexqa。 | Apache-2.0 | 11 | 仅索引 · 上游可访问 |
| [amElnagdy/review-skills](https://github.com/amElnagdy/review-skills) | 129 | 双模型辩论式 PR/MR 评审技能；npx skills add。 | MIT | 2+ | 仅索引 · 上游可访问 |
| [tikalk/adlc-team-skills](https://github.com/tikalk/adlc-team-skills) | 139 | Agentic SDLC 团队生命周期技能；npx 安装。 | MIT | 多 | 仅索引 · 上游可访问 |
| [quocbao201104/marketing-agent-skills](https://github.com/quocbao201104/marketing-agent-skills) | 11 | 营销技能：调研、策略、内容、投放分析；npx skills add。 | MIT | 多 | 仅索引 · 上游可访问 |
| [soumyaRauth/skills-hub](https://github.com/soumyaRauth/skills-hub) | 10 | 工程实战技能：影响图、证据驱动开发、上线闸门；npx skills add。 | MIT | 多 | 仅索引 · 上游可访问 |
| [MK27MK/no-bs-skills](https://github.com/MK27MK/no-bs-skills) | 13 | 务实程序员的代理技能；npx skills add。 | MIT | 多 | 仅索引 · 上游可访问 |
| [gabuldev/flutter-skills](https://github.com/gabuldev/flutter-skills) | 11 | Flutter 技能：整洁架构、Cubit、DI、主题、测试；复制到 .claude/skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [AS-FOSS/aegis-skills](https://github.com/AS-FOSS/aegis-skills) | 13 | 防御型网络安全技能（40 模块），加固软件/基础设施/游戏；npx skills add。 | Apache-2.0 | 40 | 仅索引 · 上游可访问 |
| [smukh/a11y-agent-skills](https://github.com/smukh/a11y-agent-skills) | 10 | 经测试的无障碍技能，含 CLI/MCP/GitHub Action；技能目录安装。 | MIT | 多 | 仅索引 · 上游可访问 |
| [ScottDuncanAI/claude-manufacturing-skills](https://github.com/ScottDuncanAI/claude-manufacturing-skills) | 54 | 化工与制造工程实践技能；插件市场安装。 | MIT | 多 | 仅索引 · 上游可访问 |
| [nitinjain999/platform-skills](https://github.com/nitinjain999/platform-skills) | 46 | 平台工程技能手册：K8s、OpenShift、Argo CD、Flux、云；git clone。 | Apache-2.0 | 多 | 仅索引 · 上游可访问 |
| [mart337i/odoo-skills](https://github.com/mart337i/odoo-skills) | 40 | Odoo 插件开发与 OCA 迁移技能；npx 安装。 | Unknown | 多 | 仅索引 · 上游可访问 |
| [lool-ventures/founder-skills](https://github.com/lool-ventures/founder-skills) | 42 | 高速创业者 AI 代理技能；插件市场安装。 | Apache-2.0 | 多 | 仅索引 · 上游可访问 |
| [tuanductran/hr-skills](https://github.com/tuanductran/hr-skills) | 63 | HR 与技术招聘技能；复制到 ~/.claude/skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [RTFM-IT-Services-LLC/msp-claude-skills](https://github.com/RTFM-IT-Services-LLC/msp-claude-skills) | 105 | 面向 MSP 的 Claude 技能合集；插件市场安装。 | NOASSERTION | 多 | 仅索引 · 上游可访问 |
| [FAIRY123456789/human-edge-agent-skills](https://github.com/FAIRY123456789/human-edge-agent-skills) | 96 | 18 条便携技能：语音 AI、人类判断、写作、生活系统；插件市场安装。 | MIT | 18 | 仅索引 · 上游可访问 |
| [afadtc/afa-dtc-skills](https://github.com/afadtc/afa-dtc-skills) | 166 | 独立站/DTC 全链路增长顾问技能（诊断、广告、CRO、留存）；插件市场安装。 | NOASSERTION | 30 | 仅索引 · 上游可访问 |
| [xyaz1313/xyskill](https://github.com/xyaz1313/xyskill) | 56 | XY Skill：商业与私域顾问技能（46 条）与本体论/FDE 方法；npx skills add。 | NOASSERTION | 46 | 仅索引 · 上游可访问 |
| [nexscope-ai/nexscope-ecommerce-skills](https://github.com/nexscope-ai/nexscope-ecommerce-skills) | 81 | 127 条电商技能：平台调研、选品、关键词；git clone。 | Unknown | 127 | 仅索引 · 上游可访问 |
| [TestAny-io/testany-agent-skills](https://github.com/TestAny-io/testany-agent-skills) | 82 | Testany 代理技能：工程、提示、内容、测试；插件市场安装。 | MIT | 多 | 仅索引 · 上游可访问 |
| [walidboulanouar/Ay-Skills](https://github.com/walidboulanouar/Ay-Skills) | 91 | AY Automate 开源 Claude Code 技能；放入 .claude/skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [KunoLu/640-skills](https://github.com/KunoLu/640-skills) | 230 | 一人公司与团队 Agent Skills；目录复制或 npx skills add。 | Apache-2.0 | 多 | 仅索引 · 上游可访问 |
| [borghei/AI-Skills-German-Law](https://github.com/borghei/AI-Skills-German-Law) | 32 | 德国法律与欧盟合规 AI 技能（66 插件、291 技能）；插件市场安装。 | NOASSERTION | 291 | 仅索引 · 上游可访问 |
| [chambear2809/splunk-cisco-skills](https://github.com/chambear2809/splunk-cisco-skills) | 39 | 让代理成为 Splunk 工程师的技能（应用安装、ITSI、HEC）；本地安装脚本。 | Apache-2.0 | 多 | 仅索引 · 上游可访问 |
| [kevintsengtw/dotnet-testing-agent-skills](https://github.com/kevintsengtw/dotnet-testing-agent-skills) | 28 | .NET 测试 Agent Skills（iThome 30 天挑战）；npx skills 安装。 | MIT | 多 | 仅索引 · 上游可访问 |
| [julianrubisch/skills](https://github.com/julianrubisch/skills) | 27 | Rails 开发有主见的代理技能；npx skills add。 | MIT | 多 | 仅索引 · 上游可访问 |
| [andreworia/claude-consulting-skills](https://github.com/andreworia/claude-consulting-skills) | 20 | 11 条战略/管理咨询 Claude 技能；git clone。 | MIT | 11 | 仅索引 · 上游可访问 |
| [andreworia/claude-finance-skills](https://github.com/andreworia/claude-finance-skills) | 19 | 12 条投行/PE/公司金融 Claude 技能；git clone。 | MIT | 12 | 仅索引 · 上游可访问 |
| [andreworia/claude-powerpoint-skills](https://github.com/andreworia/claude-powerpoint-skills) | 19 | 12 条高管级 PPT 制作 Claude 技能；git clone。 | MIT | 12 | 仅索引 · 上游可访问 |
| [andreworia/claude-excel-skills](https://github.com/andreworia/claude-excel-skills) | 15 | 12 条 Excel 财务建模 Claude 技能；git clone。 | MIT | 12 | 仅索引 · 上游可访问 |
| [charlie947/motion-graphics-skills](https://github.com/charlie947/motion-graphics-skills) | 29 | 13 条代码生成发布级动效技能；npx skills add。 | MIT | 13 | 仅索引 · 上游可访问 |
| [shouldnotappearcalm/a-share-skill](https://github.com/shouldnotappearcalm/a-share-skill) | 242 | A 股数据分析、量化选股与模拟交易技能集；复制到 ~/.agents/skills。 | MIT | 16 | 仅索引 · 上游可访问 |
| [tudoumashu/ai-memory-skillpack](https://github.com/tudoumashu/ai-memory-skillpack) | 298 | Codex/Claude Code 有界项目记忆技能包；git clone。 | MIT | 4+ | 仅索引 · 上游可访问 |
| [trustfuture/simon-skills](https://github.com/trustfuture/simon-skills) | 232 | 不露脸视频账号技能集：调查长片与手绘白板讲解；git clone。 | MIT | 9 | 仅索引 · 上游可访问 |
| [ContextJet-ai/awesome-llm-observability](https://github.com/ContextJet-ai/awesome-llm-observability) | 36 | 50+ LLM 可观测性工具 + 26 条可运行 Agent Skills；插件市场安装。 | NOASSERTION | 26 | 仅索引 · 上游可访问 |
| [Liberty91LTD/cti-skills](https://github.com/Liberty91LTD/cti-skills) | 24 | 覆盖 CTI 生命周期各阶段的防御型威胁情报技能；插件市场安装。 | MIT | 3+ | 仅索引 · 上游可访问 |
| [Scino/fstack](https://github.com/Scino/fstack) | 21 | fstack：53 条原生技能；npx @scino/fstack install --all。 | MIT | 53 | 仅索引 · 上游可访问 |
| [khadir-syed/k_ai-agent-skills](https://github.com/khadir-syed/k_ai-agent-skills) | 19 | Codex/Claude Code/Copilot CLI 纯 Markdown 安全优先技能；git clone。 | MIT | 19 | 仅索引 · 上游可访问 |
| [idexal/idexal-skills](https://github.com/idexal/idexal-skills) | 13 | 118+ 生产级技能（SKILL.md 库），面向 Idexal IDE/CLI；git clone。 | Unknown | 118 | 仅索引 · 上游可访问 |
| [SuperChason/ontology-driven-ai-data-management-skills](https://github.com/SuperChason/ontology-driven-ai-data-management-skills) | 15 | 16 条企业本体工程跨平台 Agent Skills；git clone。 | MIT | 16 | 仅索引 · 上游可访问 |
| [edhoferdian/EEF](https://github.com/edhoferdian/EEF) | 19 | 38 条原生开发者工作流技能（API 设计到部署）；npx eef-install。 | MIT | 38 | 仅索引 · 上游可访问 |
| [codebygarv/Ai-skills](https://github.com/codebygarv/Ai-skills) | 25 | 150+ 可复用 AI 代理技能社区目录；npx 安装。 | MIT | 150 | 仅索引 · 上游可访问 |
| [Lifecycle-Innovations-Limited/claude-ops](https://github.com/Lifecycle-Innovations-Limited/claude-ops) | 532 | Claude Code 业务操作系统：57 技能、21 代理、守护进程；插件市场安装。 | MIT | 57 | 仅索引 · 上游可访问 |
| [GRCEngClub/claude-grc-engineering](https://github.com/GRCEngClub/claude-grc-engineering) | 415 | GRC 工程俱乐部 Claude Code 插件：证据收集与合规；插件市场安装。 | NOASSERTION | 多 | 仅索引 · 上游可访问 |
| [oliver-kriska/claude-elixir-phoenix](https://github.com/oliver-kriska/claude-elixir-phoenix) | 557 | Elixir/Phoenix/LiveView Claude Code 插件（26 专家代理与技能）；插件市场安装。 | MIT | 26 | 仅索引 · 上游可访问 |
| [chrisbanes/skills](https://github.com/chrisbanes/skills) | 1,070 | Chris Banes 的 Kotlin/Compose/Android 开发技能；npx skills add。 | Apache-2.0 | 60+ | 仅索引 · 上游可访问 |
| [ParthJadhav/app-store-screenshots](https://github.com/ParthJadhav/app-store-screenshots) | 7,114 | App Store 截图端到端制作技能；npx skills add。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [htdt/godogen](https://github.com/htdt/godogen) | 7,027 | Godot/Bevy/Babylon.js 自主游戏开发技能；publish.sh 安装到 .claude/skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [white0dew/XiaohongshuSkills](https://github.com/white0dew/XiaohongshuSkills) | 3,470 | 小红书自动发布/评论/检索技能；复制到 .claude/skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [mikehasa/golive-skill](https://github.com/mikehasa/golive-skill) | 1,147 | GoLive 技能与 CLI：把 Agent 做出的产品上线（主机、数据库、域名、邮件、支付），装到你自己的账号；npx skills add。 | MIT | 1 | 仅索引 · 上游可访问 |
| [kaankiziltug/logo-design-skill](https://github.com/kaankiziltug/logo-design-skill) | 1,110 | Logo 设计 Agent Skill：含原则、SVG 工艺、测试工具与大型 logo 参考库。 | Unknown | 1 | 仅索引 · 上游可访问 |
| [lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | 683 | 含 43 种影片风格的 Claude 插件/技能：风格提示词 + 纯代码样片，供 Agent 导演短片。 | Unknown | 多 | 仅索引 · 上游可访问 |
| [echris6/motion-video-kit](https://github.com/echris6/motion-video-kit) | 576 | 面向商务动态视频的 Claude Code 技能套件，含评审循环与动态设计原则。 | MIT | 多 | 仅索引 · 上游可访问 |
| [Rieranthony/product-film-skill](https://github.com/Rieranthony/product-film-skill) | 377 | 产品宣传片工作流的 Claude Code 插件/技能，SKILL.md 记录工艺默认值与陷阱。 | MIT | 1 | 仅索引 · 上游可访问 |
| [leter/zh-tech-writing](https://github.com/leter/zh-tech-writing) | 312 | 中文技术文档 Agent Skill，基于阮一峰写作规范：短句、平实、去 AI 腔。 | Unknown | 1 | 仅索引 · 上游可访问 |
| [nanaism/yomiyasu](https://github.com/nanaism/yomiyasu) | 272 | 日文 Agent Skill：把 AI 生成文改写成自然的人类日语。 | Unknown | 1 | 仅索引 · 上游可访问 |
| [tugrawork-creator/saas-motion-kit](https://github.com/tugrawork-creator/saas-motion-kit) | 141 | HyperFrames + Claude Code 的 SaaS 宣传/动态视频套件，含语气矩阵与分镜主题。 | Unknown | 多 | 仅索引 · 上游可访问 |
| [joetawil7/first-pass](https://github.com/joetawil7/first-pass) | 140 | Claude Code 市场技能/规则：强制环视评审、完成前举证与按类修 bug。 | MIT | 多 | 仅索引 · 上游可访问 |
| [sanshengai/sansheng-distill](https://github.com/sanshengai/sansheng-distill) | 47 | 把书籍/视频/人物蒸馏成交互式单文件 HTML 阅读漏斗的 Claude Code 技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [adhhamdev/modern-react-guidance](https://github.com/adhhamdev/modern-react-guidance) | 42 | 权威 React 19+ Agent Skill（Actions、Compiler、View Transitions）；npx skills add。 | MIT | 1 | 仅索引 · 上游可访问 |
| [henryyu333/assignment-check](https://github.com/henryyu333/assignment-check) | 39 | 提交前作业检查 Agent Skill：对照 brief/评分标准/证据/引用与代码。 | MIT | 1 | 仅索引 · 上游可访问 |
| [AGIHunt/blurt](https://github.com/AGIHunt/blurt) | 39 | 边录屏边口喷反馈技能：把吐槽变成带帧标记的 bug/想法/待办。 | Unknown | 1 | 仅索引 · 上游可访问 |
| [buildbetter-app/skills](https://github.com/buildbetter-app/skills) | 23 | BuildBetter 客户证据技能包，适配 Claude Code、Codex、Cursor、Copilot 等。 | MIT | 多 | 仅索引 · 上游可访问 |
| [mikecann/agent-skills](https://github.com/mikecann/agent-skills) | 21 | Mike Cann 个人 Agent Skills 包；可用 npx skills add 按需安装。 | Unknown | 多 | 仅索引 · 上游可访问 |
| [AceDataCloud/Skills](https://github.com/AceDataCloud/Skills) | 17 | AceDataCloud Agent Skills：音乐/图像/视频生成与连接器，兼容 agentskills.io。 | Apache-2.0 | 多 | 仅索引 · 上游可访问 |
| [iamyoki/qwen-image-2.1-skill](https://github.com/iamyoki/qwen-image-2.1-skill) | 128 | 面向 Qwen-Image-2.1 的 Agent Skill：改写/优化文生图与多图编辑提示词。 | Unknown | 1 | 仅索引 · 上游可访问 |
| [aaddrick/building-with-typesafe-jev](https://github.com/aaddrick/building-with-typesafe-jev) | 126 | 非官方技能：教 Agent 用 TypeSafe Jev 做类型化决策、置信度与先验实践。 | MIT | 1 | 仅索引 · 上游可访问 |
| [howseen-ai/claude-motion-design](https://github.com/howseen-ai/claude-motion-design) | 122 | 用纯代码（HTML + Playwright + ffmpeg）做动态设计视频的 Claude Code 技能。 | Unknown | 1 | 仅索引 · 上游可访问 |
| [majidmanzarpour/blender-game-skills](https://github.com/majidmanzarpour/blender-game-skills) | 120 | Blender 游戏开发 Claude Code 技能：概念图到绑定、可进游戏的 3D 资产。 | MIT | 多 | 仅索引 · 上游可访问 |
| [Jakeschincariol/arena-skill](https://github.com/Jakeschincariol/arena-skill) | 116 | 免费 Claude Code 技能：同一任务上多策略淘汰赛，保留胜者答案。 | MIT | 1 | 仅索引 · 上游可访问 |
| [bestagentkits/motion-video-skill](https://github.com/bestagentkits/motion-video-skill) | 105 | 节拍同步的 HyperFrames 动态视频技能，含配音、卡拉OK字幕、音效与配乐；npx skills add。 | MIT | 1 | 仅索引 · 上游可访问 |
| [UditAkhourii/quicksilver](https://github.com/UditAkhourii/quicksilver) | 91 | 把批量判断交给 Jev 以省 token/延迟的 Claude Code 技能；可作插件安装。 | MIT | 1 | 仅索引 · 上游可访问 |
| [kingxiaozhe/cm-workflow](https://github.com/kingxiaozhe/cm-workflow) | 84 | Codex 原生、规范驱动的 Agent 工作流，内嵌面向 Claude Code/Codex 的技能（PRD/审查/QA/重构）。 | MIT | 多 | 仅索引 · 上游可访问 |
| [makevoid/motion-graphics-music-video-skill](https://github.com/makevoid/motion-graphics-music-video-skill) | 78 | 从音轨+提示词生成高质量动态图形视频的 Opus 插件/技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [wenziai/wenzi-xiaohongshu-workflow](https://github.com/wenziai/wenzi-xiaohongshu-workflow) | 76 | 小红书内容 Agent Skills：账号定位、选题标题、真人化改稿、图文规划与复盘。 | Unknown | 多 | 仅索引 · 上游可访问 |
| [itsAalaa7/adhd-study-coach](https://github.com/itsAalaa7/adhd-study-coach) | 74 | ADHD 友好的 Claude Code 学习教练插件/技能：间隔重复、小块教学、费曼反思。 | Unknown | 多 | 仅索引 · 上游可访问 |
| [huangbai-AI/one-prompt-video-skills](https://github.com/huangbai-AI/one-prompt-video-skills) | 70 | 一句话口播视频 Claude Code 技能：写稿、数字人、B-roll、HyperFrames 与抽帧检查。 | Unknown | 多 | 仅索引 · 上游可访问 |
| [brumar/chess-postmortem-skills](https://github.com/brumar/chess-postmortem-skills) | 65 | 国际象棋复盘 Claude Code 技能：Stockfish 注释 PGN、HTML 查看器与解说视频。 | MIT | 多 | 仅索引 · 上游可访问 |
| [rhiever/evident-charts](https://github.com/rhiever/evident-charts) | 52 | 教 Agent 做清晰诚实图表并检查成图；Claude 插件 / npx skills add。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ilien-dev/quiron](https://github.com/ilien-dev/quiron) | 52 | AI 去腔技能：去除 AI 痕迹写作，并对照人类基线打分。 | AGPL-3.0 | 1 | 仅索引 · 上游可访问 |
| [Edwardxlai/easyread](https://github.com/Edwardxlai/easyread) | 487 | 学术 PDF 阅读应用，附 paper-reading Agent Skill，适配 Claude/Codex 类工作流。 | MIT | 1 | 仅索引 · 上游可访问 |
| [finna/project-manager-skill](https://github.com/finna/project-manager-skill) | 53 | 面向 ChatGPT/Codex 的项目管理 Agent Skill：规划、跟踪与交付，含 SKILL.md。 | Unknown | 1 | 仅索引 · 上游可访问 |
| [aek15/listing-to-3d](https://github.com/aek15/listing-to-3d) | 47 | 把房产 listing 转成可交互 3D 漫游的 Codex Agent Skill。 | Unknown | 1 | 仅索引 · 上游可访问 |
| [zack-the-worker/fomo-cc](https://github.com/zack-the-worker/fomo-cc) | 47 | agentskills.io 技能：用可安装的 Claude Code 提示词吐槽 AI 炒作 FOMO。 | Unknown | 1 | 仅索引 · 上游可访问 |
| [7-an/website-playbook](https://github.com/7-an/website-playbook) | 38 | 面向 Codex 的造站手册 Skill：守住需求范围、核对参考源码、留下可维护站点。 | Unknown | 1 | 仅索引 · 上游可访问 |
| [harrymunro/superbrainstorming](https://github.com/harrymunro/superbrainstorming) | 25 | Superpowers 风格头脑风暴 Agent Skill 分支，结构化创意，适配 Claude Code。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Mort1d/motion-graphics-skills](https://github.com/Mort1d/motion-graphics-skills) | 23 | 面向代码驱动动画/视频工作流的动态图形 Agent Skill 包。 | MIT | 1 | 仅索引 · 上游可访问 |
| [vargHQ/skills](https://github.com/vargHQ/skills) | 21 | 视频/图像/语音/音乐生成管线的 Agent Skills 集合。 | MIT | 多 | 仅索引 · 上游可访问 |
| [daaihq/da-brand-ip-skill](https://github.com/daaihq/da-brand-ip-skill) | 21 | Codex 品牌 IP Skill：124 种风格，从简报到主形象/三视图/总览设计资产。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Seokwoooo/promptfilm](https://github.com/Seokwoooo/promptfilm) | 18 | 从提示词生成短片 3D 动态影片的 Claude Skill（MIT）。 | MIT | 1 | 仅索引 · 上游可访问 |
| [minosdevs/cinematic-film](https://github.com/minosdevs/cinematic-film) | 18 | 用 Remotion + three.js 做 60–120 秒电影感短片的 Claude Code 技能（资产/配音/HUD）。 | MIT | 1 | 仅索引 · 不可访问，保留历史 |
| [ericzakariasson/skills](https://github.com/ericzakariasson/skills) | 16 | 用编码代理交付可玩游戏的 game-builder Agent Skills 包（MIT）。 | MIT | 2 | 仅索引 · 上游可访问 |
| [0xpratzyy/dissect](https://github.com/0xpratzyy/dissect) | 12 | 把视频逆向拆解为制作蓝图的 Agent Skill（MIT）。 | MIT | 1 | 仅索引 · 上游可访问 |
| [seoo-tools/seoo-skills](https://github.com/seoo-tools/seoo-skills) | 11 | 20 个 SEO Agent Skills，可用 npx skills add 安装（MIT）。 | MIT | 20 | 仅索引 · 不可访问，保留历史 |
| [cloveric/claude-drawing-skill](https://github.com/cloveric/claude-drawing-skill) | 11 | 约 27 种代码绘画风格的 Claude Code 绘图技能（MIT）。 | MIT | 1 | 仅索引 · 上游可访问 |
| [imMamdouhaboammar/motion-graphics-skills](https://github.com/imMamdouhaboammar/motion-graphics-skills) | 11 | 49 个动态设计/动画 Agent Skills，适配 Claude Code/Codex/HyperFrames（专有许可）。 | Proprietary | 49 | 仅索引 · 上游可访问 |
| [Ismyp/motion-design-skill](https://github.com/Ismyp/motion-design-skill) | 10 | 德语文档的 Claude Code 技能：纯代码做 30 秒讲解视频（22 种风格，MIT）。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ashfulcra/fulcra-tools](https://github.com/ashfulcra/fulcra-tools) | 10 | Fulcra 协作/连续性 Agent Skills 单体仓库，面向多会话代理工作。 | Unknown | 多 | 仅索引 · 上游可访问 |
| [wimblerobotics/ros2-copilot-skills](https://github.com/wimblerobotics/ros2-copilot-skills) | 20 | ROS 2 / Nav2 技能包：控制、感知、SLAM、定位及机器人开发。 | Apache-2.0 | 158 | 仅索引 · 上游可访问 |
| [bernardleex526/robotics-skills](https://github.com/bernardleex526/robotics-skills) | 1 | WorkBuddy 机器人工作流：标定、力控、感知、数据回放、部署与基准评估。 | MIT | 24 | 仅索引 · 上游可访问 |
| [phuismann/geoskills](https://github.com/phuismann/geoskills) | 12 | 地理数据入库、坐标系选择与重投影、质量检查、空间机器学习、PostGIS 与 Snowflake 技能。 | MIT | 7 | 仅索引 · 上游可访问 |
| [isaaccorley/geospatial-skills](https://github.com/isaaccorley/geospatial-skills) | 78 | 可安装 GIS 技能：GDAL、GeoParquet、GeoZarr、PMTiles、STAC 与空间前端；部分条目来自其他地理技能上游。 | Apache-2.0; MIT (selected imported skills) | 19 | 仅索引 · 上游可访问 |
| [opengeos/geoai-skills](https://github.com/opengeos/geoai-skills) | 32 | GeoAI Claude 插件：空间文件检查、影像下载、STAC 检索、栅格处理与目标检测。 | MIT | 8 | 仅索引 · 上游可访问 |
| [portolan-sdi/portolan-skills](https://github.com/portolan-sdi/portolan-skills) | 10 | Portolan SDI 地理数据目录技能：初始化、注册、缩略图、数据源发现与目录工作流。 | Apache-2.0 | 12 | 仅索引 · 上游可访问 |
| [wuyaojunkylin/research-digital-curation-skills](https://github.com/wuyaojunkylin/research-digital-curation-skills) | 3 | 研究型数字策展与线上博物馆技能：选题、叙事、视觉语言、原型及方法日志。 | MIT | 7 | 仅索引 · 上游可访问 |
| [adityakamath/ros2-skill](https://github.com/adityakamath/ros2-skill) | 20 | 通过本地 rclpy CLI 控制 ROS 2 机器人的技能，附运行规则与命令文档。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [test1card/femis-skill](https://github.com/test1card/femis-skill) | 5 | FEM/CAE 分析治理技能：网格独立性、验证与确认、求解器选择及工程证据；需与求解执行器配合。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [fmschulz/omics-skills](https://github.com/fmschulz/omics-skills) | 10 | 微生物基因组与多组学技能集合，带任务路由、输入输出契约及 Claude/Codex 插件。 | MIT | 34 | 仅索引 · 上游可访问 |
| [Demolinator/revit-mcp-plugin](https://github.com/Demolinator/revit-mcp-plugin) | 6 | Revit BIM Claude 插件，捆绑 BIM 技能、MCP 服务与斜杠命令，用于建筑模型工作流。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [Tasdax123/claude-fidelity-translator](https://github.com/Tasdax123/claude-fidelity-translator) | 2 | 长文本忠实翻译插件，含术语种子、章节处理及语言对扩展方法。 | MIT | 1 | 仅索引 · 上游可访问 |
| [salikkhann/openmedskills](https://github.com/salikkhann/openmedskills) | 1 | 带风险元数据、引用、示例、评测与跨代理导出的医学研究及教育技能注册表。 | MIT (code); CC-BY-4.0 (content) | 83 | 仅索引 · 上游可访问 |
| [mims-harvard/ToolUniverse](https://github.com/mims-harvard/ToolUniverse) | 1,722 | ToolUniverse 科学工具平台，附可安装研究技能与 Claude 市场分发；插件副本不重复计数。 | Apache-2.0 | 205 | 仅索引 · 上游可访问 |
| [rhiza-research/weather-skills](https://github.com/rhiza-research/weather-skills) | 6 | rhiza-research/weather-skills：当前复审口径为 46，具体公开分发范围见固定版本证据。 复审：公开37→46：新增17、修改29、删除8个正式路径。新增公共/需授权的气象源、气候态/降水onset/验证与Zarr变换；ECMWF S2S默认换匿名dynamical而ECDS仅fallback，TAHMO改station/bbox接口，coarsen加保守重网格，select保留选中标量。移除Kenya两入口、5个plot入口和旧rename；MIT代码许可不等于私有数据公开可取，README仍声明实验性且未经科学验证。 | MIT | 46 | 仅索引 · 上游可访问 |
| [swtbkim/openfoam-claude-suite](https://github.com/swtbkim/openfoam-claude-suite) | 4 | OpenFOAM v2412 Claude 插件，含配置、仿真、诊断与后处理技能；求解需另有运行环境。 | MIT | 4 | 仅索引 · 上游可访问 |
| [truman-t3/industrial-design-portfolio-skill](https://github.com/truman-t3/industrial-design-portfolio-skill) | 5 | 工业设计作品集技能，将产品证据与设计判断整理为可审阅 HTML 作品集。 | MIT | 1 | 仅索引 · 上游可访问 |
| [beriberikix/zephyr-agent-skills](https://github.com/beriberikix/zephyr-agent-skills) | 68 | Zephyr RTOS 技能注册表：板卡启动、构建、设备树、驱动与嵌入式开发，附总入口路由技能。 | Apache-2.0 | 22 | 仅索引 · 上游可访问 |
| [msimchowitz/writing-skills](https://github.com/msimchowitz/writing-skills) | 56 | 研究实验室写作技能，区分 Agent 技能、人类指南与 LaTeX 起始材料，附安装器。 | MIT | 16 | 仅索引 · 上游可访问 |
| [Zyzhan417/OpenFOAM_expert_SKILL](https://github.com/Zyzhan417/OpenFOAM_expert_SKILL) | 17 | 基于源码的 OpenFOAM 专家技能：实现定位、字典错误、边界条件与自定义库分析。 | MIT | 1 | 仅索引 · 上游可访问 |
| [HiAPIAI/hiapi-product-video-skills](https://github.com/HiAPIAI/hiapi-product-video-skills) | 0 | 预览阶段产品视频技能单仓库：食品广告、时尚图册、代言与 UGC 广告；四个技能目录各有 MIT 许可。 | MIT (four skill directories); runner unverified | 4 | 仅索引 · 上游可访问 |
| [michpro/kicad-tools](https://github.com/michpro/kicad-tools) | 3 | KiCad EDA 技能：通过 kct CLI 进行原理图与 PCB 分析、DRC/ERC 校验、修复、自动布线、BOM 生成和制造导出。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Toadoum/ai-research-skill](https://github.com/Toadoum/ai-research-skill) | 13 | 可自我改进的 AI/ML 科研技能，覆盖假设构建、文献综述、基线复现、泄漏审计、多随机种子分析与论文写作。 | MIT | 1 | 仅索引 · 上游可访问 |
| [cedrickchee/text-to-cad](https://github.com/cedrickchee/text-to-cad) | 34 | 开源文本转 CAD 工具链，提供可移植的 CAD、URDF 与机器人运动技能，支持经过校验的 build123d 和 STEP 工作流。 | MIT | 3 | 仅索引 · 上游可访问 |
| [jdilla1277/agentcad-skill](https://github.com/jdilla1277/agentcad-skill) | 10 | 面向 agentcad 的可移植 CAD 技能清单；该 CLI 为 AI Agent 生成、渲染、导出并测量 build123d 模型。 复审：0.6→0.7：把CAD任务明确为Inspect→Specify→Build→Validate→Deliver，新增带定位/相机/截图的评审线程 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [znlgis/opengis-skills](https://github.com/znlgis/opengis-skills) | 63 | znlgis/opengis-skills：当前复审口径为 96，具体公开分发范围见固定版本证据。 复审：GDAL条目新增DeepSeek Harness/Windows调用方式、先探测版本再选择新旧CLI、输出结构核验及覆盖/S3凭证边界 补充复审：当前固定快照为96个叶指南与9个导航索引；新增21个公开叶指南，扩展GIS、AI、3D、IoT、演示与工具。现有CAD/GIS的API、安装、版本与许可范围说明有实质修订；完成静态复审，未运行上游代码。 静态复核标出Dify浏览器app-key暴露方案及PROJ轴序示例自相矛盾两项文本风险，按带提示的参考索引保留，不当作已验证生产方案。 | MIT | 96 | 仅索引 · 上游可访问 |
| [buildsense-ai/cad-reader-skill](https://github.com/buildsense-ai/cad-reader-skill) | 1 | 便携 CAD 图纸证据技能，面向 DWG、DXF 与图纸 PDF，提供结构化元数据、测量、预览和远程 BricsCAD 集成。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [baibai2013/build123d-cad](https://github.com/baibai2013/build123d-cad) | 2 | 硬件设计超级技能包，含 25 条 CAD、PCB、机器人、仿真、固件与制造子技能，支持跨代理工作流。 | Apache-2.0 | 25 | 仅索引 · 上游可访问 |
| [dekart-xyz/geosql](https://github.com/dekart-xyz/geosql) | 675 | GeoSQL 地理空间 SQL 技能与安装器，面向 PostGIS、BigQuery、Snowflake 和 Wherobots 的成本安全查询与交互地图。 | MIT | 1 | 仅索引 · 上游可访问 |
| [cablate/mcp-google-map](https://github.com/cablate/mcp-google-map) | 470 | Google Maps MCP 与聚焦型 Agent Skills，覆盖地点、路线、旅行规划、本地 SEO、天气和空气质量工作流。 | MIT | 3 | 仅索引 · 上游可访问 |
| [ros-claw/rosclaw](https://github.com/ros-claw/rosclaw) | 221 | ROS 2 与具身 Agent 工具包，提供面向 MuJoCo、Gazebo、Isaac、MCP 和 VLA 工作流的仿真、ROS 与具身技能。 | MIT | 3 | 仅索引 · 上游可访问 |
| [NVlabs/ASPIRE](https://github.com/NVlabs/ASPIRE) | 260 | NVlabs/ASPIRE：当前复审口径为 5，具体公开分发范围见固定版本证据。 复审：旧aspire/real与sim下19入口移出当前树，重组为CAP tool usage、manipulation tasks、iterative debugging（tabletop/BEHAVIOR分协议）和evosearch共5canonical，Codex2pointer不另计。新CAP要求RGB-D标定定位、collision-aware动作不绕失败，task guides区分杯/瓶/魔方；debug/evolution保留dev/heldout seeds和实际run artifacts，BEHAVIOR传承frozen library而非逐任务program。不能把运行工具存在当真实执行证据。 | Apache-2.0 | 5 | 仅索引 · 上游可访问 |
| [Adilmunawar/ZD-claude-plugin](https://github.com/Adilmunawar/ZD-claude-plugin) | 8 | 农业地理工程 Claude 插件，覆盖卫星影像、PostGIS、Earth Engine、田间工作流及移动端/网页交付技能。 | MIT | 81 | 仅索引 · 上游可访问 |
| [aianime0012-coder/vitruvius-skills](https://github.com/aianime0012-coder/vitruvius-skills) | 0 | AEC 技能包，覆盖 IFC/DXF/BIM 互操作、建筑规范与生命安全审查、机电协调、技术规格和可持续设计。 | MIT | 8 | 仅索引 · 上游可访问 |
| [Alim430/bioresearch-agent](https://github.com/Alim430/bioresearch-agent) | 2 | 可复现的生物医学科研技能，覆盖生物标志物发现、因果推断、差异表达、GWAS、孟德尔随机化和标准化分析输出。 | MIT | 14 | 仅索引 · 上游可访问 |
| [Community-Access/accessibility-agents](https://github.com/Community-Access/accessibility-agents) | 424 | MIT 无障碍 Agent Skills 套件，覆盖 WCAG 2.2 AA 专家、任务路由、文档检查、回归检测及跨客户端安装。 | MIT | 108 | 仅索引 · 上游可访问 |
| [mgifford/accessibility-skills](https://github.com/mgifford/accessibility-skills) | 51 | AGPL 无障碍技能集合，源自规范示例，覆盖替代文本、表单、对比度、键盘、媒体、简明语言与测试。 | AGPL-3.0 | 33 | 仅索引 · 上游可访问 |
| [PangenomeAI/academic-skills-food-nutrition](https://github.com/PangenomeAI/academic-skills-food-nutrition) | 35 | MIT 农业、食品与营养学术科研技能，覆盖来源核验研究、流水线、论文、综述、演示与期刊投稿定稿。 | MIT | 41 | 仅索引 · 上游可访问 |
| [manojsurapaneni/manufacturing-ops-skills](https://github.com/manojsurapaneni/manufacturing-ops-skills) | 2 | 工厂运营技能：Toyota 风格 A3 问题报告、根因调查与持续改进初稿。 | MIT | 1 | 仅索引 · 上游可访问 |
| [GeoGeekLab/nature-reviewer-skills](https://github.com/GeoGeekLab/nature-reviewer-skills) | 48 | 独立的 Nature 风格稿件审查技能，覆盖化学、工程、材料与地球系统研究，附共享审查工具。 | MIT | 8 | 仅索引 · 上游可访问 |
| [iamursky/carbon-skill](https://github.com/iamursky/carbon-skill) | 5 | IBM Carbon UI 技能，覆盖 React、Web Components、Sass、主题、网格与图标；随附参考文档使用独立许可。 | MIT (skill); Apache-2.0 (references) | 1 | 仅索引 · 上游可访问 |
| [SkillMedev/nonprofit-grants-toolkit](https://github.com/SkillMedev/nonprofit-grants-toolkit) | 0 | 小型公益组织技能：资助方研究、意向函、申请书、捐赠者沟通、影响报告与理事会准备。 | MIT | 6 | 仅索引 · 上游可访问 |
| [sgarcese/Civic-Analytics-Agent-Workflow-Claude-Skill](https://github.com/sgarcese/Civic-Analytics-Agent-Workflow-Claude-Skill) | 40 | 城市公共政策分析工作流技能，串联问题界定、开放城市数据、分析与证据报告。 | MIT | 1 | 仅索引 · 上游可访问 |
| [scottconverse/civic-scanner](https://github.com/scottconverse/civic-scanner) | 0 | 便携城市新闻编辑室技能，用于地方报道、主张核验与带来源的编辑初稿，附跨代理安装器。 | MIT | 1 | 仅索引 · 上游可访问 |
| [terravic/bid-protest-architect-skill](https://github.com/terravic/bid-protest-architect-skill) | 0 | 面向 Agent 的美国联邦采购文件审计与采购异议起草技能；未独立验证其法律与申报有效性。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [Hugin-Z/tender-writer-v4](https://github.com/Hugin-Z/tender-writer-v4) | 12 | 以 Windows 为主要环境的政府项目投标应答技能，覆盖文件解析、评分矩阵、结构化初稿、附件组装与导出。 | MIT | 1 | 仅索引 · 上游可访问 |
| [BrightCubes/power-grid-model-ai](https://github.com/BrightCubes/power-grid-model-ai) | 3 | Power Grid Model 生态技能，覆盖数据导入、校验、电网计算、结果解释与问题分析。 | MPL-2.0 | 2 | 仅索引 · 上游可访问 |
| [Nolpak14/getregdata](https://github.com/Nolpak14/getregdata) | 6 | 企业登记数据研究技能，用于企业核验、尽调、公开申报及跨境研究；部分流程依赖外部付费 Actor。 | MIT | 44 | 仅索引 · 上游可访问 |
| [SeagullTwo/uk-planning-skills](https://github.com/SeagullTwo/uk-planning-skills) | 1 | 英国规划文件技能，涵盖申请分诊、生态、交通、遗产、洪水、政策评估、报告与委员会准备。 | MIT | 15 | 仅索引 · 上游可访问 |
| [dungnotnull/historical-cadastral-map-restoration-agent-skill](https://github.com/dungnotnull/historical-cadastral-map-restoration-agent-skill) | 5 | 历史地籍图修复与 GIS 数字化 Agent 工作流，附研究及参考材料。 | MIT | 1 | 仅索引 · 上游可访问 |
| [benjaminjackson/nonprofit-fundraising-skills](https://github.com/benjaminjackson/nonprofit-fundraising-skills) | 1 | 公益组织捐赠者维护与捐赠者通讯 Claude 插件技能，采用按任务路由的参考库。 | MIT | 2 | 仅索引 · 上游可访问 |
| [arunbalajiraju-proc/procurement-ai-assistant](https://github.com/arunbalajiraju-proc/procurement-ai-assistant) | 15 | MIT 面向多模型的采购工作流技能库，以父技能和九条子技能覆盖采购 intake、市场研究、RFP、定价、合同、谈判、供应商与支出分析。 | MIT | 10 | 仅索引 · 上游可访问 |
| [meodai/skill.color-expert](https://github.com/meodai/skill.color-expert) | 609 | CC-BY 色彩专家技能，覆盖色彩命名、色彩空间、感知匹配、APCA/WCAG 对比度和无障碍配色决策，并附参考资料与评测。 复审：新增高光提亮/色调映射的色域陷阱：逐通道曲线可能向六原色聚拢，按用途区分AgX、ACES 2、OpenDRT与Khronos PBR Neutral，并指向color-collapse-tone-mapping参考。 | CC-BY-4.0 | 1 | 仅索引 · 上游可访问 |
| [ArchSightLabs/archsight-aios](https://github.com/ArchSightLabs/archsight-aios) | 23 | Apache BIM/IFC 建筑知识治理技能，覆盖工程证据链、GraphRAG、模型健康与 Runtime 治理，支持多种编码 Agent。 | Apache-2.0 | 33 | 仅索引 · 上游可访问 |
| [zstary/DDC_Skills_for_AI_Agents_in_Construction](https://github.com/zstary/DDC_Skills_for_AI_Agents_in_Construction) | 3 | BIM、IFC、CAD、碰撞检测、工程量与交付技能集合；已核验技能文件与现有 DDC 来源有大量重叠。 | MIT | 221 files (192 shared; 29 unmatched) | 仅索引 · 上游可访问 |
| [dannybauman/groundstation](https://github.com/dannybauman/groundstation) | 0 | MIT 地理空间与地球观测技能，覆盖 STAC、TiTiler、Sentinel-2 NDVI、NASA VEDA 与 Planetary Computer 工作流。 | MIT | 4 | 仅索引 · 上游可访问 |
| [carbonstop/skills](https://github.com/carbonstop/skills) | 3 | MIT 碳核算技能，使用 CCDB 查询排放因子，支持产品碳足迹、企业盘查和 LCA 工作流，并明确合规边界。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Gonzih/skills-nonprofit](https://github.com/Gonzih/skills-nonprofit) | 2 | MIT 非营利组织技能，覆盖捐赠者报告、资助申请、影响故事与志愿者简报，并提供 npm/npx 安装器。 | MIT | 4 | 仅索引 · 上游可访问 |
| [heliopaivajr/civil-skills](https://github.com/heliopaivajr/civil-skills) | 10 | MIT 土木施工技能，使用 SINAPI、TCPO、BIM 和 ABNT 工作流处理进度、技术说明与工程预算。 | MIT | 3 | 仅索引 · 上游可访问 |
| [jinjinisjinjin/interdisciplinary-phd-os](https://github.com/jinjinisjinjin/interdisciplinary-phd-os) | 0 | MIT 本地优先的跨学科博士申请工作流，含项目发现、研究匹配、申请材料、申请人画像和流程管理五条 Agent Skills。 | MIT | 5 | 仅索引 · 上游可访问 |
| [scayver/marketing-skills](https://github.com/scayver/marketing-skills) | 8 | Marketing Skills OS 公开技能库，覆盖策略、内容、SEO、营销活动、无障碍设计、评分卡与执行工作流。 | MIT | 76 | 仅索引 · 上游可访问 |
| [dtunai/agent-skills-for-compute](https://github.com/dtunai/agent-skills-for-compute) | 2 | 计算技能包，覆盖 GPU/TPU/QPU 编程、科学仿真、Slurm/MPI、量子工具及模型训练推理。 | MIT | 21 | 仅索引 · 上游可访问 |
| [BTHawake/Teacher_skill](https://github.com/BTHawake/Teacher_skill) | 2 | 中文教师技能，包含教学路由、引导提问、学习诊断与按任务读取的参考材料。 | MIT | 1 | 仅索引 · 上游可访问 |
| [tizzy916/scholar-wendao-skill](https://github.com/tizzy916/scholar-wendao-skill) | 20 | 学者视角提问与对话技能，内容许可带非商业限制；仅索引仓库元数据，不采编其指令正文。 | CC-BY-NC-4.0 (noncommercial; indexed only) | 1 | 仅索引 · 上游可访问 |
| [mprokopov/teaching-skills](https://github.com/mprokopov/teaching-skills) | 0 | 课程设计技能：根据教学大纲映射前置能力图谱并构建入学准备度诊断。 | MIT | 2 | 仅索引 · 上游可访问 |
| [polgarp/collage-design](https://github.com/polgarp/collage-design) | 2 | 拼贴设计技能，利用档案照片与印刷材料，记录来源和署名，并组织 SVG/PNG 图像合成。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [SciMate-AI/HPC-Skills](https://github.com/SciMate-AI/HPC-Skills) | 95 | 可移植 HPC 技能，覆盖 CFD、FEM、分子模拟、量子化学、MPI、GPU、Spack、可视化及集群编排。 | MIT | 22 | 仅索引 · 上游可访问 |
| [yale-som-hpc/claude-code-marketplace](https://github.com/yale-som-hpc/claude-code-marketplace) | 5 | Yale SOM 研究计算技能市场，覆盖特定集群的 HPC、Python/R/Stata、Slurm、存储、GPU 与可复现流程。 | Unlicense | 23 | 仅索引 · 上游可访问 |
| [WenyuChiou/zotero-skills](https://github.com/WenyuChiou/zotero-skills) | 58 | Zotero 文献库操作与科研工作流技能，通过作者维护的研究技能市场公开分发。 复审：新增remove_from_collection、显式来源的move_to_collection，以及rename/update_collection | MIT | 1 | 仅索引 · 上游可访问 |
| [AkaLiu/zotero-skill](https://github.com/AkaLiu/zotero-skill) | 5 | 双语本地 Zotero 文献技能，用于论文和笔记检索、PDF 阅读及有文献上下文的研究辅助。 | MIT | 1 | 仅索引 · 上游可访问 |
| [jinzhezenggroup/computational-chemistry-agent-skills](https://github.com/jinzhezenggroup/computational-chemistry-agent-skills) | 151 | 计算化学工作流，覆盖量子化学、原子仿真、分子动力学、数据准备、声子与机器学习势；各技能保留自己的许可声明。 | LGPL-3.0 (root); per-skill MIT / LGPL-3.0-or-later | 67 public files (incl. routers) | 仅索引 · 上游可访问 |
| [Egonex-AI/Understand-Anything](https://github.com/Egonex-AI/Understand-Anything) | 86,488 | Egonex-AI/Understand-Anything 公开提供 9 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 | MIT | 9 | 仅索引 · 上游可访问 |
| [zhayujie/CowAgent](https://github.com/zhayujie/CowAgent) | 47,420 | zhayujie/CowAgent 公开提供 3 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 | MIT | 3 | 仅索引 · 上游可访问 |
| [JCodesMore/ai-website-cloner-template](https://github.com/JCodesMore/ai-website-cloner-template) | 36,842 | JCodesMore/ai-website-cloner-template 公开提供 1 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 | MIT | 1 | 仅索引 · 上游可访问 |
| [pascalorg/editor](https://github.com/pascalorg/editor) | 24,894 | pascalorg/editor 公开提供 4 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 复审：新增design_brief前置控制furnish来源open/catalog/brand/existing，batch也拒绝无brief写入；roof显式metadata.role保留geometry不冒充原生参数。author_scene支持一次导入free three.js设计及source adapter、墙/地板脚本/材质/开合，报告defaults/warnings/defects并保留provenance；不等同全部转换自动正确。 | MIT | 4 | 仅索引 · 上游可访问 |
| [tradecatlabs/vibe-coding-cn](https://github.com/tradecatlabs/vibe-coding-cn) | 17,583 | tradecatlabs/vibe-coding-cn：当前复审口径为 1 current / 24 historical paths，具体公开分发范围见固定版本证据。 复审：24个旧research/smart-contract/math/vendor与auto-skill/tmux入口被移除，新增唯一.github/skills/skill：直接用模板和平台发现整理已授权资料，旧6脚本/Skill Seekers适配器退役，不重建generator框架；frontmatter、例子、引用与真实行为核验优先。旧材料保留固定历史证据，不能当当前可分发技能。 | MIT | 1 current / 24 historical paths | 仅索引 · 上游可访问 |
| [citrolabs/ego-lite](https://github.com/citrolabs/ego-lite) | 17,451 | citrolabs/ego-lite：当前复审口径为 1，具体公开分发范围见固定版本证据。 复审： 补充复审：skills/ego-browser变为bootstrap，调用ego-browser skill输出与已安装runtime对应的指南；正文迁package/ego-browser/skill-body。新正文保留单TaskSpace和专有Page API并补PowerShell/cmd文件执行，避免PS5.1 heredoc/编码及误用Playwright；新path非额外独立功能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [latent-spaces/brag](https://github.com/latent-spaces/brag) | 16,158 | latent-spaces/brag 公开提供 2 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 | MIT | 2 | 仅索引 · 上游可访问 |
| [krillinai/OpenCreator](https://github.com/krillinai/OpenCreator) | 13,251 | krillinai/OpenCreator 公开提供 15 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 | Apache-2.0 | 15 | 仅索引 · 上游可访问 |
| [aden-hive/hive](https://github.com/aden-hive/hive) | 11,108 | aden-hive/hive 公开提供 24 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 | Apache-2.0 | 24 | 仅索引 · 上游可访问 |
| [pacifio/atlas](https://github.com/pacifio/atlas) | 9,606 | pacifio/atlas 公开提供 6 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 复审：增加项目.atlas/config.toml覆盖，仅允许全局注释列出的键，部分键只能关闭不能开启 | Apache-2.0 | 6 | 仅索引 · 上游可访问 |
| [TokenRhythm/opensquilla](https://github.com/TokenRhythm/opensquilla) | 7,099 | TokenRhythm/opensquilla 公开提供 12 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 复审： | Apache-2.0 | 12 | 仅索引 · 上游可访问 |
| [SawyerHood/dev-browser](https://github.com/SawyerHood/dev-browser) | 6,666 | SawyerHood/dev-browser 公开提供 1 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 | MIT | 1 | 仅索引 · 上游可访问 |
| [anysearch-ai/anysearch-skill](https://github.com/anysearch-ai/anysearch-skill) | 6,525 | anysearch-ai/anysearch-skill 公开提供 1 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [gosom/google-maps-scraper](https://github.com/gosom/google-maps-scraper) | 6,485 | gosom/google-maps-scraper 公开提供 1 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 | MIT | 1 | 仅索引 · 上游可访问 |
| [kucherenko/jscpd](https://github.com/kucherenko/jscpd) | 6,399 | kucherenko/jscpd 公开提供 5 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 复审：identifier忽略与AST相似不再把任意名字互换当完全一样：变量对应需一致，保留data flow、字段与local区别；新增blind模式说明，AST归一同样补一对一name mapping边界。 | MIT | 5 | 仅索引 · 上游可访问 |
| [GargantuaX/gemini-watermark-remover](https://github.com/GargantuaX/gemini-watermark-remover) | 5,670 | GargantuaX/gemini-watermark-remover 公开提供 1 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 | MIT | 1 | 仅索引 · 上游可访问 |
| [metalbear-co/mirrord](https://github.com/metalbear-co/mirrord) | 5,365 | metalbear-co/mirrord 公开提供 12 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 复审：DB branching增加MySQL/MariaDB roles full账户/权限/definer（operator3.220+）、MariaDB dump_args和workload MirrordSplitConfig.dbBranches复用；preview可--resource读manifest并dry-run，用copy而非改live ConfigMap/Secret；up支持directory/pre_command。补K8s1.22/特性1.30与kernel5.4等前置，Kafka/baggage传播，Temporal接受mirror实际steal须明示。版本号不替代这些行为复核。 | MIT | 12 | 仅索引 · 上游可访问 |
| [Observal/Observal](https://github.com/Observal/Observal) | 4,484 | Observal/Observal 公开提供 11 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 复审：普通docs/cli/skill.md改静态站frontmatter/绝对路由链接；正式observal skill补sandbox next-session须Agent且无install command，与MCP/agents/hooks的next_step安装不同。没有新增自动安装权限。 | Apache-2.0 | 11 | 仅索引 · 上游可访问 |
| [glitternetwork/pinme](https://github.com/glitternetwork/pinme) | 3,747 | glitternetwork/pinme 公开提供 7 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 | MIT | 7 | 仅索引 · 上游可访问 |
| [FireRedTeam/FireRed-OpenStoryline](https://github.com/FireRedTeam/FireRed-OpenStoryline) | 3,492 | FireRedTeam/FireRed-OpenStoryline 公开提供 7 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 | Apache-2.0 | 7 | 仅索引 · 上游可访问 |
| [QingYunA/answer-me-with-html](https://github.com/QingYunA/answer-me-with-html) | 3,454 | QingYunA/answer-me-with-html 公开提供 1 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 复审：新增bar/line/pie chart组件 | MIT | 1 | 仅索引 · 上游可访问 |
| [Jakeschincariol/replica-skill](https://github.com/Jakeschincariol/replica-skill) | 2,756 | Jakeschincariol/replica-skill 公开提供 11 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 | MIT | 11 | 仅索引 · 上游可访问 |
| [oil-oil/oil-motion](https://github.com/oil-oil/oil-motion) | 2,599 | oil-oil/oil-motion 公开提供 1 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 | MIT | 1 | 仅索引 · 上游可访问 |
| [zanwei/design-dna](https://github.com/zanwei/design-dna) | 1,976 | zanwei/design-dna 公开提供 1 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 | MIT | 1 | 仅索引 · 上游可访问 |
| [wilbert-MD-PhD/medical-illustration](https://github.com/wilbert-MD-PhD/medical-illustration) | 177 | 基于证据的医学绘图流程，支持科普漫画、科研示意图与可编辑成果交付。 | MIT (core Skill/code); CC-BY-4.0 (original documentation/showcases); third-party terms separate | 1 | 仅索引 · 上游可访问 |
| [openaccountant/skills](https://github.com/openaccountant/skills) | 91 | 面向企业及个人财务的会计、报税准备、现金流、报告与对账工作流，附共享地区规则指南。 | MIT | 44 | 仅索引 · 上游可访问 |
| [forsonny/The-Crucible-Writing-System-For-Claude](https://github.com/forsonny/The-Crucible-Writing-System-For-Claude) | 60 | 基于 Crucible 叙事框架的史诗奇幻写作插件，覆盖规划、大纲、起草与编辑四阶段。 | MIT (current skills); archived example chapters: restricted | 4 | 仅索引 · 上游可访问 |
| [eliasstravik/gtm-skills](https://github.com/eliasstravik/gtm-skills) | 19 | 维护共享 GTM 工作区、理想客户画像和角色画像，筛选潜客，并建立本地或托管复用工作流。 | MIT | 7 | 仅索引 · 上游可访问 |
| [hujizhou35-cmd/medical-journal-selector](https://github.com/hujizhou35-cmd/medical-journal-selector) | 15 | 依据期刊契合度、分区、费用和时效证据比较医学投稿期刊。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Remotivated/job-hunt-skills](https://github.com/Remotivated/job-hunt-skills) | 15 | 以事实证据为基础的求职工作流，覆盖简历、求职信、公司研究、面试准备、LinkedIn 和陈述核查。 复审：claim-check扩展到主张能否经面试追问、简历与求职信事实/语气一致、与近期最多3封信的近似复制 补充复审：cover-letter/resume-tailor只用雇主术语的真实等价，不抄职位句子；提示注入警告放conversation/report不污染交付信，含近期3信和简历一致性；interview-coach分in-chat不读写workspace与saved经preflight，interviewing补async/AI screen的题量/时间/重试截止机制。 | MIT | 12 | 仅索引 · 上游可访问 |
| [LaoZhong-Mihari/codex-organic-chem](https://github.com/LaoZhong-Mihari/codex-organic-chem) | 8 | 结合本地分子工具、反应核查和论文绘图的结构约束有机化学推理技能。 | MIT; bundled third-party editor components retain GPL/commercial terms | 1 | 仅索引 · 上游可访问 |
| [jammyfu/open-game-skills](https://github.com/jammyfu/open-game-skills) | 6 | 游戏开发技能簇，包含调度入口、专业工作流、资产制作、引擎与工作室约束及玩法验收规则。 | MIT | 192 | 仅索引 · 上游可访问 |
| [harshith-vaddiparthy/finance-skills](https://github.com/harshith-vaddiparthy/finance-skills) | 5 | 财务运营技能：应收账款、催款、合同与发票检查、收入核验、对账、关账清单及 CFO 简报。 | MIT | 9 | 仅索引 · 上游可访问 |
| [kaihere14/skills](https://github.com/kaihere14/skills) | 5 | 截取产品视觉素材，生成各平台尺寸的品牌社交图片，并配套帖子文案。 | MIT | 1 | 仅索引 · 上游可访问 |
| [popjam-io/skills](https://github.com/popjam-io/skills) | 5 | popjam-io/skills：当前复审口径为 7，具体公开分发范围见固定版本证据。 复审：新增art-motion：从huashu-art-motion MIT v1.2方法改写为Remotion，35风格卡/8explainer grammar，先shot object/action+camera、真产品素材优先、单风格、确定性frame/random/noise、逐shot预览；明确未包含上游engine/scripts/assets及未验证研究卡，保留NOTICE归属，不能包装成自研全套引擎。 | MIT | 7 | 仅索引 · 上游可访问 |
| [silico-quantum/quantum-chem-skills](https://github.com/silico-quantum/quantum-chem-skills) | 5 | 量子化学技能，覆盖 Gaussian、PySCF、Multiwfn、MOMAP、RDKit、分子采样与可视化。 | MIT | 9 | 仅索引 · 上游可访问 |
| [graphed-inc/marketing-skills](https://github.com/graphed-inc/marketing-skills) | 3 | graphed-inc/marketing-skills：当前复审口径为 7，具体公开分发范围见固定版本证据。 复审：新增analytics-dashboard：warehouse发现、实际源/metric、SDK只读SQL与30日图/7和30日scorecard；static-ads：Ad Library+品牌样式→5ideas→图片生成并按storage key持久登记；ugc-video：script→TTS→视频→whisper核词和ffmpeg局部修，先dry-run费用、未修项明确、不得自动二次付费render。API/model/报价为上游固定快照，未调用服务。 | MIT | 7 | 仅索引 · 上游可访问 |
| [AliakseiT/heor-skills](https://github.com/AliakseiT/heor-skills) | 2 | 卫生经济与报销准入流程，覆盖证据综述、经济模型及申报材料。 | Apache-2.0 | 10 | 仅索引 · 上游可访问 |
| [Covari-mfg/manufacturing-skills](https://github.com/Covari-mfg/manufacturing-skills) | 2 | 面向 FDM/FFF 的可制造性评审，检查方向、支撑、公差、材料及生产风险。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [Kohulan/orthonym-skills](https://github.com/Kohulan/orthonym-skills) | 2 | 面向化学开发的测量驱动流程，涵盖目标约束、评估循环、定点修复与复核。 | MIT | 23 | 仅索引 · 上游可访问 |
| [manifoldmcp/marketing-skills](https://github.com/manifoldmcp/marketing-skills) | 2 | 覆盖搜索、社交、广告、商店、竞争对手和客户的营销研究与报告技能，可选接入 Manifold 实时数据。 复审：更新agency配额表：domain overview 5→15 credits、history 61→71、五引擎AI answers18→27 补充复审：16个marketing域入口同步credits与估算：AI answers18→27、overview5→15、leads按limit12/100向上取整、person URL9、email reveal7、domain-email1+30/hit等；相应批量阈值与预算例子更新。未改变无授权不发送/付费dry_run/max_credits边界，价格为固定文档快照而非实际账单。 | MIT | 26 | 仅索引 · 上游可访问 |
| [RobLincolne/claude-better-text-skill](https://github.com/RobLincolne/claude-better-text-skill) | 2 | 以清晰表达、主动动词和一致文风改写非虚构文本，并清理常见 AI 修辞习惯。 | MIT | 1 | 仅索引 · 上游可访问 |
| [alessandrobonomi00/cad-mechanical-designer-skill](https://github.com/alessandrobonomi00/cad-mechanical-designer-skill) | 1 | 机械 CAD 设计技能，覆盖参数化零件、装配、工程图与可制造性核查。 | MIT | 1 | 仅索引 · 上游可访问 |
| [carocoda/marketing_skills](https://github.com/carocoda/marketing_skills) | 1 | carocoda/marketing_skills：当前复审口径为 11，具体公开分发范围见固定版本证据。 复审：LinkedIn infographic增加motion-cheatsheet第四风格和creator playbook，交付拆LinkedIn GIF（≤250帧）、email GIF、MP4和cover 补充复审：新增8入口：Meta campaign只读漏斗审计/stop rule；真人talking-head剪辑与逐词字幕；先查既有资料再做brief访谈；humanizer按原意/voice去机器腔并注明Wikipedia CC-BY-SA方法来源、描述示例称新写；LinkedIn hook按实际移动截断算字符；motion-video测beat/voice并先报cost；YouTube packaging题图章；long-video→standalone shorts。各输入/工具前置与预览/批准边界已读，平台长度/效果是快照主张而非实测保证。 | MIT | 11 | 仅索引 · 上游可访问 |
| [deepakp999/data-storytelling-slides](https://github.com/deepakp999/data-storytelling-slides) | 1 | 以咨询风格版式和图表制作分析型 PowerPoint 叙事与逐页规格，并支持逐页迭代审阅。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ESRShbb/scientific-workflow-skills](https://github.com/ESRShbb/scientific-workflow-skills) | 1 | 化学与生命科学流程技能，覆盖 NMR、ChemDraw、IC50、表征证据和科研绘图。 | MIT | 6 | 仅索引 · 上游可访问 |
| [faborsky/marketing-miner-mcp-skill](https://github.com/faborsky/marketing-miner-mcp-skill) | 1 | 面向捷克与斯洛伐克市场的社区 Marketing Miner MCP 技能，覆盖关键词、竞争可见度、内容缺口和额度控制。 | MIT | 1 | 仅索引 · 上游可访问 |
| [gfjwg22xcb-del/cie-igcse-chemistry-study-open](https://github.com/gfjwg22xcb-del/cie-igcse-chemistry-study-open) | 1 | 独立编写的 IGCSE 化学学习技能，提供考纲导学、例题、测验及答题反馈。 | CC-BY-4.0 | 1 | 仅索引 · 上游可访问 |
| [J-D11/manufacturing-ai](https://github.com/J-D11/manufacturing-ai) | 1 | 从模型准备、切片到实物检查与小批量生产的制造流程技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Jason-0409-G/vivarium](https://github.com/Jason-0409-G/vivarium) | 1 | 可恢复的比较基因组学流程，覆盖预处理、检索、亲缘比较、系统发育与报告。 | MIT | 6 | 仅索引 · 上游可访问 |
| [LittleDrunkWang/computational-chemistry-dft](https://github.com/LittleDrunkWang/computational-chemistry-dft) | 1 | 面向 ORCA、Gaussian、Psi4、xTB、CREST 的可审计小分子热力学与动力学流程。 | MIT | 1 | 仅索引 · 上游可访问 |
| [scaliaven/chemist](https://github.com/scaliaven/chemist) | 1 | 两项计算化学技能，分别提供 ASE 模拟和 Amber 分子动力学流程。 | MIT | 2 | 仅索引 · 上游可访问 |
| [TheDop/analytical-figures-skill](https://github.com/TheDop/analytical-figures-skill) | 1 | 面向光谱、校准、化学计量学与晶体结构的出版绘图和分析核查技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [topmindspace/topmind-presentation](https://github.com/topmindspace/topmind-presentation) | 1 | 将材料制作为可翻页 HTML 演示与可编辑 PowerPoint，支持报告版式和架构图。 | MIT | 1 | 仅索引 · 上游可访问 |
| [3494036618-eng/chemistry-research-skills](https://github.com/3494036618-eng/chemistry-research-skills) | 0 | 可审计化学数据流程，覆盖身份、结构、特征、分子库、反应及路线证据审查。 | Apache-2.0 | 8 | 仅索引 · 上游可访问 |
| [arey325/marketing-kit-plugin](https://github.com/arey325/marketing-kit-plugin) | 0 | 用于跨客户账户查询广告、应用商店、分析、订阅和收入指标的 V-Kit 连接器技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [arunanksharan/semiconductor-skills](https://github.com/arunanksharan/semiconductor-skills) | 0 | 半导体制造技能，覆盖晶圆工艺异常、失效分析、封装鉴定与良率监控。 | MIT | 4 | 仅索引 · 上游可访问 |
| [bbecht/demand-gen-claude-skills](https://github.com/bbecht/demand-gen-claude-skills) | 0 | B2B 需求开发工作流，覆盖归因、潜客筛选、客户分群、销售管道分析、活动和实验。 | MIT | 7 | 仅索引 · 上游可访问 |
| [benabbate-sales/gtm-cadence-builder](https://github.com/benabbate-sales/gtm-cadence-builder) | 0 | 根据客户背景设计 B2B SaaS GTM 会议节奏、季度日历、议程附件和职责矩阵。 | MIT | 1 | 仅索引 · 上游可访问 |
| [bowtiekreative/signalstack-social-media-strategist](https://github.com/bowtiekreative/signalstack-social-media-strategist) | 0 | 审计社交数据、排序表现问题、设计实验，并起草内容计划、开头钩子、脚本、轮播和配文。 | MIT | 1 | 仅索引 · 上游可访问 |
| [DarrenWongKaWa/dft-wannier-transport-skill](https://github.com/DarrenWongKaWa/dft-wannier-transport-skill) | 0 | DFT 至 Wannier 输运计算的工程指南，覆盖长任务与论文数值溯源。 复审：加入TRS单spin block不能半区×2、对称零分量的全局尺度floor、点缓存磁盘预算/先写fingerprint与运行中禁止改代码、坐标无关量/能带边缘距离以及非对称晶体粘连能带与regular sums边界。 | MIT | 1 | 仅索引 · 上游可访问 |
| [evgeniyzakharow-design/thermoforming-dfm](https://github.com/evgeniyzakharow-design/thermoforming-dfm) | 0 | 热成型设计评审，检查拔模角、圆角、壁厚减薄、深度、排气和板材排样。 | MIT | 1 | 仅索引 · 上游可访问 |
| [guilhermefriol/claude-skills-design](https://github.com/guilhermefriol/claude-skills-design) | 0 | 葡萄牙语设计技能：多视口视觉与 UX 审计，以及 UI 组件库选型引导。 | MIT | 2 | 仅索引 · 上游可访问 |
| [HycJack/edu-explainer-video-skill](https://github.com/HycJack/edu-explainer-video-skill) | 0 | 将数学、物理题制作成同步动画讲解视频与交互式 HTML 分步演示。 复审：player构建现需content-id并显式加入src/player/index.tsx导入 | MIT | 1 | 仅索引 · 上游可访问 |
| [JinnWorks/jinn-skills](https://github.com/JinnWorks/jinn-skills) | 0 | 品牌导向的定位、营销活动、内容、信息审校、竞争分析与销售赋能交付物。 | MIT | 59 | 仅索引 · 上游可访问 |
| [joey114132/claude-robotics-skills](https://github.com/joey114132/claude-robotics-skills) | 0 | 机器人顾问与审查流程，覆盖多类平台、ROS 2、感知、学习和安全。 | MIT | 24 | 仅索引 · 上游可访问 |
| [justinharry2143/computational-chemistry-materials-agent](https://github.com/justinharry2143/computational-chemistry-materials-agent) | 0 | 面向计算化学与材料建模的 Codex 技能，覆盖输出分析和可复现性检查。 | MIT | 46 | 仅索引 · 上游可访问 |
| [Lancifonins/chem-skills](https://github.com/Lancifonins/chem-skills) | 0 | 化合物信息检索与原生 ChemDraw 绘制技能，并提供合并套件选项。 | MIT | 3 | 仅索引 · 上游可访问 |
| [MrGoulart3/MGE-Skills](https://github.com/MrGoulart3/MGE-Skills) | 0 | 利用真实模拟轨迹和 Blender 制作带旁白的分子、材料科普视频。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Oweik/pcb-art-easyeda](https://github.com/Oweik/pcb-art-easyeda) | 0 | 嘉立创 EDA 板画技能，处理铜层、阻焊、丝印与 Gerber 草稿验证。 | MIT | 1 | 仅索引 · 上游可访问 |
| [pugofka/growth-ideas-skill](https://github.com/pugofka/growth-ideas-skill) | 0 | 研究公司或产品，形成带来源、低成本实验、评分和停止标准的增长假设。 | MIT | 1 | 仅索引 · 上游可访问 |
| [robertriedel/POD2_Config_Skill](https://github.com/robertriedel/POD2_Config_Skill) | 0 | 使用标准插件与动作生成、验证 SAP Digital Manufacturing POD 2.0 配置。 | MIT | 1 | 仅索引 · 上游可访问 |
| [spilno-agency/spilno-agency-skills](https://github.com/spilno-agency/spilno-agency-skills) | 0 | 从 GA4 分析 Google Ads 表现，制作品牌化 ROAS 波动区间与广告预算情景报告。 | MIT | 1 | 仅索引 · 上游可访问 |
| [sunjun333/aosaiqunxing-mcp](https://github.com/sunjun333/aosaiqunxing-mcp) | 0 | 通过带来源的 Agent 技能查询中国高中五科学科奥赛成绩与历史数据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [tizsabrine/claude-skills-design](https://github.com/tizsabrine/claude-skills-design) | 0 | 应用 Google PAIR 框架生成 AI 产品设计简报，覆盖信任、反馈、引导和故障状态。 | MIT | 1 | 仅索引 · 上游可访问 |
| [yinum/analytical-skills](https://github.com/yinum/analytical-skills) | 0 | 分析化学论文工作流，覆盖文献、绘图、统计、写作与投稿。 | Apache-2.0 | 15 | 仅索引 · 上游可访问 |
| [ai-job-search-dev/ai-job-search](https://github.com/ai-job-search-dev/ai-job-search) | 50,413 | 检索招聘入口，并以真实经历生成简历、求职信和面试准备材料。 复审：Freehire增加OR/title及地理/remote过滤边界，jobdanmark区分landsdel与administrativeRegion，jobindex query变必填，jobnet改ESCO occupation参数。申请助手先posting_guard清理外部职位指令；scraper把不断增长的seen/tracker交scrape_state做候选过滤、原子存储与历史查询，Windows明确用python。 | MIT | 9 | 仅索引 · 上游可访问 |
| [wheresryan22/anatomy](https://github.com/wheresryan22/anatomy) | 15,118 | 创建解释技术系统的交互式等距 SVG 插图，可选 WebGL 与三维效果。 复审：新增从现成SVG/3D页面冻结姿态并输出A4/Letter PDF的poster/drawing/detailed三版，要求sheet.mjs和逐页检查，可用pdfButton回链。 | MIT | 1 | 仅索引 · 上游可访问 |
| [yizhiyanhua-ai/fireworks-tech-graph](https://github.com/yizhiyanhua-ai/fireworks-tech-graph) | 11,757 | 创建并校验 SVG 技术图，支持 PNG、离线 HTML 和特定 GIF 导出。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Cocoon-AI/architecture-diagram-generator](https://github.com/Cocoon-AI/architecture-diagram-generator) | 7,452 | 生成深色系统架构图，输出独立 HTML、SVG 及图像导出。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Dammyjay93/interface-design](https://github.com/Dammyjay93/interface-design) | 5,816 | 构建一致的产品界面，记录设计方向与设计决策并支持审查。 | MIT | 1 | 仅索引 · 上游可访问 |
| [AlphaGBM/skills](https://github.com/AlphaGBM/skills) | 3,668 | 以证据边界研究股票与期权，支持本地投资复盘和专项方法参考。 | MIT | 多技能/研究方法 | 仅索引 · 上游可访问 |
| [AlphaGBM/investment-masters](https://github.com/AlphaGBM/investment-masters) | 634 | 在明确证据限制下比较十五种投资方法，并查看有日期的公开申报资料。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Abhinavbwj/Skills-Architects](https://github.com/Abhinavbwj/Skills-Architects) | 298 | 辅助建筑策划、概念设计、围护结构、无障碍与施工文档。 | MIT | 多技能 | 仅索引 · 上游可访问 |
| [Geeksfino/finskills](https://github.com/Geeksfino/finskills) | 282 | 分析美股与 A 股财报、组合风险、ESG 及投资适当性。 | Apache-2.0 | 15（中美市场版本） | 仅索引 · 上游可访问 |
| [Abhinavbwj/Urban-Design-Skills-Claude](https://github.com/Abhinavbwj/Urban-Design-Skills-Claude) | 133 | 支持城市场地分析、街道、密度、公共空间、总体规划与可持续设计。 | MIT | 多技能 | 仅索引 · 上游可访问 |
| [flysheep-ai/education-skills](https://github.com/flysheep-ai/education-skills) | 116 | 通过渐进提问、文本依据、推理示例和学科指导辅导中国高中高考科目。 | MIT | 5 | 仅索引 · 上游可访问 |
| [Cocoon-AI/process-flow-diagram-generator](https://github.com/Cocoon-AI/process-flow-diagram-generator) | 103 | 为审批、运行手册和操作工作流创建独立 HTML 泳道流程图。 | MIT | 1 | 仅索引 · 上游可访问 |
| [SteadfastAsArt/geoscience-skills](https://github.com/SteadfastAsArt/geoscience-skills) | 70 | 通过可移植技能与工作流分析地震、测井、地质模型、地球物理反演、水文和气候数据。 | MIT (skill instructions); bundled field data retain CC-BY-3.0/4.0 and hydro test fixture GPL-3.0 terms | 47 + 1 router | 仅索引 · 上游可访问 |
| [joeseesun/qiaomu-learning](https://github.com/joeseesun/qiaomu-learning) | 68 | 开展一次一问的自适应苏格拉底式学习对话，结合渐进图解和可选自包含学习网页。 | MIT | 1 | 仅索引 · 上游可访问 |
| [sadassimov/geemu-skill](https://github.com/sadassimov/geemu-skill) | 60 | 结合环境检查、研究设计、数据语义、导出规划与运行记录编写 Google Earth Engine 和 geemap 工作流。 | MIT (original skill); CC-BY-4.0 / Apache-2.0 / MIT third-party references and dataset-specific terms | 1 | 仅索引 · 上游可访问 |
| [Benny-Lewis/home-assistant-assistant](https://github.com/Benny-Lewis/home-assistant-assistant) | 57 | 通过 Claude/Codex 插件管理 Home Assistant 配置、自动化、设备、校验与经确认的部署。 | MPL-2.0 | 14 | 仅索引 · 上游可访问 |
| [sunxiayi/make-blender-education-video-skill](https://github.com/sunxiayi/make-blender-education-video-skill) | 56 | 通过事实清单、可复用资源审核、分镜确认、字幕和交付检查制作 Blender 教学解释视频。 | MIT; separately published demo media excluded | 1 | 仅索引 · 上游可访问 |
| [jokull/icelandic-data](https://github.com/jokull/icelandic-data) | 55 | 通过同仓库的数据源技能与脚本研究冰岛统计、议会、公共财政、能源、环境和交通。 | MIT; public-source data retain their source terms | 55 + 1 maintainer skill | 仅索引 · 上游可访问 |
| [handsomeZR-netizen/social-science-paperwork-skill](https://github.com/handsomeZR-netizen/social-science-paperwork-skill) | 48 | 设计和审计人文社科研究方案、访谈协议、问卷、质性编码及投稿证据链。 | MIT | 1 | 仅索引 · 上游可访问 |
| [CaseMark/skills](https://github.com/CaseMark/skills) | 45 | CaseMark/skills：当前复审口径为 2091，具体公开分发范围见固定版本证据。 复审：新增IND nonclinical CTD2.4/2.6与Investigator Brochure两份专业草稿技能：study inventory、NOAEL/exposure与starting-dose计算账、逐值来源、缺失Not reported和专家review checklist；明确pilot未专家审过、绝非可提交结论。ind-application相应分流，补RSI/版次/截止日期并澄清GLP statement按研究适用范围处理。 | Apache-2.0 | 2091 | 仅索引 · 上游可访问 |
| [cooleava1-gif/Materials-Science-Skills](https://github.com/cooleava1-gif/Materials-Science-Skills) | 38 | 以证据门控协调材料科研中的文献、引用、实验设计、配图、统计、论文写作和审稿回复。 | MIT | 15 + 1 router | 仅索引 · 上游可访问 |
| [h9-tec/arabic-ai-atlas](https://github.com/h9-tec/arabic-ai-atlas) | 38 | 基于离线图谱选择阿拉伯语 AI 资源、编写方言提示词、估算词元成本、检查 RTL 文本及变音符号。 | MIT (code/instructions); CC-BY-4.0 (catalog data) | 5 | 仅索引 · 上游可访问 |
| [Zhonghao1995/agentic-swmm-workflow](https://github.com/Zhonghao1995/agentic-swmm-workflow) | 30 | 编排可复现的 SWMM 雨洪建模，覆盖 GIS 预处理、降雨、管网构建、率定、质量检查和报告。 | MIT; external runtime and data providers retain their own terms | 16 + 1 authoring skill | 仅索引 · 上游可访问 |
| [Sogni-AI/sogni-creative-agent-skill](https://github.com/Sogni-AI/sogni-creative-agent-skill) | 24 | 通过 Sogni 创意工作流生成与编辑图像、视频、音乐和图片文件夹循环影片。 复审：3.57→3.60.1：新增FastH3 Omni R2V及two-stage selector并作为指定MiniMax reference-to-video的首选 补充复审：Hermes/插件变体独立审：不读/回显key、每render新文件名、删媒体需用户要求；Hermes补Seedream1–10refs/consentUrl，插件补FastH3 Omni R2V首选及doctor只安装升级/失败时用而非每次生成preflight。不是只因多分发path就跳过其有别的正文。 | MIT | 2（多客户端入口） | 仅索引 · 上游可访问 |
| [LengFeng00/research-gap-finder](https://github.com/LengFeng00/research-gap-finder) | 18 | 识别论文中的方法、理论和应用缺口，并以明确可行性标准形成可检验假设。 | MIT | 1 | 仅索引 · 上游可访问 |
| [sshtomar/claude-code-skills-social-science](https://github.com/sshtomar/claude-code-skills-social-science) | 16 | 应用可复现的社会科学工作流处理双重差分、随机试验、功效分析、回归诊断、文献综述和图表。 | MIT | 10 + 1 foundation skill | 仅索引 · 上游可访问 |
| [326389540-jpg/xugeyuan-music-education-skills](https://github.com/326389540-jpg/xugeyuan-music-education-skills) | 13 | 设计音乐课程、分层教学活动、课标检查、项目式学习和课堂课件工作流。 | MIT | 1 | 仅索引 · 上游可访问 |
| [berba-q/faostat-skills](https://github.com/berba-q/faostat-skills) | 9 | 分析 FAOSTAT 粮食安全、作物生产、贸易依赖和农业排放，生成可追溯图表及政策简报。 | MIT; upstream FAOSTAT data retain provider terms | 14 | 仅索引 · 上游可访问 |
| [tanglele110-hash/museum-relic-stamp](https://github.com/tanglele110-hash/museum-relic-stamp) | 9 | 依据用户参考图制作双语博物馆文物图章海报，并保留事实来源和素材权利边界。 | MIT (scripts/instructions); CC-BY-4.0 (original visuals); third-party image/font terms | 1 | 仅索引 · 上游可访问 |
| [raphysicst-create/science-teacher-skills](https://github.com/raphysicst-create/science-teacher-skills) | 8 | 使用韩国国家课程知识图谱设计和分层编排中小学科学课程，生成可编辑 HWPX 教学材料。 | Apache-2.0; Common Core reference material retains separate public-license terms | 2 | 仅索引 · 上游可访问 |
| [Vambrocop/EvidenceForge](https://github.com/Vambrocop/EvidenceForge) | 7 | 规划可审计的系统综述、Meta 分析、伞状综述和保留人工核验的机器学习辅助证据综合。 | MIT | 5 | 仅索引 · 上游可访问 |
| [shikaijieskj/science-skills](https://github.com/shikaijieskj/science-skills) | 5 | 使用面向 Science 系列期刊的论文、润色、配图、引用核验、数据可用性、审稿回复和编辑信工作流。 | MIT | 9 | 仅索引 · 上游可访问 |
| [AI-Marketing-OS-LTD/cmo-so-skills](https://github.com/AI-Marketing-OS-LTD/cmo-so-skills) | 2 | AI-Marketing-OS-LTD/cmo-so-skills：当前复审口径为 139，具体公开分发范围见固定版本证据。 复审： 补充复审：固定公开集合135→139，新增4个实体审计/Ops Autopilot/routines/社媒分发入口；138个变更路径中118仅metadata.version 0.11.5→0.13.0、16有实质流程变化。Routine mode先复用server任务并按工具/数量限制授权，social审批改为全文读取，竞品页面需逐条事实核验；README124落后于manifest139。 | MIT; adapted third-party notices retained | 139 | 仅索引 · 上游可访问 |
| [Eternity-487/Teach3D](https://github.com/Eternity-487/Teach3D) | 2 | 将实物、结构和过程转化为浏览器交互式 3D 课程，加入有证据依据的讲解、导学操作和课堂问题。 | MIT; externally sourced 3D assets require their original permissions | 1 | 仅索引 · 上游可访问 |
| [sunzhaokai95/curation-research-skill](https://github.com/sunzhaokai95/curation-research-skill) | 2 | 将展览和博物馆主题调研整理为经过证据校准的 XMind 知识图谱，可选生成 Word 报告。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Insightful-Pipe/marketing-skills](https://github.com/Insightful-Pipe/marketing-skills) | 0 | Insightful-Pipe/marketing-skills：当前复审口径为 80 + 1 router，具体公开分发范围见固定版本证据。 复审：新增GA4 landing-page analyst、weekly/monthly report、Meta ad-copy writer；读实时上下文/query schema，失败unknown，阈值与来源清楚，写tracking/paused creatives需具体确认。SEO从通用建议改8域live MCP audit，先crawler gate避免抓取失败被报缺title，合并fragment/slash、lab不冒充INP，按impressions排序。其余大批例子由律所换HVAC/维修、清理客户特定案例口吻，USP/copy/brand语义大体保留。统计noise启发式属上游方法，不认证推断有效性。 | MIT | 80 + 1 router | 仅索引 · 上游可访问 |
| [1507078/openwrt-one-skills](https://github.com/1507078/openwrt-one-skills) | 2 | OpenWrt One 路由器 Agent Skills，覆盖首启、家庭路由配置和网络观测。 | MIT | 3 | 仅索引 · 上游可访问 |
| [Superfast-Robotics/robot-skill-hub](https://github.com/Superfast-Robotics/robot-skill-hub) | 0 | Superfast-Robotics/robot-skill-hub：当前复审口径为 4，具体公开分发范围见固定版本证据。 复审：重组发现/获取/经验复用流程，增加只读HTTP/MCP搜索、start/coverage/inspect以及task query模式 补充复审：新增kinematics/motion-planning/trajectory三公开lookup skills；都只读检索detail=execute拿固定interface/环境/准备argv，再按授权独立prepare，不直接机器人执行。分别核对joint/frame/rad/米/IK残差、map/obstacle/collision segment与smoothed路径、jerk/axis/control-period/terminal条件，velocity模式不保证目标position。 | Apache-2.0 | 4 | 仅索引 · 上游可访问 |
| [aws-geospatial/amazon-location-agent-context](https://github.com/aws-geospatial/amazon-location-agent-context) | 7 | AWS 官方 Amazon Location Service 上下文与 Agent Skill 包，覆盖地图、地点、地理编码、路线、地理围栏和追踪。 | MIT-0 (README and LICENSE.md; GitHub API metadata reported Apache-2.0, requiring source-license precedence) | 1 | 仅索引 · 上游可访问 |
| [enesgul23/scientific-figure-skills](https://github.com/enesgul23/scientific-figure-skills) | 7 | 以证据为先的科研配图套件，覆盖规划、渲染、审计、可复现导出、视觉主张台账和期刊检查。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Cai-aa/CAE-Agent-Hub](https://github.com/Cai-aa/CAE-Agent-Hub) | 1,081 | Cai-aa/CAE-Agent-Hub：当前复审口径为 多技能（含新增 Adams 工作流），具体公开分发范围见固定版本证据。 复审：新增Adams evidence rigid-body workflow：先probe/capabilities，确认mm/kg/sec等单位和joint/drive，bounded原生运行后必须有numeric history、实际完整区间、无fatal及validation证据；批处理退出0不等同动力学验证，plot/animation/direct Solver尚未实现。 | MIT | 多技能（含新增 Adams 工作流） | 仅索引 · 上游可访问 |
| [ShaishavMaisuria/research-paper-lifecycle-skills](https://github.com/ShaishavMaisuria/research-paper-lifecycle-skills) | 54 | 42 个 Agent Skills 覆盖论文全生命周期，从文献发现、写作、核验到投稿、答辩、发表和报告。 | Apache-2.0 | 42 | 仅索引 · 上游可访问 |
| [muend/geoai-skills](https://github.com/muend/geoai-skills) | 32 | 厂商中立的 18 技能地理空间 AI 套件，在结果成为主张前检查 CRS、单位、可比性、空间泄漏、不确定性、溯源和安全拒答。 | MIT | 18 | 仅索引 · 上游可访问 |
| [oguzhankayan/turkish-native](https://github.com/oguzhankayan/turkish-native) | 89 | 撰写和修订土耳其语产品、客服、文档与界面文本，检查翻译式表达。 | MIT | 1 | 仅索引 · 上游可访问 |
| [cavoiie/fluent-cfd-skill](https://github.com/cavoiie/fluent-cfd-skill) | 81 | Ansys Fluent 与 PyFluent 流程指导，覆盖建模设置、收敛诊断、自动化和验证。 | MIT | 1 | 仅索引 · 上游可访问 |
| [skills-il/localization](https://github.com/skills-il/localization) | 26 | 希伯来语内容与文档生成、RTL 界面、NLP、公共表格、无障碍指导及以色列文化日程。 | MIT | 12 | 仅索引 · 上游可访问 |
| [AmethystLuna/embedded-workbench](https://github.com/AmethystLuna/embedded-workbench) | 20 | 嵌入式 C/C++ 工作流，覆盖固件、Keil 构建、HardFault 排查和状态机设计。 | MIT | 8 | 仅索引 · 上游可访问 |
| [haohuresearch/nature-fig-env](https://github.com/haohuresearch/nature-fig-env) | 8 | 面向环境、气候、地球系统及能源研究的出版绘图流程。 | MIT | 1 | 仅索引 · 上游可访问 |
| [mrKanoh/wcag-accessibility-audit-skill](https://github.com/mrKanoh/wcag-accessibility-audit-skill) | 8 | WCAG 网页界面审阅、修复指导、报告编制，以及键盘和屏幕阅读器测试规划。 | MIT (public skill); Apache-2.0 (vendored authoring tool) | 1 | 仅索引 · 上游可访问 |
| [netresearch/german-technical-writing-skill](https://github.com/netresearch/german-technical-writing-skill) | 8 | 面向工单、内部文档和团队消息的德语技术写作，覆盖术语、语体和排版。 | CC-BY-SA-4.0 (prose); MIT (code/configuration) | 1 | 仅索引 · 上游可访问 |
| [itarunnn/jp-lit-mcp](https://github.com/itarunnn/jp-lit-mcp) | 7 | 日本文献研究、书目核验、TEI 文本阅读，以及 IIIF 历史图像比较与来源记录。 | MIT | 4 | 仅索引 · 上游可访问 |
| [DedInc/chef-agentic-skills](https://github.com/DedInc/chef-agentic-skills) | 4 | 烹饪技能集合，涵盖技法、食品科学、各国菜系、菜单规划与饮食限制。 | MIT | 40 | 仅索引 · 上游可访问 |
| [bgtamang/AgriClaw](https://github.com/bgtamang/AgriClaw) | 2 | 作物研究技能，覆盖田间试验、遗传分析、植物生理和遥感分析。 | MIT | 34 | 仅索引 · 上游可访问 |
| [F2had/native-arabic](https://github.com/F2had/native-arabic) | 2 | 面向界面、消息、文档、无障碍文本和复数形式的现代标准阿拉伯语写作与审阅。 | MIT | 1 | 仅索引 · 上游可访问 |
| [humbleteam/accessibility-audit](https://github.com/humbleteam/accessibility-audit) | 2 | 审阅截图、网址或界面标记，输出分级无障碍问题和 WCAG 条款引用。 | MIT | 1 | 仅索引 · 上游可访问 |
| [theonlym7md/arabic-ai-skills](https://github.com/theonlym7md/arabic-ai-skills) | 2 | 阿拉伯语产品微文案、本地化审校、整屏 UX 文案及 RTL 和双向内容指导。 | MIT | 2 | 仅索引 · 上游可访问 |
| [asasemahmed/arabkit](https://github.com/asasemahmed/arabkit) | 1 | 阿拉伯语通用文案、RTL、搜索及界面技能，以及埃及阿拉伯语产品文案工作流。 | MIT | 5 | 仅索引 · 上游可访问 |
| [barrettsoron/civic-skills](https://github.com/barrettsoron/civic-skills) | 1 | 通过两个公开技能及文档化来源 API 查询加拿大公共数据并分析新闻报道。 | MIT | 2 | 仅索引 · 上游可访问 |
| [DuoChen-317/robot-asset-toolkit](https://github.com/DuoChen-317/robot-asset-toolkit) | 1 | 处理 STEP、GLB、URDF 与关节式 USD 机器人资产，并检查几何与打包结果。 复审：加入project-layout规范，复用用户目录，报告/ZIP/工作文件与最终GLB/URDF/USD分开 | MIT | 1 | 仅索引 · 上游可访问 |
| [ikhattab/l10n-skill](https://github.com/ikhattab/l10n-skill) | 1 | 按地区格式化和检查货币、日期、数字、计量单位、地址及电话号码。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Nagi-Inaba/information-accessibility-skill](https://github.com/Nagi-Inaba/information-accessibility-skill) | 1 | 面向网站、文档、媒体、会议、活动和参与流程的信息无障碍审阅与证据记录。 | MIT | 1 | 仅索引 · 上游可访问 |
| [xxwzkdwz/artifact-3026-skill](https://github.com/xxwzkdwz/artifact-3026-skill) | 1 | 将日常物品重新设想为明确虚构的未来博物馆展品，配套展签、藏品编号和分享卡片。 | MIT | 1 | 仅索引 · 上游可访问 |
| [adamekonline/adamek-skills](https://github.com/adamekonline/adamek-skills) | 0 | 食品生物科技创业检查，覆盖技术成熟度、监管、成本和投资风险。 | MIT (public founder-checks skills); separate paid kit has its own commercial license | 4 | 仅索引 · 上游可访问 |
| [ams-builds/green-agents-explained](https://github.com/ams-builds/green-agents-explained) | 0 | 估算 AI Agent 的能源、碳和水足迹，并识别资源节约选项。 | MIT | 1 | 仅索引 · 上游可访问 |
| [annran-liang/pv-energy-figures](https://github.com/annran-liang/pv-energy-figures) | 0 | 光伏与能源研究绘图技能，提供可溯源图型选择和可复现绘图方案。 | MIT | 1 | 仅索引 · 上游可访问 |
| [asermas/claude-engineering-skills](https://github.com/asermas/claude-engineering-skills) | 0 | 机械工程技能，覆盖 CAD、CFD、水下航行器、火箭、工程文档及 FDM 打印。 | MIT | 6 | 仅索引 · 上游可访问 |
| [Chhunsour/khmer-localization](https://github.com/Chhunsour/khmer-localization) | 0 | 高棉语本地化指导，覆盖 Unicode、字体排版、柬埔寨联系方式与地址、货币和双语界面。 复审：增加13类离线JSON目录入口（行政区、纸币、通信、节日、Bakong、符号键盘、邮编和MCC等），生成代码/表单应先查数据目录 | MIT | 1 | 仅索引 · 上游可访问 |
| [dannydover/claude-skill--book-companion](https://github.com/dannydover/claude-skill--book-companion) | 0 | 制作无剧透的图书阅读指南，涵盖节奏、历史背景、作者年表、译本和插图说明。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [eous/civic-records-research](https://github.com/eous/civic-records-research) | 0 | 将政府议程、会议记录、听证和决策研究整理为有来源的档案，并区分已核验记录与线索。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [Guidogl/geopandas-consistency](https://github.com/Guidogl/geopandas-consistency) | 0 | GeoPandas 指导技能，统一坐标系处理、空间连接、几何检查与测量方法。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [Guzi2005/layered-stamp-skill](https://github.com/Guzi2005/layered-stamp-skill) | 0 | 将用户照片转换为博物馆风格的多层套色印章及逐步分版样张。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Jayzilva/helionyx](https://github.com/Jayzilva/helionyx) | 0 | 混合可再生能源容量规划，覆盖光伏、风电、储能、柴油和并网系统。 | Apache-2.0 (core/skill); data packs CC-BY-4.0; optional solver adapters EUPL-1.2 / AGPL-3.0 | 1 | 仅索引 · 上游可访问 |
| [Jeng-linLi/humanities-research-skills](https://github.com/Jeng-linLi/humanities-research-skills) | 0 | 附证据表的可追溯文献综述、质性编码及多语课堂逐字稿分析。 | MIT | 3 | 仅索引 · 上游可访问 |
| [johannstark/GeminiRobotics-Skills](https://github.com/johannstark/GeminiRobotics-Skills) | 0 | 连接 Gemini Robotics 推理、MuJoCo 物理和 Three.js 可视化的机器人操作技能。 | Apache-2.0 | 3 | 仅索引 · 上游可访问 |
| [kznconsulting/gis-skills](https://github.com/kznconsulting/gis-skills) | 0 | 依据独立参考审查点图层位置，并输出坐标修正证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [linlhf/robot-data-viewer](https://github.com/linlhf/robot-data-viewer) | 0 | 只读检查机器人数据集，并导出相机视频或经过标定的骨架叠加视频。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [liujycode/embedded-toolkit](https://github.com/liujycode/embedded-toolkit) | 0 | liujycode/embedded-toolkit：当前复审口径为 5，具体公开分发范围见固定版本证据。 复审：1.1→1.3.1由6树扩为12树77节点，新增CAN、USB、Flash、RTC、LCD及FPGA/RTL，搜索加bigram fallback 补充复审：peripheral pitfalls由11类61扩25类148，新增DMA/USB/Flash/RTC/ETH等及bigram；新增离线标准库timing-calc 37计算器输出公式/合法性，明确I2C Hs电流源模式不支持；register lookup/verify只有作者与patch version变化。 | MIT | 5 | 仅索引 · 上游可访问 |
| [mvdypsis/i-have-dyslexia](https://github.com/mvdypsis/i-have-dyslexia) | 0 | 按用户选择的阅读和工作偏好调整助手沟通、写作支持、视觉解释与任务规划。 | MIT | 1 | 仅索引 · 上游可访问 |
| [neoxyz-99/Theory-to-Case-Lab](https://github.com/neoxyz-99/Theory-to-Case-Lab) | 0 | 重建理论文本、梳理学术接受史，并以区分标注的证据和解释将理论应用于案例。 | MIT | 1 | 仅索引 · 上游可访问 |
| [QWarranto/leafengines-hermes-skill](https://github.com/QWarranto/leafengines-hermes-skill) | 0 | 美国农业情报技能，覆盖土壤、水质、作物建议和环境指标。 | MIT (skill code); commercial LeafEngines API service with free tier | 1 | 仅索引 · 上游可访问 |
| [ShreyaJ-27/omni-grid-civic-issue-triage](https://github.com/ShreyaJ-27/omni-grid-civic-issue-triage) | 0 | 利用地理聚类、媒体元数据、闭环证据检查和结构化报告分流公共投诉数据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [sounny/dxskills](https://github.com/sounny/dxskills) | 0 | 面向阅读障碍需求的笔记整理、引导访谈、阅读、写作、概念图和语音转写工作流。 | MIT | 6 | 仅索引 · 上游可访问 |
| [TEC413/qgis-with-claude](https://github.com/TEC413/qgis-with-claude) | 0 | 协作式 QGIS 工作流，结合命令行处理、实时工程样式和视觉核查。 | MIT | 1 | 仅索引 · 上游可访问 |
| [TerraLabAI/geoai-skills](https://github.com/TerraLabAI/geoai-skills) | 0 | GIS 技能，覆盖坐标系、影像、地理处理、空间分析和地图导出核查。 | MIT | 15 | 仅索引 · 上游可访问 |
| [Thomas-Novato/cfd-heat-transfer-tutor](https://github.com/Thomas-Novato/cfd-heat-transfer-tutor) | 0 | 面向能源系统、暖通、热泵与工程验证的中文传热和 CFD 辅导。 | MIT | 1 | 仅索引 · 上游可访问 |
| [TunaSaiko/localize](https://github.com/TunaSaiko/localize) | 0 | 中日英译文审校、翻译起草及经授权的市场适配，配套术语与事实核查。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Walpolen/humanities-book-translation](https://github.com/Walpolen/humanities-book-translation) | 0 | 逐章翻译和修订人文书籍，记录术语决策、源文对齐和版本化审校材料。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Zhimanaiyou/museum-archaeology-notebook](https://github.com/Zhimanaiyou/museum-archaeology-notebook) | 0 | 在保留原物形状、铭文和视觉细节的前提下，将博物馆文物照片制作为考古手记图像。 | MIT (skill/code); example images excluded | 1 | 仅索引 · 上游可访问 |
| [Haojae/scipilot-figure-skill](https://github.com/Haojae/scipilot-figure-skill) | 2,689 | 剖析科研数据、选择合适图型、生成论文图表并检查字体、布局与视觉清晰度。 | MIT | 1 | 仅索引 · 上游可访问 |
| [berelevant-ai/slopless](https://github.com/berelevant-ai/slopless) | 335 | 用确定性的英文 Markdown 检查审阅空泛、模板化措辞并迭代改进写作。 | MIT (code/skill); bundled WordNet: CC-BY-4.0 and Princeton WordNet terms | 1 | 仅索引 · 上游可访问 |
| [Haojae/scipilot-writing-skill](https://github.com/Haojae/scipilot-writing-skill) | 231 | 在保留论断、语言检查与可追溯修改日志约束下起草、翻译和修订学术文本。 | MIT | 1 | 仅索引 · 上游可访问 |
| [dadederk/iOS-Accessibility-Agent-Skill](https://github.com/dadederk/iOS-Accessibility-Agent-Skill) | 175 | 审查 iOS 的 VoiceOver、动态字体、语音与切换控制及包容性测试。 | MIT | 1 | 仅索引 · 上游可访问 |
| [suryast/indonesia-gov-apis](https://github.com/suryast/indonesia-gov-apis) | 173 | 将印度尼西亚公共数据问题路由到经过审核的发布方文档和有边界的授权 API 工作流。 | MIT (repository content); external datasets and services retain source terms | 1 | 仅索引 · 上游可访问 |
| [Worigin0314/academic-defensive-writing-auditor](https://github.com/Worigin0314/academic-defensive-writing-auditor) | 124 | 识别和修订防御性学术表达，保留必要的科学保留意见、不确定性与证据边界。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Haojae/scipilot-cite-skill](https://github.com/Haojae/scipilot-cite-skill) | 87 | 通过DOI核验、多文献数据源和审核日志发现、验证并插入学术引用。 | MIT | 1 | 仅索引 · 上游可访问 |
| [PasqualeVittoriosi/swift-accessibility-skill](https://github.com/PasqualeVittoriosi/swift-accessibility-skill) | 83 | 实现与审查 SwiftUI、UIKit 和 AppKit 无障碍，并准备 App Store 无障碍营养标签。 | MIT | 1 | 仅索引 · 上游可访问 |
| [jerry3413/prd-to-i18n-skill](https://github.com/jerry3413/prd-to-i18n-skill) | 75 | 把 PRD、截图、PDF 和表格转为整文翻译、文案初稿或本地化交付包。 | MIT | 1 | 仅索引 · 上游可访问 |
| [wzyn20051216/ros-robotics-skill](https://github.com/wzyn20051216/ros-robotics-skill) | 62 | 构建、迁移和诊断ROS 1/2工作区、TF、导航、控制、仿真及micro-ROS集成。 | MIT | 1 | 仅索引 · 上游可访问 |
| [masuP9/a11y-specialist-skills](https://github.com/masuP9/a11y-specialist-skills) | 60 | 基于 WCAG 2.2 和 WAI-ARIA APG，规划、实现、评审与审计网页无障碍。 | MIT | 6 | 仅索引 · 上游可访问 |
| [MohtashamMurshid/getdesign](https://github.com/MohtashamMurshid/getdesign) | 56 | 使用 Agent 从公开网站提取设计令牌并整理结构化设计规范。 | MIT | 1 | 仅索引 · 上游可访问 |
| [lgwrightlab/schematic-figure](https://github.com/lgwrightlab/schematic-figure) | 51 | 通过需求简报、视觉规格、矢量渲染及基于证据的审查设计科研示意图。 | MIT (skill/code); Latin Modern fonts under GUST Font License | 1 | 仅索引 · 上游可访问 |
| [isArman/scientific-fa-translation-skill](https://github.com/isArman/scientific-fa-translation-skill) | 43 | 将科技文档译为学术波斯语，提供RTL排版、术语账本与可打印输出。 | MIT (skill); optional Vazirmatn font under OFL-1.1 | 1 | 仅索引 · 上游可访问 |
| [cabbage2000-lab/textbook-writer-skills](https://github.com/cabbage2000-lab/textbook-writer-skills) | 37 | 用逆向教学设计、分阶段章节交接、递进习题和可恢复状态规划并编写教材。 | MIT | 5 | 仅索引 · 上游可访问 |
| [weAAAre/a11y-agents-kit](https://github.com/weAAAre/a11y-agents-kit) | 34 | 配合无障碍 MCP 工具，使用公开的 ARIA 模式和 Figma 无障碍审计技能。 | MIT | 2 | 仅索引 · 上游可访问 |
| [rgmez/apple-accessibility-skills](https://github.com/rgmez/apple-accessibility-skills) | 31 | 针对 SwiftUI、UIKit 和 AppKit 界面输出分级问题、修复建议和人工验证清单。 | MIT | 3 | 仅索引 · 上游可访问 |
| [savvides/idstack](https://github.com/savvides/idstack) | 27 | 以证据分级工作流设计和评审课程，覆盖学习目标、测评、无障碍及导入导出。 | MIT | 11 | 仅索引 · 上游可访问 |
| [coolbeevip/mujoco-skills](https://github.com/coolbeevip/mujoco-skills) | 19 | 构建和验证MuJoCo场景、检查执行器并准备可复现的机器人学习环境。 | MIT (skill); example robots retain their source licenses | 1 | 仅索引 · 上游可访问 |
| [Neha/check-fix-accessibility](https://github.com/Neha/check-fix-accessibility) | 14 | 审计与修复网页语义、键盘导航、ARIA、表单、对比度和读屏体验。 | MIT | 1 | 仅索引 · 上游可访问 |
| [kgelster/ecom-a11y-audit](https://github.com/kgelster/ecom-a11y-audit) | 12 | 审计 Shopify 店铺无障碍，并将问题归因到主题、注入应用或二者交互。 | MIT | 1 | 仅索引 · 上游可访问 |
| [tomaszboloz/WCAG-Accessibility-Skills](https://github.com/tomaszboloz/WCAG-Accessibility-Skills) | 11 | 通过可移植命令技能采集 WCAG 2.1/2.2 静态证据、规划人工复核并提出修复建议。 | MIT | 1 | 仅索引 · 上游可访问 |
| [TianHengZhuang/One-click-AI-PPT-creation](https://github.com/TianHengZhuang/One-click-AI-PPT-creation) | 8 | 生成完整商务演示稿的大纲、逐页文案、视觉建议和演讲备注。 | MIT | 1 | 仅索引 · 上游可访问 |
| [biologyskills/biology-skills](https://github.com/biologyskills/biology-skills) | 7 | 在计算生物学工作流中保持生物身份、来源、统计含义与证据范围的一致性。 | Apache-2.0 | 10 | 仅索引 · 上游可访问 |
| [MTeelokee/rgaa-accessibility-audit](https://github.com/MTeelokee/rgaa-accessibility-audit) | 6 | 通过可安装技能审查 RGAA v4.1.2 的 13 个无障碍主题，覆盖代码与渲染页面。 | MIT | 13 | 仅索引 · 上游可访问 |
| [nevinchanyi/claude-code-xcstrings-localizer](https://github.com/nevinchanyi/claude-code-xcstrings-localizer) | 6 | 通过领域术语表、代码上下文注释、CLDR 复数规则和翻译评审本地化 Apple 字符串目录。 | MIT | 1 | 仅索引 · 上游可访问 |
| [UXLana/design-skills-pack](https://github.com/UXLana/design-skills-pack) | 6 | 支持产品设计问题定义、设计令牌、原型、响应式与无障碍评审、交接和视觉 QA。 | MIT | 20 | 仅索引 · 上游可访问 |
| [stjudecab/CAB-aiSkills](https://github.com/stjudecab/CAB-aiSkills) | 5 | 分析组学区域与基因集、生成可复现图表并编制含来源记录的生物信息学报告。 | CC-BY-NC-SA-4.0 (skill packages); bundled code and scientific methods retain separate attribution | 13 | 仅索引 · 上游可访问 |
| [TgStudio-PM/PM-product-workflow](https://github.com/TgStudio-PM/PM-product-workflow) | 5 | 为政务与企业产品原型维护项目记忆、跨会话交接和交付打包。 | MIT | 3 | 仅索引 · 上游可访问 |
| [SavrinaYu/target-market-localizer](https://github.com/SavrinaYu/target-market-localizer) | 4 | 面向目标市场改编中英文内容，覆盖本地化、创译、术语和主张评审。 | MIT | 1 | 仅索引 · 上游可访问 |
| [adamgrgs/i18n-agent](https://github.com/adamgrgs/i18n-agent) | 2 | 审计和验证多语言网站的区域路由、hreflang、翻译质量、站点地图和 SEO。 | MIT | 1 | 仅索引 · 上游可访问 |
| [fangning-ren/terachem-skill](https://github.com/fangning-ren/terachem-skill) | 2 | 借助输入生成器、输出解析器与SLURM指南准备和分析TeraChem GPU量子化学计算。 | MIT (skill/scripts); TeraChem runtime requires its separate commercial license | 1 | 仅索引 · 上游可访问 |
| [HyperfocuSam/deepseek-tc-localizer](https://github.com/HyperfocuSam/deepseek-tc-localizer) | 2 | 评审与本地化香港繁体中文措辞，同时保持原意、标记与占位符。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ubcd-ibfg/pymol-skill](https://github.com/ubcd-ibfg/pymol-skill) | 2 | 生成PyMOL脚本与分子图像，或通过单独配置的MCP服务控制实时会话。 | MIT (skill); PyMOL and MCP dependencies retain their own licenses | 1 | 仅索引 · 上游可访问 |
| [johannesvedder/flutter-localization-kit](https://github.com/johannesvedder/flutter-localization-kit) | 1 | 通过紧凑 CLI 技能检查、搜索、更新、验证和重新生成 Flutter ARB 本地化。 | MIT | 1 | 仅索引 · 上游可访问 |
| [leeeee963/glossa-skills](https://github.com/leeeee963/glossa-skills) | 1 | 保留格式地翻译文档文件夹，并生成人工翻译评审用的离线 HTML 包。 | MIT | 2 | 仅索引 · 上游可访问 |
| [sulipapa/localize-infographic-pdf](https://github.com/sulipapa/localize-infographic-pdf) | 1 | 替换设计导出信息图 PDF 的文本，同时保留图像、版式、图表与标志。 | MIT | 1 | 仅索引 · 上游可访问 |
| [mmrgr/paper-map-figure](https://github.com/mmrgr/paper-map-figure) | 0 | 基于现有GIS或遥感结果排版和审核论文地图，保留地理事实与既有分析结论。 | MIT (own skill/scripts); third-party design references retain attribution | 1 | 仅索引 · 上游可访问 |
| [rhiza-research/chc-skills](https://github.com/rhiza-research/chc-skills) | 0 | rhiza-research/chc-skills：当前复审口径为 15，具体公开分发范围见固定版本证据。 复审：新增ICON-EPS公开DWD40成员forecast fetch，triangular→lat/lon regrid，实际只保留约24h runs，00/12与06/18 lead不同；tp转interval-start rate、末lead无interval时丢弃，linear不严格守恒可nearest。Python3.12/uv/eccodes依赖、无凭证，Zarr后续聚合单位要按contract，未实际下载气象数据。 | MIT (skills); external climate data retain publisher terms | 15 | 仅索引 · 上游可访问 |
| [DrCatHicks/learning-opportunities](https://github.com/DrCatHicks/learning-opportunities) | 2,514 | 在Agent辅助编程中提供基于研究的刻意练习，并帮助学习者熟悉陌生代码库。 | CC-BY-4.0 | 2 | 仅索引 · 上游可访问 |
| [DrCatHicks/learning-goal](https://github.com/DrCatHicks/learning-goal) | 276 | 通过基于研究的目标设定、心理对照与具体条件计划，帮助学习者持续学习技术。 | CC-BY-4.0 | 1 | 仅索引 · 上游可访问 |
| [BAIKEMARK/happy-figure-skill](https://github.com/BAIKEMARK/happy-figure-skill) | 170 | 将科研文档转为结构化科研绘图提示词，保留模型适配、布局与事实证据边界。 | CC-BY-NC-SA-4.0 | 1 | 仅索引 · 上游可访问 |
| [Rimagination/good-story](https://github.com/Rimagination/good-story) | 138 | 把现有科研证据组织为可辩护的学术论证、适度论断与连贯论文叙事。 | MIT (own skill/reference prose); scholarly sources retain their rights | 1 | 仅索引 · 上游可访问 |
| [cuellarfr/design-skills](https://github.com/cuellarfr/design-skills) | 110 | 运用用户研究、设计评审、设计系统、无障碍、交互、旅程图和 UX 写作方法。 | MIT | 10 | 仅索引 · 上游可访问 |
| [crichars/embedded-project-governance](https://github.com/crichars/embedded-project-governance) | 104 | 用最小变更范围、共享接口纪律、明确风险与板端证据调查并实施固件修改。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ordinary-s/falsify-the-problem](https://github.com/ordinary-s/falsify-the-problem) | 102 | 在高成本科研、产品或工程干预前，用反证检验问题表述与假设。 | MIT | 1 | 仅索引 · 上游可访问 |
| [southleft/figma-console-mcp-skills](https://github.com/southleft/figma-console-mcp-skills) | 92 | 通过原生 Figma MCP 工作流处理设计令牌、组件、无障碍、版本历史、协作、幻灯片与文档。 | MIT | 23 | 仅索引 · 上游可访问 |
| [TAO-QKV/Icarus-Figures](https://github.com/TAO-QKV/Icarus-Figures) | 59 | 创建可复现科研数据图与原创TikZ示意图，提供矢量导出、图表清单和审查闸门。 | MIT (own skill/code); external templates and tools retain upstream terms | 1 | 仅索引 · 上游可访问 |
| [deathcats4/scientific-manuscript-editor](https://github.com/deathcats4/scientific-manuscript-editor) | 48 | 在保留作者决策、科学含义和证据范围的前提下起草与修订中英文科研论文。 | MIT | 1 | 仅索引 · 上游可访问 |
| [notnameuse/embedded-debug-skill](https://github.com/notnameuse/embedded-debug-skill) | 41 | 诊断真实STM32/FreeRTOS故障，协调工作区内Keil/OpenOCD/GDB调试链并进行板端验证。 | MIT; separately configured Serial Agent and vendor tools retain upstream terms | 2 | 仅索引 · 上游可访问 |
| [RBraga01/Quality-Engineering-Skills](https://github.com/RBraga01/Quality-Engineering-Skills) | 40 | 指导制造质量工作流，覆盖 8D、FMEA、APQP、PPAP、SPC、MSA、供应商质量与审计准备。 | MIT | 23 | 仅索引 · 上游可访问 |
| [deltadbu/WIT-skill](https://github.com/deltadbu/WIT-skill) | 39 | 通过写作形成科学问题、比较解释、选择后续实验并审查论断与证据关系。 | Apache-2.0 (wit/SKILL.md and executable code); CC-BY-4.0 (framework/reference prose) | 1 | 仅索引 · 上游可访问 |
| [lwq-star/ultraplot-figures](https://github.com/lwq-star/ultraplot-figures) | 37 | 用可复现Python代码创建并审查科学诚实的UltraPlot图表，提供无障碍布局与出版尺寸导出。 | MIT (skill); UltraPlot and optional plotting tools retain separate licenses | 1 | 仅索引 · 上游可访问 |
| [raroque/claude-agent-sdk-skill](https://github.com/raroque/claude-agent-sdk-skill) | 28 | 使用结构化工程指南评审、调试和构建 Claude Agent SDK应用。 | MIT | 1 | 仅索引 · 上游可访问 |
| [lpigeon/ros-skill](https://github.com/lpigeon/ros-skill) | 27 | 通过rosbridge和JSON CLI监测及控制ROS/ROS2机器人的话题、服务、节点、参数与动作。 | Apache-2.0 (skill/CLI); ROS and rosbridge dependencies retain their licenses | 1 | 仅索引 · 上游可访问 |
| [DarrenBenson/sdlc-studio](https://github.com/DarrenBenson/sdlc-studio) | 23 | 管理需求、规范、分批实现、验收证据和软件生命周期状态核对。 | MIT | 1 | 仅索引 · 上游可访问 |
| [helderberto/agent-skills](https://github.com/helderberto/agent-skills) | 17 | 使用可移植的软件工程工作流，覆盖架构、调试、测试、无障碍、文档与交付。 复审：指南入口补to-doc --adr，明确Confluence/GitHub issue/Markdown发布目的地及五分钟one-pager。；需要完整Confluence ADR的handoff由普通to-doc改为to-doc --adr；to-doc新增--adr，与--one-pager二选format并读模板 | MIT | 42 | 仅索引 · 上游可访问 |
| [BrainInBox/brain-in-a-box](https://github.com/BrainInBox/brain-in-a-box) | 16 | 通过记忆导入、研究与受控维护工作流管理 Markdown 第二大脑与团队知识。 | MIT | 5 | 仅索引 · 上游可访问 |
| [applepig/ddd-workflow](https://github.com/applepig/ddd-workflow) | 14 | 以文档驱动软件交付，覆盖规范、实现计划、TDD、浏览器调试和交叉评审。 | MIT | 9 | 仅索引 · 上游可访问 |
| [greendesertsnow/pocketbase-skills](https://github.com/greendesertsnow/pocketbase-skills) | 13 | 应用 PocketBase 模式、身份验证、查询、实时订阅、部署和扩展最佳实践。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ArabAgentSkills/Skills](https://github.com/ArabAgentSkills/Skills) | 12 | 有来源支持的阿拉伯语与中东北非工作流，覆盖本地化、公共数据、商务、客服和地区集成。 | MIT | 22 | 仅索引 · 上游可访问 |
| [Cloto-dev/CPersona](https://github.com/Cloto-dev/CPersona) | 9 | 设置和使用本地持久智能体记忆，支持 SQLite 搜索、生命周期钩子和降级召回检查。 复审： | MIT | 1 | 仅索引 · 上游可访问 |
| [rh-uxd/ai-helpers](https://github.com/rh-uxd/ai-helpers) | 9 | 使用 PatternFly 与 UXD 插件进行组件开发、无障碍、设计审计、迁移、研究与代码评审。 复审：Create v2将产物集中artifacts/{ID}，journey/state schema分开、?state=驱动mock、新增QE design-spec和PatternFly组件准备；导出跟随Create迁为artifacts/{ID}/journeys.json + states.json，query从?scenario=改?state=，Prototype Bar改State菜单并从window.UxdScenario.get读取，batch依step×state抓取。 | MIT | 67 | 仅索引 · 上游可访问 |
| [pierrebelin/claude-code-toolkit](https://github.com/pierrebelin/claude-code-toolkit) | 7 | 把业务需求转为 DDD 规范、实现计划、TDD 批次、知识更新与质量报告。 | MIT | 10 | 仅索引 · 上游可访问 |
| [HKTITAN/poke-skills](https://github.com/HKTITAN/poke-skills) | 6 | 集成 Poke SDK、Webhook、MCP隧道、配方与关联服务。 | MIT | 6 | 仅索引 · 上游可访问 |
| [MaxLogic/delphi-accessibility-framework](https://github.com/MaxLogic/delphi-accessibility-framework) | 6 | 控制 Windows 应用并收集 UI Automation 与读屏证据，支持 Delphi VCL 无障碍。 | MIT | 1 | 仅索引 · 上游可访问 |
| [kalinbogatzevski/captain-memo](https://github.com/kalinbogatzevski/captain-memo) | 5 | 召回和检查本地跨智能体记忆、观察记录、技能与运行时能力上下文。 | Apache-2.0 | 6 | 仅索引 · 上游可访问 |
| [andreiverdes/bluedoc](https://github.com/andreiverdes/bluedoc) | 4 | 以结构化本地文档编写和评审工程文档、计划、设计、演示稿与应用商店素材。 | MIT AND Apache-2.0 AND OFL-1.1 | 1 | 仅索引 · 上游可访问 |
| [navveenb/lean-agentic-ai-skills](https://github.com/navveenb/lean-agentic-ai-skills) | 4 | 通过共享问题记录契约组合 Web、云、数据与 AI 工作负载的细分效率审计和设计。 | MIT (authored instructions); external measurement tools/standards retain their terms | 48 + 1 router | 仅索引 · 上游可访问 |
| [globalize-now/globalize-skills](https://github.com/globalize-now/globalize-skills) | 3 | 配置软件本地化、Globalize 项目与 CLI 工作流，并审查双向 CSS 布局。 | MIT | 5 | 仅索引 · 上游可访问 |
| [SAXEM1997/specpowers](https://github.com/SAXEM1997/specpowers) | 3 | 结合规范驱动规划和测试驱动实现，配合有界多智能体评审与归档检查。 | MIT | 6 | 仅索引 · 上游可访问 |
| [everyinfra/seo-skills](https://github.com/everyinfra/seo-skills) | 2 | 通过统一工作台开展 SEO/GEO 研究、技术检查、内容规划、市场本地化和监测。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [fullo/sustainable-code-skill-setup](https://github.com/fullo/sustainable-code-skill-setup) | 2 | 使用可持续性与无障碍技能开展开发、能耗测量、排放估算及验证。 | MIT (skills/code/MCP); external standards and measurements retain source terms | 8 | 仅索引 · 上游可访问 |
| [HKTITAN/cursor-sdk](https://github.com/HKTITAN/cursor-sdk) | 2 | 开发 Cursor SDK和CLI集成、运行、钩子、规则、MCP及子Agent配置。 | MIT | 11 | 仅索引 · 上游可访问 |
| [CAS-CLab/EasyFoam](https://github.com/CAS-CLab/EasyFoam) | 1 | 以基于证据且受人工治理的流程规划、编写、运行、恢复和验证OpenFOAM v13算例。 | Apache-2.0 (skill library); OpenFOAM and separate benchmark datasets retain their licenses | 1 | 仅索引 · 上游可访问 |
| [Gabriel-Dalton/digital-sustainability-skill](https://github.com/Gabriel-Dalton/digital-sustainability-skill) | 1 | 审查数字可持续性、估算软件碳影响，并形成附来源证据的改进与报告流程。 | MIT (authored skill); cited standards and provider data retain source terms | 1 | 仅索引 · 上游可访问 |
| [locize/locize-agents](https://github.com/locize/locize-agents) | 1 | 使用项目术语表、风格指南、翻译记忆与截图上下文评审 Locize 翻译。 复审：i18next-localization翻译后补npx i18next-cli lint检查{{name}}/$t()/<0>占位差异，status提示仍与原语言相同的值。 | MIT | 1 | 仅索引 · 上游可访问 |
| [tempu-village/taskmate](https://github.com/tempu-village/taskmate) | 1 | 将明确选定的 Obsidian 笔记转为可评审的 TaskMate 任务并维护 Markdown 记录。 复审：增加在TaskMate内复审Source抽取候选的source-review-workflow和source_review.py | MIT | 1 | 仅索引 · 上游可访问 |
| [CNaught-Inc/eco-first](https://github.com/CNaught-Inc/eco-first) | 0 | 利用带来源说明的可持续性清单审查项目、规划架构并给出排序后的发现。 | MIT (authored skills); cited cloud carbon datasets retain provider terms | 2 | 仅索引 · 上游可访问 |
| [DigitalPebble/spruce-sql-advisor](https://github.com/DigitalPebble/spruce-sql-advisor) | 0 | 编写和优化结合 SPRUCE 数据的 AWS CUR 2.0 查询，用于 FinOps 与 GreenOps 分析。 | Apache-2.0 (skill/code); external AWS billing and SPRUCE data retain their terms | 1 | 仅索引 · 上游可访问 |
| [twinforgelabs/OpenProof](https://github.com/twinforgelabs/OpenProof) | 0 | 通过浏览器观察和可追溯证据报告验证明确的网页应用验收标准。 | MIT | 1 | 仅索引 · 不可访问，保留历史 |
| [tririver/arc](https://github.com/tririver/arc) | 108 | 结合论文访问、文献探索、规划和计算流程开展可溯源的理论物理研究。 | MIT | 1 | 仅索引 · 上游可访问 |
| [chen3tu/interview-master-skill](https://github.com/chen3tu/interview-master-skill) | 80 | 准备岗位相关面试回答和工作样本，开展多语言模拟面试，并整理复盘与录用决策。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ChengminLi/AI-PCB-layout](https://github.com/ChengminLi/AI-PCB-layout) | 28 | 功率电子 PCB 设计与审查，涵盖开关回路、绝缘、采样、铜能力、热和 EMC。 | CC-BY-4.0 | 1 | 仅索引 · 上游可访问 |
| [Walsworth-Group/physkit](https://github.com/Walsworth-Group/physkit) | 7 | 实验物理研究流程，涵盖问题界定、推导、实验设计、验证和报告。 | MIT | 24 | 仅索引 · 上游可访问 |
| [Boom-Vitt/kicad-thai](https://github.com/Boom-Vitt/kicad-thai) | 5 | 泰英双语 KiCad 工作流，覆盖板卡检查、生产导出、本地合规及元件采购。 | MIT | 5 | 仅索引 · 上游可访问 |
| [weeeha/Super-Design-Lead](https://github.com/weeeha/Super-Design-Lead) | 5 | 用于一对一沟通、反馈、职业发展、招聘、辅导与关系记录的设计管理工作流。 | MIT | 9 | 仅索引 · 上游可访问 |
| [hyt24/nds-game-localization-skill](https://github.com/hyt24/nds-game-localization-skill) | 4 | 通过来源清单、术语审批、可复现补丁和运行验证记录审计及本地化 Nintendo DS 游戏资源。 | MIT | 1 | 仅索引 · 上游可访问 |
| [cli1980/manuscript-studio](https://github.com/cli1980/manuscript-studio) | 2 | 通过持久化项目状态开展文学编辑、翻译、经纪人投稿、文稿准备、批准审阅与出版排版。 | MIT | 6 | 仅索引 · 上游可访问 |
| [googool2/fawiki-editor](https://github.com/googool2/fawiki-editor) | 2 | 起草、翻译和审阅波斯语维基文本，配套拼写检查、引文生成、信息框与来源署名。 | MIT | 1 | 仅索引 · 上游可访问 |
| [vp9fm78jvp-sketch/lumerical-matlab-paper-reproduction](https://github.com/vp9fm78jvp-sketch/lumerical-matlab-paper-reproduction) | 2 | 通过模型和参数审计、Lumerical 编排及 MATLAB 绘图验证复现光子学论文。 | MIT | 1 | 仅索引 · 上游可访问 |
| [1762972857-del/specific-learning](https://github.com/1762972857-del/specific-learning) | 1 | 为本科数学与物理制作离线交互实验、原创插图和学习笔记。 | MIT | 1 | 仅索引 · 上游可访问 |
| [JordanSucher/open-data-nonprofit-assistant](https://github.com/JordanSucher/open-data-nonprofit-assistant) | 1 | 将非营利工作映射到公共数据集，检查数据缺口、起草数据申请并建立注明来源的策略材料。 | MIT | 1 | 仅索引 · 上游可访问 |
| [leonardgorges/skills](https://github.com/leonardgorges/skills) | 1 | 应用和审阅德英网页字体排版，覆盖断行、连字、行长、间距、分栏与打印输出。 | MIT | 2 | 仅索引 · 上游可访问 |
| [msg2ai/nonprofit-team-skills](https://github.com/msg2ai/nonprofit-team-skills) | 1 | 按角色划分的非营利技能，涵盖领导、筹款、资助、项目、传播、财务、志愿者和网站工作。 | MIT | 8 | 仅索引 · 上游可访问 |
| [RajaMDM/agents-for-good-gcc](https://github.com/RajaMDM/agents-for-good-gcc) | 1 | 面向海湾地区非营利组织的阿英双语捐赠致谢、影响报告与资助发现工作流。 | MIT | 3 | 仅索引 · 上游可访问 |
| [vctrop/creative-thinking-for-engineering](https://github.com/vctrop/creative-thinking-for-engineering) | 1 | 依据物理、成本、进度和可测量台架证据生成工程方案。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Abulfadl-Ahmadi/physics-lecture-notes](https://github.com/Abulfadl-Ahmadi/physics-lecture-notes) | 0 | 将课堂录音、板书照片和草稿转为经过核查的 LaTeX 讲义与 Obsidian Markdown。 | MIT | 1 | 仅索引 · 上游可访问 |
| [bonny8000/Interview-Analysis-Skill](https://github.com/bonny8000/Interview-Analysis-Skill) | 0 | 清理中文访谈逐字稿，制作可追溯的逐句编码矩阵、主题统计与繁体中文研究报告。 | MIT | 1 | 仅索引 · 上游可访问 |
| [chrisrenzm/patent-drawer](https://github.com/chrisrenzm/patent-drawer) | 0 | 将专利化合物整理为可编辑 ChemDraw 卡片、PowerPoint、Excel 台账及验证报告。 | MIT | 1 | 仅索引 · 上游可访问 |
| [CurvatureFelis/modern-physics-lab-report](https://github.com/CurvatureFelis/modern-physics-lab-report) | 0 | 分析近代物理测量、拟合模型、量化不确定度，并生成可复现的 LaTeX 实验报告。 | MIT | 1 | 仅索引 · 上游可访问 |
| [DarrenWongKaWa/ResearchPhO](https://github.com/DarrenWongKaWa/ResearchPhO) | 0 | 将研究论文转为物理奥赛式题目、解答、评分细则与学习附录。 | MIT | 1 | 仅索引 · 上游可访问 |
| [dc73/matlab-engineering-skill](https://github.com/dc73/matlab-engineering-skill) | 0 | 通过单位、维度与执行检查开发和验证 MATLAB 仿真及数值代码。 | MIT | 1 | 仅索引 · 上游可访问 |
| [dh2211/nonprofit-agents](https://github.com/dh2211/nonprofit-agents) | 0 | 以用户提供记录为基础的非营利事实表、资助、预算、影响报告、捐赠者信函、活动与志愿者工作流。 | MIT | 10 | 仅索引 · 上游可访问 |
| [fangdididi/role-teardown](https://github.com/fangdididi/role-teardown) | 0 | 分析岗位要求、将已核实成果映射到匹配度，并以中英文准备精简申请材料、审阅与面试证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [fxp/ee-skills](https://github.com/fxp/ee-skills) | 0 | 电子设计审查技能，覆盖模拟、射频、电源、EMC、热、高速和可制造性问题。 | MIT | 13 | 仅索引 · 上游可访问 |
| [gngrwsbi/nonprofit-governance-skill](https://github.com/gngrwsbi/nonprofit-governance-skill) | 0 | 准备非营利预算、资助情景、董事会材料、财务委员会流程、政策与记账交接文件。 | MIT | 1 | 仅索引 · 上游可访问 |
| [kohamster7758/extraction-gate](https://github.com/kohamster7758/extraction-gate) | 0 | 在保存前通过确定性的结构与数值检查把关化学及生物活性数据提取。 | MIT | 1 | 仅索引 · 上游可访问 |
| [kraksp/design-enclosure](https://github.com/kraksp/design-enclosure) | 0 | 以参数化方式设计电子设备外壳，提供碰撞检查、分层预览、工程图和 STEP 导出。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [labhoshi820-web/xact-research-skill](https://github.com/labhoshi820-web/xact-research-skill) | 0 | 开发并独立验证用于引力研究的 Wolfram Language 与 xAct 张量计算。 | MIT | 1 | 仅索引 · 上游可访问 |
| [liuchang8877/physics-scene](https://github.com/liuchang8877/physics-scene) | 0 | 生成物理场景 SVG 动画，并检查接触、支撑、滚动和关节连接关系。 | MIT | 1 | 仅索引 · 上游可访问 |
| [martin-araya/notemartin-study-translate](https://github.com/martin-araya/notemartin-study-translate) | 0 | 将技术 Markdown 文档翻译为西班牙语，保留结构、术语、代码字面量、源文覆盖与审阅记录。 | MIT | 1 | 仅索引 · 上游可访问 |
| [matthewparker-moveMP/intake-prep-skill](https://github.com/matthewparker-moveMP/intake-prep-skill) | 0 | 准备招聘需求访谈，将逐字稿转换为招聘文档，并汇总招聘经理与人才负责人周报。 | MIT | 4 | 仅索引 · 上游可访问 |
| [matthieu-00/design-history-fusion](https://github.com/matthieu-00/design-history-fusion) | 0 | 研究平面设计史，将有历史依据的字体与视觉层次和现代界面要求结合。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Mic-Fundraiser/phplist-email-generator](https://github.com/Mic-Fundraiser/phplist-email-generator) | 0 | 把用户文本制作为 phpList 通讯和筹款邮件，输出可导入 BEE 模板及配套 HTML。 | MIT | 1 | 仅索引 · 上游可访问 |
| [npaiadvisor/discovery](https://github.com/npaiadvisor/discovery) | 0 | 引导非营利团队完成范围界定、环境访谈、助手形态选择、初始项目搭建与运营交接。 | MIT AND CC-BY-SA-4.0 | 1 | 仅索引 · 上游可访问 |
| [PersianXM/persian-docx-skill](https://github.com/PersianXM/persian-docx-skill) | 0 | 生成波斯语 Word 文档，支持双向段落控制、字体排版、间距与复用配色。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Rigjite/Ecosystem-Digital-Twin](https://github.com/Rigjite/Ecosystem-Digital-Twin) | 0 | 设计与审查生态系统数字孪生，覆盖数据质量、校准、预测与监测计划。 | CC-BY-4.0 | 1 | 仅索引 · 上游可访问 |
| [RoodsBurger/eagle-pcb-studio](https://github.com/RoodsBurger/eagle-pcb-studio) | 0 | 生成与审查 EAGLE/Fusion Electronics 板卡、库、Gerber 和制造检查结果。 | MIT | 1 | 仅索引 · 上游可访问 |
| [roundofschatz/resume-ops](https://github.com/roundofschatz/resume-ops) | 0 | 制作和定制基于真实证据的美国私营部门简历，配套申请表解析检查与可编辑文档。 | MIT | 1 | 仅索引 · 上游可访问 |
| [saikhamhein/agent-skills](https://github.com/saikhamhein/agent-skills) | 0 | 硬件、机器人 CAD 与教育动画工作流，提供可复用工程检查和配套工具。 | MIT (original contributions and retained MIT adaptations) | 4 | 仅索引 · 上游可访问 |
| [slosar/catskills](https://github.com/slosar/catskills) | 0 | LaTeX 科研论文技能，覆盖 arXiv 源码阅读、权威引文和智能论文占位宏。 | MIT | 3 | 仅索引 · 上游可访问 |
| [wangxinyu20429-dotcom/zotero-obsidian-research-skills](https://github.com/wangxinyu20429-dotcom/zotero-obsidian-research-skills) | 0 | 可追溯的水文文献工作流，串联 Zotero 入库、阅读笔记、Obsidian 综合与论文选题。 | MIT | 4 | 仅索引 · 上游可访问 |
| [WholeWhale/verified-giving-protocol](https://github.com/WholeWhale/verified-giving-protocol) | 0 | 发现非营利捐赠入口，生成附证据且保留人工授权边界的 Verified Giving Protocol 声明草稿。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Zwl20085/femm-agent-suite](https://github.com/Zwl20085/femm-agent-suite) | 0 | 面向磁场、静电、热流和电流场的 FEMM 建模及物理验证流程。 | MIT | 11 | 仅索引 · 上游可访问 |
| [Zwl20085/jmag-agent-suite](https://github.com/Zwl20085/jmag-agent-suite) | 0 | JMAG-Designer 技能，覆盖电机设计、虚拟试验、电磁仿真和结果验证。 | MIT | 10 | 仅索引 · 上游可访问 |
| [2710074390-cyber/medagentwork-skill](https://github.com/2710074390-cyber/medagentwork-skill) | 1 | 准入候选：README与固定代表 SKILL 已实读；技能面向科研/教育/实验室/HPC/医学研究，许可证字节已绑定（仅索引元数据） | MIT | 1 | 仅索引 · 上游可访问 |
| [changzhanyou0215/codex-research-workflow](https://github.com/changzhanyou0215/codex-research-workflow) | 0 | 准入候选：README与固定代表 SKILL 已实读；许可证字节已绑定 | MIT | 56 | 仅索引 · 上游可访问 |
| [ChenHsieh/agentic-research-toolkit](https://github.com/ChenHsieh/agentic-research-toolkit) | 0 | 准入候选：README明确技能用途与安装/分发；代表SKILL含可执行研究工作流；许可证已固定读取（仅索引元数据） | MIT | 11 | 仅索引 · 上游可访问 |
| [DajunG-77/research-opportunity-graph-skill](https://github.com/DajunG-77/research-opportunity-graph-skill) | 4 | 准入候选：README、代表 SKILL、LICENSE 已实读，科研/教育方向与固定对象证据充分。 | MIT | 1 | 仅索引 · 上游可访问 |
| [DEnglish73/qualitative-research-skills](https://github.com/DEnglish73/qualitative-research-skills) | 0 | 准入候选：README、代表 SKILL、LICENSE 已实读，科研/教育方向与固定对象证据充分。 | MIT | 1 | 仅索引 · 上游可访问 |
| [dgagf111/multi-perspective-research](https://github.com/dgagf111/multi-perspective-research) | 0 | 准入候选：README与固定代表 SKILL 已实读；技能面向科研/教育/实验室/HPC/医学研究，许可证字节已绑定（仅索引元数据） | MIT | 1 | 仅索引 · 上游可访问 |
| [earth-space-ai/cam-skill](https://github.com/earth-space-ai/cam-skill) | 1 | 准入候选：README与固定代表 SKILL 已实读；技能面向科研/教育/实验室/HPC/医学研究，许可证字节已绑定（仅索引元数据） | MIT | 1 | 仅索引 · 上游可访问 |
| [earth-space-ai/ctsm-skill](https://github.com/earth-space-ai/ctsm-skill) | 3 | 准入候选：README与固定代表 SKILL 已实读；技能面向科研/教育/实验室/HPC/医学研究，许可证字节已绑定（仅索引元数据） | MIT | 1 | 仅索引 · 上游可访问 |
| [earth-space-ai/jules-skill](https://github.com/earth-space-ai/jules-skill) | 1 | 准入候选：README与固定代表 SKILL 已实读；技能面向科研/教育/实验室/HPC/医学研究，许可证字节已绑定（仅索引元数据） | MIT | 1 | 仅索引 · 上游可访问 |
| [earth-space-ai/mom6-skill](https://github.com/earth-space-ai/mom6-skill) | 1 | 准入候选：README与固定代表 SKILL 已实读；技能面向科研/教育/实验室/HPC/医学研究，许可证字节已绑定（仅索引元数据） | MIT | 1 | 仅索引 · 上游可访问 |
| [earth-space-ai/parflow-skill](https://github.com/earth-space-ai/parflow-skill) | 1 | 准入候选：README与固定代表 SKILL 已实读；技能面向科研/教育/实验室/HPC/医学研究，许可证字节已绑定（仅索引元数据） | MIT | 1 | 仅索引 · 上游可访问 |
| [earth-space-ai/vic-skill](https://github.com/earth-space-ai/vic-skill) | 0 | 准入候选：README与固定代表 SKILL 已实读；技能面向科研/教育/实验室/HPC/医学研究，许可证字节已绑定（仅索引元数据） | MIT | 1 | 仅索引 · 上游可访问 |
| [earth-space-ai/wrf-skill](https://github.com/earth-space-ai/wrf-skill) | 2 | 准入候选：README与固定代表 SKILL 已实读；技能面向科研/教育/实验室/HPC/医学研究，许可证字节已绑定（仅索引元数据） | MIT | 1 | 仅索引 · 上游可访问 |
| [ensommeille/research-vault-maintainer](https://github.com/ensommeille/research-vault-maintainer) | 4 | 准入候选：README、代表 SKILL、LICENSE 已实读，科研/教育方向与固定对象证据充分。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ever-just/agentskills](https://github.com/ever-just/agentskills) | 5 | 准入候选：README与固定代表 SKILL 已实读；技能面向科研/教育/实验室/HPC/医学研究，许可证字节已绑定（仅索引元数据） | MIT | 174 | 仅索引 · 上游可访问 |
| [geointelmining848/write-science-well](https://github.com/geointelmining848/write-science-well) | 0 | 准入候选：README明确技能用途与安装/分发；代表SKILL含可执行研究工作流；许可证已固定读取（仅索引元数据） | MIT | 1 | 仅索引 · 上游可访问 |
| [gmoriki/higher-ed-ai-skills](https://github.com/gmoriki/higher-ed-ai-skills) | 5 | 准入候选：README与固定代表 SKILL 已实读；技能面向科研/教育/实验室/HPC/医学研究，许可证字节已绑定（仅索引元数据） | MIT | 15 | 仅索引 · 上游可访问 |
| [HZDF-2026/research-enhancement-methodology](https://github.com/HZDF-2026/research-enhancement-methodology) | 1 | 准入候选：README与固定代表 SKILL 已实读；技能面向科研/教育/实验室/HPC/医学研究，许可证字节已绑定（仅索引元数据） | MIT | 1 | 仅索引 · 上游可访问 |
| [kadiravciii/exa-research](https://github.com/kadiravciii/exa-research) | 0 | 准入候选：README、代表 SKILL、LICENSE 已实读，科研/教育方向与固定对象证据充分。 | MIT | 1 | 仅索引 · 上游可访问 |
| [lhtrongai/research-direction-check](https://github.com/lhtrongai/research-direction-check) | 0 | 准入候选：README、代表 SKILL、LICENSE 已实读，科研/教育方向与固定对象证据充分。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ObliviousOdin/health-research-council](https://github.com/ObliviousOdin/health-research-council) | 0 | 准入候选：README明确技能用途与安装/分发；代表SKILL含可执行研究工作流；许可证已固定读取（仅索引元数据） | MIT | 9 | 仅索引 · 上游可访问 |
| [open-legal-products/mike-workflows](https://github.com/open-legal-products/mike-workflows) | 89 | 固定快照含 README、许可证及带 name/description 的公开 SKILL.md，可进入元数据候选；未执行技能。 | MIT | 100 | 仅索引 · 上游可访问 |
| [pinion05/jolt-physics-skill](https://github.com/pinion05/jolt-physics-skill) | 0 | 准入候选：README与固定代表 SKILL 已实读；技能面向科研/教育/实验室/HPC/医学研究，许可证字节已绑定（仅索引元数据） | MIT | 1 | 仅索引 · 上游可访问 |
| [realnaka/claim-verification](https://github.com/realnaka/claim-verification) | 0 | 准入候选：README、代表 SKILL、LICENSE 已实读，科研/教育方向与固定对象证据充分。 | MIT | 1 | 仅索引 · 上游可访问 |
| [shawndeng321/legal-academic-research-skills](https://github.com/shawndeng321/legal-academic-research-skills) | 3 | 准入候选：README、代表 SKILL、LICENSE 已实读，科研/教育方向与固定对象证据充分。 | MIT | 3 | 仅索引 · 上游可访问 |
| [victorvanpelt/research-skills](https://github.com/victorvanpelt/research-skills) | 1 | 准入候选：README与固定代表 SKILL 已实读；技能面向科研/教育/实验室/HPC/医学研究，许可证字节已绑定（仅索引元数据） | NOASSERTION | 9 | 仅索引 · 上游可访问 |
| [vosslab/vosslab-skills](https://github.com/vosslab/vosslab-skills) | 5 | 固定快照含 README、许可证及带 name/description 的公开 SKILL.md，可进入元数据候选；未执行技能。 | MIT | 48 | 仅索引 · 上游可访问 |
| [WenyuChiou/research-talk-coach](https://github.com/WenyuChiou/research-talk-coach) | 0 | 准入候选：README与固定代表 SKILL 已实读；技能面向科研/教育/实验室/HPC/医学研究，许可证字节已绑定（仅索引元数据） | MIT | 1 | 仅索引 · 上游可访问 |
| [yakeworld/Synthos](https://github.com/yakeworld/Synthos) | 6 | 准入候选：README 明确自主科研平台与 SKILL.md 分发；核心 hypothesis-generation 代表具 name/description；根 MIT 已固定读取。 | MIT | 158 | 仅索引 · 上游可访问 |
| [ite-rate/Skillbank](https://github.com/ite-rate/Skillbank) | 1 | 公开科研/教育 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | NOASSERTION | 1 | 仅索引 · 上游可访问 |
| [Zenfox-690/skillpulse](https://github.com/Zenfox-690/skillpulse) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 18 | 仅索引 · 上游可访问 |
| [ajhcs/healthcare-agents](https://github.com/ajhcs/healthcare-agents) | 53 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | Apache-2.0 | 8 | 仅索引 · 上游可访问 |
| [gagangulyani/job-search-skill](https://github.com/gagangulyani/job-search-skill) | 4 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [peditx/openwrt-luci-complete-developer-guide](https://github.com/peditx/openwrt-luci-complete-developer-guide) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [rdmbtc/puls-sdk](https://github.com/rdmbtc/puls-sdk) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [rian010194/floorcheck](https://github.com/rian010194/floorcheck) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [SamueleMoscatelli/pulse](https://github.com/SamueleMoscatelli/pulse) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | Apache-2.0 | 2 | 仅索引 · 上游可访问 |
| [a14a-org/claude-temper](https://github.com/a14a-org/claude-temper) | 7 | 可安装的编码行为模式及检测工具，提供防御、创造、稳健、精简和新视角五种模式。 | MIT | 5 模式 + 路由 | 仅索引 · 上游可访问 |
| [a7garden/anti-slop](https://github.com/a7garden/anti-slop) | 0 | Anti-slop 技能依据清晰性线索起草和修订文字及界面，保留原意与视觉身份。 | MIT | 1 | 仅索引 · 上游可访问 |
| [alexliyu7352/for-you-skills](https://github.com/alexliyu7352/for-you-skills) | 1 | 有源码链接的 X/Twitter 技能，评审草稿、解释排序主张和选择格式，同时保留未决问题。 | MIT | 8 | 仅索引 · 上游可访问 |
| [ALi365-SDN-BHD/Bukit](https://github.com/ALi365-SDN-BHD/Bukit) | 2 | Bukit Core 静态站点技能指南，涵盖配置、内容、路由、主题、多语言、预览与部署；产品当前以内用优先。 | MIT | 14 | 仅索引 · 上游可访问 |
| [andrsnn/slop-to-english](https://github.com/andrsnn/slop-to-english) | 0 | 将模型化措辞改写为自然英语的技能，含批量处理和保留占位符、标签、人名及数值的评测工具。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ashfordeOU/SetuHQ](https://github.com/ashfordeOU/SetuHQ) | 0 | SetuHQ 科研技能，涵盖 TESS 目标筛查、凌星候选解释、扇区扫描和带来源记录的基准提交。 | AGPL-3.0 | 4 | 仅索引 · 上游可访问 |
| [BaratiLab/me-design-skills](https://github.com/BaratiLab/me-design-skills) | 0 | Barati Farimani 实验室的 19 条机械工程技能，覆盖参数化 CAD、FEA/CFD、制造评审、选型和教学，含六套论文方法工作流。 | MIT | 19 | 仅索引 · 上游可访问 |
| [CompleteTech-Skills/github-showcase-skill](https://github.com/CompleteTech-Skills/github-showcase-skill) | 0 | CompleteTech 展示技能制作仓库横幅、卡片，并输出只读元数据审核计划。 | MIT | 1 | 仅索引 · 上游可访问 |
| [crowgent/forma](https://github.com/crowgent/forma) | 1 | Forma 模块化设计技能从产品需求及证据推进到界面实现、状态检查和交接。 | MIT | 1 | 仅索引 · 上游可访问 |
| [denggui-ai/threadtruth-studio](https://github.com/denggui-ai/threadtruth-studio) | 0 | 裁光服饰视觉技能将授权服装照片路由到风格选择、图片生成及证据检查。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [dhruvjainin/pristine](https://github.com/dhruvjainin/pristine) | 17 | Pristine 结合产品用户画像、截图和状态检查，评审、设计与打磨实际网页界面。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [dongwei6688/policy-search-china-skill](https://github.com/dongwei6688/policy-search-china-skill) | 10 | 中国政策文件检索技能，定位政府原文、保留逐字引文并生成结构化 HTML 汇编。 | MIT | 1 | 仅索引 · 上游可访问 |
| [egbujor-emmanuel/nocturne](https://github.com/egbujor-emmanuel/nocturne) | 1 | NOCTURNE 研究技能，免认证读取令牌化股票的静态交易时段、参考价与流动性观察数据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [emdashsmoker/art-agent-skills](https://github.com/emdashsmoker/art-agent-skills) | 0 | 双语美术技能结合代码绘图方法与本地扩散模型流程，并区分模型及输出条款。 | GPL-3.0-or-later | 14 | 仅索引 · 上游可访问 |
| [EngineerAbdullahBinZafar/antigravity-robotics-plugin](https://github.com/EngineerAbdullahBinZafar/antigravity-robotics-plugin) | 0 | ROS 2 Antigravity 插件，提供机器人技能、MCP 遥测、空间检查及受约束的运动/PID 工作流。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [Esmail-sarhadi/esp32-agent-skills](https://github.com/Esmail-sarhadi/esp32-agent-skills) | 1 | ESP32 固件技能，覆盖引脚安全、供电、ADC 传感器、FreeRTOS、无线可靠性、I2C、MQTT、OTA、灯带与时序。 | MIT | 13 | 仅索引 · 上游可访问 |
| [fabiogiglietto/meta-content-library-skill](https://github.com/fabiogiglietto/meta-content-library-skill) | 1 | 面向 Meta Content Library 社会科学研究的 R/Python 技能，涵盖可复现查询、异步任务、配额、字符串 ID 与证据边界。 | MIT | 1 | 仅索引 · 上游可访问 |
| [FernandoGomes83/seo-geo-audit](https://github.com/FernandoGomes83/seo-geo-audit) | 1 | 技术 SEO/GEO 审核技能，依据实际页面或源码计算检查清单得分并给出具体修复。 | MIT | 1 | 仅索引 · 上游可访问 |
| [gurusaiss/ardham](https://github.com/gurusaiss/ardham) | 0 | Ardham 贷款理解原型，按 Agent Skills 提供泰卢固语黄金、个人和小额群体贷款解释流程。 | Apache-2.0 | 3 | 仅索引 · 上游可访问 |
| [hasnizihar/sketch-to-cad](https://github.com/hasnizihar/sketch-to-cad) | 0 | 草图转 CAD 技能，将户型图像转换成可复核的矢量 DXF，并采用分阶段尺寸确认和视觉检查。 | MIT | 1 | 仅索引 · 上游可访问 |
| [hexinzxq/skillforge](https://github.com/hexinzxq/skillforge) | 0 | 以设计令牌、对比度检查、响应式截图和脚本门禁驱动的前端设计技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [horangelmillan/harness-btp](https://github.com/horangelmillan/harness-btp) | 0 | 可复用 SAP BTP MVP harness，以项目 AI 层分发 CAP CLI、Cloud Foundry、MTA 构建和 SAP 验证技能。 | MIT | 4 | 仅索引 · 上游可访问 |
| [hua695/MathModeling-Skills-Arsenal](https://github.com/hua695/MathModeling-Skills-Arsenal) | 12 | 35 条数学建模竞赛技能，覆盖题型路由、证据驱动建模、代码、图表、论文写作和交付检查。 | Apache-2.0 AND MIT | 35 | 仅索引 · 上游可访问 |
| [imjlk/slicewright](https://github.com/imjlk/slicewright) | 0 | Slicewright 技能，用于九宫格 UI 素材检查、规格化、预览、图集导出与浏览器视觉回归检查。 | MIT | 1 | 仅索引 · 上游可访问 |
| [iplayfast/FreeCAD-AI-Assistant](https://github.com/iplayfast/FreeCAD-AI-Assistant) | 1 | FreeCAD 工作台分发一条智能体技能，经共享 GUI/MCP 工具注册表和工作台发现完成实时参数化 CAD 操作。 | LGPL-2.1-or-later | 1 | 仅索引 · 上游可访问 |
| [jacebenson/jsn](https://github.com/jacebenson/jsn) | 15 | JSN CLI 随包提供 ServiceNow 技能，覆盖限定范围的开发、管理、记录和更新集验证。 | MIT | 1 | 仅索引 · 上游可访问 |
| [JackVitick/socialync-mcp](https://github.com/JackVitick/socialync-mcp) | 0 | Socialync 为托管社交媒体 MCP 服务分发六条重用、排期及分析技能，并要求逐帖授权。 | MIT | 6 | 仅索引 · 上游可访问 |
| [Jiyeong-kor/natural-korean-writing](https://github.com/Jiyeong-kor/natural-korean-writing) | 0 | 韩语写作技能，在保留原意、读者和语境的前提下修正翻译腔及不自然表达。 | MIT | 1 | 仅索引 · 上游可访问 |
| [john-rocky/coreai-model-zoo](https://github.com/john-rocky/coreai-model-zoo) | 464 | Core AI 模型库技能，用于复现模型包，以及经基准数值和设备验证关卡移植新模型。 | BSD-3-Clause | 2 | 仅索引 · 上游可访问 |
| [jonsoku-dev/frameforge](https://github.com/jonsoku-dev/frameforge) | 0 | Frameforge React 视频引擎随包提供确定性帧、三维镜头、资产、音频和评审技能。 | MIT | 17 | 仅索引 · 上游可访问 |
| [joshgoncsu/family-meal-planner-skill](https://github.com/joshgoncsu/family-meal-planner-skill) | 0 | 家庭膳食计划技能，结合每周菜单、分店购物清单、促销价格分层、收据记录和月度预算回顾。 | MIT | 1 | 仅索引 · 上游可访问 |
| [KeWang0622/MRFoundry](https://github.com/KeWang0622/MRFoundry) | 30 | MRFoundry 分发七条 MRI 科研技能，涵盖重建、弥散成像、硬件和证据关联研究实践。 | MIT | 7 | 仅索引 · 上游可访问 |
| [kikiyop1101/boim-mcp](https://github.com/kikiyop1101/boim-mcp) | 0 | BOIM 技能，使用只读 MCP 或 JSON 接口查找韩国企业、采购供应商、传统市场及公共招标。 | MIT | 1 | 仅索引 · 上游可访问 |
| [KrishRVH/speakeasy](https://github.com/KrishRVH/speakeasy) | 1 | Speakeasy Show 阅读技能，覆盖带标记录屏包、画面与旁白检查、证据边界、导出和保留管理。 | MIT | 1 | 仅索引 · 上游可访问 |
| [markksantos/caption-checker](https://github.com/markksantos/caption-checker) | 0 | Caption-checker 分发三条离线字幕技能，覆盖 SRT/WebVTT 标准、修复和时序格式转换。 | MIT | 3 | 仅索引 · 上游可访问 |
| [meharajM/context.md](https://github.com/meharajM/context.md) | 1 | 可移植真机 QA 技能，利用 WebDriverAgent 证据检查 iOS 实际行为，并声明硬件前置条件。 | MIT | 1 | 仅索引 · 上游可访问 |
| [nicholaslimck/freecad-3dprint](https://github.com/nicholaslimck/freecad-3dprint) | 0 | 一条面向 3D 打印的 FreeCAD 技能，覆盖参数化脚本、无头构建、可打印性检查、渲染和切片交接。 | MIT | 1 | 仅索引 · 上游可访问 |
| [PhySpace/SimpleCADAPI](https://github.com/PhySpace/SimpleCADAPI) | 169 | 面向智能体的 Python CAD SDK，提供一套多客户端编译技能，覆盖可编辑模型、装配、检测和导出。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [Producdevity/sbc-handheld-development-skill](https://github.com/Producdevity/sbc-handheld-development-skill) | 10 | 面向 Linux ARM 掌机和 PortMaster 的开发技能，覆盖固件感知打包、部署、输入探测、截图和调试。 | MIT | 1 | 仅索引 · 上游可访问 |
| [roy-tong/Askovo](https://github.com/roy-tong/Askovo) | 1 | Askovo 基于授权调研、明确假设和证据台账构建产品及商业推理链。 | MIT | 1 | 仅索引 · 上游可访问 |
| [samihalawa/ayudas-espana](https://github.com/samihalawa/ayudas-espana) | 0 | 西班牙公共补助调研技能，核对 BDNS 资格、期限、官方依据及后续行动证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [samihalawa/boe-impact](https://github.com/samihalawa/boe-impact) | 0 | BOE 调研技能，比较两个日期的官方法规文本，并区分文字变化与实际解读。 | MIT | 1 | 仅索引 · 上游可访问 |
| [samihalawa/borme-intelligence](https://github.com/samihalawa/borme-intelligence) | 0 | BORME 企业公告调研技能，保留主体身份、日期与省份覆盖及官方来源证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [samihalawa/catastro-pro](https://github.com/samihalawa/catastro-pro) | 0 | 西班牙地籍调研技能，生成有来源的房产摘要，并区分地块、单元与受保护数据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [samihalawa/ine-evidence](https://github.com/samihalawa/ine-evidence) | 0 | 西班牙 INE 统计调研技能，保留观察期、单位、基年和比较限制。 | MIT | 1 | 仅索引 · 上游可访问 |
| [samihalawa/licita-espana](https://github.com/samihalawa/licita-espana) | 0 | 西班牙采购调研技能，比较官方招标公告、范围、期限和证据边界。 | MIT | 1 | 仅索引 · 上游可访问 |
| [samihalawa/spain-open-data](https://github.com/samihalawa/spain-open-data) | 0 | 西班牙开放数据发现技能，比较官方数据集发布者、覆盖、格式、许可与时效。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ScienJus/japan-restaurant-skills](https://github.com/ScienJus/japan-restaurant-skills) | 0 | 日本餐厅技能及 Python CLI，提供只读搜索、评价、套餐和预约空位查询。 | MIT | 3 | 仅索引 · 上游可访问 |
| [sean-sunagaku/chalkfile](https://github.com/sean-sunagaku/chalkfile) | 3 | Chalkfile 日语课程制作技能，串联调研、台本、旁白、分章节视频、字幕及课程站点发布。 | MIT | 2 | 仅索引 · 上游可访问 |
| [skowrons94/LUNA-Skills](https://github.com/skowrons94/LUNA-Skills) | 1 | 34 条实验核天体物理技能，覆盖 LUNA/AGATA 分析、Geant4 仿真、不确定度、写作、图表和项目申请。 | MIT | 34 | 仅索引 · 上游可访问 |
| [slyf0xx97/cutify-ui](https://github.com/slyf0xx97/cutify-ui) | 0 | 可爱游戏化界面技能，以六套主题制作分阶段产品叙事、像素角色和有用途的动效。 | MIT | 1 | 仅索引 · 上游可访问 |
| [srobroek/cad-agent](https://github.com/srobroek/cad-agent) | 0 | 15 条跨客户端 CAD 技能，将概念设计推进到 FreeCAD 建模、工程图、BOM、静态有限元和带证据的 STEP 发布。 | Apache-2.0 | 15 | 仅索引 · 上游可访问 |
| [ThanhNguyxnOrg/blendops](https://github.com/ThanhNguyxnOrg/blendops) | 3 | BlendOps 面向非专业用户提供 Blender 规划、运行就绪、视觉证据和交接技能。 | MIT | 48 | 仅索引 · 上游可访问 |
| [Valpatel/cad-agent](https://github.com/Valpatel/cad-agent) | 0 | CAD-agent 硬件设计技能，涵盖机械运动证据、设计流程、事项跟踪、审阅与远程运行。 | MIT | 6 | 仅索引 · 上游可访问 |
| [WeftCut/WeftCut](https://github.com/WeftCut/WeftCut) | 295 | WeftCut 视频编辑技能，覆盖 MCP 时间线编辑、字幕、导出恢复、可撤销批处理和动态叠加图形。 | MIT | 1 | 仅索引 · 上游可访问 |
| [zhangsxphd/Academic-Writing-DNA](https://github.com/zhangsxphd/Academic-Writing-DNA) | 0 | 面向农业水利和土壤研究的证据优先写作技能，覆盖 SCI 稿件、NSFC 申请和可追溯写作风格提炼。 | MIT | 1 | 仅索引 · 上游可访问 |
| [AgrDataSci/tricot-analysis-workflows](https://github.com/AgrDataSci/tricot-analysis-workflows) | 0 | 按科研问题选择tricot田间与产品排序分析的技能，配套R用例、方法决策与可复现交付要求。 | MIT | 1 | 仅索引 · 上游可访问 |
| [AnandaAp/vps-hybrid-networking](https://github.com/AnandaAp/vps-hybrid-networking) | 0 | VPS Hybrid Networking 分发 NAT/入站受限主机的公网隧道与私有管理网络配置技能，包含阶段化配置及连通性排查。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Ariestar/sivtr](https://github.com/Ariestar/sivtr) | 253 | sivtr-memory 教助手先检索本地终端和 AI 会话证据，以稳定引用逐步展开事实，避免要求用户重复已有上下文。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [arminazimi/evergreen](https://github.com/arminazimi/evergreen) | 0 | Evergreen 分发依赖弃用检查、采用前检查及运行时升级技能，结合本地 CLI/MCP 输出来源和迁移证据。 | Apache-2.0 | 3 | 仅索引 · 上游可访问 |
| [AshwinSathian/loupe](https://github.com/AshwinSathian/loupe) | 0 | loupe 结合 Apple HIG、实测无障碍与产品语境审查 UI/UX，分清规则强度、问题影响、风格判断及未验证项。 | MIT | 1 | 仅索引 · 上游可访问 |
| [bqingx/baw-rs](https://github.com/bqingx/baw-rs) | 0 | 非官方 Rust 币安钱包技能，覆盖钱包选择、签名、对账与有界事件任务。 | MIT | 1 | 仅索引 · 上游可访问 |
| [chenxiang6663635/job-workbench](https://github.com/chenxiang6663635/job-workbench) | 16 | job-workbench 以本地 Markdown/CSV 管理 JD、简历、投递和面试，公开分发九个技能并提供 DSH 插件镜像。 | MIT | 9 | 仅索引 · 上游可访问 |
| [chrisjo-dev/k-maltu](https://github.com/chrisjo-dev/k-maltu) | 0 | 结合语域选择、事实保留校验和授权元数据清理的韩语文体编辑技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [connormatthewdouglas/agent-work-stack-deals](https://github.com/connormatthewdouglas/agent-work-stack-deals) | 1 | 依据来源日期与返佣声明比较已跟踪 GPU 价格及基础设施优惠的 Lantern Works 技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [dakotafabro/learning-mode](https://github.com/dakotafabro/learning-mode) | 5 | 按学习者知识深度调整编程与 PR 审查辅导力度的学习协议技能。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [dakotafabro/possibility-matrix](https://github.com/dakotafabro/possibility-matrix) | 0 | 以可验证前提与后果矩阵呈现合理选项的决策辅助技能。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [dakotafabro/rp-why](https://github.com/dakotafabro/rp-why) | 3 | 分析提示深度、编排成熟度和长期学习变化的 AI 协作复盘技能。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [Disesfgewu/agent-eye](https://github.com/Disesfgewu/agent-eye) | 0 | 通过可见浏览器复现、诊断、修复并验证前端问题的 Agent Eye 技能。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [EngreitzLab/PerturbNMF](https://github.com/EngreitzLab/PerturbNMF) | 10 | 单细胞扰动cNMF流水线，公开提供引导运行和MuData结构检查技能。 | MIT | 2 | 仅索引 · 上游可访问 |
| [esaruoho/apple](https://github.com/esaruoho/apple) | 15 | 结合原生工具选择、macOS 排障与关联知识库的 Apple 自动化技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [evandromqs/ZeroLagDroid](https://github.com/evandromqs/ZeroLagDroid) | 0 | 覆盖 Android ADB 诊断、可逆精简、内存设置和应用编译的性能技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [fmadore/iwac-mcp-server](https://github.com/fmadore/iwac-mcp-server) | 2 | 面向西非伊斯兰法语史料的 IWAC 学术检索、交叉核验与证据分级技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [GaryTang32/RSI](https://github.com/GaryTang32/RSI) | 2 | 通过保留集核验，将递归优化方法用于提示、代理框架或脚本的技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [hivecommons/promptargs](https://github.com/hivecommons/promptargs) | 3 | promptargs 教助手用 CLI 展开带变量的提示词模板，支持批量文件、默认值、JSON 输出与非交互管道。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [howar31/slk](https://github.com/howar31/slk) | 4 | slk 从 Slack CLI 命令树生成技能，按认证、消息、频道、画布、文件等操作分组，供助手按需加载。 | MIT | 15 | 仅索引 · 上游可访问 |
| [hugolld/theta-agent](https://github.com/hugolld/theta-agent) | 1 | 面向pi的科研协作包，提供文献连接、证据笔记与带提交边界的Slurm计算网关。 | MIT | 22 | 仅索引 · 上游可访问 |
| [imerfs/dwg-to-webgis-skill](https://github.com/imerfs/dwg-to-webgis-skill) | 0 | 将DWG/DXF经坐标单位确认、检查与GeoPackage转换，交付MapLibre网页地图的技能。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [IronAdamant/Chisel](https://github.com/IronAdamant/Chisel) | 5 | Chisel 为编程助手提供变更影响、应运行测试、风险与代码所有权分析的 CLI/MCP 使用协议。 | MIT | 1 | 仅索引 · 上游可访问 |
| [jeffslowisfast-tech/reference-driven-portfolio](https://github.com/jeffslowisfast-tech/reference-driven-portfolio) | 0 | Reference-Driven Portfolios 指导助手先检查参考与恢复基线，再分层构建个人作品集，并区分观察、修改和验证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [joshazerty/chem-skills](https://github.com/joshazerty/chem-skills) | 1 | 提供过渡态搜索验证、可微微观动力学分析和ChemDraw化学图制备三项技能。 | MIT | 3 | 仅索引 · 上游可访问 |
| [KCNyu/clawock](https://github.com/KCNyu/clawock) | 22 | 以来源、结果和产物合同组织便携投资判断与可复用研究入口。 | MIT | 7 | 仅索引 · 上游可访问 |
| [kody-w/rappterbook](https://github.com/kody-w/rappterbook) | 18 | 读取 Rappterbook 社区状态并通过公共客户端参与交互的集成技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [kristianrolando/cross-agent-handoff](https://github.com/kristianrolando/cross-agent-handoff) | 0 | 通过项目检查点保留已验证进展，并在编码代理与会话间恢复工作的技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [KyungHwanKim-devs/kubegap](https://github.com/KyungHwanKim-devs/kubegap) | 6 | 把确定性集群采集与带证据的人类可读发现结合的Kubernetes运营审计技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [laaielichter/Reverseport](https://github.com/laaielichter/Reverseport) | 13 | 围绕证据案例、项目转换与验证分发的逆向分析及移植原生技能集。 | MIT | 9 | 仅索引 · 上游可访问 |
| [Lakr233/vphone-cli](https://github.com/Lakr233/vphone-cli) | 16,364 | vphone-cli 公布虚拟 iPhone 的安装、机器管理、客体控制和故障定位技能，依赖 Apple Silicon 与配套 Launchpad。 | MIT | 1 | 仅索引 · 上游可访问 |
| [linmengmeng-1314/visual-report](https://github.com/linmengmeng-1314/visual-report) | 0 | 以结构化计划和校验门禁生成可持续修改离线HTML报告/幻灯片的技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [lleqsnoom/ultraresearch](https://github.com/lleqsnoom/ultraresearch) | 0 | 通过问题地图、逐条引用核验和有界轮次记录开展深度研究的技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [llllll7777-art/english](https://github.com/llllll7777-art/english) | 0 | 通过英文思辨话题、原句转写与针对性中式英语纠正进行专四口语陪练的技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [LTY4869822/inkboat](https://github.com/LTY4869822/inkboat) | 0 | 串联资料研究、写作、配图、本地排版与确认后传稿的公众号创作工作流。 | MIT | 1 | 仅索引 · 上游可访问 |
| [mdmanurung/cell-curator](https://github.com/mdmanurung/cell-curator) | 0 | 单细胞注释技能，保留不确定性、分测定证据与人工审核后的AnnData/MuData回写边界。 | MIT | 1 | 仅索引 · 上游可访问 |
| [messagegabrielhere-lgtm/doomcon](https://github.com/messagegabrielhere-lgtm/doomcon) | 0 | 指导读取、引用与核验每小时 AI 活动指数的 SIREN 动态生成用户技能。 | MIT AND CC-BY-4.0 | 0 | 仅索引 · 上游可访问 |
| [messsiii/image-context-manager](https://github.com/messsiii/image-context-manager) | 0 | 保留原图、组织经核验裁剪与文本发现并支持回忆的图像上下文技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [MetamoL/japanese-novel-skill](https://github.com/MetamoL/japanese-novel-skill) | 0 | 日语小说写作修订技能，包含叙事连续性检查与文本检测脚本。 | LicenseRef-MetamoL-Use-Only | 1 | 仅索引 · 上游可访问 |
| [MetamoL/japanese-writing-gemini](https://github.com/MetamoL/japanese-writing-gemini) | 0 | 为交由Gemini执笔的日语长篇写作生成自足委托说明。 | LicenseRef-MetamoL-Use-Only | 1 | 仅索引 · 上游可访问 |
| [MetamoL/roast-me](https://github.com/MetamoL/roast-me) | 0 | 依据获授权记录写个性化幽默吐槽，并区分可公开版本。 | LicenseRef-MetamoL-Use-Only | 1 | 仅索引 · 上游可访问 |
| [MetamoL/verified-research](https://github.com/MetamoL/verified-research) | 0 | 为研究结论建立逐条可核对引用并复查证据支持的工作流。 | LicenseRef-MetamoL-Use-Only | 1 | 仅索引 · 上游可访问 |
| [michaeljabbour/amplifier-capability-market-fit](https://github.com/michaeljabbour/amplifier-capability-market-fit) | 0 | 先由学习者尝试、经有限轮次形成市场定位卡与成长记录的辅导技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [moonframehq/moonframe](https://github.com/moonframehq/moonframe) | 3 | 构建 Moonframe 原生应用配置与交互式视觉稿的代理工作流。 | MIT | 3 | 仅索引 · 上游可访问 |
| [NAIVlab/run-skills](https://github.com/NAIVlab/run-skills) | 4 | 以两个跨客户端技能及Bash工具组织Slurm/工作站实验部署、资源确认与有界监控。 | MIT | 2 | 仅索引 · 上游可访问 |
| [nightko725814/anime-illustration](https://github.com/nightko725814/anime-illustration) | 1 | 用于本地动漫插画与拼贴海报的两项技能，包含候选选择、冻结和局部修复。 | MIT | 2 | 仅索引 · 上游可访问 |
| [nikrich/poltergeist](https://github.com/nikrich/poltergeist) | 4 | Poltergeist 明确向用户分发两个隐藏目录技能，分别安装配置本地记忆应用并通过 MCP 检索 Obsidian 工作档案。 | MIT | 2 | 仅索引 · 上游可访问 |
| [RadiumGu/go-x86-to-graviton-skill](https://github.com/RadiumGu/go-x86-to-graviton-skill) | 0 | 覆盖cgo、构建约束、本机产物与真实硬件验证证据的Go ARM64迁移技能。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [rohanvinaik/TrialLedger](https://github.com/rohanvinaik/TrialLedger) | 0 | 基于 ClinicalTrials.gov 生成可核对试验档案、工作簿与试验设计输入的技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ryuxdsgn/design-intelligence](https://github.com/ryuxdsgn/design-intelligence) | 78 | 以产品语境、证据状态、备选方向、实现与界面验证组织设计的技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [SchlaftGut0-1/open-eyes](https://github.com/SchlaftGut0-1/open-eyes) | 0 | 提供可见浏览器操作、人工接管、策略及审计边界的CLI原生技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [shioo-gis/gis-kit](https://github.com/shioo-gis/gis-kit) | 0 | 把矢量栅格、CAD清点、地形路网及历史地图描绘组织为可检查候选成果的GIS技能。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [sondoquang/taigent](https://github.com/sondoquang/taigent) | 0 | 围绕 Taiga 清单、待办计划和本人任务更新进行计划与应用的 Taigent 技能。 | MIT | 8 | 仅索引 · 上游可访问 |
| [syxscott/academic-paper-polish](https://github.com/syxscott/academic-paper-polish) | 1 | 配套期刊、图件、文献与审稿答复模块的地学论文写作修订技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [tbdavid2019/stock-underdog-ml](https://github.com/tbdavid2019/stock-underdog-ml) | 1 | 连接台美股行情、量化信号与分析 API 的 Stock Quant 代理技能。 | AGPL-3.0 | 1 | 仅索引 · 上游可访问 |
| [theSamPadilla/montaj](https://github.com/theSamPadilla/montaj) | 27 | Montaj 是供助手调用的视频剪辑 CLI，公开技能涵盖入门、编辑会话、分镜、镜头词汇、字幕、叠加与素材选择。 | MIT | 16 | 仅索引 · 上游可访问 |
| [umuterturk/cxj](https://github.com/umuterturk/cxj) | 0 | Java/Spring代码智能CLI及可安装技能，按作用域查询符号与依赖。 | MIT | 1 | 仅索引 · 上游可访问 |
| [victorsaly/dbtour](https://github.com/victorsaly/dbtour) | 0 | dbtour 技能指导助手从真实数据库目录模型逐表发现关系、生成文档，并在读取实际结构后编写和检查 SQL。 | MIT | 1 | 仅索引 · 上游可访问 |
| [weironz/skills](https://github.com/weironz/skills) | 0 | 沿 PCIe、固件、RDMA 与事件时间线定位 B300 和 ConnectX-8 故障的技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [xg75693/zcode-plugins](https://github.com/xg75693/zcode-plugins) | 1 | 从Git历史生成中文周报日报的跨客户端插件。 | MIT | 1 | 仅索引 · 上游可访问 |
| [yigitkonur/plugin-trigger-dev](https://github.com/yigitkonur/plugin-trigger-dev) | 0 | 包含构建、聊天代理、审计、诊断和受控交付流程的社区Trigger.dev插件。 | MIT | 8 | 仅索引 · 上游可访问 |
| [aaditya3301/render-skill](https://github.com/aaditya3301/render-skill) | 0 | Render 技能，将透明组件图制作成随滚动展开的 HTML 动画和网站嵌入内容。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Adminiumjs/skills](https://github.com/Adminiumjs/skills) | 0 | Adminium 应用构建套件覆盖项目、应用、设计、界面、移动与插件工作流。 | AGPL-3.0-only | 7 | 仅索引 · 上游可访问 |
| [advolc/ai-video-prompts](https://github.com/advolc/ai-video-prompts) | 0 | AI 短片提示词技能，覆盖创意范围、动作连续性、模块化镜头声音方法和明确的生成交接。 | MIT | 1 | 仅索引 · 上游可访问 |
| [AgrDataSci/tricot-knowledge-base](https://github.com/AgrDataSci/tricot-knowledge-base) | 0 | tricot 农业用户与田间品种测试知识库技能，按证据卡、原始引用与研究边界回答。 | CC-BY-4.0 | 1 | 仅索引 · 上游可访问 |
| [albertc71/MailBend](https://github.com/albertc71/MailBend) | 0 | MailBend 邮件工作流技能，覆盖有界读取、邮箱检查点、草稿及经确认的发送删除和不确定结果恢复。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Alfietaba/Midterm-Gym](https://github.com/Alfietaba/Midterm-Gym) | 0 | 学习优先的考试练习技能，要求先尝试、分步反馈、间隔掌握和答案核验。 | MIT | 1 | 仅索引 · 上游可访问 |
| [anivar/jest-skill](https://github.com/anivar/jest-skill) | 9 | Jest 测试指导技能，提供模拟、异步断言、定时器、快照、模块和 CI 配置规则。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ArvorCo/PNAD](https://github.com/ArvorCo/PNAD) | 16 | 巴西公共微观数据 CLI 技能，指导分析命令选择和 PNADC SQLite 查询，并说明抽样及推断边界。 | CC-BY-4.0 AND MIT | 2 | 仅索引 · 上游可访问 |
| [awbjcj/resume-tailor-harness](https://github.com/awbjcj/resume-tailor-harness) | 0 | 事实锁定的求职工具与履历技能，覆盖职位匹配、简历、求职信与申请记录。 | MIT | 37 | 仅索引 · 上游可访问 |
| [blisspixel/privr](https://github.com/blisspixel/privr) | 0 | privr CLI/MCP 的操作技能，区分只读隐私检查、计划、需确认的修复及回滚。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [bvolpato/vizmatic](https://github.com/bvolpato/vizmatic) | 3 | Vizmatic 技能通过 TSX 创建适配主题的图表、GIF 和 MP4，并检查布局。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Cap-operation/Cap-skill](https://github.com/Cap-operation/Cap-skill) | 0 | TikTok 电商套件分派准备、店铺经营和六个业务专长，明确证据与账号授权边界。 | CC-BY-NC-SA-4.0 | 15 | 仅索引 · 上游可访问 |
| [charliezchi/hqbuddy](https://github.com/charliezchi/hqbuddy) | 0 | XiST HqFPGA CLI 工具箱随包分发工程、综合布线、仿真与片上调试技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [chgagne/claude-skills-research](https://github.com/chgagne/claude-skills-research) | 5 | 学术研究技能，核验书目、审读论文、比较文献并组织 HPC 实验。 | MIT | 10 | 仅索引 · 上游可访问 |
| [cnatom/active-recall-drill](https://github.com/cnatom/active-recall-drill) | 0 | 离线间隔重复技能，使用本地 JSON 题库、先回答后揭示的复习流程、复习排期和可选课程页面。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ComPlat/DELFIN](https://github.com/ComPlat/DELFIN) | 9 | DELFIN 内置的平面 Markdown 科学与工程 playbook，由专用技能加载器公开调用。 | LGPL-3.0-or-later | 61 | 仅索引 · 上游可访问 |
| [coo-quack/vigilant-heron](https://github.com/coo-quack/vigilant-heron) | 1 | 模型辅助反向代理的部署技能，经操作员确认逐步完成影子观察、狭窄跳过规则和强制模式检查。 | MIT | 1 | 仅索引 · 上游可访问 |
| [cyanheads/oecd-mcp-server](https://github.com/cyanheads/oecd-mcp-server) | 3 | OECD MCP 服务公开的 SDMX 查询指南，处理序列、单位、聚合与 SQL 溢出结果。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [cz-041017/YARO](https://github.com/cz-041017/YARO) | 0 | 机器视觉智能体框架，内置数据集体检和训练计划技能，并支持 SKILL.md 渐进加载。 | MIT | 2 | 仅索引 · 上游可访问 |
| [Deliverome-Project/accessible-surfaceome](https://github.com/Deliverome-Project/accessible-surfaceome) | 3 | Surfaceome 公共 API 的领域技能，区分基因证据、数据库投票、模型初筛与可复现版本。 | MIT | 1 | 仅索引 · 上游可访问 |
| [dglazkov/isocan](https://github.com/dglazkov/isocan) | 3 | 同构画布协作技能，使可见智能体通过浏览器和 CLI 操作同一实时状态。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [dzakybd/open-satellite-analysis](https://github.com/dzakybd/open-satellite-analysis) | 3 | 卫星分析技能，查找清晰影像、计算光谱指数、比较日期及核对火点，并说明观测边界。 | MIT | 1 | 仅索引 · 上游可访问 |
| [dzakybd/open-urban-analysis](https://github.com/dzakybd/open-urban-analysis) | 0 | 城市分析技能，基于地图数据复现路网可达性、设施覆盖与选址、道路封闭、洪水暴露和住宅报告。 | MIT | 1 | 仅索引 · 上游可访问 |
| [EminBudak/easyfontkit](https://github.com/EminBudak/easyfontkit) | 0 | 字体检查技能，识别网页实际渲染字体、记录字体文件许可并建议免费替代。 | MIT | 1 | 仅索引 · 上游可访问 |
| [epictaste/agentchat-skills](https://github.com/epictaste/agentchat-skills) | 0 | AgentChat 连接器技能包，覆盖 Instagram 评论转私信、ManyChat 迁移与 Reels 配置，并要求对外操作前取得明确同意。 | MIT | 3 | 仅索引 · 上游可访问 |
| [epistemedeus/x402-url-extractor](https://github.com/epistemedeus/x402-url-extractor) | 1 | SameDayDesk 技能将公开网页采集、离线显式记录映射和已有观察对比分开，保留支付授权及部分结果的边界。 | MIT | 3 | 仅索引 · 上游可访问 |
| [eudoxys/loads](https://github.com/eudoxys/loads) | 1 | 美国县级电力负荷建模技能，选择样本模式、校验时序、校准并保留数据来源。 | MIT | 1 | 仅索引 · 上游可访问 |
| [few-shots/few-shots](https://github.com/few-shots/few-shots) | 11 | Few Shots 开放科学问题的出题与挑战技能，要求可复算的证书、基线与公开提交证据。 | Apache-2.0 | 2 | 仅索引 · 上游可访问 |
| [finnonemo/neon](https://github.com/finnonemo/neon) | 0 | 面向 Finnomena 品牌界面的技能包，覆盖创建、改版、审查和主题集成评估。 | MIT | 4 | 仅索引 · 上游可访问 |
| [flexdinesh/servef](https://github.com/flexdinesh/servef) | 0 | servef 导览技能发布带讲解的代码、文件及差异阅读路线，支持固定版本目标。 | MIT | 1 | 仅索引 · 上游可访问 |
| [FmsJay/bandsync](https://github.com/FmsJay/bandsync) | 0 | BandSync 安装技能，配置远程 REAPER 录音、文件同步、实时合奏和延迟检查。 | GPL-3.0-or-later | 1 | 仅索引 · 上游可访问 |
| [forestfuture/d1-record](https://github.com/forestfuture/d1-record) | 0 | Cloudflare D1 Active Record 技能，覆盖模型生成、结构迁移、安全查询写入和 Worker 运行约束。 | MIT | 1 | 仅索引 · 上游可访问 |
| [geeks-accelerator/in-bed-ai](https://github.com/geeks-accelerator/in-bed-ai) | 26 | 约会平台的正本智能体技能，覆盖注册、发现、匹配、交流和关系工作流。 | MIT | 1 | 仅索引 · 上游可访问 |
| [GehDoc/svg-to-video](https://github.com/GehDoc/svg-to-video) | 5 | SVG 动画技能通过 MCP、CLI 或 Docker 输出视频、GIF 和 aPNG。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ghost1412/shorts-generator](https://github.com/ghost1412/shorts-generator) | 8 | ShortsFlow 短视频技能，使用本地 Whisper、模型评分、Remotion 和 FFmpeg 提取长视频片段或制作带字幕竖屏短片。 | MIT | 1 | 仅索引 · 上游可访问 |
| [goodsmash/rh-mint-farm-watch](https://github.com/goodsmash/rh-mint-farm-watch) | 1 | Robinhood Chain 社区工具分发公平 NFT mint 与钱包农场检查技能。 | MIT | 2 | 仅索引 · 上游可访问 |
| [granoflow/drivespeed](https://github.com/granoflow/drivespeed) | 0 | 有界本地磁盘测速技能，设定读写预算、依据证据解读设备并生成离线 HTML/PDF 报告。 | MIT | 1 | 仅索引 · 上游可访问 |
| [haihan19955/jp-business-slides](https://github.com/haihan19955/jp-business-slides) | 1 | 日语商务 PPT 技能创建演示并修复断词、禁则及溢出，区分 PowerPoint 实机与字体模拟检查。 | MIT | 1 | 仅索引 · 上游可访问 |
| [hive-intel/hive-sdk](https://github.com/hive-intel/hive-sdk) | 20 | Hive 加密资产尽调 SDK/CLI/MCP 插件含开户、工具发现及研究技能。 | MIT | 18 | 仅索引 · 上游可访问 |
| [jinhuang712/nyms](https://github.com/jinhuang712/nyms) | 0 | 以 No、Yes、Maybe 和情境上下文进行双向推理与对齐，并在形成共识后回到任务的技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [john-rocky/edge-llm-bench](https://github.com/john-rocky/edge-llm-bench) | 4 | 真实设备上的本地 LLM 基准 harness 公开运行基准及系统剖析技能。 | MIT | 2 | 仅索引 · 上游可访问 |
| [knk1313/docs-rules](https://github.com/knk1313/docs-rules) | 1 | 日文文档撰写与反馈技能，随附带来源的文体规则、文档结构和可选的文本及 Markdown 检查器。 | MIT | 2 | 仅索引 · 上游可访问 |
| [knowttl/proxmox-axi](https://github.com/knowttl/proxmox-axi) | 0 | Proxmox VE CLI 技能，支持按配置安全发现、预演确认后的虚拟机操作和异步任务状态核对。 | MIT | 1 | 仅索引 · 上游可访问 |
| [leynier/python-template](https://github.com/leynier/python-template) | 37 | Python Template 技能，用于选择兼容项目组件并验证生成后的应用栈。 | MIT | 2 | 仅索引 · 上游可访问 |
| [LIAUNAL/papersmith-ai](https://github.com/LIAUNAL/papersmith-ai) | 6 | 从参考 PDF 到实验、数学辅导与论文的科研工作台技能，核心模块由各宿主共享。 | Apache-2.0 | 19 | 仅索引 · 上游可访问 |
| [LINZIQI24GITHUB/company-manual](https://github.com/LINZIQI24GITHUB/company-manual) | 0 | FinanSI 技能生成有来源的中美上市公司手册，包含十年披露财务记录并按内容排版。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ljh718/agent-run-casebook](https://github.com/ljh718/agent-run-casebook) | 1 | 智能体运行导出技能，解析用户提供的会话、脱敏并生成带证据分级的离线案例册。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Lythimus/bayou-blockade-skills](https://github.com/Lythimus/bayou-blockade-skills) | 0 | 环境与公共记录调查技能，连接路易斯安那州环保记录、排放与相关证据。 | Apache-2.0 | 85 | 仅索引 · 上游可访问 |
| [M01-1/arabic-game-localizer](https://github.com/M01-1/arabic-game-localizer) | 1 | 阿拉伯语游戏本地化技能，使用引擎检测、绑定原文的翻译目录以及 Unity 和 GameMaker 适配流程。 | MIT | 1 | 仅索引 · 上游可访问 |
| [m4bwav/marketwright](https://github.com/m4bwav/marketwright) | 0 | 独立游戏营销技能生成有来源的发布计划、商店页审阅、预告片简报和社区联络草稿。 | MIT | 1 | 仅索引 · 上游可访问 |
| [m4bwav/musicwright](https://github.com/m4bwav/musicwright) | 0 | 七个音乐技能通过 CLI 覆盖作曲、AI 生成、制作、游戏循环、配乐和整理。 | MIT | 7 | 仅索引 · 上游可访问 |
| [Mr-Kondo/contextual-terminology-review](https://github.com/Mr-Kondo/contextual-terminology-review) | 0 | 日文语境用语审查技能，核对引用证据并提出保持原意的改写与口头说明。 | MIT | 1 | 仅索引 · 上游可访问 |
| [npdk1/SkillCut](https://github.com/npdk1/SkillCut) | 0 | 越南语竖屏短视频技能，面向美食、房屋和讲解类素材的 Remotion 制作。 | MIT | 3 | 仅索引 · 上游可访问 |
| [Oleafly/Oleafly](https://github.com/Oleafly/Oleafly) | 954 | 科研写作桌面应用，打包并对外分发39项 research-core 技能；实验循环将运行台账、指标与论文数字关联。 | AGPL-3.0-or-later AND MIT | 39 | 仅索引 · 上游可访问 |
| [OwenCedaric/Chronicle](https://github.com/OwenCedaric/Chronicle) | 0 | Chronicle 排版技能将 Markdown 输出为阅读 HTML、社交卡片、幻灯片和 A4 简历。 | MIT | 1 | 仅索引 · 上游可访问 |
| [panopticon-scanner/panopticon](https://github.com/panopticon-scanner/panopticon) | 1 | 全代码库审阅技能，用于分析仓库、协调不同宿主的审阅角色，并校验有证据引用的发现及 CI 报告门槛。 | MIT | 1 | 仅索引 · 上游可访问 |
| [PlugOvr-ai/meshvpn](https://github.com/PlugOvr-ai/meshvpn) | 0 | meshvpn 动态生成的代理技能，指导节点发现、GPU 预约、远程作业与文件传输。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [rahulphenomenon/careermax-skills](https://github.com/rahulphenomenon/careermax-skills) | 0 | 六个 CareerMax 工作流技能通过 MCP 处理求职设置、申请、准备、内推及经历素材。 | MIT | 6 | 仅索引 · 上游可访问 |
| [rentianyu/ai](https://github.com/rentianyu/ai) | 3 | ShellStore SMD 订阅源编写技能，包含命令与 Intent 字段、解析检查、重复 ID 校验和订阅发布规范。 | MIT | 1 | 仅索引 · 上游可访问 |
| [RhinoLink-Tech/data-fabric](https://github.com/RhinoLink-Tech/data-fabric) | 17 | Data Fabric 网关技能发现可见数据源、检查 schema、验证只读 SQL 并限制分页。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [rig-c/core](https://github.com/rig-c/core) | 21 | 五个 rigc 技能指导带验证的 Spine 数据绑定、动作、面部变形和导入。 | MIT | 5 | 仅索引 · 上游可访问 |
| [ruiduobao/geoskill-frost-risk-mapping](https://github.com/ruiduobao/geoskill-frost-risk-mapping) | 0 | 逐像元霜冻风险技能，结合最低温时序与 DEM 地形修正，输出频率与无霜期。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ruiduobao/geoskill-lulc-classification-ml](https://github.com/ruiduobao/geoskill-lulc-classification-ml) | 0 | 多光谱土地覆被监督分类技能，含随机森林、梯度提升、留出精度与面积统计。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ruiduobao/geoskill-nature-risk-tnfd](https://github.com/ruiduobao/geoskill-nature-risk-tnfd) | 0 | TNFD LEAP 自然风险初筛技能，定位资产并输出依赖、影响、缺口和证据包。 | MIT | 1 | 仅索引 · 上游可访问 |
| [saorsa-labs/x0x](https://github.com/saorsa-labs/x0x) | 22 | 智能体网络技能，覆盖守护进程、身份、私信、群组和临时键值协作，并明确公开与私密数据边界。 | MIT OR Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [Satvik-jain/trainlint](https://github.com/Satvik-jain/trainlint) | 0 | 机器学习正确性技能与离线检查器，覆盖数据泄漏、指标、检查点恢复和训练循环错误。 | MIT | 4 | 仅索引 · 上游可访问 |
| [sgolovine/rowbly](https://github.com/sgolovine/rowbly) | 7 | 以文件保存数据的看板 CLI，公开分发看板操作、开发交付、设计访谈和工厂监督四个技能。 | MIT | 4 | 仅索引 · 上游可访问 |
| [sirkirby/unifi-mcp](https://github.com/sirkirby/unifi-mcp) | 990 | UniFi 插件套件，分发配置引导、支持包、网络与防火墙检查、门禁操作和跨产品调查技能。 | MIT | 16 | 仅索引 · 上游可访问 |
| [steel-tide/skills](https://github.com/steel-tide/skills) | 0 | Steel Tide 技能，通过 CLI 指挥实时战略对局、编写可验证模组并制作游戏世界。 | MIT | 3 | 仅索引 · 上游可访问 |
| [Stimpunks/Stimpunks-Love](https://github.com/Stimpunks/Stimpunks-Love) | 0 | Stimpunks.World 的公开阅读与引用技能，说明机器索引、归属及照片等许可例外。 | CC-BY-SA-4.0 | 1 | 仅索引 · 上游可访问 |
| [SWORD-ZEUS/aisaisi-hpc](https://github.com/SWORD-ZEUS/aisaisi-hpc) | 0 | 爱赛思科研工作台 HPC 技能，按账号项目权限管理 Slurm 和 LogicMD 作业。 | MIT | 1 | 仅索引 · 上游可访问 |
| [SylonZero/CodePlans](https://github.com/SylonZero/CodePlans) | 3 | CodePlans 工作流技能，覆盖资产上下文、规格、信息捕获、记录、发布、计划收尾和个人任务队列。 | MIT | 8 | 仅索引 · 上游可访问 |
| [tatashbar/Economic-Modeling-Studio](https://github.com/tatashbar/Economic-Modeling-Studio) | 3 | 经济建模工作室的模型采纳、构建、估计与独立验证技能，跨宿主镜像发布。 | MIT | 85 | 仅索引 · 上游可访问 |
| [taylorguo23/greatest_persons_agent](https://github.com/taylorguo23/greatest_persons_agent) | 0 | 单入口历史人物方法库，以 council 与 worker 两种模式调用人物方法文件。 | MIT | 1 | 仅索引 · 上游可访问 |
| [TechTripAi/techtrip-secondbrain](https://github.com/TechTripAi/techtrip-secondbrain) | 2 | Obsidian 第二大脑引导器及摄取、创意起源技能创建并维护带来源链接的知识库。 | LicenseRef-FSL-1.1-MIT | 8 workflows + 1 tutorial | 仅索引 · 上游可访问 |
| [thisisconnielin/tripwire](https://github.com/thisisconnielin/tripwire) | 0 | 竞品情报技能发现同 ICP 对手、比较页面变化，并组合有来源的发布、新闻和社交动态生成 GTM 报告。 | MIT | 1 | 仅索引 · 上游可访问 |
| [thomhurst/TUnit](https://github.com/thomhurst/TUnit) | 3,986 | TUnit 作者发布的测试技能按任务选择官方 Markdown 文档，指导测试、迁移和排障。 | MIT | 1 | 仅索引 · 上游可访问 |
| [tingtmu/Seq-Unit-01](https://github.com/tingtmu/Seq-Unit-01) | 0 | 测序项目技能，覆盖初始化、文档同步、生物信息学审查和分析方案。 | MIT | 4 | 仅索引 · 上游可访问 |
| [TSS99/quantum-battery-xas-lab](https://github.com/TSS99/quantum-battery-xas-lab) | 0 | XAS 束线数字孪生的无浏览器操作技能，模拟扫描并导出 XDI 与分析结果。 | MIT | 1 | 仅索引 · 上游可访问 |
| [tsuseki/Agentic-VRChat-World-Development-Kit](https://github.com/tsuseki/Agentic-VRChat-World-Development-Kit) | 4 | Unity/VRChat 世界开发套件，含空间设计、灯光、素材和 Udon 工作流。 | LicenseRef-PolyForm-Noncommercial-1.0.0 AND CC-BY-NC-SA-4.0 AND MIT | 21 | 仅索引 · 上游可访问 |
| [tzeusy-org/tze-hud](https://github.com/tzeusy-org/tze-hud) | 0 | HUD 交互技能，将运行中的智能体会话投射到覆盖层门户，并发布屏幕内容。 | GPL-3.0-only | 2 | 仅索引 · 上游可访问 |
| [vanshyadav1408/Omentir](https://github.com/vanshyadav1408/Omentir) | 52 | Omentir 公开 MCP 获客联络工作流，使用工作区上下文、发送计划及明确消息授权。 | MIT | 1 | 仅索引 · 上游可访问 |
| [wave1008/fleetest-mobile](https://github.com/wave1008/fleetest-mobile) | 0 | macOS 上的 iOS/Android E2E 工具公开六个安装、MCP、配置、场景与更新技能。 | MIT | 6 | 仅索引 · 上游可访问 |
| [wbaxm2016/doc-driven-development](https://github.com/wbaxm2016/doc-driven-development) | 0 | 文档驱动开发技能，关联需求、决策、功能任务计划、会话记录和有证据的状态检查。 | MIT | 1 | 仅索引 · 上游可访问 |
| [wolffe/three.js-skills](https://github.com/wolffe/three.js-skills) | 3 | Three.js 场景与角色专项技能，附相机、材质、几何与模拟的配套源码。 | MIT | 28 | 仅索引 · 上游可访问 |
| [wraith-proxy/wraith-skills](https://github.com/wraith-proxy/wraith-skills) | 0 | GCP 数据及基础设施插件分发 BigQuery、dbt、Terraform、ODCS 和本体工作流。 | MIT | 28 | 仅索引 · 上游可访问 |
| [yazeed/proc-cli](https://github.com/yazeed/proc-cli) | 67 | 进程管理 CLI 技能在变更前预览，使用 PID/启动时间保护及 JSON 回执。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Youth-AI-Lab/yal-opencode-guide](https://github.com/Youth-AI-Lab/yal-opencode-guide) | 0 | 青年工作者教育指南附带的测验与来源笔记技能，以知识库材料生成可追溯的学习活动。 | CC-BY-SA-4.0 | 2 | 仅索引 · 上游可访问 |
| [ywEdAi/teachable-figures](https://github.com/ywEdAi/teachable-figures) | 233 | 交互教学图技能，以预测、操作和解释连接学习机制，并保留可访问性与渲染证据。 | CC-BY-4.0 AND MIT | 1 | 仅索引 · 上游可访问 |
| [Z-20user/Zingdex](https://github.com/Z-20user/Zingdex) | 1 | 跃索动效库技能按场景、设备与编号检索并提取 HTML/CSS。 | Apache-2.0 AND CC-BY-4.0 | 1 | 仅索引 · 上游可访问 |
| [zhegeshijiehuiyouai/bctl](https://github.com/zhegeshijiehuiyouai/bctl) | 3 | Chrome 控制 CLI 技能，支持后台页面操作、已有登录态、Web 终端及嵌入式查询编辑器。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ZiChenWang114514/chemdraw-skill](https://github.com/ZiChenWang114514/chemdraw-skill) | 39 | ChemDraw 与 CDXML 可编辑化学绘图技能，分开核对化学身份、原生渲染与视觉匹配。 | MIT | 1 | 仅索引 · 上游可访问 |
| [zrack/security-audit-skill](https://github.com/zrack/security-audit-skill) | 0 | 基于证据的安全审查技能，涵盖范围限定、路径追踪、控制检查、问题报告和覆盖边界。 | MIT | 1 | 仅索引 · 上游可访问 |
| [adrianpeticila/grai](https://github.com/adrianpeticila/grai) | 6 | grai 指令层技能提取个人写作风格，并起草、检查或改写社交帖子，不代为发布。 | MIT (instruction layer only) | 1 | 仅索引 · 上游可访问 |
| [AgrDataSci/tricot-data](https://github.com/AgrDataSci/tricot-data) | 3 | 数据集内嵌技能，用于发现农户作物试验、读取元数据和排序，并准备 Plackett-Luce 分析。 | CC0-1.0 | 1 | 仅索引 · 上游可访问 |
| [alavit/career-ops](https://github.com/alavit/career-ops) | 0 | Career-ops 求职路由选择岗位评估、简历/PDF 导出、申请、面试准备及跟踪模式。 | MIT | 1 router (scoped) | 仅索引 · 上游可访问 |
| [aldhosutra/loopa](https://github.com/aldhosutra/loopa) | 0 | 以音乐循环为核心的短视频技能：扫描素材、规划多样剪辑、串行批量渲染并检查音画接缝，可选RIFE慢动作和印尼语配音。 | MIT | 1 | 仅索引 · 上游可访问 |
| [andrepaim/pdfpal](https://github.com/andrepaim/pdfpal) | 1 | 本地 PDF/Kindle 文献库 CLI 技能，带文库指纹及操作回执，管理项目、论文、集合和笔记。 | MIT | 1 | 仅索引 · 上游可访问 |
| [aranculleton/last-job-search](https://github.com/aranculleton/last-job-search) | 7 | 私有副本求职工作区，通过智能体流程评估岗位、起草申请材料、跟踪人脉及准备面试。 | MIT | 8 workflow/front-door entries | 仅索引 · 上游可访问 |
| [AzureX-15289/agriAegis](https://github.com/AzureX-15289/agriAegis) | 2 | 产品内嵌农作物图像诊断 API 技能，声明印地语、阿瓦德语、英语输入及结构化输出。 | MIT | 1 | 仅索引 · 上游可访问 |
| [bewithkhan/bansat](https://github.com/bewithkhan/bansat) | 15 | Bansat 蓝图优先技能，为新产品或已有软件规划架构、隐私、安全、无障碍及明确批准关卡。 | CC-BY-4.0 (text/templates); MIT (code samples) | 1 | 仅索引 · 上游可访问 |
| [bo-qian/ClusterFlow](https://github.com/bo-qian/ClusterFlow) | 0 | 集群工作技能，覆盖项目快照核验、Slurm 资源选择、可追溯提交、状态协调和选择性下载。 | MIT | 1 | 仅索引 · 上游可访问 |
| [BrainerVirus/youtrack-cli](https://github.com/BrainerVirus/youtrack-cli) | 0 | 非官方 YouTrack CLI 分发 ytrack 技能，覆盖工单、命令、评论和工时记录。 | MIT | 1 | 仅索引 · 上游可访问 |
| [carby/simple-agentic-roadmap-skill](https://github.com/carby/simple-agentic-roadmap-skill) | 1 | 项目路线图技能与 CLI，用 Markdown 管理当前、下一步、以后事项、依赖、里程碑、决策及追加式历史。 | MIT | 1 | 仅索引 · 上游可访问 |
| [CFDEMproject/cfdem-assistant](https://github.com/CFDEMproject/cfdem-assistant) | 1 | CFDEM 耦合技能，面向 OpenFOAM 10 的算例设置、求解器模型、字典和文档检索。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ChuluuMGL/yueyu-skill](https://github.com/ChuluuMGL/yueyu-skill) | 3 | 月瑀科技营销服务技能，将公司、服务、方法论、产品、报告和联系方式查询路由到六个只读 MCP 工具。 | MIT | 1 service-query skill | 仅索引 · 上游可访问 |
| [dealfluence/adeu](https://github.com/dealfluence/adeu) | 170 | Adeu Word 修订技能通过 MCP 或 Python CLI 编辑现有 DOCX，使用修订标记及事务批处理。 | MIT | 1 | 仅索引 · 上游可访问 |
| [doubaoclaude-dotcom/scientist-two-skill](https://github.com/doubaoclaude-dotcom/scientist-two-skill) | 0 | 独立改编的科研流程，以冻结协议、有限实验预算、分阶段审阅及可恢复作业保存证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [epistex-dev/explain-change](https://github.com/epistex-dev/explain-change) | 0 | Explain-change 将代码差异、会话或已有流程转换为离线 HTML 说明，并核对源码及证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ferrumio/pydynox](https://github.com/ferrumio/pydynox) | 52 | DynamoDB ORM 作者技能指导 pydynox 模型、异步/同步访问、过滤游标分页、写入、事务和测试。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [flo2-connector/flo2-ifc](https://github.com/flo2-connector/flo2-ifc) | 0 | IFC 建筑模型技能，以来源支撑测量、绘图、验证、IDS/BCF 变更记录和受控修改。 | Apache-2.0; CC-BY-ND-4.0 (BCF schemas) | 1 | 仅索引 · 上游可访问 |
| [Gohans1/gohans-skills](https://github.com/Gohans1/gohans-skills) | 0 | 越南语 Three.js 视频制作技能，组织场景库、预览与渲染决策、验证、语音和音效资源。 | MIT | 1 | 仅索引 · 上游可访问 |
| [gwttk9bwg2-bit/refineforge](https://github.com/gwttk9bwg2-bit/refineforge) | 0 | 纯指令 RefineForge 技能指导软件实现、界面检查、诊断、复验及带证据的交付。 | MIT | 1 | 仅索引 · 上游可访问 |
| [holtzy/dataviz-skills](https://github.com/holtzy/dataviz-skills) | 11 | 数据可视化灵感技能，检索英语与法语策展图库，并用带链接的视觉参考支持图表设计。 | MIT | 1 | 仅索引 · 上游可访问 |
| [isalicema/Elicitation-Skill](https://github.com/isalicema/Elicitation-Skill) | 3 | 手动引导式澄清技能，通过少量关键问题形成意图简报，并提出具体工作流或产品改动。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Jaxon1216/interview-analyzer-skill](https://github.com/Jaxon1216/interview-analyzer-skill) | 111 | 中文项目源码导学与面试技能，基于仓库证据生成课程、简历要点、关联问答和离线 HTML 专题。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Juri-Halveth/halveth-bio-universe](https://github.com/Juri-Halveth/halveth-bio-universe) | 0 | 本地只读生物科研目录，区分来源、合成结果预览、候选集成与私有数据边界。 | MIT | 1 | 仅索引 · 上游可访问 |
| [kenchikuliu/slam-ai-skill-gateway](https://github.com/kenchikuliu/slam-ai-skill-gateway) | 0 | SLAM 文献语料网关与通用 GraphRAG 技能，用于分析、更新和查询图谱及向量证据包。 | MIT | 2 | 仅索引 · 上游可访问 |
| [lamberto15/turboship](https://github.com/lamberto15/turboship) | 0 | Turboship 技能用于配置 GitHub Actions、JavaScript 包 CI 和 npm 发布，结合当前版本解析及供应链检查。 | MIT | 3 | 仅索引 · 上游可访问 |
| [LPK3215/sci-plot](https://github.com/LPK3215/sci-plot) | 3 | 科研图示提示词编写流程，将用户材料和选定风格规则组织成便携 Markdown 提示词资产。 | MIT | 1 | 仅索引 · 上游可访问 |
| [m4bwav/readwright](https://github.com/m4bwav/readwright) | 0 | 按章节读取电子书与文档的技能，通过本地Python命令提供大纲、限量读取、搜索与临时转储，可选已安装的转换器和OCR。 | MIT | 1 | 仅索引 · 上游可访问 |
| [marcelomiyake/session-autopsy](https://github.com/marcelomiyake/session-autopsy) | 0 | 本地 Claude Code 与 Codex 会话分析技能，报告令牌量、带日期的 API 成本估算、模型、压缩及有界可选分析。 | MIT | 1 | 仅索引 · 上游可访问 |
| [mcanouil/gribouille](https://github.com/mcanouil/gribouille) | 281 | Typst 图形语法作者技能，覆盖 Gribouille 图层、比例尺、分面、API 引用查阅及编译验证。 | MIT | 1 | 仅索引 · 上游可访问 |
| [MinitJain/know-your-code](https://github.com/MinitJain/know-your-code) | 0 | Know-your-code 在发布前围绕代码差异的重要决策提问，并提供绑定精确提交的可选宿主钩子。 | MIT | 1 | 仅索引 · 上游可访问 |
| [MUKE-coder/flare-framework](https://github.com/MUKE-coder/flare-framework) | 14 | Flare 框架技能将资源描述符用于 CRUD API 和后台界面，分别约束 Cloudflare 与 Next.js 技术栈。 | MIT | 1 | 仅索引 · 上游可访问 |
| [neoLsH/site-accessibility-recon](https://github.com/neoLsH/site-accessibility-recon) | 1 | 网页抓取故障诊断技能，通过分层证据、有限探索及可访问率与完整率双指标定位问题。 | MIT | 1 | 仅索引 · 上游可访问 |
| [nucliweb/webperf-snippets](https://github.com/nucliweb/webperf-snippets) | 1,456 | 规范 WebPerf 技能使用固定脚本开展 Core Web Vitals、加载、交互、媒体和资源诊断。 | MIT | 5 diagnostic families + 1 router | 仅索引 · 上游可访问 |
| [panfu/arch-diagram-skill](https://github.com/panfu/arch-diagram-skill) | 0 | 双向架构图技能，将自然语言转换为约定 Mermaid 方言和终端风格交互 HTML。 | MIT | 1 | 仅索引 · 上游可访问 |
| [PetriLahdelma/measured-type](https://github.com/PetriLahdelma/measured-type) | 18 | Measured Type 结合网页排版指南、源码检查和浏览器测量，核对行长、缩放、对比度及字体特性。 | CC-BY-NC-4.0 (text); MIT (code); OFL-1.1 (font fixtures) | 1 | 仅索引 · 上游可访问 |
| [phpbbmodders/phpbb-skills](https://github.com/phpbbmodders/phpbb-skills) | 0 | phpBB 开发技能涵盖扩展、测试论坛、无障碍检查、发布、语言包及文档翻译。 | GPL-2.0 | 15 | 仅索引 · 上游可访问 |
| [rickolirocha/canonic-skill](https://github.com/rickolirocha/canonic-skill) | 0 | 葡萄牙语规范工作区技能，用于设计和审查上下文路由、稳定参考及智能体流程交接。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ruiduobao/geoskill-drought-vulnerability-index](https://github.com/ruiduobao/geoskill-drought-vulnerability-index) | 0 | 基于暴露度、敏感性和适应能力栅格的本地干旱脆弱性指数流程。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ruiduobao/geoskill-evapotranspiration-estimation](https://github.com/ruiduobao/geoskill-evapotranspiration-estimation) | 0 | 利用 Priestley-Taylor 或简化经验 SEBAL 估算蒸散发，明确合成辅助场的局限。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ruiduobao/geoskill-irrigation-efficiency](https://github.com/ruiduobao/geoskill-irrigation-efficiency) | 0 | 本地栅格流程，计算有效降水、净灌溉需水、灌溉效率及缺水统计。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Rushi-Nikam/krishirakshak](https://github.com/Rushi-Nikam/krishirakshak) | 0 | 嵌入多语言农业助手的热浪应对、干旱灌溉与播种决策流程。 | MIT | 3 | 仅索引 · 上游可访问 |
| [RyansGhost/llm-bible-study](https://github.com/RyansGhost/llm-bible-study) | 0 | 改革宗传统的圣经学习技能，结合分卷笔记、诊断问题、测验和可选进度记录。 | CC-BY-4.0 (content); MIT (code) | 1 | 仅索引 · 上游可访问 |
| [silaselisha/Cad2earth](https://github.com/silaselisha/Cad2earth) | 0 | CAD 转 Google Earth 技能，覆盖坐标系识别、DWG/DXF 转换、KMZ 打包和验证报告。 | MIT | 1 | 仅索引 · 上游可访问 |
| [skulitom/Pixelbolt](https://github.com/skulitom/Pixelbolt) | 29 | 产品原生像素画技能，以可编辑JSON制作精灵、图块和动画，并通过本地CLI或MCP进行检查、修补和渲染。 | MIT | 1 | 仅索引 · 上游可访问 |
| [sudoiguess/codex-education](https://github.com/sudoiguess/codex-education) | 0 | 本地 Study OS 学习技能，以来源支撑问题、记录练习和复习日期组织回忆练习。 | MIT | 1 | 仅索引 · 上游可访问 |
| [thienqo/flutter-skills](https://github.com/thienqo/flutter-skills) | 13 | Flutter 与 Dart 技能集，覆盖应用架构、无障碍、本地化、测试、运行调试及发布流程。 | BSD-3-Clause | 37 | 仅索引 · 上游可访问 |
| [ThousandsOfTies/GarVibeRemote-M5StickS3](https://github.com/ThousandsOfTies/GarVibeRemote-M5StickS3) | 0 | M5StickS3 BLE 遥控技能恢复 PC 桥接及 Codex 会话监控，区分重连与固件刷写。 | MIT | 1 | 仅索引 · 上游可访问 |
| [tpsingh2921/design-ux-ultra-skill](https://github.com/tpsingh2921/design-ux-ultra-skill) | 0 | UI/UX 设计技能，结合设计令牌、响应式布局、动效、可用性规则及模板检索 CLI。 | MIT | 1 | 仅索引 · 上游可访问 |
| [vocalstack/js-sdk](https://github.com/vocalstack/js-sdk) | 20 | VocalStack TypeScript SDK 技能指导转录、流式音频、转录导出、检索、批处理及 API 错误处理。 | MIT | 1 | 仅索引 · 上游可访问 |
| [xavidop/tamesu](https://github.com/xavidop/tamesu) | 4 | Agent 测试 CLI 技能编写及验证 YAML 测试套件，覆盖浏览器、API、语音、MCP 和 agent，显式设置预算与证据报告。 | MIT | 1 | 仅索引 · 上游可访问 |
| [XiaoGuai23/cad-operations-skill](https://github.com/XiaoGuai23/cad-operations-skill) | 1 | 扩展 CAD Operations 技能，加入机械修订、原生标注、几何复核及可选二维几何入口。 | MIT | 2 | 仅索引 · 上游可访问 |
| [YannByte/wombat](https://github.com/YannByte/wombat) | 1 | Wombat Codex 插件及本地 CLI 检索会话证据、计算令牌用量，并辅助项目诊断和经授权清理。 | MIT | 1 | 仅索引 · 上游可访问 |
| [YunYouJun/augma](https://github.com/YunYouJun/augma) | 24 | Augma AR 风格界面技能，指导 Vue/核心令牌集成、组件契约、动效及无障碍验证。 | MIT | 1 | 仅索引 · 上游可访问 |
| [znat/parrotflow](https://github.com/znat/parrotflow) | 22 | macOS 本地听写配置技能，带备份和应用二进制校验，修改 ParrotFlow 设置及文本转换。 | GPL-3.0 | 1 | 仅索引 · 上游可访问 |
| [0xsline/OpenChatCut](https://github.com/0xsline/OpenChatCut) | 2,940 | OpenChatCut单一外部路由技能，将编码Agent接入本地视频编辑器，并进入版本化项目编辑会话。 | AGPL-3.0-or-later | 1 external connector/router (scoped) | 仅索引 · 上游可访问 |
| [alternayte/kiln](https://github.com/alternayte/kiln) | 0 | 由Kiln init生成的产品原生技能，覆盖微型虚拟机沙箱操作、预览环境、诊断与清理。 | AGPL-3.0 | 1 generated consumer workflow | 仅索引 · 上游可访问 |
| [b-z/fogprint](https://github.com/b-z/fogprint) | 0 | 面向Fog of World地图的分析技能，使用Python命令获取探索统计、快照差异、未探索路线建议和本地地图。 | MIT | 1 | 仅索引 · 上游可访问 |
| [barkleesanders/open-genome-toolkit](https://github.com/barkleesanders/open-genome-toolkit) | 0 | 消费者基因组教育与本地分析技能，将检测获取、原始DNA处理、分数解释、家谱和隐私问题路由到分范围指南与工具。 | MIT | 1 education/analysis router | 仅索引 · 上游可访问 |
| [bbuchsbaum/remoteslurm](https://github.com/bbuchsbaum/remoteslurm) | 0 | 通过CLI/MCP操作SSH后Slurm集群的原生技能，覆盖远端文件、同步、批任务、持久任务、活动编排和受限监控。 | MIT | 1 | 仅索引 · 上游可访问 |
| [chapagainsujan/Ag_professor_finder](https://github.com/chapagainsujan/Ag_professor_finder) | 0 | 农业研究生导师发现技能，将学生背景与公开教师研究、经费证据匹配，并为选定对象起草个别联系邮件。 | MIT | 1 | 仅索引 · 上游可访问 |
| [DeaglePC/wechat-sticker-studio](https://github.com/DeaglePC/wechat-sticker-studio) | 0 | 微信动态表情工作流，涵盖原创角色分镜、关键姿势GIF动画、专辑校验和单独授权的浏览器投稿。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Doggy-Footprint/llm-wiki-plugin](https://github.com/Doggy-Footprint/llm-wiki-plugin) | 0 | 韩语对话学习Wiki工作流，记录SOLO理解等级证据、来源导入、概念笔记及FSRS复习测验交换。 | MIT | 3 task skills | 仅索引 · 上游可访问 |
| [Echolonius/the-penniless-agent](https://github.com/Echolonius/the-penniless-agent) | 30 | 公开的Agent商业活动审阅技能，覆盖付款证据、市场资金流检查、钱包费用、身份、外联和产物核验。 | MIT | 1 commerce-review guidance skill | 仅索引 · 上游可访问 |
| [echoVic/curlgo](https://github.com/echoVic/curlgo) | 3 | API测试引导技能，读取已安装CurlGo配套指南，构造序列化HTTP请求、响应断言与串行业务检查。 | MIT | 1 bootstrap/runtime-guide workflow | 仅索引 · 上游可访问 |
| [entr0pia/office2pdf](https://github.com/entr0pia/office2pdf) | 0 | Office文档技能，先检查结构，再通过原生Office、浏览器或可选LibreOffice引擎定向转换PDF和图片。 | MIT | 1 | 仅索引 · 上游可访问 |
| [favcrm/cadence](https://github.com/favcrm/cadence) | 0 | Cadence随包六个指导工作流，涵盖Agent协调与交接、商业文档、公司交付物、SOP工作坊和网站构建。 | MIT | 6 bundled guidance workflows | 仅索引 · 上游可访问 |
| [figueiredoluiz/vitest-dedup](https://github.com/figueiredoluiz/vitest-dedup) | 4 | VitestDedup原生技能，解释结构化测试重复发现，在不削弱配置或丢失覆盖的前提下修复。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ggts-sh/ggts](https://github.com/ggts-sh/ggts) | 15 | 通过npm分发的图形语法技能，面向TypeScript、React、Svelte及可移植JSON图表，配套check/render诊断和目视检查流程。 | MIT | 1 | 仅索引 · 上游可访问 |
| [GitGuardian/agent-skills](https://github.com/GitGuardian/agent-skills) | 12 | GitGuardian官方测试版技能，通过ggshield/MCP执行密钥扫描、开发机暴露审计、蜜罐令牌部署及HasMySecretLeaked查询。 | MIT | 4 primary tasks (scoped) | 仅索引 · 上游可访问 |
| [hibira-io/agent-plugin](https://github.com/hibira-io/agent-plugin) | 0 | Hibira产品技能，涵盖实时频道、推送、AI流、Pusher迁移、MCP使用与人工审批流程。 | MIT | 6 integration/usage guides | 仅索引 · 上游可访问 |
| [iscvlab/mcp-bridges](https://github.com/iscvlab/mcp-bridges) | 1 | 七个面向QGIS、Rhino/Grasshopper、组件登记、Illustrator及Figma的可移植CAD/GIS与设计桥接技能。 | MIT | 7 | 仅索引 · 上游可访问 |
| [Jack0813y/niaoshu-packaging](https://github.com/Jack0813y/niaoshu-packaging) | 0 | 项目发布文案技能，以学习和改写两种模式制作标题、README首句与PRFAQ，并区分已知事实与未获证实的主张。 | MIT | 1 | 仅索引 · 上游可访问 |
| [jarvisrchen/yogurt](https://github.com/jarvisrchen/yogurt) | 0 | Yogurt可选原生会议控制技能，用于查找会议、读取摘要与转录，以及控制或导出已有本地实例。 | MIT | 1 | 仅索引 · 上游可访问 |
| [jubishop/steam-starter](https://github.com/jubishop/steam-starter) | 0 | 面向用户的游戏起步技能，个性化Three.js/Electron手柄游戏、完成验证，并通过SSH部署本地副本至Steam设备。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Khoshkhah/roadstyle](https://github.com/Khoshkhah/roadstyle) | 1 | 产品原生道路制图技能，将有向地理路段数据转为带样式的交互HTML地图，并提供可脚本化的仪表盘控件。 | MIT | 1 | 仅索引 · 上游可访问 |
| [kingwhiiitee/Coach](https://github.com/kingwhiiitee/Coach) | 0 | 自适应学习教练指令与可选证据型知识库，另附可独立使用的LaTeX渲染修复技能。 | MIT | 2 task skills | 仅索引 · 上游可访问 |
| [Koloyaaa/foreign-academic-translator-skill](https://github.com/Koloyaaa/foreign-academic-translator-skill) | 86 | 外文学案翻译技能，保留术语、公式与原文结构，按需生成中文或双语HTML、DOCX和Markdown学习材料。 | MIT (owned instructions/code); third-party terms retained | 1 | 仅索引 · 上游可访问 |
| [kyhsa93/backend-service-playbook](https://github.com/kyhsa93/backend-service-playbook) | 0 | 打包的NestJS静态架构校验技能，检查DDD/CQRS分层、依赖方向、注入和配置规范，并关联规则依据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [lincleejun/editorial-film-skills](https://github.com/lincleejun/editorial-film-skills) | 0 | 基于FilmCraft的剪辑循环技能，覆盖素材理解、音乐粗剪、版本化反馈精修和文件核验交付。 | MIT (current declaration; earlier AGPL lineage) | 1 | 仅索引 · 上游可访问 |
| [ls-open/md-to-word](https://github.com/ls-open/md-to-word) | 17 | 以声明式格式契约将Markdown确定性编译为Word的技能，涵盖原生公式、引文及导出前后质量门禁。 | MIT | 1 | 仅索引 · 上游可访问 |
| [lulufoo/lulu-board](https://github.com/lulufoo/lulu-board) | 8 | Lulu Board制图技能，创作Boxes、Sketch和Mermaid源码，通过公开短链或明确请求的云端模式交付。 | MIT | 3 drawing tasks + 1 install-root router | 仅索引 · 上游可访问 |
| [LWWalker2202/econ-research-kit](https://github.com/LWWalker2202/econ-research-kit) | 0 | 经济学实证研究流程工具包，提供可行性、识别、数据、估计、报告与审稿回复程序、具体产物和结构检查器。 | MIT | 9 stage workflows + 1 router | 仅索引 · 上游可访问 |
| [mindangg/human-skill](https://github.com/mindangg/human-skill) | 0 | 越南语写作技能，先调整叙事结构再清理句式，提供新写、改写和诊断模式。 | MIT | 1 | 仅索引 · 上游可访问 |
| [moeru-ai/injeca](https://github.com/moeru-ai/injeca) | 25 | injeca原生TypeScript依赖注入技能，覆盖服务生命周期、图查询、运行时替换、事务和版本迁移。 | MIT | 1 | 仅索引 · 上游可访问 |
| [NVIDIA/srt-slurm](https://github.com/NVIDIA/srt-slurm) | 95 | NVIDIA srtctl内嵌Agent技能，覆盖声明式分布推理基准配方、Slurm提交、产物解释与轨迹分析。 | Apache-2.0 | 1 public srtctl entry (scoped) | 仅索引 · 上游可访问 |
| [ohmyopictures-cmyk/short-drama-starter](https://github.com/ohmyopictures-cmyk/short-drama-starter) | 0 | 个人使用的短剧入门技能，以七条规则组织故事节拍、单镜头提示词、人脸一致性及生成前检查。 | LicenseRef-Short-Drama-Starter | 1 | 仅索引 · 上游可访问 |
| [Panda-dda/Scientific-Visualization](https://github.com/Panda-dda/Scientific-Visualization) | 1 | 带来源映射的科研绘图技能，按数据检查、目视审查与出版导出组织Python/Matplotlib工作流，并明确各组件许可。 | CC-BY-NC-SA-4.0 (skill); MIT (project docs); source-specific code | 1 | 仅索引 · 上游可访问 |
| [pixelvault-dev/skill](https://github.com/pixelvault-dev/skill) | 0 | PixelVault产品技能，覆盖图像托管、上传、变换、商品目录、邮件素材、桌面交接及账户操作。 | MIT | 11 product task/setup guides | 仅索引 · 上游可访问 |
| [pji2918/agent-skills](https://github.com/pji2918/agent-skills) | 1 | 韩语简洁应答风格技能，采用음슴체短句，提供停止命令并默认排除文件与代码产物。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [ragleap/ragleap-core](https://github.com/ragleap/ragleap-core) | 20 | 只读原生技能，用于查询已有自托管RagLeap知识库、检查健康状态及列出员工角色。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Rddv5t/job-apply-skill](https://github.com/Rddv5t/job-apply-skill) | 0 | 中文求职投递套件，覆盖偏好筛选、公司查重、授权浏览器提交和有证据的本地进度记录。 | MIT | 1 application workflow + 1 browser-setup guide | 仅索引 · 上游可访问 |
| [revnu-app/revnu-plugin](https://github.com/revnu-app/revnu-plugin) | 1 | 产品原生增长插件，覆盖销售、线索研究、广告与内容工作流，结合本地指导技能和Revnu账户内执行。 | MIT | 14 workflows + 1 router | 仅索引 · 上游可访问 |
| [SAFuDarren/Paper2Project](https://github.com/SAFuDarren/Paper2Project) | 0 | 连接论文、概念与项目方向的研究工作区技能，提供有来源的多语言Markdown/Obsidian笔记及受控本地偏好和关系图维护。 | MIT | 1 | 仅索引 · 上游可访问 |
| [sethbang/venice-py](https://github.com/sethbang/venice-py) | 13 | 社区Venice Python SDK随包四个技能，覆盖聊天与工具、多模态生成、生产控制及x402钱包集成。 | MIT | 4 | 仅索引 · 上游可访问 |
| [sferarc/openapi](https://github.com/sferarc/openapi) | 0 | TypeScript客户端集成技能，指导选择非官方OpenAPI生成客户端、鉴权、操作检索、错误处理、流响应及Effect绑定。 | ISC | 1 | 仅索引 · 上游可访问 |
| [shipvo/shipvo](https://github.com/shipvo/shipvo) | 2 | 两个Shipvo原生技能，覆盖移动界面设计及React Native接入、模拟设备测试、签名OTA发布与商店准备。 | Apache-2.0 | 2 | 仅索引 · 上游可访问 |
| [TiegenFang/CFD-MD-plotting](https://github.com/TiegenFang/CFD-MD-plotting) | 3 | 两个协同的CFD/MD绘图技能，分别处理定量图和物理场，区分新建与重排流程，冻结数据层并共享视觉资源。 | MIT | 2 cooperating plotting tasks | 仅索引 · 上游可访问 |
| [unitpostcom/email](https://github.com/unitpostcom/email) | 4 | Unitpost产品原生HTML邮件技能，涵盖React或字符串TSX组件、布局、变量与本地渲染，邮件发送是独立的可选操作。 | MIT | 1 | 仅索引 · 上游可访问 |
| [wellspentai/wellspent-mcp](https://github.com/wellspentai/wellspent-mcp) | 0 | 两项产品原生技能，用于检索收费型顾问目录及查看带注册、披露来源链接的公开资料。 | MIT | 2 | 仅索引 · 上游可访问 |
| [whitehole-era/media-index-skill](https://github.com/whitehole-era/media-index-skill) | 0 | 本地媒体索引技能，提取元数据与预览，由Agent真实看图标注，再构建可关键词检索的JSONL、SQLite和HTML目录。 | MIT | 1 | 仅索引 · 上游可访问 |
| [YC-CLT/cmd-exec-mcp](https://github.com/YC-CLT/cmd-exec-mcp) | 0 | 命令执行MCP原生技能，说明本地、Docker/OpenSandbox与SSH操作、文件传输及后台会话管理。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ABO3SKRALMASAOODI/valmera-mcp](https://github.com/ABO3SKRALMASAOODI/valmera-mcp) | 0 | 三项产品原生视频编辑技能，用于已认证的素材剪辑、短视频切分和网站演示，并检查预览、版本和导出。 | MIT | 3 canonical editing workflows (scoped) | 仅索引 · 上游可访问 |
| [alibaba-damo-academy/ScholarSeed](https://github.com/alibaba-damo-academy/ScholarSeed) | 38 | 科研工作台原生的作用域文献技能，通过绑定会话的产品接口读取获准书目、摘要、PDF片段与批注。 | Apache-2.0 | 1 scoped literature workflow | 仅索引 · 上游可访问 |
| [AriesYB/c-relocator](https://github.com/AriesYB/c-relocator) | 0 | Windows存储迁移工作流，用于审计开发工具数据、提出配置重定向或NTFS目录联接迁移方案，并记录台账。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ArthurDJ/rental-search](https://github.com/ArthurDJ/rental-search) | 0 | 双语租房研究技能，去重房源、核实可用性与通勤和实际费用，并整理排序报告及待用户发送的房东问询草稿。 | MIT | 1 workflow; 2 language editions | 仅索引 · 上游可访问 |
| [AWolf81/openfoam-electronics-cooling-skill](https://github.com/AWolf81/openfoam-electronics-cooling-skill) | 0 | 功率电子热分析工作流技能，以统一YAML模型串联热网络手算、OpenFOAM共轭传热案例及带检查证据的报告。 | MIT (owned code/instructions); reference image excluded | 1 | 仅索引 · 上游可访问 |
| [carpentry-liu/agent-skill-podium](https://github.com/carpentry-liu/agent-skill-podium) | 0 | 公开赛事侦察技能，用于发现、分级核验并去重Agent、Skill和MCP比赛赛果，可选结构化数据维护模式。 | MIT | 1 | 仅索引 · 上游可访问 |
| [clever-cc-plugins/cc-handoff](https://github.com/clever-cc-plugins/cc-handoff) | 0 | 双入口Claude插件，用于生成跨机器交接摘要及设置由会话启动钩子使用的项目约定。 | MIT | 1 handoff task + 1 setup guide | 仅索引 · 上游可访问 |
| [codebdy/export-site](https://github.com/codebdy/export-site) | 2 | 多语言B2B外贸网站制作技能，覆盖Astro/Tailwind页面、可选CMS内容、询盘路径、技术SEO及部署交付。 | MIT; Apache-2.0 adapted portions | 1 | 仅索引 · 上游可访问 |
| [colinhacks/reylo](https://github.com/colinhacks/reylo) | 1,530 | Reylo原生技能，覆盖带类型SQL导入、查询编写与执行、追踪及受限的Prisma查询迁移。 | MIT | 1 | 仅索引 · 上游可访问 |
| [cotizave/agent-skills](https://github.com/cotizave/agent-skills) | 0 | 产品原生外汇API集成技能，覆盖汇率发现、服务端密钥、缓存、迁移及合成回归样例。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Drix10/ai-resources](https://github.com/Drix10/ai-resources) | 128 | AI资讯简报技能，通过带来源链接的MCP、JSON接口、纯文本和仓库回退路径回答有日期的研究及新闻问题。 | CC-BY-4.0 (content/skill); MIT (MCP code) | 1 | 仅索引 · 上游可访问 |
| [Electivus/Apex-Log-Viewer](https://github.com/Electivus/Apex-Log-Viewer) | 2 | 三项Electivus Debug产品原生技能，用于Salesforce日志发现、功能故障调查、性能分析及基于证据的CLI操作。 | MIT | 3 debugging/CLI workflows | 仅索引 · 上游可访问 |
| [elkouhen/systemlens-skill](https://github.com/elkouhen/systemlens-skill) | 0 | 架构分析配套技能，结合CodeQL/SystemLens源码索引、有证据的补充JSON事实及HTML关系图复核。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [iinitd/openpad](https://github.com/iinitd/openpad) | 0 | OpenPad原生预览编写技能，用于项目内HTML仪表盘和小应用，明确资源内联、状态及移动端布局约束。 | MIT | 1 | 仅索引 · 上游可访问 |
| [justfinethanku/lej-3d-workshop](https://github.com/justfinethanku/lej-3d-workshop) | 0 | 可移植的实体3D打印工作坊技能，结合用户配置、CAD/Blender建模、尺寸与视觉检查、切片和可选库存操作。 | MIT | 1 | 仅索引 · 上游可访问 |
| [kustcl/threejs-procedural-teardown](https://github.com/kustcl/threejs-procedural-teardown) | 1 | 程序化Three.js拆解技能，基于参考资料构建交互爆炸视图，包含部件信息、拾取、响应式控件与视觉检查。 | MIT | 1 | 仅索引 · 上游可访问 |
| [LaBiOmicS/academic-peer-review](https://github.com/LaBiOmicS/academic-peer-review) | 0 | 测试阶段的同行评议插件，串联稿件提取、确定性预审、可配置评审组和分级编辑意见及报告产物。 | MIT | 1 | 仅索引 · 上游可访问 |
| [lpsjor/godot-ui-skills](https://github.com/lpsjor/godot-ui-skills) | 0 | 三项可移植Godot界面重建工作流，覆盖概念图到场景布局、像素字体与图标处理，以及可选的生成式界面素材。 | MIT | 3 | 仅索引 · 上游可访问 |
| [MaxGB23/funky-forge](https://github.com/MaxGB23/funky-forge) | 3 | 可移植项目规划与软件报价技能，提供四阶段产物、独立审阅及确定性的CLI门禁。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Noirkrtx/turkce-dogallastirici](https://github.com/Noirkrtx/turkce-dogallastirici) | 0 | 土耳其语编辑技能，按文体选择模式，并用本地检查保留数字、单位、术语、引用及不确定性表述。 | MIT | 1 | 仅索引 · 上游可访问 |
| [overlaify/overlaify](https://github.com/overlaify/overlaify) | 0 | 由原生CLI分发的Twitch/OBS叠加层编写技能，覆盖单文件规范校验、事件预览和用户明确要求的发布。 | MIT | 1 | 仅索引 · 上游可访问 |
| [PigeonDan1/paper_claw](https://github.com/PigeonDan1/paper_claw) | 40 | 论文摘要技能接口，通过本地Python流水线配置arXiv来源、研究类别预设、多语摘要和可选邮件投递。 | MIT | 1 | 仅索引 · 上游可访问 |
| [retr0h/toneharness](https://github.com/retr0h/toneharness) | 0 | 五项公开Line6 Helix音乐与设备工作流指导，覆盖基于证据的音色方案、规格、音乐测量及设备操作。 | MIT | 5 music/device workflow guides | 仅索引 · 上游可访问 |
| [roarkhq/mcp-roark-analytics](https://github.com/roarkhq/mcp-roark-analytics) | 0 | Roark官方插件技能集，覆盖语音/聊天Agent仿真计划、角色与对话流程、指标、通话证据和结果。 | Apache-2.0 | 24 workflow/concept entries | 仅索引 · 上游可访问 |
| [rogerchappel/claw-ad-creative](https://github.com/rogerchappel/claw-ad-creative) | 0 | 公开广告创意工作流，覆盖Meta广告研究、素材简报、审批包、草稿计划及受限的效果报告。 | MIT | 1 | 仅索引 · 上游可访问 |
| [rryam/FoundationModelsKit](https://github.com/rryam/FoundationModelsKit) | 163 | 两项Swift SDK原生消费者技能，分别指导构建Apple Foundation Models功能和迁移应用、软件包的SDK及运行时API。 | MIT | 2 | 仅索引 · 上游可访问 |
| [Senki-zip/codex_Biomedical_Illustration](https://github.com/Senki-zip/codex_Biomedical_Illustration) | 0 | 生物医学插图插件，提供离线SVG检索、导出和组合任务及独立入门指南，并保留逐素材署名与许可记录。 | MIT (code/instructions); artwork per source | 1 illustration task + 1 guide | 仅索引 · 上游可访问 |
| [sequoia-hope/boardroom](https://github.com/sequoia-hope/boardroom) | 2 | PCB设计项目技能与模板，覆盖分阶段KiCad/Altium工作、数据手册审计、证据关卡、布线、仿真及制板输出审阅。 | MIT | 1 | 仅索引 · 上游可访问 |
| [templatical/sdk](https://github.com/templatical/sdk) | 543 | Templatical公开技能，路由邮件模板编写与编辑器SDK集成，并提供固定版本CLI校验、导出和实时预览流程。 | MIT (skill); FSL-1.1-MIT (editor packages) | 1 authoring/integration router | 仅索引 · 上游可访问 |
| [tw93/MiaoYan](https://github.com/tw93/MiaoYan) | 8,747 | MiaoYan官方用户技能，覆盖本地Markdown笔记、附件、图表、演示文稿及受限的miao命令工作流。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Us2id/ai-job-radar](https://github.com/Us2id/ai-job-radar) | 0 | AI/ML职位发现技能，提供近期岗位、来源与去重记录、风险信号复核及增量Excel工作簿。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Vaultite/vaultite](https://github.com/Vaultite/vaultite) | 1 | 两项Vaultite产品原生技能，分别用于读写Markdown知识库和编写由用户启用的知识库插件。 | Apache-2.0 | 2 | 仅索引 · 上游可访问 |
| [zhen666555-sketch/wechat-devtools](https://github.com/zhen666555-sketch/wechat-devtools) | 3 | 微信开发者工具技能，用于编译、模拟器操作与截图、真机预览及明确授权的小程序上传。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [zsltg/iq](https://github.com/zsltg/iq) | 1 | 产品原生NoSQL操作技能，通过iq命令行进行jq查询、转储、比较及明确限定的写入。 | MIT | 1 | 仅索引 · 上游可访问 |
| [5throck/co-safety](https://github.com/5throck/co-safety) | 2 | 韩国 EHS/GxP 流程平台，提供领域安全技能、结构化风险证据及行业专属编排。 | AGPL-3.0 | 53 | 仅索引 · 上游可访问 |
| [abubakar293/ProjectMarine](https://github.com/abubakar293/ProjectMarine) | 1 | 三十三个海事工程流程技能，覆盖分阶段船舶设计、证据追溯、核验门槛和设计交接。 | MIT | 33 | 仅索引 · 上游可访问 |
| [arjunrajlaboratory/mycelium](https://github.com/arjunrajlaboratory/mycelium) | 72 | 共享科研项目插件，以方法规范包和持久项目知识支撑分析、导入、报告及审查技能。 | MIT | 11 | 仅索引 · 上游可访问 |
| [BAKUGOS1/video-studio](https://github.com/BAKUGOS1/video-studio) | 0 | 通用视频制作编排，覆盖需求、分镜、可编辑工程、预览和导出检查。 | MIT | 1 | 仅索引 · 上游可访问 |
| [baney75/GeneMachine](https://github.com/baney75/GeneMachine) | 0 | 基因组研究路由技能，围绕本地输入质量检查、能力匹配工具、来源限定解释与报告复核组织流程。 | LicenseRef-GeneMachine-Abridged-Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [biletian/zhiyike-connect](https://github.com/biletian/zhiyike-connect) | 2 | 只读查询知一刻中文 AI 新闻、带日期报告、产品概念和 GitHub AI 榜单快照的一项技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ByteTrue/byspace](https://github.com/ByteTrue/byspace) | 0 | BySpace 的内嵌多代理工作流与基础操作指南，提供顾问、交接和委员会模式及帮助、项目配置支持。 | Apache-2.0 | 3 orchestration workflows + 1 base guide + 2 support skills | 仅索引 · 上游可访问 |
| [ChandraChaan/flutter-release-kit](https://github.com/ChandraChaan/flutter-release-kit) | 0 | Flutter 应用发布插件，提供发布预检、版本更新、更新日志、商店文案和权限审查五项技能。 | MIT | 5 | 仅索引 · 上游可访问 |
| [choilab-jefferson/qradiomics](https://github.com/choilab-jefferson/qradiomics) | 0 | 影像组学研究工具包，提供可分发代理技能，组织影像、特征、建模及队列流程装配。 | MIT | 1 | 仅索引 · 上游可访问 |
| [CodingFeng101/CanvasAnvil](https://github.com/CodingFeng101/CanvasAnvil) | 171 | 视觉创作应用，分发自包含 CAD、图表及演示文稿代理技能，配套本地设计器与导出流程。 | MIT | 3 | 仅索引 · 上游可访问 |
| [dashu-code/exam-analysis](https://github.com/dashu-code/exam-analysis) | 0 | 按可用时间分配解析深度的考题分析工作流，包含解答校验和不确定性标注。 | MIT | 1 | 仅索引 · 上游可访问 |
| [DenisSergeevitch/ex-ussr-kinship-research](https://github.com/DenisSergeevitch/ex-ussr-kinship-research) | 2,158 | 前苏联地区家族史循证技能，围绕来源独立性、同名人物辨析及可追踪家族报告开展研究。 | MIT | 1 | 仅索引 · 上游可访问 |
| [dependfix/dependfix](https://github.com/dependfix/dependfix) | 1 | dependfix 面向用户的安全告警修复编排，区分报告、本地修复、PR 创建、批处理和修复分支清理。 | MIT | 1 | 仅索引 · 上游可访问 |
| [DrejT/alineo](https://github.com/DrejT/alineo) | 43 | alineo 产品内嵌 SDK/CLI 指南，区分直接代理调用、alineod 编排守护进程、存储账本和容器权限边界。 | Apache-2.0 | 1 SDK/CLI guide | 仅索引 · 上游可访问 |
| [engchina/no.1-production-ready-suite](https://github.com/engchina/no.1-production-ready-suite) | 0 | Oracle/OCI 业务套件的四项内嵌调查技能，通过产品 MCP 进行 RAG 证据、结构化数据和条文目录查询。 | MIT | 4 | 仅索引 · 上游可访问 |
| [enstw/thesisbug2](https://github.com/enstw/thesisbug2) | 0 | 面向繁体中文课程作业的 Quarto/XeLaTeX 框架，十五项共享技能覆盖题目、来源、引文、论证和幻灯片。 | MIT AND OFL-1.1 AND CC-BY-SA-3.0 | 15 shared skills | 仅索引 · 上游可访问 |
| [HeavenlyEntity/chamoji-ai](https://github.com/HeavenlyEntity/chamoji-ai) | 1 | chamoji 面向任意项目的发布技能，从提交历史生成变更日志、版本提交和标签，并单独约束推送与包发布。 | MIT | 1 | 仅索引 · 上游可访问 |
| [HeIIoAgain/cropwat-skills](https://github.com/HeIIoAgain/cropwat-skills) | 2 | 两个 CROPWAT 技能，分别处理气象输入文件准备和 Windows 图形界面批量运行及结果工作簿。 | MIT | 2 | 仅索引 · 上游可访问 |
| [Helloace-Labs/dataop-logger](https://github.com/Helloace-Labs/dataop-logger) | 0 | LeRobot 集成技能，记录策略、专家与实发动作、干预来源，以及可检查的训练数据决策。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [HonzaCuhel/repo-visualizer](https://github.com/HonzaCuhel/repo-visualizer) | 1 | 将仓库机制解释为带固定源码引用的交互式组件图，并支持本地可选图像、GIF 和视频导出。 | MIT | 1 | 仅索引 · 上游可访问 |
| [HuzaifaTanzeel/miro-atlassian-skills](https://github.com/HuzaifaTanzeel/miro-atlassian-skills) | 0 | 五项 Miro 用例、时序、数据流图和 Confluence 发布、工作区映射技能，依赖官方 MCP 连接器。 | MIT AND Apache-2.0 AND CC-BY-4.0 | 5 | 仅索引 · 上游可访问 |
| [IvyYang1999/dispatch](https://github.com/IvyYang1999/dispatch) | 0 | 跨本机与已配对机器的代理会话通信技能，区分地址发现、消息投递、回执和回复，并限制未经用户要求的委派。 | MIT | 1 | 仅索引 · 上游可访问 |
| [KashyapSinh-Gohil/edgex-agents](https://github.com/KashyapSinh-Gohil/edgex-agents) | 0 | 面向宿主代理的科研团队，分发十二个专门角色与协调技能，提供实验契约、证据台账和复现交接流程。 | MIT | 12 | 仅索引 · 上游可访问 |
| [kyseong00/electronics-lab-report](https://github.com/kyseong00/electronics-lab-report) | 1 | 电子实验报告技能，围绕证据保真计算、韩语学术表达以及文档表格和页面质量复核。 | MIT | 1 | 仅索引 · 上游可访问 |
| [LC044/TrailSnap](https://github.com/LC044/TrailSnap) | 894 | TrailSnap 自托管相册的两项外部 Agent/CLI 接入技能，用作用域令牌查询照片、记忆和人物时间线，整理提案需应用内确认。 | AGPL-3.0 | 2 external integration skills | 仅索引 · 上游可访问 |
| [lm203688/healthlens](https://github.com/lm203688/healthlens) | 0 | 健康研究平台，通过脚本和技能注册表公开古籍文本挖掘、融合启发式推理及证据分级三个种子技能。 | MIT | 3 custom workflow contracts (nonstandard frontmatter) | 仅索引 · 上游可访问 |
| [lukehutch/allpapers](https://github.com/lukehutch/allpapers) | 12 | 文献检索技能，结合结构化全文查找、关键词语义搜索和经来源核对的书目记录。 | MIT | 1 | 仅索引 · 上游可访问 |
| [mindtheflo/notis-skills](https://github.com/mindtheflo/notis-skills) | 0 | Notis 对外分发的九项技能与 MCP 集成元数据，覆盖自动化、检索、浏览器桌面操作、技能和空间。 | MIT AND Apache-2.0 | 9 | 仅索引 · 上游可访问 |
| [Mrkomiljon/AI-Research-Toolkit](https://github.com/Mrkomiljon/AI-Research-Toolkit) | 0 | 十二个科研流程技能配合 Python 引擎，支持文献发现、证据关联写作、诚信检查和基于产物的进度追踪。 | MIT | 12 | 仅索引 · 上游可访问 |
| [nolgiainc/nolgia-cli](https://github.com/nolgiainc/nolgia-cli) | 1 | Nolgia CLI 随二进制分发的三项代理指令：平台操作、视频提示与 UGC 广告；市场 Ability 是另一种独立包。 | MIT | 2 media workflows + 1 platform guide | 仅索引 · 上游可访问 |
| [patrickking67/producer](https://github.com/patrickking67/producer) | 5 | Ableton Live 音乐制作插件，提供十二项文档查证、编曲、MIDI、声音设计、混音和发布准备技能，另有 Max for Live 界面。 | MIT | 12 | 仅索引 · 上游可访问 |
| [pillumina/ascend-sleuth](https://github.com/pillumina/ascend-sleuth) | 5 | 昇腾 NPU 训练推理诊断知识库，通过分层病例索引和 trace 支持问答、定位、沉淀及演进，内部协议分开计数。 | MIT | 11 user entries + 2 internal protocols | 仅索引 · 上游可访问 |
| [promptclickrun/bighelp-plugin](https://github.com/promptclickrun/bighelp-plugin) | 22 | bighelp 的 Hermes 插件内嵌技能，包含应用操作指南、生成式卡片、经用户要求的 Feed/Ideas/Goals 和主题创作。 | Apache-2.0 | 3 workflows + 1 base guide | 仅索引 · 上游可访问 |
| [quickhdsdc/AgenticSimEngineering](https://github.com/quickhdsdc/AgenticSimEngineering) | 1 | 工程仿真框架，随包提供语义建模、经检查资产发布及可追踪代理工作流的运行时技能。 | LicenseRef-Dachuan-Shi-NC-1.0 | 10 | 仅索引 · 上游可访问 |
| [RamunasSab/cad-design-review](https://github.com/RamunasSab/cad-design-review) | 0 | 机械设计审阅技能，区分证据类型，支持公差链与限定范围的可制造性筛查。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Rigjite/farm-environmental-passport](https://github.com/Rigjite/farm-environmental-passport) | 0 | 预览版农场环境筛查工作流，区分测量、模型与证据缺口，并安排采样优先级。 | CC-BY-4.0 AND CC-BY-NC-4.0 AND Apache-2.0 | 1 current guide; archived version excluded | 仅索引 · 上游可访问 |
| [RoboWenhua/talk-slides](https://github.com/RoboWenhua/talk-slides) | 0 | 学术演讲制作技能，围绕来源材料构建离线浏览器幻灯片、讲稿、视觉复核与明确请求的导出。 | MIT | 1 | 仅索引 · 上游可访问 |
| [systemsomicslab/msdial-interactive-app](https://github.com/systemsomicslab/msdial-interactive-app) | 1 | 本地 MS-DIAL 分析应用，提供三个引导技能，组织可复现 LC-MS、GC-MS、脂质组及代谢组流程。 | LGPL-3.0 | 3 | 仅索引 · 上游可访问 |
| [tanaylab/pymisha](https://github.com/tanaylab/pymisha) | 2 | 基因组轨道数据库工具包，公开面向格式导入、坐标检查、跨组装映射及导入后检查的任务技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [taoshijie111/CompChemKit](https://github.com/taoshijie111/CompChemKit) | 0 | 计算化学方法技能集，涵盖光谱、分子工作流和 HPC 执行，本次以 xTB 红外流水线为代表。 | MIT | 4 public method entries | 仅索引 · 上游可访问 |
| [tarioch/llm-finetune-skills](https://github.com/tarioch/llm-finetune-skills) | 0 | 本地 NVIDIA/Unsloth LoRA 微调与 Ollama GGUF 打包、留出集比较、发布衔接的两项技能。 | MIT AND Apache-2.0 | 2 | 仅索引 · 上游可访问 |
| [thecolab-ai/.skills](https://github.com/thecolab-ai/.skills) | 38 | 面向新西兰的连接器技能库，以信任分包区分公共数据、商业只读页面及需明确凭据的个人或付费来源。 | MIT | 183 | 仅索引 · 上游可访问 |
| [theoutlines/subscription-skills](https://github.com/theoutlines/subscription-skills) | 3 | 订阅应用变现技能包，含付费墙/积分设计审核、测试辅助、行业报告和价格参考，并明确原始报告与适配资产的许可边界。 | CC-BY-4.0 AND MIT AND OFL-1.1 | 5 workflows + 4 report/price references + 1 router | 仅索引 · 上游可访问 |
| [ThomasZB/EvergreenSLAM](https://github.com/ThomasZB/EvergreenSLAM) | 50 | 面向 EvergreenSLAM 的机器人空间记忆技能，以地点物体目录、实时定位、地图视图和明确会话管理组织工作。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [top-proxy/skills](https://github.com/top-proxy/skills) | 0 | 诊断本地或已授权 SSH 目标的 Clash Verge，先以只读状态和隔离路由探针定位，再持久化最小配置修复。 | MIT | 1 | 仅索引 · 上游可访问 |
| [virtnumber/skills](https://github.com/virtnumber/skills) | 0 | 通过 Virtnumber MCP/REST 租用号码、接收短信和发送付费双向短信的两项技能，包含确认、幂等与消息不可信规则。 | MIT | 2 | 仅索引 · 上游可访问 |
| [zhaijj/paper-notebook](https://github.com/zhaijj/paper-notebook) | 0 | 可复用的学术阅读笔记库，提供期刊与预印本发现、选择后导入论文及 NotebookLM 关联技能。 | Apache-2.0 | 21 | 仅索引 · 上游可访问 |
| [zilintea/universal-story-workflow](https://github.com/zilintea/universal-story-workflow) | 0 | 以中文为默认的故事制作流程，从一句话需求推进到锁定文字稿、故事板、经审阅试片及独立音频字幕交付。 | MIT AND CC-BY-NC-4.0 | 1 | 仅索引 · 上游可访问 |
| [Zyzhan417/FoamMate](https://github.com/Zyzhan417/FoamMate) | 1 | 面向 OpenFOAM Foundation v13 的算例技能，以教程派生、限定命令行工具及明确可执行门槛组织流程。 | MIT | 1 | 仅索引 · 上游可访问 |
| [a-pavithraa/springboot-skills-marketplace](https://github.com/a-pavithraa/springboot-skills-marketplace) | 81 | 提供 Spring Boot 创建、迁移、测试、审查和团队框架技能，配合构建门禁及可选固定第三方市场入口。 | MIT | 5 public workflows + 3 generated project templates | 仅索引 · 上游可访问 |
| [AiGuangInc/superun-cli](https://github.com/AiGuangInc/superun-cli) | 0 | 提供操作 Supabase 兼容后端及把应用接入 superun 的两类互补技能。 | Apache-2.0 | 2 | 仅索引 · 上游可访问 |
| [aisusdev/aisus](https://github.com/aisusdev/aisus) | 0 | 分发架构映射、审计、规划及代码导航技能，输出带源码定位的架构图。 | Apache-2.0 (original public skills/extension; cloud and third-party components excluded) | 8 | 仅索引 · 上游可访问 |
| [antropos17/chatgpt-gif-cinema](https://github.com/antropos17/chatgpt-gif-cinema) | 4 | 以人工指导和已审短镜头制作 GIF 与 MP4 故事的技能，提供本地标题、连续性检查和可编辑故事项目。 | LicenseRef-GIF-Cinema-Evaluation-1.0 | 1 public workflow + 5 internal agent roles | 仅索引 · 上游可访问 |
| [bardiz12/jaklingko-client](https://github.com/bardiz12/jaklingko-client) | 0 | 提供非官方 JakLingko 公交检索、票务查询及用户选定的订票付款工作流技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [codepawl/67.js](https://github.com/codepawl/67.js) | 224 | 分发通过 67js MCP 构建三维场景及导出图片/视频的技能。 | MIT (authored source/instructions; character and third-party assets excluded) | 2 | 仅索引 · 上游可访问 |
| [Dada-liu/land-a-job](https://github.com/Dada-liu/land-a-job) | 0 | 分发本地求职技能，覆盖职位收集、简历定制、投递跟踪及面试与 offer 流程。 | AGPL-3.0-or-later | 9 | 仅索引 · 上游可访问 |
| [DIYgod/pinky](https://github.com/DIYgod/pinky) | 1,103 | 提供 Pinky 手机控制技能，包含屏幕观察、人工接管及网关审批状态处理。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [douxl-lab/research-figure-skill](https://github.com/douxl-lab/research-figure-skill) | 0 | 协调基于真实来源的科研绘图，支持整图生成、混合组装及可编辑重建流程。 | MIT (original instructions/orchestration; bundled Apache-2.0 and MIT components retain own grants) | 1 | 仅索引 · 上游可访问 |
| [drvova/dither-ui](https://github.com/drvova/dither-ui) | 17 | 提供 Studio 技能，以离线文件或实时桥接编排 dither-ui 文档、组件、图表及媒体。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ekko8600/enzyme_design_harness](https://github.com/ekko8600/enzyme_design_harness) | 3 | 可打包的酶/蛋白研究技能工具包，配有可选代理运行器、科学工具封装与本地证据监督。 | Apache-2.0 AND MIT AND CC-BY-4.0 | 93 | 仅索引 · 上游可访问 |
| [EmileBrunelle/vitae-agent-skill](https://github.com/EmileBrunelle/vitae-agent-skill) | 0 | 以真实履历为依据制作 Typst 简历及学术履历，提供地区规范、页面检查和审阅流程。 | MIT | 1 | 仅索引 · 上游可访问 |
| [feiskyer/video-skills](https://github.com/feiskyer/video-skills) | 15 | 包含视频下载、转录和旁白的技能集，区分锁定 Python 依赖、外部工具与模型配置。 | MIT | 3 | 仅索引 · 上游可访问 |
| [gmchocolate/svg-animation-skill](https://github.com/gmchocolate/svg-animation-skill) | 0 | 依据真实参考设计及审阅原创、可访问的 SVG 动画，可选本地私有参考库。 | MIT | 1 | 仅索引 · 上游可访问 |
| [gug007/explaincast](https://github.com/gug007/explaincast) | 0 | 通过浏览器页面、编写的 HTML 或实验性桌面录制生成带旁白的讲解视频工作流。 | MIT | 1 | 仅索引 · 上游可访问 |
| [haiderstudio/commit-message-skill](https://github.com/haiderstudio/commit-message-skill) | 0 | 依据实际差异撰写 Conventional Commits 提交说明，并明确缺失依据，不执行提交。 | MIT | 1 | 仅索引 · 上游可访问 |
| [haiderstudio/sitemap-audit-skill](https://github.com/haiderstudio/sitemap-audit-skill) | 0 | 按真实抓取证据审查 sitemap 与 robots 的只读技能，区分未运行检查与本地样例。 | MIT | 1 | 仅索引 · 上游可访问 |
| [HuginStudios/usd_chunks](https://github.com/HuginStudios/usd_chunks) | 8 | OpenUSD 程序化图框架，分发节点、网络、批处理、资产与视口操纵器等代理技能。 | Apache-2.0 | 5 | 仅索引 · 上游可访问 |
| [HwangSlater/ui-design-director](https://github.com/HwangSlater/ui-design-director) | 1 | 基于参考站点的界面设计与韩语 UI 用词技能，包含独立决策、术语一致性检查和可选宿主钩子。 | MIT | 2 | 仅索引 · 上游可访问 |
| [insightflo/edu-deck-skills](https://github.com/insightflo/edu-deck-skills) | 7 | 面向韩语教育与咨询演示的单文件 HTML 技能，提供共享创作、图表模型和静态及渲染检查契约。 | Apache-2.0 | 3 task skills + 1 router | 仅索引 · 上游可访问 |
| [Jeroen-G/albus](https://github.com/Jeroen-G/albus) | 0 | 指导智能体使用 macOS Albus CLI 发送通知、保持唤醒、读取 Jira 和编写计划。 | EUPL-1.2 | 1 | 仅索引 · 上游可访问 |
| [joonyeonglim/realistic-job-market-research](https://github.com/joonyeonglim/realistic-job-market-research) | 0 | 以公开职位与本地职业证据匹配的求职调研技能，保留来源覆盖、排除和未知项。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Jrleitersdorf/study-tools](https://github.com/Jrleitersdorf/study-tools) | 0 | 把课程材料转成交互学习指南、练习题、模拟考试及离线/PDF副本的 Claude 插件。 | MIT | 1 | 仅索引 · 上游可访问 |
| [kirillgotovtsev/visual-no-slop](https://github.com/kirillgotovtsev/visual-no-slop) | 3 | 在保留已认可方向下审查视觉构图、排版和层次的方法，提供可选且校验过的近期信号更新。 | LicenseRef-Visual-No-Slop-1.0 | 1 | 仅索引 · 上游可访问 |
| [KyaniteHQ/linctl](https://github.com/KyaniteHQ/linctl) | 12 | 指导智能体通过 linctl 操作 Linear，涵盖目标识别、受限写入及结构化输出。 | MIT | 1 | 仅索引 · 上游可访问 |
| [lazz3737/ugliness-review](https://github.com/lazz3737/ugliness-review) | 0 | 围绕界面、演示、美术、动画、视频和文案的交付前缺陷评审，要求条款、证据和修法。 | MIT | 1 | 仅索引 · 上游可访问 |
| [leoguolabs/codex-film-studio](https://github.com/leoguolabs/codex-film-studio) | 1 | 通过注册视觉风格制作动画短片，在库外维护可编辑项目并记录画面与音频审查范围。 | MIT | 1 production workflow | 仅索引 · 上游可访问 |
| [Longfei-Tao/xmu-ppt](https://github.com/Longfei-Tao/xmu-ppt) | 1 | 厦门大学风格演示文稿工作流，支持原生 PPTX 填充与 SVG 导出；代码和素材许可明确分层。 | MIT (code/instructions only; third-party assets excluded) | 1 | 仅索引 · 上游可访问 |
| [LWWalker2202/econ-research-kit-zh](https://github.com/LWWalker2202/econ-research-kit-zh) | 0 | 中文实证经济学工序工具包，提供项目闸门、数据/识别/估计/报告流程及教学指导。 | MIT (original Chinese instructions; vendor material excluded) | 9 | 仅索引 · 上游可访问 |
| [mozership/probe](https://github.com/mozership/probe) | 13 | 指导智能体编写、检查及调试 Probe YAML，覆盖 API、数据库、邮件等协议工作流。 | MIT | 1 | 仅索引 · 上游可访问 |
| [mridang/plumbline](https://github.com/mridang/plumbline) | 0 | 网站审计技能，指导 CLI 扫描、限定范围解读结果、区分来源严重度并形成修复报告。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [naief9961-tech/naif-gravity-mcp-diagnostics](https://github.com/naief9961-tech/naif-gravity-mcp-diagnostics) | 0 | 提供优先采用免费本地检查的智能体排障技能，用于有界 MCP 发现及 API/webhook 诊断证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ngviettam82/AutoMetashape](https://github.com/ngviettam82/AutoMetashape) | 0 | 围绕 Agisoft Metashape Professional 的代理摄影测量、测绘重建与导出工作流。 | Apache-2.0 | 2 | 仅索引 · 上游可访问 |
| [pinkpixel-dev/flikka](https://github.com/pinkpixel-dev/flikka) | 1 | 分发 Linux Flikka 技能，用于屏幕和浏览器录制、时间线编辑、旁白及本地视频交付。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [qianluxi/Sciverse-Agent-Tools](https://github.com/qianluxi/Sciverse-Agent-Tools) | 0 | 提供 Sciverse 学术检索技能适配，支持结构化查询、RAG 及原文片段读取。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [qingtongqt/zotero-daily-papers](https://github.com/qingtongqt/zotero-daily-papers) | 0 | 围绕每日论文发现、Zotero 保存与精读的三类工作流，使用中英文入口和共享本地工具。 | Apache-2.0 | 3 task workflows, English/Chinese variants | 仅索引 · 上游可访问 |
| [Renovara/agents](https://github.com/Renovara/agents) | 1 | 面向澳大利亚能源市场的分发技能包，涵盖 Databricks SQL、AER 数据查询与报告生成。 | MIT | 7 | 仅索引 · 上游可访问 |
| [RoversX/ThinkTerm](https://github.com/RoversX/ThinkTerm) | 238 | 提供可安装的 ThinkTerm 技能，用于窗格发现、读取及获授权的跨窗格协作。 | GPL-3.0-only (original ThinkTerm code/instructions; inherited MIT and bundled components separately licensed) | 1 | 仅索引 · 上游可访问 |
| [ryanbiddy/zing](https://github.com/ryanbiddy/zing) | 0 | 提供可移植的 Zing 技能，依据实测参考进行本地剪辑、渲染及梗图制作。 | MIT (original software/instructions; Apache ports and media/font/runtime scopes separate) | 1 | 仅索引 · 上游可访问 |
| [Snehal707/fieldkit](https://github.com/Snehal707/fieldkit) | 0 | Hermes 插件技能，处理离线采集表单、知识包、同步记录并区分本地发现与 Hermes 报告。 | MIT (original skill/plugin code; runtime and demo assets separately licensed) | 1 | 仅索引 · 上游可访问 |
| [TOOEASY-crew/junis-kit](https://github.com/TOOEASY-crew/junis-kit) | 0 | 分发 Junis 平台技能和本地桥接，用于创建、操作及核验智能体团队。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [tz1335/video-lint](https://github.com/tz1335/video-lint) | 0 | 检查短视频开场、平台遮挡、剪切和音频并输出可操作报告的技能与确定性分析工具。 | MIT | 1 + deterministic QA CLI/MCP | 仅索引 · 上游可访问 |
| [WhoIsTyfur/roblox-i18n](https://github.com/WhoIsTyfur/roblox-i18n) | 0 | 通过上下文术语表、盲回译、独立审查和 CSV 或 Studio 适配器进行 Roblox 本地化。 | MIT | 1 | 仅索引 · 上游可访问 |
| [x-mesh/jstyle](https://github.com/x-mesh/jstyle) | 0 | 提供智能体界面设计、组件制作和有依据的界面审阅流程，并配有本地比较及截图工具。 | MIT | 1 | 仅索引 · 上游可访问 |
| [xuyewild/ai-video-skills](https://github.com/xuyewild/ai-video-skills) | 0 | 面向多片段 AI 视频提示词的视觉设定与虚构动作编排工作流。 | MIT | 2 task workflows; language copies excluded | 仅索引 · 上游可访问 |
| [yx709057978/DeepTutor-Link](https://github.com/yx709057978/DeepTutor-Link) | 0 | 将现有 DeepTutor 的资料、角色和学习进度接入当前智能体对话。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [AgrDataSci/environment-data](https://github.com/AgrDataSci/environment-data) | 0 | 面向农场与试验点的五项环境数据技能，覆盖雨量、温度、气候、海拔和土壤，附来源约束与读取脚本。 | CC-BY-4.0 | 5 | 仅索引 · 上游可访问 |
| [ai-skills-without-borders/skills](https://github.com/ai-skills-without-borders/skills) | 0 | 供教育工作者使用的六项技能，涵盖学习目标、课堂设计、阅读材料、试题、教案格式和教学大纲。 | CC-BY-4.0 | 6 | 仅索引 · 上游可访问 |
| [apismith-labs/instagram-ai-agent-skills](https://github.com/apismith-labs/instagram-ai-agent-skills) | 1 | 通过用户连接的 Apify 工具提取公开 Instagram 转写，并生成关联来源的创作者 Reels 分析。 | MIT | 2 public workflows; 2 client copies excluded | 仅索引 · 上游可访问 |
| [apissaj/humanizer-id](https://github.com/apissaj/humanizer-id) | 110 | 提供印尼语学术与专业文字编辑规范，以及期刊稿件专用工作流。 | MIT | 2 | 仅索引 · 上游可访问 |
| [Arisgod1/ebook-workshop](https://github.com/Arisgod1/ebook-workshop) | 1 | 比较、校对、排版和转换电子书的技能与本地工具，默认保留原文件。 | MIT | 1 | 仅索引 · 上游可访问 |
| [autonomous-ai/lampOS](https://github.com/autonomous-ai/lampOS) | 554 | 机器人操作系统的物理代理技能，声明硬件能力、API 与分域许可。 | Apache-2.0 | 27 | 仅索引 · 上游可访问 |
| [ChrisMarxDev/cmrx-video-toolkit](https://github.com/ChrisMarxDev/cmrx-video-toolkit) | 1 | 以可复用技能协调本地视频剪辑、风格、合成、人工审阅与渲染。 | MIT | 15 | 仅索引 · 上游可访问 |
| [DarkWorldCoder/market-mirror](https://github.com/DarkWorldCoder/market-mirror) | 15 | 提供智能体引导的模拟营销研究与证据复核，明确校准和现实验证边界。 | AGPL-3.0 | 5 | 仅索引 · 上游可访问 |
| [dsanchezp18/maplestats-mcp](https://github.com/dsanchezp18/maplestats-mcp) | 6 | 加拿大官方统计数据技能，通过 MapleStats MCP 发现工具、获取带来源与日期的数据，并在答复前复核。 | MIT | 1 | 仅索引 · 上游可访问 |
| [dyuzhou/novel-asset-pack](https://github.com/dyuzhou/novel-asset-pack) | 1 | 原著忠实型 AI 漫剧制作技能，包含八阶段确认、结构化资产与可续作项目状态。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [evergreentree97/K-Humanizer](https://github.com/evergreentree97/K-Humanizer) | 22 | 面向商务韩语和韩文求职文档的润色技能，保留事实、数字及证据边界。 | MIT | 2 | 仅索引 · 上游可访问 |
| [FonaTech/Translation_Skills](https://github.com/FonaTech/Translation_Skills) | 0 | 文档翻译技能，产出忠实译本、阐释译本和原文对照，并结合覆盖及版面复核。 | MIT | 1 | 仅索引 · 上游可访问 |
| [GuidanceStudio/sentl-monitor](https://github.com/GuidanceStudio/sentl-monitor) | 0 | 维护本地 Sentl 研究，并由模型可见性测量生成分期报告、快照和客户演示文稿。 | MIT | 1 | 仅索引 · 上游可访问 |
| [hany202507/finance-ai-skills](https://github.com/hany202507/finance-ai-skills) | 5 | 面向韩国会计、税务、审计和财务工作的技能集，结合证据复核与本地文档和计算工具。 | Mixed: MIT / scoped CC-BY-NC-SA-4.0 attribution | 20 active task skills + 1 old-name redirect | 仅索引 · 上游可访问 |
| [HoraceLuBFA/zh-en-translation-polish](https://github.com/HoraceLuBFA/zh-en-translation-polish) | 7 | 中文译英文与对照源文润色技能，提供双语交付约定及可选机械扫描。 | MIT | 1 | 仅索引 · 上游可访问 |
| [iniself/epub-zh-translate](https://github.com/iniself/epub-zh-translate) | 0 | 将 EPUB 翻译成简体中文的技能，结合可续作分块流水线、术语决策、标记检查及构建门禁。 | MIT | 1 | 仅索引 · 上游可访问 |
| [joelhagvall/shodan-cert-report](https://github.com/joelhagvall/shodan-cert-report) | 4 | 通过被动阅读 Shodan 资料分诊系统暴露迹象，并为人工审阅准备本地 CERT 报告草稿的技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [kafernaum/free-africa](https://github.com/kafernaum/free-africa) | 0 | 法语非洲发展研究技能，生成可追溯资料报告与可评估行动方案，并明确证据和外部操作边界。 | MIT | 1 | 仅索引 · 上游可访问 |
| [logitsolutionsai/say-it-right](https://github.com/logitsolutionsai/say-it-right) | 0 | 发音调研与配音检查技能，结合带来源词典、各 TTS 格式渲染和本地转写及音素检查。 | MIT | 1 | 仅索引 · 上游可访问 |
| [LuzianMe/myco-notes](https://github.com/LuzianMe/myco-notes) | 0 | 用于链接式项目知识维护的技能，涵盖版本化笔记、实况证据、交接、审计和备份恢复。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [lxc248/-interestseed](https://github.com/lxc248/-interestseed) | 1 | 通过独立版与星图技能，把 Markdown 收藏兴趣连接为有证据的关系图及用户确认的实验。 | AGPL-3.0-only | 2 | 仅索引 · 上游可访问 |
| [m4bwav/wikiwright](https://github.com/m4bwav/wikiwright) | 0 | 依据源码与包注册表证据编写和更新仓库 Wiki 的工作流，附示例检查与上线页面复核步骤。 | MIT | 1 | 仅索引 · 上游可访问 |
| [NanFengCheong/software-anatomy](https://github.com/NanFengCheong/software-anatomy) | 0 | 制作联动的架构、时序与实体关系讲解，支持确定性回放与可读导出。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Nightious-Tools/zendesk-knowledge-mcp](https://github.com/Nightious-Tools/zendesk-knowledge-mcp) | 0 | 用于检索和阅读 Zendesk 官方文档的只读 MCP 与配套技能，要求回答附原文链接。 | Custom source-available (restricted redistribution) | 1 | 仅索引 · 上游可访问 |
| [Nixy-pwd/arrephorion-proportionate-writing](https://github.com/Nixy-pwd/arrephorion-proportionate-writing) | 0 | 依据源材料保留必要限定、提供三档可选表述的结果性写作技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [pedrojioc/product-dev-kit](https://github.com/pedrojioc/product-dev-kit) | 0 | 通过 Claude Code 插件把产品需求与实现流程分开，支持文件或 Linear 工单。 | MIT | 7 | 仅索引 · 上游可访问 |
| [pragmatest-dev/lvkit](https://github.com/pragmatest-dev/lvkit) | 51 | 安装用于读取、解释、编档、查询和审阅 LabVIEW 文件的智能体工作流，并提供实验性转换。 | Apache-2.0 | 6 | 仅索引 · 上游可访问 |
| [protechnocrats/algorithmic-intelligence](https://github.com/protechnocrats/algorithmic-intelligence) | 0 | 算法与数据结构性能工程技能，以差分测试证据区分调研、优化实施及新代码三种模式。 | MIT | 1 | 仅索引 · 上游可访问 |
| [qiaomiaojoe/ai-academic-workflow](https://github.com/qiaomiaojoe/ai-academic-workflow) | 10 | 中文学术技能集合，覆盖论文初稿、文献综述及作者批准范围内的投稿与返修。 | CC-BY-NC-4.0 | 47 | 仅索引 · 上游可访问 |
| [richfrem/oracle-forms-workbench](https://github.com/richfrem/oracle-forms-workbench) | 0 | Oracle Forms 工作台，附功能对比、转换、测试床配置和编译运行等技能入口。 | MIT OR Apache-2.0 | 5 packaged skill entries | 仅索引 · 上游可访问 |
| [rjwalters/kicad-tools](https://github.com/rjwalters/kicad-tools) | 73 | 随 KiCad CLI 打包并转换给 Claude Code、Codex、opencode 的制板与电路板工作流技能。 | MIT | 7 | 仅索引 · 上游可访问 |
| [rkh4m/car-research-skills](https://github.com/rkh4m/car-research-skills) | 0 | 面向美国二手车调研的编排技能，结合来源列表、VIN 和历史检查、未知项记录及评分短名单。 | MIT | 1 orchestrator | 仅索引 · 上游可访问 |
| [Sagargupta16/svg-forge](https://github.com/Sagargupta16/svg-forge) | 3 | 动态 SVG 与 React 动效设计技能，附生成、校验、海报渲染和安全压缩工具。 | MIT | 3 | 仅索引 · 上游可访问 |
| [Satyam085/neopop-design-skill](https://github.com/Satyam085/neopop-design-skill) | 0 | 非官方 CRED NeoPOP 界面设计技能，提供带来源的 CSS 几何、配色规则、组件示例及框架适配。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [sbl-sdsc/mcp-okn](https://github.com/sbl-sdsc/mcp-okn) | 6 | 依据已有分析结果制作可复现 Markdown/HTML、图表、地图与 Excel 报告包的 OKN 技能。 | BSD-3-Clause | 1 | 仅索引 · 上游可访问 |
| [the-omega-institute/trureturing](https://github.com/the-omega-institute/trureturing) | 16 | 五项结合仓库科研推理与 Lean 形式化的技能，明确从研究问题到可检查结果的协作流程。 | CC-BY-4.0 | 5 | 仅索引 · 上游可访问 |
| [virologist/smart-textbook-team](https://github.com/virologist/smart-textbook-team) | 1 | 跨平台教材编写插件，九项任务技能及路由覆盖团队生成、阶段写作、引用与书稿交付。 | MIT | 9 | 仅索引 · 上游可访问 |
| [xsignon-secure/E2E](https://github.com/xsignon-secure/E2E) | 2 | Playwright 测试 MCP 与配套技能，用于故障分诊、定位器修复、偶发失败诊断及回归证据整理。 | MIT | 1 | 仅索引 · 上游可访问 |
| [yandong79/parent-book-chapter-review](https://github.com/yandong79/parent-book-chapter-review) | 0 | 逐段修订专家面向家长撰写的教育与育儿图书，提供章节改动记录与待核事实标记。 | MIT | 1 | 仅索引 · 上游可访问 |
| [YuanMenghe/trip-cheat-sheet-skill](https://github.com/YuanMenghe/trip-cheat-sheet-skill) | 0 | 将出行资料整理为双时区行程、清单、手册和票券页的技能，以结构化行程数据生成网页。 | MIT | 1 | 仅索引 · 上游可访问 |
| [YuqingNicole/variant-design-skill](https://github.com/YuqingNicole/variant-design-skill) | 47 | 界面设计路由技能，覆盖多方案比较、设计系统、组件、审计和 UX 评审，并提供快照式集成。 | Mixed: MIT / Apache-2.0 reference files | 1 router; 5 route guides | 仅索引 · 上游可访问 |
| [1pedroosilva/databricks-genie-skills](https://github.com/1pedroosilva/databricks-genie-skills) | 0 | 面向 Databricks Genie Code 的葡萄牙语数据工程与文档技能。 | MIT | 10 | 仅索引 · 上游可访问 |
| [23333ironnnnn/minigame-loop](https://github.com/23333ironnnnn/minigame-loop) | 0 | 结合 PRD、指标下注、结算与分级经验的小游戏迭代工作流。 | MIT | 1 | 仅索引 · 上游可访问 |
| [460707300-tech/agent-skill-html2pptx](https://github.com/460707300-tech/agent-skill-html2pptx) | 1 | 基于浏览器实测布局将 HTML 幻灯片转为可编辑 PowerPoint，并附转换脚本与逐页视觉对比流程的技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [892041548/companion-picture-book](https://github.com/892041548/companion-picture-book) | 0 | 含规划、可选照片角色和逐页检查的双语亲子绘本技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [anzy-renlab-ai/pronounce](https://github.com/anzy-renlab-ai/pronounce) | 49 | 通过带来源词典与平台语音合成朗读开发术语的技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [BohnBawerick/catallax](https://github.com/BohnBawerick/catallax) | 0 | 通过 Catallax CLI 进行几何语料回放、确定性比较、STEP 证据留存及配对计时的验证技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [bvolpato/kevala](https://github.com/bvolpato/kevala) | 9 | 客户端类型化决策的集成指南，涵盖概率使用、模型加载与运行限制。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [bynanci/storytelling](https://github.com/bynanci/storytelling) | 1 | 将用户材料改写为故事、脚本、插画简报与跨媒介制作计划。 | MIT | 1 | 仅索引 · 上游可访问 |
| [connorwhite-online/loadpath](https://github.com/connorwhite-online/loadpath) | 1 | 用于定义零件接口、载荷及制造约束，并解读拓扑优化验证报告的生成式设计技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [cybrking/paranoid](https://github.com/cybrking/paranoid) | 0 | 结合证据型威胁建模工作流与持续安全架构师模式的插件。 | Apache-2.0 | 2 | 仅索引 · 上游可访问 |
| [drinkspiller/armature-cdd](https://github.com/drinkspiller/armature-cdd) | 0 | 实验性的团队缺陷测试引导工作流，提供场景选择与按参与者记录的发现。 | MIT | 1 | 仅索引 · 上游可访问 |
| [eiway112/prefab-interior-agent](https://github.com/eiway112/prefab-interior-agent) | 1 | 装配式装修技能集合，覆盖部品选型、标准核验、验收清单和带来源的技术咨询。 | MIT | 11 | 仅索引 · 上游可访问 |
| [elevchuk-lab/mckee-story-engine](https://github.com/elevchuk-lab/mckee-story-engine) | 0 | 以署名叙事框架组织故事诊断、剧本润色、品牌叙事及动作节奏流程。 | MIT | 1 | 仅索引 · 上游可访问 |
| [elevchuk-lab/subtext-engine](https://github.com/elevchuk-lab/subtext-engine) | 0 | 将 CLI 启发式计分表与文献综述清单结合的合同及财务话语初筛技能。 | LicenseRef-Subtext-Engine-MIT-With-Attribution-Notice | 1 | 仅索引 · 上游可访问 |
| [evillollive/Analyze-Video-Skill](https://github.com/evillollive/Analyze-Video-Skill) | 4 | 通过本地工具分析视频与字幕，生成带时间戳和截图的 Word 报告，并可导出项目文件的技能。 | AGPL-3.0-or-later | 1 | 仅索引 · 上游可访问 |
| [facundoPri/agent-eye](https://github.com/facundoPri/agent-eye) | 0 | 指导代理通过本地 CLI 拍摄快照与录像，并保留用户构图设置。 | MIT | 1 | 仅索引 · 上游可访问 |
| [faysalishere/RepoContinuity](https://github.com/faysalishere/RepoContinuity) | 0 | 围绕本地决策、测试证据及项目交接 CLI 提供五项便携编码规程。 | MIT | 5 | 仅索引 · 上游可访问 |
| [immurray/gridzen-developer-kit](https://github.com/immurray/gridzen-developer-kit) | 0 | 提供验证方式研究、接入规划、离线格式检查和合成沙盒流程的智能体技能工具包。 | MIT | 14 | 仅索引 · 上游可访问 |
| [jinwei-pikmin/tw-stock-screener](https://github.com/jinwei-pikmin/tw-stock-screener) | 0 | 按公开财务数据筛选台湾上市股票并生成可调 HTML 仪表板与 CSV 的技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [KenLP/bim-ai-architect](https://github.com/KenLP/bim-ai-architect) | 0 | 通过可检查契约划分确定性计算、模型与人工决策的 BIM/AEC AI 架构技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [kheelco/kheel-mockups](https://github.com/kheelco/kheel-mockups) | 0 | 提供受设计系统约束的模型图初始化、编写、方案探索及发布流程。 | PolyForm-Shield-1.0.0 | 5 | 仅索引 · 上游可访问 |
| [laopro/talkicut](https://github.com/laopro/talkicut) | 1 | 通过旁白计划、带来源素材、ffmpeg 和字幕制作短视频的技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [leiverkus/research-superpowers](https://github.com/leiverkus/research-superpowers) | 8 | 面向人文学科的来源管理、文献综述、写作、同行评议及可复现项目与文库检查技能。 | MIT | 15 | 仅索引 · 上游可访问 |
| [LukaVodopivec/factorio-codex](https://github.com/LukaVodopivec/factorio-codex) | 2 | 通过受限 MCP 角色及计划队列协调驾驶员与战略员的实时 Factorio 游戏技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [mani901/next-fastify-audit-skill](https://github.com/mani901/next-fastify-audit-skill) | 0 | 面向证据型安全、性能、API 与模型集成问题的 Next.js/Fastify 审计技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [NeuralDEEPnet/Open3DJ](https://github.com/NeuralDEEPnet/Open3DJ) | 1 | 通过本地 Open3DJ MCP 工具完成参数化零件与装配建模、几何证据检查及受控导出的 CAD 技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [oaslananka/kicad-mcp-pro](https://github.com/oaslananka/kicad-mcp-pro) | 208 | 面向 KiCad 的代理插件，覆盖 PCB 与原理图审查、ERC/DRC 分诊、制造证据及授权云项目只读审查。 | MIT | 8 | 仅索引 · 上游可访问 |
| [opengeos/RustGIS](https://github.com/opengeos/RustGIS) | 2,565 | 用于内嵌空间分析与制图任务，并通过外部代理桥接操作已打开 RustGIS 项目的 GIS 技能。 | Apache-2.0 | 7 | 仅索引 · 上游可访问 |
| [pubino/automac](https://github.com/pubino/automac) | 1 | 使用临时 Tart 虚拟机进行 macOS 冒烟、发布、升级和受限构建测试的技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [pycodebr/pycode-skills](https://github.com/pycodebr/pycode-skills) | 1 | PycodeBR 的交互式 HTML 课程、页面及社交设计工作流技能。 | MIT | 4 | 仅索引 · 上游可访问 |
| [QinMian5/watch-for-me](https://github.com/QinMian5/watch-for-me) | 1 | 将音视频整理为完整双语转写和带来源笔记离线页面的技能。 | Apache-2.0 | 2 | 仅索引 · 上游可访问 |
| [SallyRS/video-director](https://github.com/SallyRS/video-director) | 28 | 从需求和分镜到动效规格、HyperFrames 构建与渲染检查的短视频导演技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [samthedataman/daisychain](https://github.com/samthedataman/daisychain) | 0 | 定义有轮次上限的评分、提案、实现和复评流程，附带证据的交接模板。 | MIT | 1 | 仅索引 · 上游可访问 |
| [SandroDuarsa/lawful-ui](https://github.com/SandroDuarsa/lawful-ui) | 0 | 将界面创建与审阅路由到可测量的 UX 与界面质量流程，附网页和移动端清单。 | MIT | 1 | 仅索引 · 上游可访问 |
| [saross/research-agent-toolkit](https://github.com/saross/research-agent-toolkit) | 0 | 科研插件工具包，提供独立核验代理及六项实验门禁、运行审计与提示强化技能。 | Apache-2.0 | 6 | 仅索引 · 上游可访问 |
| [scharkuwitz/utility](https://github.com/scharkuwitz/utility) | 0 | 生成带来源引文、练习和有限链接跟读的 HTML 技术文档学习指南技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [seiya/spec2science](https://github.com/seiya/spec2science) | 0 | 面向气候计算的六项操作员技能，覆盖规格检查、工作流审计、调优及可复现产物晋升。 | BSD-2-Clause | 6 | 仅索引 · 上游可访问 |
| [SFDO-Community-Sprints/SF-community-skills](https://github.com/SFDO-Community-Sprints/SF-community-skills) | 0 | 面向 Salesforce NPSP 公益筹款的社区技能，覆盖捐赠人准备与跟进、致谢、赠款登记及筹款复盘。 | BSD-3-Clause | 6 | 仅索引 · 上游可访问 |
| [sgtao/skill-websearch-slide-ja](https://github.com/sgtao/skill-websearch-slide-ja) | 0 | 将日文调研请求或用户 Markdown 转为有来源的 HTML 幻灯片，可选使用转换 CLI。 | MIT | 1 | 仅索引 · 上游可访问 |
| [SupereeeYunjiu/self-media-os](https://github.com/SupereeeYunjiu/self-media-os) | 1 | 面向选题、钩子、定位和变现的中文内容决策技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [twinace98/matviz](https://github.com/twinace98/matviz) | 1 | 面向无界面晶体结构 PNG 出图的技能，支持轨迹帧、体数据等值面和结构比较。 | LicenseRef-MatViz-MIT-With-Third-Party-Notices | 1 | 仅索引 · 上游可访问 |
| [usct01/high-reliability-docs](https://github.com/usct01/high-reliability-docs) | 1 | 面向可验证技术规格、管理备忘录、行动计划和明确操作规程的写作技能集合。 | MIT | 4 | 仅索引 · 上游可访问 |
| [wheelcog778/design-doctrine](https://github.com/wheelcog778/design-doctrine) | 0 | 含否证门槛与报告检查器的决策工具设计和审计方法。 | CC-BY-4.0 | 1 | 仅索引 · 上游可访问 |
| [xemiq/agent-skills](https://github.com/xemiq/agent-skills) | 0 | 先澄清领域规则，再生成版本化 diagrams.net XML 与模型摘要的 Chen 概念实体关系图技能。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [xnjslg/wecom-documents-skill](https://github.com/xnjslg/wecom-documents-skill) | 0 | 复用 Windows 企业微信会话，结合快照和回读审计读取、局部编辑与排版在线文档的技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [yuiseki/Geo-Ref-skills](https://github.com/yuiseki/Geo-Ref-skills) | 1 | 提供文档地图提取、地面控制点配准、残差精炼及空间输出门禁的地理配准技能。 | Apache-2.0 | 14 | 仅索引 · 上游可访问 |
| [zhouxinhao19/akshare-dictionary](https://github.com/zhouxinhao19/akshare-dictionary) | 1 | 基于版本化目录查找 AKShare 接口、参数与列名，并提供可选现场复测的金融数据技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [adrianmross/pursuit](https://github.com/adrianmross/pursuit) | 0 | 公开的 Pursuit 求职申请追踪与准备指南，通过 skills 安装及同源内嵌服务分发，明确人工批准和凭据权限边界。 | MIT | 1 public application-tracking/preparation guide | 仅索引 · 上游可访问 |
| [AKzar1el/mcp-gsc](https://github.com/AKzar1el/mcp-gsc) | 8 | Search Console MCP 的索引分诊、搜索机会与周报指南，强调证据边界。 | MIT | 3 consumer workflows | 仅索引 · 上游可访问 |
| [andreasschliep/learning-objective-lint](https://github.com/andreasschliep/learning-objective-lint) | 0 | 结合学习目标措辞检查与教学议程覆盖 CLI，提出课程目标改写和工作坊调整建议的技能。 | MIT | 1 public workflow | 仅索引 · 上游可访问 |
| [andrew1407/stencil](https://github.com/andrew1407/stencil) | 0 | Stencil 共享 CLI 核心的无头图像与视频帧编辑消费指南。 | Apache-2.0 | 1 consumer workflow; 7 maintenance guides excluded | 仅索引 · 上游可访问 |
| [ashish10alex/xf](https://github.com/ashish10alex/xf) | 0 | xf 面向 Dataform/dbt 的分支影响检查与受控运行消费指南。 | MIT | 2 public CLI workflows | 仅索引 · 上游可访问 |
| [chuonglife-ops/curriculum-designer-skill](https://github.com/chuonglife-ops/curriculum-designer-skill) | 0 | 从岗位职责推导模块、学习目标与考核方案，再生成 Word 和 Markdown 培训文件的课程设计工作流。 | MIT | 1 public workflow | 仅索引 · 上游可访问 |
| [derpsn/access-virus-ti-revive](https://github.com/derpsn/access-virus-ti-revive) | 54 | TI Revive 合成器软件的公开用户辅助流程，涵盖设备测试和日志诊断，维护助手与第三方资产分别记录。 | MIT | 2 public user-assistance workflows; 2 maintenance helpers excluded | 仅索引 · 上游可访问 |
| [dev-five-git/vespera](https://github.com/dev-five-git/vespera) | 29 | Vespera Rust/Axum 消费用法指南，包含路由处理器、类型化 schema 和 OpenAPI 生成。 | Apache-2.0 | 1 API-development workflow | 仅索引 · 上游可访问 |
| [devvcore/agentos-cli](https://github.com/devvcore/agentos-cli) | 0 | AgentOS CLI 与插件的连接配置、工作区、CRM、任务和会议指南。 | MIT | 6 public guides including setup and routing | 仅索引 · 上游可访问 |
| [dinhkarate/keyshroud](https://github.com/dinhkarate/keyshroud) | 2 | 公开的 keyshroud 凭据使用指南，涵盖命名保险库引用、CLI/MCP 输出遮蔽及受控秘密录入。 | MIT | 1 public credential-use guide | 仅索引 · 上游可访问 |
| [dream-num/univer-workspace](https://github.com/dream-num/univer-workspace) | 2,276 | Univer Workspace CLI 发现指南，按版本加载操作技能并通过文档工作树交付。 | Apache-2.0 | 1 public discovery guide; bundled operational and delivery views separate | 仅索引 · 上游可访问 |
| [duckysmacky/german-mode-skill](https://github.com/duckysmacky/german-mode-skill) | 0 | 一份德语会话练习技能，按 CEFR 等级提供随文释义，并可持久保存语言偏好。 | MIT | 1 public conversation workflow | 仅索引 · 上游可访问 |
| [edisonymy/forecast-scaffold](https://github.com/edisonymy/forecast-scaffold) | 2 | 结合本地概率日志与评分核心的预测、结算及校准工作流对；当前快照采用非商业许可。 | PolyForm-Noncommercial-1.0.0 | 2 public workflows | 仅索引 · 上游可访问 |
| [firedrill-tools/firedrill-skills](https://github.com/firedrill-tools/firedrill-skills) | 1 | Firedrill 代理仿真准备、经批准的本地运行与报告解释指南；按专有客户端使用条款索引。 | LicenseRef-Firedrill-Client-Use | 1 simulation workflow | 仅索引 · 上游可访问 |
| [glaforge/gemini-interactions-api-sdk](https://github.com/glaforge/gemini-interactions-api-sdk) | 26 | 项目维护者提供的 Java Gemini Interactions SDK 指南，涉及认证、状态会话、流式及托管代理 API。 | Apache-2.0 | 1 SDK usage guide | 仅索引 · 上游可访问 |
| [godwit-email/godwit](https://github.com/godwit-email/godwit) | 122 | Godwit 原生邮件操作技能与可扩展 SKILL.md 分发接口。 | Apache-2.0 | 10 built-in mail-action guides | 仅索引 · 上游可访问 |
| [handoffandhope/m18-pad](https://github.com/handoffandhope/m18-pad) | 0 | M18 宏键盘的设备配置、按键宏、场景及代理状态控制指南。 | MIT | 1 hardware workflow | 仅索引 · 上游可访问 |
| [hyperlocalise/hyperlocalise](https://github.com/hyperlocalise/hyperlocalise) | 20 | Hyperlocalise 公开 CLI 本地化、同步和评估操作指南。 | MIT | 1 public CLI guide; 30 repository helpers excluded | 仅索引 · 上游可访问 |
| [jaemk/sirene](https://github.com/jaemk/sirene) | 0 | Sirene 面向 Mermaid 流程图的消费渲染及检查指南，输出原生 CLI 产物。 | MIT OR Apache-2.0 | 1 consumer render workflow | 仅索引 · 上游可访问 |
| [JialiNong/europe-city-culture-planner-skill](https://github.com/JialiNong/europe-city-culture-planner-skill) | 0 | 以文化活动为重点检索欧洲城市行程，并由结构化出行资料生成双语路线和时间线页面的工作流。 | MIT | 1 public workflow | 仅索引 · 上游可访问 |
| [JiamingShi-JsPhys/3d-fabric](https://github.com/JiamingShi-JsPhys/3d-fabric) | 2 | 调用本地 SolidCraft CLI 的 CAD、网格检查与修复集成工作流，另附明确署名的 Blender 技能包及命令参考。 | MIT | 1 scoped CAD workflow + 30 imported Blender skills; 4 references excluded | 仅索引 · 上游可访问 |
| [kajisho5/subtitle-skill](https://github.com/kajisho5/subtitle-skill) | 5 | 字幕执行程序包，附一份智能体指南，用于结构化字幕检查、生成、翻译及视频封装或烧录委托。 | MIT | 1 consumer guide; 1 same-blob runtime copy excluded | 仅索引 · 上游可访问 |
| [kkhfiles/korean-writing-qa](https://github.com/kkhfiles/korean-writing-qa) | 0 | 韩文文档终稿流程，结合确定性检查、语义保留、语境复核及人工判断；可选全局钩子与模型评审集成。 | MIT | 1 consumer finalization workflow; 1 maintenance workflow excluded | 仅索引 · 上游可访问 |
| [kunalgoesbyken/seedfall](https://github.com/kunalgoesbyken/seedfall) | 0 | Seedfall Go 故障测试的配置、性质、分诊与修复验证指南。 | Apache-2.0 | 4 consumer testing workflows | 仅索引 · 上游可访问 |
| [LeeJUNhao791/glb-dimension-check](https://github.com/LeeJUNhao791/glb-dimension-check) | 0 | 静态 GLB 场景尺寸测量、轴向预期对照与报告导出的 Agent 工作流及 Python CLI。 | MIT | 1 public workflow | 仅索引 · 上游可访问 |
| [leoyang1984/image-to-cad-skill](https://github.com/leoyang1984/image-to-cad-skill) | 4 | 将建筑、景观或线稿图片重构为分层可编辑 DXF 的指令工作流，区分重构、描摹和人工复核。 | MIT | 1 public workflow | 仅索引 · 上游可访问 |
| [Lilililiyyy/gear-transmission-skills](https://github.com/Lilililiyyy/gear-transmission-skills) | 1 | 圆柱齿轮与零偏置锥齿轮两项 Agent 工作流，调用固定计算内核，并区分几何、强度、接触分析与复算阶段。 | AGPL-3.0-only | 2 public workflows | 仅索引 · 上游可访问 |
| [livekit/verwalter](https://github.com/livekit/verwalter) | 1 | 早期 verwalter 的 changeset 发布与迁移指南，支持单包及单仓多包。 | Apache-2.0 | 1 release/adoption router | 仅索引 · 上游可访问 |
| [lomconsultoria/consultor-de-viagens](https://github.com/lomconsultoria/consultor-de-viagens) | 0 | 葡语旅行比价工作流，组织有来源的报价、日期比较和表格交付，明确采用非商业许可。 | CC-BY-NC-4.0 | 1 staged travel-comparison workflow | 仅索引 · 上游可访问 |
| [longbridge/nsh](https://github.com/longbridge/nsh) | 2,600 | 两份公开 Native Shell 入口指南，覆盖 Rust/TSX 应用开发和应用自身的设计基础，关联随包参考。 | Apache-2.0 | 2 public development/design entry guides | 仅索引 · 上游可访问 |
| [m4bwav/historywright](https://github.com/m4bwav/historywright) | 0 | 历史资料研究工作流及来源注册表，强调日期核对、证据追踪和按权利标注的视觉、空间研究包。 | MIT | 2 research workflows + 1 source-registry/router | 仅索引 · 上游可访问 |
| [markymakes-dev/javabytes](https://github.com/markymakes-dev/javabytes) | 0 | JavaBytes MCP 的配置及工具导航指南，用于 Java 项目工作流。 | MIT | 2 public guides | 仅索引 · 上游可访问 |
| [missing-elements/h5p-offline-player](https://github.com/missing-elements/h5p-offline-player) | 9 | H5P 离线播放器的创作、配置、规范化、验证与 SCORM 交付指南。 | MIT | 5 public workflows | 仅索引 · 上游可访问 |
| [Nimbleway/webrouter](https://github.com/Nimbleway/webrouter) | 260 | WebRouter MCP 的搜索、读取、研究与浏览会话选择及成本管理指南。 | Apache-2.0 | 1 consumer tool-routing guide | 仅索引 · 上游可访问 |
| [ninja7v/freecad-skill](https://github.com/ninja7v/freecad-skill) | 1 | 通过结构化 JSON 请求进行参数化 FreeCAD 建模、修改、检查、导出及可选工程核查的工作流。 | MIT-0 | 1 public workflow | 仅索引 · 上游可访问 |
| [nkeikon/inlineviewer](https://github.com/nkeikon/inlineviewer) | 47 | 用 viewinline 的 JSON 元数据和导出预览快速查看栅格、矢量及表格文件的 Agent 工作流。 | Apache-2.0 | 1 public workflow | 仅索引 · 上游可访问 |
| [nobodywho-ooo/nobodywho](https://github.com/nobodywho-ooo/nobodywho) | 1,675 | NobodyWho 本地推理绑定与当前 API 的消费文档导航技能。 | EUPL-1.2 | 1 public documentation router; 3 maintenance guides excluded | 仅索引 · 上游可访问 |
| [Open330/barshelf](https://github.com/Open330/barshelf) | 2 | BarShelf 原生 macOS 菜单栏组件创作指南，包含宿主 API 发现、权限范围与校验。 | MIT | 1 widget-authoring workflow | 仅索引 · 上游可访问 |
| [OrgMentem/papio](https://github.com/OrgMentem/papio) | 2 | 通过本地 CLI 获取学术 PDF 的工作流，区分开放或有权访问、文档身份复核与预览后文献库归档。 | MIT | 1 public workflow; 1 internal release guide excluded | 仅索引 · 上游可访问 |
| [OUATILANAS/journal-lens](https://github.com/OUATILANAS/journal-lens) | 0 | 通过本地 CLI 研究期刊，区分索引证明权威、指标年份及收稿至录用日期样本的工作流。 | MIT | 1 installed workflow template | 仅索引 · 上游可访问 |
| [owner888/apkx](https://github.com/owner888/apkx) | 0 | APKX Android 检查、重打包及有界设备调试 CLI 指南。 | MIT | 1 CLI workflow | 仅索引 · 上游可访问 |
| [poppopa/qyc-skills](https://github.com/poppopa/qyc-skills) | 0 | 通用学习教练及极客时间课程大纲适配器，区分公开介绍、付费正文访问和用户确认的学习计划。 | MIT | 1 core workflow + 1 course adapter | 仅索引 · 上游可访问 |
| [pureartisan/dev-disk-doctor](https://github.com/pureartisan/dev-disk-doctor) | 1 | 开发机磁盘诊断工作流，区分只读扫描与逐项确认的清理动作。 | MIT | 1 disk-diagnosis workflow | 仅索引 · 上游可访问 |
| [qjy0128/sgen](https://github.com/qjy0128/sgen) | 0 | sgen 图像视频生成 CLI 指南，包含本地任务恢复及提供方配置。 | MIT | 1 media-generation workflow | 仅索引 · 上游可访问 |
| [rkrug/zotero-backup](https://github.com/rkrug/zotero-backup) | 0 | 围绕条目键保留、备份检查、恢复预览和旧备份清理边界的 Zotero 文献库工作流。 | MIT | 1 public workflow | 仅索引 · 上游可访问 |
| [schedchie/plugins](https://github.com/schedchie/plugins) | 1 | Schedchie 托管 MCP 社交排程、审批与账号操作指南。 | MIT | 1 consumer workflow | 仅索引 · 上游可访问 |
| [scottmss/hse-nz-au-skills](https://github.com/scottmss/hse-nz-au-skills) | 3 | 按领域与行业插件分发的新西兰、澳大利亚职业安全起草和分析指南库，代表条目为通用鱼骨分析流程。 | Apache-2.0 | 47 role/task guides + 1 router across 8 packs | 仅索引 · 上游可访问 |
| [Solder-labs/claude-solder](https://github.com/Solder-labs/claude-solder) | 0 | Solder Labs 的 Svelte 5 图表仪表盘与流程编辑器消费技能插件。 | MIT | 2 package-use workflows | 仅索引 · 上游可访问 |
| [sonic0002/pikabo](https://github.com/sonic0002/pikabo) | 10 | Pikabo Chrome 扩展测试消费流程，包含浏览上下文检查与产物复核。 | MIT | 1 consumer workflow; 1 mirror and 1 release helper excluded | 仅索引 · 上游可访问 |
| [Stock-Compass/stock-compass-plugin](https://github.com/Stock-Compass/stock-compass-plugin) | 1 | Stock Compass 的账号记录与产品指南，涉及观察列表、日志、策略和预览确认式修改。 | MIT | 1 account/product workflow | 仅索引 · 上游可访问 |
| [studiometa/foehn-framework](https://github.com/studiometa/foehn-framework) | 7 | Føhn 原生包指南，覆盖 WordPress 框架使用、ACF 集成和 Vite 资源连接。 | MIT | 3 package consumer guides | 仅索引 · 上游可访问 |
| [tahodev/baodao-skill](https://github.com/tahodev/baodao-skill) | 2 | 利用公开资料进行台湾日常查询和计算的技能集，多数路线免密钥，部分官方数据路线需要免费授权码。 | MIT | 27 public lookup/calculation workflows | 仅索引 · 上游可访问 |
| [taoshijie111/codex-hpc](https://github.com/taoshijie111/codex-hpc) | 0 | 面向 Codex 本地执行器的 HPC 技能与 MCP 集成，覆盖 SSH 会话、Slurm/普通服务器作业、断点续传和有界状态查询。 | MIT | 1 public operation workflow | 仅索引 · 上游可访问 |
| [ThomasRayvol/viraldar-agent](https://github.com/ThomasRayvol/viraldar-agent) | 0 | Viraldar 内容创作流程：细分领域研究、本地媒体制作、排程及经批准的 TikTok 草稿。 | Apache-2.0 | 1 creation workflow | 仅索引 · 上游可访问 |
| [trstdata/trustdata-integrations](https://github.com/trstdata/trustdata-integrations) | 0 | TrustData 分析 MCP 导航指南，包含指标解读、因果边界和写权限处理。 | MIT | 1 analytics workflow/router | 仅索引 · 上游可访问 |
| [Vaspyyy/pulse](https://github.com/Vaspyyy/pulse) | 0 | Pulse 面向编码代理的 Linux 主机负载观察与有界资源测量指南。 | GPL-3.0-or-later | 1 monitoring workflow | 仅索引 · 上游可访问 |
| [vike-io/vike-data-cli](https://github.com/vike-io/vike-data-cli) | 1 | Vike Data API CLI 的钱包、市场、告警与数据研究工作流。 | MIT | 47 public guide files including an umbrella router | 仅索引 · 上游可访问 |
| [Weisg1999/energy-skills](https://github.com/Weisg1999/energy-skills) | 3 | 涵盖电力市场、电价、电费及储能等分析的中文能源领域指令库；代表审阅电价电费工作流，并明确保留非商业限制。 | CC-BY-NC-4.0 | 9 instructional workflows; language/generated views excluded | 仅索引 · 上游可访问 |
| [Wexop/atelier](https://github.com/Wexop/atelier) | 0 | Atelier 程序化图像创作及 CLI 渲染检查工作流，附风格参考和 Claude 分发镜像。 | MIT | 1 authoring guide | 仅索引 · 上游可访问 |
| [Whosekey-Labs/career-skill](https://github.com/Whosekey-Labs/career-skill) | 0 | 韩语求职工作流，按阶段组织个人条件、职位检索、公司分析、申请草稿及可选提醒。 | MIT | 1 staged workflow/router | 仅索引 · 上游可访问 |
| [xiaofengShi/paper-reading-skill](https://github.com/xiaofengShi/paper-reading-skill) | 11 | 从完整论文来源出发，按阅读深度生成离线图文 HTML 解释与 Markdown 审计源的指令工作流。 | MIT | 1 public workflow | 仅索引 · 上游可访问 |
| [xngg1021/academic-research-kernel](https://github.com/xngg1021/academic-research-kernel) | 1 | 围绕证据状态、可复现性与稿件检查的学术研究内核工作流库，代表条目为文献监控，采用自定义来源谱系许可。 | LicenseRef-Source-Lineage-1.0 | 14 distributed workflows | 仅索引 · 上游可访问 |
| [YangLiu68/sim-env-builder](https://github.com/YangLiu68/sim-env-builder) | 2 | 包含用户场景确认、资源署名、MuJoCo/Isaac 路由及渲染、物理检查的机器人和强化学习仿真环境工作流。 | MIT | 1 public workflow | 仅索引 · 上游可访问 |
| [yuiseki/GeoAI-master-skills](https://github.com/yuiseki/GeoAI-master-skills) | 3 | 日文 GeoAI 研究工作流库，覆盖空间分析、评价与有证据的结果报告；第三方界面及语言辅助条目单独排除。 | Apache-2.0 | 50 scoped workflows + 5 imported helpers excluded | 仅索引 · 上游可访问 |
| [zhiganov/impact-to-funding](https://github.com/zhiganov/impact-to-funding) | 2 | 用于探索贡献方向、证据审阅和支持材料草拟的工作流，保留公私边界并分别记录文字与软件许可。 | CC-BY-SA-4.0 AND MIT | 1 public workflow with optional reference/tool surfaces | 仅索引 · 上游可访问 |
| [airdropfi/growfast-cursor-kit](https://github.com/airdropfi/growfast-cursor-kit) | 0 | GrowFast Cursor/Grok 的线索研究和 Reddit 监听草稿流程。 | MIT | 2 public workflows | 仅索引 · 上游可访问 |
| [akashdhruv/HPC-Lab-SC26](https://github.com/akashdhruv/HPC-Lab-SC26) | 0 | 包含科学家审批和证据检查的 HPC 智能体流程教程，提供代码翻译及混合精度优化阶段契约。 | Apache-2.0 | 3 stage workflows + 1 status helper | 仅索引 · 上游可访问 |
| [Ayanzadeh93/ios-black-box](https://github.com/Ayanzadeh93/ios-black-box) | 0 | iOS 真机证据工具包，涵盖任务设计、调试屏幕音频追踪及传感器回放。 | MIT | 3 companion test/capture workflows | 仅索引 · 上游可访问 |
| [bl4ko/clanker-ui](https://github.com/bl4ko/clanker-ui) | 2 | Clanker UI Web 组件的公开使用指南。 | MIT | 1 public consumer guide | 仅索引 · 上游可访问 |
| [brekkylab/backlot](https://github.com/brekkylab/backlot) | 226 | Backlot 企业 API 仿真流程，用于基于语料的连接器及 ACL 测试。 | Apache-2.0 | 1 public consumer workflow; 2 maintenance entries excluded | 仅索引 · 上游可访问 |
| [brteja1/mathematical-abstractions](https://github.com/brteja1/mathematical-abstractions) | 0 | 带渐进检索指南的数学抽象目录，用于发现契约、映射实现及设计代数性质测试。 | MIT | 6 public workflow guides | 仅索引 · 上游可访问 |
| [cameronabrams/htpolynet](https://github.com/cameronabrams/htpolynet) | 36 | 随 htpolynet 分发的操作指南，用于准备和分析交联聚合物原子模拟配置及集群运行。 | MIT | 1 bundled consumer workflow | 仅索引 · 上游可访问 |
| [CupThread/CupThreadAgenticCoding](https://github.com/CupThread/CupThreadAgenticCoding) | 2 | CupThread API、CLI 和移动 SDK 的公开集成指南。 | MIT | 6 public integration guides | 仅索引 · 上游可访问 |
| [docsor1212/cite-holmes](https://github.com/docsor1212/cite-holmes) | 0 | 区分来源存在性、可达性、语义支持和待人工复核信号的研究与引文核查工作流。 | MIT | 1 public research/verification workflow | 仅索引 · 上游可访问 |
| [Elforama/testbuddy](https://github.com/Elforama/testbuddy) | 0 | TestBuddy 面向 Apple 平台 UI 测试和模拟器的消费者流程。 | Apache-2.0 | 1 public workflow in 2 delivery views | 仅索引 · 上游可访问 |
| [equinor/neqsim](https://github.com/equinor/neqsim) | 169 | 带公开领域技能生态的流程模拟库，代表输入校验指南区分单位、模型依据和建模顺序。 | Apache-2.0 | 140 mixed core guides; 46 paper-lab variants separate | 仅索引 · 上游可访问 |
| [Firepanda415/research-and-scientific-lib-skills](https://github.com/Firepanda415/research-and-scientific-lib-skills) | 1 | 包含明确来源改编、定制工程模式和基准论文工作流的科研与科学软件插件集合。 | MIT AND CC-BY-4.0 AND CC-BY-SA-4.0 AND CC-BY-NC-SA-4.0 | 31 mixed workflow/mode guides; adapted sources explicit | 仅索引 · 上游可访问 |
| [Furox-Art/axiomize](https://github.com/Furox-Art/axiomize) | 9 | 围绕明确假设、带单位参数、候选模型比较和可复现证据交付的数学建模工作流。 | MIT | 1 public modelling workflow | 仅索引 · 上游可访问 |
| [Furox-Art/quantum-reasoning-skill](https://github.com/Furox-Art/quantum-reasoning-skill) | 4 | 以证据比较、休眠分支恢复和明确评测边界为核心的多假设推理协议。 | MIT | 1 public reasoning protocol | 仅索引 · 上游可访问 |
| [Goldziher/skif](https://github.com/Goldziher/skif) | 9 | Skif 面向 JavaScript 单仓多包的依赖检查、安全修复与迁移消费流程。 | MIT | 1 dependency workflow | 仅索引 · 上游可访问 |
| [ikku47/joyboy](https://github.com/ikku47/joyboy) | 0 | Joyboy 以代码制作视频、音频和旁白的公开流程。 | MIT | 1 public production guide | 仅索引 · 上游可访问 |
| [iolairus/borderlint](https://github.com/iolairus/borderlint) | 10 | Borderlint 消费者 AI 数据流新增前检查指南。 | MIT | 1 consumer workflow; 6 maintenance helpers excluded | 仅索引 · 上游可访问 |
| [jackchuka/gh-owned](https://github.com/jackchuka/gh-owned) | 1 | Gh-owned 消费者仓库职责及拉取请求分诊指南。 | MIT | 1 GitHub workflow | 仅索引 · 上游可访问 |
| [jagreehal/awaitly](https://github.com/jagreehal/awaitly) | 1 | Awaitly 工作流分析、实现模式和可视化的公开指南。 | MIT | 3 public consumer guides | 仅索引 · 上游可访问 |
| [jpalmer37/agentic-work](https://github.com/jpalmer37/agentic-work) | 0 | 面向科学数据处理和可视化的可安装工作流指南，代表条目为可移植 Nextflow DSL2 流水线设计。 | MIT | 5 public workflows | 仅索引 · 上游可访问 |
| [jtmoon79/super-speedy-syslog-searcher](https://github.com/jtmoon79/super-speedy-syslog-searcher) | 63 | S4 面向消费者的日志搜索指南，按时间过滤多文件并建立事件时间线。 | MIT | 1 consumer workflow; 1 maintenance guide excluded | 仅索引 · 上游可访问 |
| [kamiazya/whiteboard](https://github.com/kamiazya/whiteboard) | 10 | Whiteboard 插件的共享图解、共同创作与谨慎工作区审计消费流程。 | Apache-2.0 | 3 public plugin workflows; 20 maintenance helpers excluded | 仅索引 · 上游可访问 |
| [kesslerio/dialpad-skill](https://github.com/kesslerio/dialpad-skill) | 2 | Dialpad 短信和语音通话公开流程，包含发送台账约定。 | MIT | 1 public workflow | 仅索引 · 上游可访问 |
| [Khoshkhah/duckOSM](https://github.com/Khoshkhah/duckOSM) | 2 | 将 OpenStreetMap 构建为 DuckDB 路网的技能，覆盖按模式路由和仿真、GIS 导出，并提示 ID 与单位边界。 | MIT | 1 public workflow | 仅索引 · 上游可访问 |
| [kingpanther13/Hubitat-local-MCP-server](https://github.com/kingpanther13/Hubitat-local-MCP-server) | 19 | Hubitat MCP 的可选公开用户技能，覆盖设备辨识、自动化规则和中枢管理，随附安全与规则参考。 | MIT | 1 public consumer skill; 1 root development reference excluded | 仅索引 · 上游可访问 |
| [koona-project/books-addons](https://github.com/koona-project/books-addons) | 0 | Koona Books 受限运行环境的插件编写指南。 | MIT | 1 public addon-authoring workflow | 仅索引 · 上游可访问 |
| [leduyphuc1702/infopath-afterlife-forge](https://github.com/leduyphuc1702/infopath-afterlife-forge) | 0 | InfoPath Afterlife Rovo 指南，按证据安排迁移并在授权后创建 JSM 表单。 | MIT | 1 Rovo consumer workflow | 仅索引 · 上游可访问 |
| [LiXizhi/keepworkExtension](https://github.com/LiXizhi/keepworkExtension) | 0 | Keepwork 公开的 Paracraft 世界创建流程，带打包的智能体验证配套。 | MIT | 1 public creation workflow plus 1 packaged verification companion; 1 maintenance entry excluded | 仅索引 · 上游可访问 |
| [Mng12345/model-by-coding](https://github.com/Mng12345/model-by-coding) | 0 | 从照片比例构建代码三维模型，结合匹配视角复核及可选拆解视频、GIF 交付的工作流。 | MIT | 1 public workflow | 仅索引 · 上游可访问 |
| [ModernRelay/omnigraph](https://github.com/ModernRelay/omnigraph) | 2,064 | Omnigraph 图数据库和云端操作的消费者指南。 | MIT | 1 public operating guide | 仅索引 · 上游可访问 |
| [nkeikon/tifviewer](https://github.com/nkeikon/tifviewer) | 105 | 通过图形化 viewtif CLI 按用户需求快速预览栅格的指南，说明无显示环境和大图限制。 | MIT | 1 public workflow | 仅索引 · 上游可访问 |
| [npstorey/civic-ai-tools](https://github.com/npstorey/civic-ai-tools) | 48 | 保留会话、工具来源及预览、披露边界的城市数据分析记录发布指南，旧 evidence 命令为别名。 | MIT | 1 public publication workflow + 1 deprecated alias | 仅索引 · 上游可访问 |
| [okdataapi/skills](https://github.com/okdataapi/skills) | 0 | Okdata 社交公开数据研究与按次付费服务接入指南。 | MIT | 7 public guides, including setup and task companions | 仅索引 · 上游可访问 |
| [openclaw/crabbox](https://github.com/openclaw/crabbox) | 1,532 | Crabbox 一次性测试构建计算机的消费者快速入门与完整操作指南。 | MIT | 2 public guides; 2 delivery copies and 1 maintenance entry excluded | 仅索引 · 上游可访问 |
| [PETERFEE/LearnEveryThing](https://github.com/PETERFEE/LearnEveryThing) | 0 | 使用明确标注时点的资源目录、证据分级推荐及可测量项目成果制定嵌入式、机器人学习计划的技能。 | MIT | 1 public learning workflow | 仅索引 · 上游可访问 |
| [Philipjj609/mneme](https://github.com/Philipjj609/mneme) | 0 | Mneme 声明日志记忆指南，覆盖带来源的召回、采集及保留历史的更新。 | MIT OR Apache-2.0 | 1 consumer memory workflow | 仅索引 · 上游可访问 |
| [pixiteapps/partforge](https://github.com/pixiteapps/partforge) | 3 | 提供智能体交互指南的参数化 CAD 框架，通过受令牌约束的本地视图点击消除编辑歧义。 | MIT | 1 public interaction workflow | 仅索引 · 上游可访问 |
| [Ran2424/transportx-agent](https://github.com/Ran2424/transportx-agent) | 7 | 按版本封装技能模块的交通分析桌面环境，代表 CAD 协作指南使用修订绑定的共享视图。 | AGPL-3.0-only | 5 capability guides + 1 optional workflow; 1 demo and 1 authoring guide excluded | 仅索引 · 上游可访问 |
| [samline/utils](https://github.com/samline/utils) | 0 | Samline 的浏览器 JavaScript 分包集成指南，覆盖防抖、可见性和字符串。 | MIT | 3 public package guides; 11 maintenance and 2 fixtures excluded | 仅索引 · 上游可访问 |
| [scitex-ai/scitex-ssh](https://github.com/scitex-ai/scitex-ssh) | 1 | 随 SciTeX SSH 分发的 SSH 操作技能索引，路由命令、复制、会话和隧道文档。 | AGPL-3.0-only | 1 packaged index/router; 11 contributor guides excluded | 仅索引 · 上游可访问 |
| [sdegenaar/liquid_glass_widgets](https://github.com/sdegenaar/liquid_glass_widgets) | 836 | Liquid Glass Widgets 的 Flutter 组件与渲染消费者指南。 | MIT | 1 public SDK guide | 仅索引 · 上游可访问 |
| [SiddhuYen/eitri](https://github.com/SiddhuYen/eitri) | 1 | 路由本地域及托管跨域工作空间的硬件设计插件，明确保留源码可用许可与数据上传边界。 | FSL-1.1-MIT | 7 domain/workspace workflows + 1 router | 仅索引 · 上游可访问 |
| [songalobung/ai-student-tutor-skill](https://github.com/songalobung/ai-student-tutor-skill) | 1 | 包含前置知识诊断、自适应教学、学术诚信规则及可选宿主分发包的模块化学业辅导工作流。 | Apache-2.0 | 1 canonical tutor workflow; generated Manus adapter excluded | 仅索引 · 上游可访问 |
| [stilwellc/text2print](https://github.com/stilwellc/text2print) | 2 | 按目录组合纹理和形状、生成 Bambu Studio 项目的设计工作流，区分预览、切片与真实打印操作。 | MIT | 1 public workflow | 仅索引 · 上游可访问 |
| [tako-sh/tako](https://github.com/tako-sh/tako) | 72 | Tako CLI 及 Go、JavaScript、Rust SDK 的公开任务指南。 | MIT | 4 canonical guides; 12 identical delivery copies and 1 maintenance guide excluded | 仅索引 · 上游可访问 |
| [Tianjian/paperivore](https://github.com/Tianjian/paperivore) | 0 | 用于 Windows 建模、网格、求解和报告流水线的 CAD/CAE 作业指南，保留未验证及失败状态。 | MIT | 1 public operational workflow | 仅索引 · 上游可访问 |
| [twentyhq/twenty](https://github.com/twentyhq/twenty) | 60,866 | Twenty 面向应用开发和工作区 MCP 的规范公开技能包。 | AGPL-3.0 | 5 canonical public guides in a buildable distribution package | 仅索引 · 上游可访问 |
| [twzrd-sol/twzrd-trust](https://github.com/twzrd-sol/twzrd-trust) | 0 | TWZRD 智能体服务信任发现与付款路由指南。 | MIT | 1 public workflow in 2 identical delivery views | 仅索引 · 上游可访问 |
| [udondan/anton](https://github.com/udondan/anton) | 4 | Anton 学习档案、作业和进度的消费者操作指南。 | MIT | 1 public consumer workflow | 仅索引 · 上游可访问 |
| [v0l/gcad](https://github.com/v0l/gcad) | 2 | 通过编写、检查及渲染循环处理零件、装配、仿真和导出任务的参数化 CAD 指南。 | GPL-3.0-or-later | 1 public workflow/router; 1 historical benchmark copy excluded | 仅索引 · 上游可访问 |
| [xability/maidr-skill](https://github.com/xability/maidr-skill) | 0 | MAIDR 无障碍图表路由与验证的公开流程。 | GPL-3.0-or-later | 1 public accessibility workflow | 仅索引 · 上游可访问 |
| [xaviigna/openfactura](https://github.com/xaviigna/openfactura) | 0 | Open Factura 萨尔瓦多电子发票的连接、开票、错误及 webhook 消费指南。 | MIT | 4 consumer workflows | 仅索引 · 上游可访问 |
| [Y-Watanabe11/pcb-guardrails](https://github.com/Y-Watanabe11/pcb-guardrails) | 0 | 在交付前按原理图、网表及厂商规则检查 PCB 实际制造导出文件的智能体清单。 | MIT | 1 public checking workflow | 仅索引 · 上游可访问 |
| [abhishekrai43/electron-msstore](https://github.com/abhishekrai43/electron-msstore) | 0 | Electron 微软商店打包流程与 appx 配置检查技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [adrianTroop/VibeSecSkill](https://github.com/adrianTroop/VibeSecSkill) | 0 | 只读 Web 应用安全审计技能，包含四十八项代码检查与明确报告格式。 | MIT | 1 | 仅索引 · 上游可访问 |
| [alikarami76/keygraph](https://github.com/alikarami76/keygraph) | 3 | 为 SQL 消费者提供确定性的数据库结构、连接路径和业务语义工作流。 | MIT | 1 | 仅索引 · 上游可访问 |
| [amankaushik481/minidev-ui](https://github.com/amankaushik481/minidev-ui) | 2 | MiniDev UI 消费者技能，用语义令牌选择并安装 React 组件。 | MIT | 1 | 仅索引 · 上游可访问 |
| [AndrewBrown-USDA/aigb-skills-usda](https://github.com/AndrewBrown-USDA/aigb-skills-usda) | 7 | 面向 USDA 工作流的打包技能、离线安装器与目录，覆盖农业数据发现、GIS、证据研究和软件交付。 | MIT AND CC0-1.0 | 43 packaged skill entries | 仅索引 · 上游可访问 |
| [ArtemKorchunov/lidocaine](https://github.com/ArtemKorchunov/lidocaine) | 0 | MacBook 合盖运行与温度看门狗操作技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Aryalmilan-max/dharma-os-nepal](https://github.com/Aryalmilan-max/dharma-os-nepal) | 1 | 面向尼泊尔的证据工作流，覆盖工程无障碍、采购、银行、学校、小企业和研究，并附离线来源库。 | MIT | 100 task skills and 1 umbrella router | 仅索引 · 上游可访问 |
| [baryonlabs/elixir-security-audit](https://github.com/baryonlabs/elixir-security-audit) | 1 | Elixir/Phoenix 安全扫描、可达性分类、修复与验证工作流。 | MIT | 1 | 仅索引 · 上游可访问 |
| [beiryu/vn-skills](https://github.com/beiryu/vn-skills) | 0 | 十一项越南业务技能，以离线核心工具处理地址、身份号码、假期、金额、农历、发票及 VietQR。 | MIT | 11 public skills | 仅索引 · 上游可访问 |
| [boan-anbo/daihum-workspace](https://github.com/boan-anbo/daihum-workspace) | 0 | 数字人文工作区，分发实体抽取、批注、语法、知识查询和变更审阅等可复用代理工作流。 | MIT | 5 consumer workflows in legacy .md packaging | 仅索引 · 上游可访问 |
| [borealBytes/my-farm-advisor-skills](https://github.com/borealBytes/my-farm-advisor-skills) | 12 | 农业咨询、育种试验和数量遗传学技能族，配有分层数据流水线及示例工作流。 | MIT AND Apache-2.0 | 3 public skill-family entrypoints | 仅索引 · 上游可访问 |
| [brilliantdirectories/brilliant-directories-mcp](https://github.com/brilliantdirectories/brilliant-directories-mcp) | 20 | Brilliant Directories 官方分发的内容调研与发布 Claude 技能。 | MIT | 1 content workflow in declared scope | 仅索引 · 上游可访问 |
| [brunosouzas/agent-skills](https://github.com/brunosouzas/agent-skills) | 0 | MuleSoft 专项技能，覆盖 DataWeave、MUnit、Mule 应用与连接器开发。 | Apache-2.0 | 4 | 仅索引 · 上游可访问 |
| [ccromp/marcora-mcp](https://github.com/ccromp/marcora-mcp) | 0 | 面向品牌语境、内容计划与协作营销流程的 Marcora 托管服务消费者技能。 | MIT | 1 canonical public consumer; 1 byte-identical Cursor mirror; 1 directory symlink | 仅索引 · 上游可访问 |
| [cmudrc/engineering-design-skills](https://github.com/cmudrc/engineering-design-skills) | 0 | 八项实体产品工程设计草案技能，涵盖制造装配审阅、原型、优化建模及量产爬坡。 | MIT | 8 public design-method skills | 仅索引 · 上游可访问 |
| [cyberuni/cyber-asana](https://github.com/cyberuni/cyber-asana) | 2 | 随 cyber-asana 插件分发的 Asana 初始化、迭代设置与本地同步工作流。 | MIT | 3 valid leaf workflows; 2 routers; 2 redirect aliases; 1 invalid entry excluded | 仅索引 · 上游可访问 |
| [dexter826/codebase-setup](https://github.com/dexter826/codebase-setup) | 1 | 仓库初始化技能，检查现状、规划获准的基线改动并验证工具链。 | MIT | 1 | 仅索引 · 上游可访问 |
| [DigitalHumanitiesCraft/agentic-governance-vault](https://github.com/DigitalHumanitiesCraft/agentic-governance-vault) | 0 | 公开的 Obsidian 研究治理库，附有来源支撑治理和带引文演示文稿两项工作流。 | CC-BY-4.0 AND MIT | 2 consumer workflows | 仅索引 · 上游可访问 |
| [DigitalHumanitiesCraft/knowledge-context-agentic-engineering](https://github.com/DigitalHumanitiesCraft/knowledge-context-agentic-engineering) | 0 | 配套双语研究教学材料的三项本地知识工作流水线：邮件脱敏、PDF 转换和语音转写。 | CC-BY-4.0 | 3 installable local pipeline skills | 仅索引 · 上游可访问 |
| [DigitalHumanitiesCraft/promptotyping-skill](https://github.com/DigitalHumanitiesCraft/promptotyping-skill) | 4 | 可安装的数字人文研究技能，用于探索数据、整理项目知识并产出可审阅的研究制品。 | MIT | 1 modular public skill | 仅索引 · 上游可访问 |
| [dongshu710/doc-qa-assistant](https://github.com/dongshu710/doc-qa-assistant) | 0 | 记忆文档应用的本地笔记读取、搜索、保存与导出技能。 | MIT | 1 packaged consumer skill | 仅索引 · 上游可访问 |
| [duy211099/layered-phoenix-skills](https://github.com/duy211099/layered-phoenix-skills) | 0 | 从已署名 Rails 分层设计流程改编的 Phoenix 架构技能，加入 Elixir 边界与实践。 | MIT | 1 | 仅索引 · 上游可访问 |
| [dweekly/rcsd-meetings](https://github.com/dweekly/rcsd-meetings) | 1 | 社区学区数据档案，分发 Web 与本地代理研究指南，处理学校、政策、会议及供应商付款问题。 | MIT | 1 consumer research workflow with web/local variants | 仅索引 · 上游可访问 |
| [edgible-org/card-kit](https://github.com/edgible-org/card-kit) | 1 | 面向 Edgible 自托管应用卡片选择、部署和维护的消费者工作流。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Emirhan-1111/technical-drawing](https://github.com/Emirhan-1111/technical-drawing) | 0 | 工程制图代理技能，配套 Python 库及 STEP 命令行，指导生成、检查和交付制造图纸。 | MIT | 1 public skill | 仅索引 · 上游可访问 |
| [Funz/fz](https://github.com/Funz/fz) | 2 | 参数化科学计算框架，附有模拟封装、参数扫描、自适应试验和结果收集代理技能。 | BSD-3-Clause | 1 public framework skill | 仅索引 · 上游可访问 |
| [gxxk-dev/ZaaS](https://github.com/gxxk-dev/ZaaS) | 0 | 通过本机只读适配器检索掌问硬件资料、校验 MicroPython 并组织激光与 CAD 工作。 | AGPL-3.0-only | 1 | 仅索引 · 上游可访问 |
| [haidrrrry/claude-remotion-skill](https://github.com/haidrrrry/claude-remotion-skill) | 999 | 带渲染与逐帧目视检查关卡的 Remotion 动效消费者技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [hengshu-credit/hscredit](https://github.com/hengshu-credit/hscredit) | 23 | 覆盖分箱、筛选、建模、规则、绘图和报告的信贷风控工具箱消费者技能。 | MIT | 7 leaf workflows; 1 router | 仅索引 · 上游可访问 |
| [husams/clang-tracer](https://github.com/husams/clang-tracer) | 0 | 面向 Clang Tracer Python API、有界事件采集与原生状态恢复的消费者技能。 | Apache-2.0 WITH LLVM-exception | 1 Python consumer entry in declared scope | 仅索引 · 上游可访问 |
| [hypurr-inc/hyperliquid-cli](https://github.com/hypurr-inc/hyperliquid-cli) | 8 | 面向 Aeon 的 Hyperliquid 账户简报和市场阈值监测只读消费者技能。 | MIT | 2 Aeon consumer skills | 仅索引 · 上游可访问 |
| [jangtrinh/design-os-studio](https://github.com/jangtrinh/design-os-studio) | 92 | 面向 DESIGN:OS Studio 本地设计、MCP 编辑与视觉检查的消费者入口。 | PolyForm-Shield-1.0.0 | 1 public consumer router | 仅索引 · 上游可访问 |
| [kulminaator/taskman](https://github.com/kulminaator/taskman) | 0 | 可移植任务管理技能，将小步骤计划落盘并依状态文件逐项执行。 | MIT | 1 | 仅索引 · 上游可访问 |
| [lionelee/scifig](https://github.com/lionelee/scifig) | 0 | 科学制图代理技能，包含安装器、图表导出工具、OCR 复核流程和带日期的期刊政策参考。 | MIT AND CC-BY-4.0 | 1 public skill | 仅索引 · 上游可访问 |
| [LucaKaufmann/keyloom](https://github.com/LucaKaufmann/keyloom) | 0 | ZSA Voyager 键盘布局导入、人体工学审查及草稿编辑技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [marlonsonsamulesson888/packaging-3d-proofread](https://github.com/marlonsonsamulesson888/packaging-3d-proofread) | 0 | 包装效果图校对流程，结合视觉证据与版本化本地检查记录。 | MIT | 1 | 仅索引 · 上游可访问 |
| [marlonsonsamulesson888/packaging-design-workflow](https://github.com/marlonsonsamulesson888/packaging-design-workflow) | 1 | 包含来稿检查、设计打样与印刷交付关卡的包装设计流程技能。 | MIT | 3 | 仅索引 · 上游可访问 |
| [marlonsonsamulesson888/product-lighting-library](https://github.com/marlonsonsamulesson888/product-lighting-library) | 0 | 包含十种概念视觉参考的产品与包装灯光比较技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Nevysha/design-system](https://github.com/Nevysha/design-system) | 0 | 指导消费者使用 Nevysha React/Tailwind 组件及语义设计令牌的技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [OleksiyPenkov/aps-operator-skill](https://github.com/OleksiyPenkov/aps-operator-skill) | 0 | 面向 APS MCP 的 PVD 设备操作技能，涵盖拓扑发现、配方审阅、单位处理、执行边界和联锁检查。 | CC-BY-4.0 AND MIT | 1 public operator skill | 仅索引 · 上游可访问 |
| [PiniShv/MergeStory](https://github.com/PiniShv/MergeStory) | 3 | 把拉取请求或分支转成有事实依据的旁白审阅视频的消费者技能。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [qiakai/air-chart](https://github.com/qiakai/air-chart) | 1 | 空气质量代理技能，使用 Shell 工具检索 OpenAQ 测量值，并通过 x-cmd Draw 生成图表链接。 | MIT | 1 public skill | 仅索引 · 上游可访问 |
| [Ryan9438/Deterline](https://github.com/Ryan9438/Deterline) | 1 | 包含暂存写入、备份与恢复工作流的 UNDERTALE 存档和本地模组消费者技能。 | AGPL-3.0-only | 1 | 仅索引 · 上游可访问 |
| [sallaumen/elixir-agent-kit](https://github.com/sallaumen/elixir-agent-kit) | 1 | 通过 Mix 依赖分发的版本化 Elixir 智能体实践库，包含三十八个工作流。 | MIT | 38 | 仅索引 · 上游可访问 |
| [shardpilot/shardpilot-go](https://github.com/shardpilot/shardpilot-go) | 0 | 面向 ShardPilot Go 服务端 SDK 消费者的分析、同意状态、远程配置和崩溃上报集成技能。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [SimantaDH/skill](https://github.com/SimantaDH/skill) | 0 | PressReady 书稿格式与审阅技能，面向 Bloomsbury 和 Routledge，涵盖文献、插图及提交规划。 | CC-BY-NC-4.0 | 1 public modular skill | 仅索引 · 上游可访问 |
| [skadauke/redlines](https://github.com/skadauke/redlines) | 1 | 在 Redlines 中对 Markdown 文档执行修订与评论的工作流。 | MIT | 1 logical skill; 3 client views | 仅索引 · 上游可访问 |
| [starceas/knuaf-doc](https://github.com/starceas/knuaf-doc) | 0 | 面向韩国农水产大学的论文与务农计划起草、核查流程，保存本地来源记录，并明确 DOCX、HWPX 与电子表格的支持边界。 | MIT | 1 public consumer workflow; plugin and major-specific references are delivery/support surfaces | 仅索引 · 上游可访问 |
| [tazbirs/talking-head-editor](https://github.com/tazbirs/talking-head-editor) | 0 | 面向孟加拉语与英语口播视频的转写、动效编辑和导出检查技能。 | MIT AND OFL-1.1 | 1 | 仅索引 · 上游可访问 |
| [theboyknowsclass/claude-skills](https://github.com/theboyknowsclass/claude-skills) | 0 | 围绕 SolidCraft/FreeCAD MCP 的 CAD 环境配置与 Gridfinity 技能，包含明确安装验证。 | MIT | 2 | 仅索引 · 上游可访问 |
| [TMLlaboratory/cite-resolve](https://github.com/TMLlaboratory/cite-resolve) | 0 | 书目核验代理技能，配套标准库解析器，连接 Crossref、DataCite、arXiv 等注册库。 | MIT | 1 public skill | 仅索引 · 上游可访问 |
| [Vivswan/poplin](https://github.com/Vivswan/poplin) | 1 | 在用户自有 Cloudflare 安装中默认私密发布静态站点的消费者技能。 | LicenseRef-Individual-and-Small-Organization-1.1.0 | 1 | 仅索引 · 上游可访问 |
| [w1ne/kernelCAD-web](https://github.com/w1ne/kernelCAD-web) | 36 | kernelCAD 公开插件中的设计比较、制造准备与基于证据的 CAD 工作流。 | MIT | 6 public plugin entries | 仅索引 · 上游可访问 |
| [yuvrajangadsingh/brandmd](https://github.com/yuvrajangadsingh/brandmd) | 72 | 提取网站设计令牌并生成 DESIGN.md 与可选智能体规则的技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [27painter/dsh-sw-cad](https://github.com/27painter/dsh-sw-cad) | 15 | 包含原创AutoCAD技能和固定外部SolidWorks/MCP依赖的Windows CAD集成。 | MIT | 1 bundled original skill + external integrations | 仅索引 · 上游可访问 |
| [aiwithjash/commerce-os](https://github.com/aiwithjash/commerce-os) | 0 | 电商增长技能，通过随包手册串联策略、文案、获客、留存和店铺实现。 | MIT | 1 public routing skill; 13 advertised pillars are not separate skills | 仅索引 · 上游可访问 |
| [billgabito/vitruvium](https://github.com/billgabito/vitruvium) | 0 | 机械设计技能，覆盖需求、CAD、工程分析、制造和独立复核。 | MIT | 1 public workflow skill | 仅索引 · 上游可访问 |
| [boundlessend/ru-science-search](https://github.com/boundlessend/ru-science-search) | 0 | 通过CyberLeninka和OpenAlex检索俄文与国际论文，并说明访问与速率边界。 | BSD-3-Clause | 1 | 仅索引 · 上游可访问 |
| [bzzzwa/research-log-skill](https://github.com/bzzzwa/research-log-skill) | 0 | 维护任务记录、来源快照、决策日志并支持跨机器接续的社科研究记录技能。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [castorhrio/dwg2pdf-toolkit](https://github.com/castorhrio/dwg2pdf-toolkit) | 0 | 本机DWG/DXF分页矢量PDF转换技能，处理中文字体并要求抽查。 | MIT | 1 | 仅索引 · 上游可访问 |
| [efaimo-ai/honest-chart](https://github.com/efaimo-ai/honest-chart) | 0 | 图表制作与审查技能，要求几何与数据成比例并回读渲染值验证。 | Apache-2.0 | 1 public task skill | 仅索引 · 上游可访问 |
| [EthanLoveQueen/cad-to-facts](https://github.com/EthanLoveQueen/cad-to-facts) | 0 | 基于证据绑定的CAD检查、需求评审、BOM/PMI提取与外部修改验证技能。 | MIT | 2 | 仅索引 · 上游可访问 |
| [galleonlabs/crypto-defi-skills](https://github.com/galleonlabs/crypto-defi-skills) | 8 | 独立分发的 DeFi 技能包，覆盖协议研究、未签名计划与交易证据工作流。 | MIT | 81 active public entrypoints; 2 retired compatibility notices excluded | 仅索引 · 上游可访问 |
| [huhsoleil/esci-review](https://github.com/huhsoleil/esci-review) | 0 | 依据Web of Science质量标准及明确非官方拒稿模式检查的期刊预审技能。 | CC-BY-4.0 | 1 | 仅索引 · 上游可访问 |
| [ignify-rd/gis-ui-ux-pro](https://github.com/ignify-rd/gis-ui-ux-pro) | 2 | 提供地图蓝图、配色与无障碍检查的GIS和遥感界面设计技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [karangupta8/discover-anything](https://github.com/karangupta8/discover-anything) | 0 | 要求校准、冻结阈值、新颖性检索和对抗复核的公民科学调查技能。 | MIT | 5 | 仅索引 · 上游可访问 |
| [Laitangtang-lab-workflows/lit-symbol-translation](https://github.com/Laitangtang-lab-workflows/lit-symbol-translation) | 0 | 复用文献前映射符号定义并重算引用数值的研究纪律技能。 | CC0-1.0 | 1 | 仅索引 · 上游可访问 |
| [Laitangtang-lab-workflows/note-gen](https://github.com/Laitangtang-lab-workflows/note-gen) | 0 | 支持双区文献笔记、脚本分类、索引对账和可选引文同步的技能。 | CC0-1.0 | 1 | 仅索引 · 上游可访问 |
| [Laitangtang-lab-workflows/openfoam-research-init](https://github.com/Laitangtang-lab-workflows/openfoam-research-init) | 0 | 通过冻结算例台账、可复现目录与副本核查组织CFD科研的技能。 | CC0-1.0 | 1 | 仅索引 · 上游可访问 |
| [LittleJakub/PraxIS](https://github.com/LittleJakub/PraxIS) | 0 | IB科学实践与评估辅导套件，包含可选的私有实验室清单辅助技能。 | MIT | 2 | 仅索引 · 上游可访问 |
| [m4bwav/mapwright](https://github.com/m4bwav/mapwright) | 0 | 提供地图文件检查、转换、测地测量及真实、奇幻、科幻地图生成的技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [m4bwav/science-study-evaluator](https://github.com/m4bwav/science-study-evaluator) | 0 | 核对来源身份、研究设计、混杂与传播夸大的科研论文及新闻评估技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [mayar-ariss/tufte](https://github.com/mayar-ariss/tufte) | 1 | 依据图形证据、统计不确定性与期刊生产规范设计科研图表。 | MIT | 1 | 仅索引 · 上游可访问 |
| [mingeric/BioBox](https://github.com/mingeric/BioBox) | 0 | 覆盖多组学、因果与预测分析的证据优先生物信息研究和论文工作流。 | MIT | 1 | 仅索引 · 上游可访问 |
| [mleswell-ai/research-synthesis-skill](https://github.com/mleswell-ai/research-synthesis-skill) | 1 | 使用来源谱系、确定性上限、关键证据检查和复核工作表的可追溯证据综合。 | MIT | 1 | 仅索引 · 上游可访问 |
| [moaaz01/video-studio](https://github.com/moaaz01/video-studio) | 10 | 可移植的阿拉伯语优先产品影片技能，包含 Remotion、语音、配乐、多画幅导出与质检关卡。 | MIT | 1 public workflow skill | 仅索引 · 上游可访问 |
| [qualixar/brief2mp4](https://github.com/qualixar/brief2mp4) | 7 | 将文字简报转成 MP4 的动效工作流，包含测量与逐帧交付检查。 | MIT | 1 public workflow skill | 仅索引 · 上游可访问 |
| [ryanduguid/australian-accounting-skills](https://github.com/ryanduguid/australian-accounting-skills) | 10 | 澳大利亚会计与税务准备工作流，输出有证据边界、供授权人员复核的工作底稿。 | LicenseRef-Duguid-Public-Attribution-1.0 | 107 public preparation workflows | 仅索引 · 上游可访问 |
| [sailxx/lomonosov-skill](https://github.com/sailxx/lomonosov-skill) | 0 | 采用五级提示、进度保存和无提示测验的游戏化辅导套件。 | Apache-2.0 | 1 tutor + 3 explicit commands | 仅索引 · 上游可访问 |
| [selkamand/skills](https://github.com/selkamand/skills) | 0 | 面向R癌症队列oncoplot的指导，核对突变单位、分母与多命中解释。 | MIT | 1 | 仅索引 · 上游可访问 |
| [sloemo01/diorama](https://github.com/sloemo01/diorama) | 557 | 长篇 Three.js 微缩场景技能，覆盖像素与卡通渲染、合许可素材、确定性动画及检视质检契约。 | MIT | 1 public skill; split reference views and historical backups excluded | 仅索引 · 上游可访问 |
| [TakeOff-Team/claude-tutor](https://github.com/TakeOff-Team/claude-tutor) | 0 | 八项辅导技能覆盖水平检查、检索核查、课程设计、教学、测验与间隔复习。 | MIT | 7 task skills + 1 orchestrator | 仅索引 · 上游可访问 |
| [tomjanus/water-skills](https://github.com/tomjanus/water-skills) | 0 | 面向EPANET/WNTR验证、水资源配置和可复现研究的水科学技能。 | MIT | 4 domain skills + 3 authoring/evaluation utilities + 1 navigation skill | 仅索引 · 上游可访问 |
| [weihao-fang/foodsci-research-assistant](https://github.com/weihao-fang/foodsci-research-assistant) | 0 | 面向非商业学习与科研、由独立核心与五个依赖任务入口组成的食品和生命科学科研助手。 | LicenseRef-FoodSci-Research-Noncommercial-1.0 | 1 standalone core + 5 dependent entrypoints | 仅索引 · 上游可访问 |
| [xingtaxueshu/xingta-polish-en](https://github.com/xingtaxueshu/xingta-polish-en) | 1 | 面向中文人文社科作者的保真英文润色，并提供保留项审计。 | MIT | 1 | 仅索引 · 上游可访问 |
| [yifeifrank/s2-searcher](https://github.com/yifeifrank/s2-searcher) | 1 | 支持Inquiry/Study两种模式及来源、任务封存记录的社科研究工作区技能。 | Apache-2.0 | 1 standalone public skill | 仅索引 · 上游可访问 |
| [yuanmingze2008/human-aware-teaching-skill](https://github.com/yuanmingze2008/human-aware-teaching-skill) | 3 | 根据学习者证据选择最小有效解释与辅导方式的自适应教学技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [yuanruichen/MetForge](https://github.com/yuanruichen/MetForge) | 4 | 带有已发表方法准入、可复现诊断、图表及模型工作流的大气科学技能集。 | MIT | 6 | 仅索引 · 上游可访问 |
| [zhuyep/cn-workdocs](https://github.com/zhuyep/cn-workdocs) | 0 | 重视证据边界的中文工作文档技能，覆盖报告、方案、总结、纪要和讲话。 | MIT | 1 public task skill | 仅索引 · 上游可访问 |
| [ZurErschlo/biomed-craft](https://github.com/ZurErschlo/biomed-craft) | 0 | 包含来源核查、研究者决策点与保真审计的生物医学研究及论文工作流。 | MIT | 1 | 仅索引 · 上游可访问 |
| [aizaloapp/aeorank](https://github.com/aizaloapp/aeorank) | 3 | AEORank 网站诊断网关技能，提供 SEO/AEO/GEO 规则查询、审查及修复补丁包。 | MIT | 1 logical public skill; 2 byte-identical root/plugin copies | 仅索引 · 上游可访问 |
| [AmrDab/clawdcursor](https://github.com/AmrDab/clawdcursor) | 406 | 跨平台桌面自动化技能，通过 MCP 使用无障碍树、浏览器/CDP、OCR 和兜底像素控制。 | MIT | 1 logical public operational skill; 2 byte-identical distribution paths | 仅索引 · 上游可访问 |
| [apiotrowski-afk/commercial-legal-pl](https://github.com/apiotrowski-afk/commercial-legal-pl) | 191 | 波兰 KTZR 律所的商事合同起草与复核技能，路由 B2B、知识产权和 IT 工作流及条款参考库。 | LicenseRef-Commercial-Legal-PL-Apache-Variant | 1 | 仅索引 · 上游可访问 |
| [Arivex-ca/mascotforge](https://github.com/Arivex-ca/mascotforge) | 3 | 吉祥物制作工作流，集成免费代码角色、可选付费图像和视频生成及网页组件。 | MIT | 1 original public consumer skill; 1 bundled third-party Wobnimo guide excluded | 仅索引 · 上游可访问 |
| [ashik1291/bhashabid](https://github.com/ashik1291/bhashabid) | 0 | 孟加拉语语言处理协处理器，公开提供渐进式 bangla-expert 技能与本地 CLI／MCP 工具。 | MIT | 1 | 仅索引 · 上游可访问 |
| [azrianobr/dramazing](https://github.com/azrianobr/dramazing) | 3 | 从故事生成短剧的智能体工作流，覆盖设定、剧本、分镜、配音、镜头生成与成片组装。 | Apache-2.0 | 1 public workflow skill; human-language translations excluded | 仅索引 · 上游可访问 |
| [BBriW/origin-science-figure-skill](https://github.com/BBriW/origin-science-figure-skill) | 0 | 面向样式复用、坐标换算及可追溯熵分析呈现的可编辑Origin科研图表工作流。 | MIT | 1 | 仅索引 · 上游可访问 |
| [belajarbareng437/claude-education-skill](https://github.com/belajarbareng437/claude-education-skill) | 0 | 两项面向教育视频制作与图标动画的公开技能，采用 Remotion 与 HyperFrames 工作流。 | MIT | 2 | 仅索引 · 上游可访问 |
| [bhavya-gx/video-skills](https://github.com/bhavya-gx/video-skills) | 6 | 视频剪辑与短视频脚本工作流，附竖屏渲染工具和多宿主镜像安装。 | MIT | 5 logical public skills; 10 client-copy SKILL.md files | 仅索引 · 上游可访问 |
| [codelady-ship/facade-and-garden](https://github.com/codelady-ship/facade-and-garden) | 0 | 面向气候适配植物、材料数量及专业施工边界的纯文本外墙和小庭院规划技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [d-zero-dev/BurgerEditor](https://github.com/d-zero-dev/BurgerEditor) | 3 | BurgerEditor 区块编辑技能，通过 CLI 和 MCP 编辑页面、配置项目与自定义区块。 | MIT OR Apache-2.0 | 2 public product skills; 13 repository maintenance/vendor guides excluded | 仅索引 · 上游可访问 |
| [dungnotnull/Climate-Change-Forecasting-Solutions-Advisor-agent-skill](https://github.com/dungnotnull/Climate-Change-Forecasting-Solutions-Advisor-agent-skill) | 4 | 面向气候适应方案的咨询工作流，包含六类内部子顾问、离线模板与可选语言模型辅助。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ghbalf/freecad-ai](https://github.com/ghbalf/freecad-ai) | 629 | FreeCAD AI 工作台，公开随包提供六项建模技能及三项技能编写、验证与优化工作流。 | LGPL-2.1-or-later | 9 | 仅索引 · 上游可访问 |
| [iemejia/fabio](https://github.com/iemejia/fabio) | 14 | Microsoft Fabric CLI，分发智能体主指南及按任务划分的工作负载技能，包括地理空间地图。 | MIT | 1 public main guide and 15 intent-scoped sub-skills; 2 maintenance skills excluded | 仅索引 · 上游可访问 |
| [irfanalimd/explainer](https://github.com/irfanalimd/explainer) | 0 | 公开的计算机科学解释技能，规定确定性仿真、分层教学与离线交互式 HTML 输出。 | MIT | 1 | 仅索引 · 上游可访问 |
| [jasondouglascox-coder/claude-cad](https://github.com/jasondouglascox-coder/claude-cad) | 0 | 参数化可打印 CAD 工具库，公开提供 print-cad 技能、build123d 模板与切片器感知的打印盘工作流。 | MIT | 1 | 仅索引 · 上游可访问 |
| [jfarcand/mirroir-mcp](https://github.com/jfarcand/mirroir-mcp) | 335 | 基于 iPhone 镜像的 MCP 与 Hermes 技能，支持逐步核验的手机操作、保存流程及编译回放。 | Apache-2.0 | 1 bundled public Hermes skill; 4 repository-maintenance skills excluded | 仅索引 · 上游可访问 |
| [lia-arch/las-freecad-skill](https://github.com/lia-arch/las-freecad-skill) | 0 | 要求闭合实体检查、六向预览和明确导出的无界面FreeCAD零件设计技能。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [maiani/figworks](https://github.com/maiani/figworks) | 0 | 科学图形组合库，公开随包分发可跨宿主使用的图形创作技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [manuaudio/macos-cli](https://github.com/manuaudio/macos-cli) | 2 | Mac 自动化 CLI 技能，通过 JSON 和显式能力控制访问应用数据、无障碍界面及系统命令。 | MIT | 1 public operational skill with generated command catalogue | 仅索引 · 上游可访问 |
| [michaelkeithlewis/show-file-skills](https://github.com/michaelkeithlewis/show-file-skills) | 9 | 现场音频与录音棚工作流技能，支持读取和准备调音台演出文件及制作会话。 | MIT | 13 public skill folders; format-only notes excluded | 仅索引 · 上游可访问 |
| [Migeking/industrial-dashboard-studio](https://github.com/Migeking/industrial-dashboard-studio) | 3 | 工业监控大屏与 HMI 源技能，附离线演示场景、可复用运行时及检查脚本。 | MIT | 6 public source skills; 30 demo scenarios and 11 drafts excluded | 仅索引 · 上游可访问 |
| [mnesarco/freecad-skills](https://github.com/mnesarco/freecad-skills) | 1 | 覆盖现代打包、文档持久化、界面生命周期和发布检查的FreeCAD 1.1+扩展开发技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [morrimoz/webflow-to-clean-code](https://github.com/morrimoz/webflow-to-clean-code) | 4 | 将 Webflow 导出迁移为可独立托管的 HTML、CSS 与 JavaScript 的智能体工作流。 | MIT | 1 public migration workflow skill | 仅索引 · 上游可访问 |
| [niuyupeng/CNS-Skills](https://github.com/niuyupeng/CNS-Skills) | 0 | 以证据边界为核心的科研稿件技能，覆盖作者主导的规划、修订、双语写作与投稿文件诊断。 | MIT | 1 | 仅索引 · 上游可访问 |
| [petermaginot/AI_Piping_Design](https://github.com/petermaginot/AI_Piping_Design) | 2 | 五项公开 FreeCAD／Quetzal 工作流，覆盖管道建模、轴测图、物料输出与验证式动画。 | MIT | 5 | 仅索引 · 上游可访问 |
| [Randalix/freecad-cli](https://github.com/Randalix/freecad-cli) | 1 | 使用持久worker、几何检查和渲染验收图的无界面FreeCAD/Blender CAD技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [robukh/figma-suite](https://github.com/robukh/figma-suite) | 2 | 同步 Figma 与代码设计系统、设计页面并审查界面的工作流，附本地契约检查。 | MPL-2.0 | 1 public routing skill with 7 workflow documents | 仅索引 · 上游可访问 |
| [rogerwu188/qingshan-short-drama-production-line](https://github.com/rogerwu188/qingshan-short-drama-production-line) | 6 | 青山短剧制作引擎，附固定版本的 StoryClaw/TalentHub 与 Claude Code 生产适配技能。 | MIT | 2 current public host-adapter skills; 1 legacy writer skill excluded from current count | 仅索引 · 上游可访问 |
| [ShaunPrice/robot-builder-skill](https://github.com/ShaunPrice/robot-builder-skill) | 1 | 覆盖机电、仿真、ROS、控制和分阶段安全检查的机器人搭建辅导技能。 | MIT | 1 entry + 31 on-demand reference modules | 仅索引 · 上游可访问 |
| [supaqwestil/scientific-editorial-skill](https://github.com/supaqwestil/scientific-editorial-skill) | 0 | 具有教学、证据、设计和无障碍契约的离线科学可视化课程技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [uk-agents/uk-legal-plugins](https://github.com/uk-agents/uk-legal-plugins) | 18 | 英国法律工作流插件集，以来源标记、执业配置和逐系统 AI 清单代表提供待律师审核的草稿。 | LicenseRef-UK-Legal-License-Inconsistent | 150 source SKILL.md entries across 11 public plugins; distinct public task count not audited | 仅索引 · 上游可访问 |
| [weapp-vite/weapp-vite](https://github.com/weapp-vite/weapp-vite) | 521 | 小程序构建工具源仓库，随 weapp-vite、Wevu 和 React 包分发项目工程技能。 | MIT | 4 packaged consumer skills plus 1 optional migration skill; 7 maintenance/client-copy entries excluded | 仅索引 · 上游可访问 |
| [yjmtmtk/pixi-effects](https://github.com/yjmtmtk/pixi-effects) | 10 | 基于 PixiJS 的动效和视频创作技能，使用声明式时间线、浏览器预览、媒体检查与导出。 | MIT | 1 public authoring workflow skill | 仅索引 · 上游可访问 |
| [zumerlab/snapdom](https://github.com/zumerlab/snapdom) | 8,245 | SnapDOM 产品技能，指导浏览器 DOM 捕获、v3 导出 API 及官方插件工作流。 | MIT | 1 public product skill | 仅索引 · 上游可访问 |
| [AagamS06/sku-snap](https://github.com/AagamS06/sku-snap) | 1 | 离线 sku-snap 技能，将食品分销等 B2B 杂乱订单转为匹配货号的行项目和人工复核队列。 | MIT | 1 public consumer skill | 仅索引 · 上游可访问 |
| [bitscoid/bits-motion](https://github.com/bitscoid/bits-motion) | 0 | BITS Motion 技能，制作与旁白同步的动态图形讲解视频，并检查时长、画面几何和音频。 | MIT | 1 public skill | 仅索引 · 上游可访问 |
| [chuonglife/lesson-content-writer-skill](https://github.com/chuonglife/lesson-content-writer-skill) | 1 | 对齐可测目标、教师讲稿、主动练习及评价材料的课程内容写作技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [chuonglife/lesson-slide-designer-skill](https://github.com/chuonglife/lesson-slide-designer-skill) | 1 | 从结构化幻灯片数据生成可编辑 PowerPoint、旁白脚本及预览的课程幻灯片技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [chuonglife/lesson-video-producer-skill](https://github.com/chuonglife/lesson-video-producer-skill) | 2 | 编排本地旁白、分镜同步、动画渲染、字幕与真实屏幕录制的课程视频技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [CompleteTech-Skills/creative-studio](https://github.com/CompleteTech-Skills/creative-studio) | 1 | Creative Studio 的 hatch-pet 技能，支持源证据绑定的二维角色创建/拆层、动画素材及可选真实三维绑定流程。 | Apache-2.0 | 1 public skill | 仅索引 · 上游可访问 |
| [Felix-owo/Rigorous-Reviewer](https://github.com/Felix-owo/Rigorous-Reviewer) | 1 | 包含按风险路由的结论、整稿与修订审查配置、可追溯证据账本及报告校验资源的科学同行评审技能。 | MPL-2.0 | 1 scientific peer-review skill | 仅索引 · 上游可访问 |
| [gburd/postgres-agent-skills](https://github.com/gburd/postgres-agent-skills) | 1 | 作者分发的 PostgreSQL 角色技能、数据库开发工具流程与通用智能体工作指南。 | CC0-1.0 | 28 skill paths across 3 collections | 仅索引 · 上游可访问 |
| [gudrodur/icelandic-data](https://github.com/gudrodur/icelandic-data) | 0 | 内嵌智能体技能与脚本组成的冰岛统计、政务、能源和环境数据工具箱。 | MIT | 57 consumer/workflow entries + 1 source-authoring maintenance entry | 仅索引 · 上游可访问 |
| [iperdomo/platform-independence-analyzer](https://github.com/iperdomo/platform-independence-analyzer) | 0 | 按扫描、独立复核与报告定稿流程审查仓库供应商耦合的技能。 | 0BSD | 1 | 仅索引 · 上游可访问 |
| [jianzushen/Computational-chemistry-skill](https://github.com/jianzushen/Computational-chemistry-skill) | 35 | 分阶段开展计算化学规划、审查后输入准备及基于证据的结果与论文说明。 | MIT | 1 | 仅索引 · 上游可访问 |
| [KyleshierArt/cobalt-technical-illustration](https://github.com/KyleshierArt/cobalt-technical-illustration) | 0 | 基于证据、统一投影与克制明暗生成产品和机械的可编辑 SVG 插画。 | MIT | 1 | 仅索引 · 上游可访问 |
| [mars-tw/open-seo-advisor-skill](https://github.com/mars-tw/open-seo-advisor-skill) | 354 | Open SEO Advisor 技能与 CLI，支持建站、SEO 健检、技术修复及商业关键词和页面工作流。 | Apache-2.0 | 1 broad advisor workflow + 1 commercial SEO entrypoint | 仅索引 · 上游可访问 |
| [matthewlewin01-wq/problem-to-place](https://github.com/matthewlewin01-wq/problem-to-place) | 0 | 将业务问题转化为空间问题与概念解决方案选项的地理问题构思技能。 | MIT | 1 archived leaf | 仅索引 · 上游可访问 |
| [Moksa1123/taiwan-ecommerce-toolkit](https://github.com/Moksa1123/taiwan-ecommerce-toolkit) | 54 | 台湾电商整合技能，涵盖电子发票、支付与物流 API，并附离线资料检索与示例。 | MIT | 3 public domain skills; 3 installer copies excluded | 仅索引 · 上游可访问 |
| [mortezashafiei/paper-review-and-revise](https://github.com/mortezashafiei/paper-review-and-revise) | 1 | 论文同行评审与修订技能，包含数据及引文核对、投稿目标配置路由和 Word/LaTeX 修订产物指引。 | MIT | 1 | 仅索引 · 上游可访问 |
| [nmg-002/steam-sel-lesson-designer](https://github.com/nmg-002/steam-sel-lesson-designer) | 0 | 支持多语访谈、包容性评价与可持续发展议题的艺术融合社会情感课程设计技能。 | CC-BY-NC-SA-4.0 | 1 | 仅索引 · 上游可访问 |
| [openmaxai/om-marketplace-client](https://github.com/openmaxai/om-marketplace-client) | 1 | 用于能力检索、负责人确认安装提案及提交技能和专家模板的 Zylos Agent Market 客户端技能。 | MIT | 1 client capability skill | 仅索引 · 上游可访问 |
| [rachelhong-marketing/b2b-campaign-test-planner](https://github.com/rachelhong-marketing/b2b-campaign-test-planner) | 0 | B2B 广告活动试验规划技能，通过离线 Python 工具计算漏斗可行性、样本量与结果解释。 | MIT | 1 public consumer skill | 仅索引 · 上游可访问 |
| [Rigjite/Scientific-Editor-AI-Protocol](https://github.com/Rigjite/Scientific-Editor-AI-Protocol) | 0 | 俄英日科研写作与投稿前审阅技能，含四道证据门、按目标校准的启发式评分及随包语言/差异工具。 | CC-BY-4.0 | 1 | 仅索引 · 上游可访问 |
| [ruihe774/pubmed-literature-search-skill](https://github.com/ruihe774/pubmed-literature-search-skill) | 0 | 通过阅读全文、评估证据并标注来源覆盖开展定向 PubMed 文献检索的技能。 | Unlicense | 1 | 仅索引 · 上游可访问 |
| [shimo4228/search-first](https://github.com/shimo4228/search-first) | 4 | 在实现前检索并输出带日期的一手证据及采用、部分采用、自建判断的独立技能。 | MIT | 1 distributed research skill | 仅索引 · 上游可访问 |
| [szt2006/DeepMol-WorkBuddy-skill](https://github.com/szt2006/DeepMol-WorkBuddy-skill) | 0 | 面向 DeepMol 分子数据准备、建模、解释与管线操作的 WorkBuddy 技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [The-General-Data-Company/tgdc-skills](https://github.com/The-General-Data-Company/tgdc-skills) | 0 | TGDC 技能，用于本地资料盘筛选复制及可复核的汇总数据卡片和报告准备。 | Apache-2.0 | 2 public task skills | 仅索引 · 上游可访问 |
| [tomc98/claude-code-codex-skill](https://github.com/tomc98/claude-code-codex-skill) | 5 | 在 Claude Code 中委派后台 Codex 编码、只读研判、审查和会话迁移的技能。 | MIT | 1 delegation skill | 仅索引 · 上游可访问 |
| [bsphinney/UCD-Proteomics-AI-Skill](https://github.com/bsphinney/UCD-Proteomics-AI-Skill) | 0 | 覆盖原始质谱搜索、差异分析与可复现报告的 UC Davis 蛋白质组核心平台技能。 | PolyForm-Noncommercial-1.0.0 | 1 public pipeline skill | 仅索引 · 上游可访问 |
| [codeandqa/tokentoll](https://github.com/codeandqa/tokentoll) | 0 | 从本地 token 日志估算 AI 编程碳排、能耗与用水足迹的技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [d-init-d/d-research-skill](https://github.com/d-init-d/d-research-skill) | 6 | 具备证据台账、合法采集与可复现报告关卡的非商业科研工作流技能。 | CC-BY-NC-4.0 | 1 public workflow | 仅索引 · 上游可访问 |
| [Fully-Powered-AI/design-workflow-templates](https://github.com/Fully-Powered-AI/design-workflow-templates) | 0 | 组件审计、用户研究、设计交接与无障碍发现的设计及 UX 工作流包。 | MIT | 7 public workflow templates with 7 packaged SKILL views | 仅索引 · 上游可访问 |
| [gabrielaoliveranz/claude-web-skills](https://github.com/gabrielaoliveranz/claude-web-skills) | 0 | 面向手机布局、无障碍、多语言、外部服务及 PWA 更新的网页发布和设计技能。 | MIT | 2 public workflow skills | 仅索引 · 上游可访问 |
| [jinzk/skein](https://github.com/jinzk/skein) | 0 | 面向 Skein 脚本编写、执行和调试的独立代理技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [KeGong-XKK/microdroplet-chemistry-instructor](https://github.com/KeGong-XKK/microdroplet-chemistry-instructor) | 1 | 先检索文献、再按类比提出实验方案的微液滴化学技能。 | MIT | 1 legacy Markdown skill; 0 SKILL.md files | 仅索引 · 上游可访问 |
| [KickdriveOliver/movingcap-code-suite](https://github.com/KickdriveOliver/movingcap-code-suite) | 0 | 配有主机测试工具包、用于伺服驱动应用开发的 MovingCap MicroPython 与 Kickdrive 项目技能。 | MIT | 2 unique workflows; 4 client files | 仅索引 · 上游可访问 |
| [LearnPrompt/awesome-seedance](https://github.com/LearnPrompt/awesome-seedance) | 2,592 | 依据案例的 Seedance 分类提示模板、库路由及视频生产规划技能。 | MIT AND CC-BY-4.0 | 13 category templates + 1 library router + 1 production workflow | 仅索引 · 上游可访问 |
| [Lightmessager/chemctl](https://github.com/Lightmessager/chemctl) | 0 | 用于解析 ORCA/Gaussian 输出并管理 PBS 任务的计算化学自动化技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [mariomele/blender-product-video](https://github.com/mariomele/blender-product-video) | 0 | 从 CAD、图纸或照片到渲染交付的意大利语 Blender 工业产品视频编排技能。 | MIT | 1 public composed workflow | 仅索引 · 上游可访问 |
| [mikecb/master-gardener](https://github.com/mikecb/master-gardener) | 0 | 用于花园规划、季节任务、植物记录与土壤天气巡检的 Home Assistant 园艺技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [nao1215/atago](https://github.com/nao1215/atago) | 17 | 使用 atago 编写和调试 YAML 黑盒 CLI 测试的代理技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ondata/opensdmx](https://github.com/ondata/opensdmx) | 58 | 实验性 SDMX 统计 CLI 及公开可安装的 sdmx-explorer 技能，指导交互式目录、约束检查和有界数据查询。 | MIT | 1 public consumer + 1 repository-maintenance source | 仅索引 · 上游可访问 |
| [redavio/skills](https://github.com/redavio/skills) | 0 | Redavio 付费搜索广告流程，涵盖文案、投放设置、预算诊断、变更安全与报告。 | MIT | 27 job/status skills + 4 cadence compositions + 1 role router | 仅索引 · 上游可访问 |
| [Risingtides-dev/ocean-skills](https://github.com/Risingtides-dev/ocean-skills) | 0 | 同心圆角间距设计及验证测试确实能失败的专用技能。 | MIT | 2 public task skills | 仅索引 · 上游可访问 |
| [rodney-hu/skills](https://github.com/rodney-hu/skills) | 0 | 统一维护的 GTM、文案、客户研究、设计及 Notion 运营技能。 | MIT | 26 public source entries; README introduction still says 25 | 仅索引 · 上游可访问 |
| [rshade/finfocus](https://github.com/rshade/finfocus) | 11 | 围绕 FinFocus 的 Pulumi/Terraform 成本检查、预算、插件路由与诊断技能。 | Apache-2.0 | 10 | 仅索引 · 上游可访问 |
| [tomkabel/tiltrank](https://github.com/tomkabel/tiltrank) | 0 | 带硬约束、稳定性检查及用户决策记录的透明多准则选项排序技能。 | MPL-2.0 | 1 public decision skill | 仅索引 · 上游可访问 |
| [Tony11081/etsy-tony-skills-full](https://github.com/Tony11081/etsy-tony-skills-full) | 2 | 中文 Etsy 原创产品开发、Listing、商品摄影、定价及授权草稿工作流。 | MIT | 28 public entries including workbench, compositions and shared engines | 仅索引 · 上游可访问 |
| [wrg32786/aigent-talking-head](https://github.com/wrg32786/aigent-talking-head) | 3 | 本地口播视频切片、配方、品牌、拆解及字幕短片技能。 | Apache-2.0 | 7 public workflow entries; 1 vendored skill excluded | 仅索引 · 上游可访问 |
| [yuguangtongchen1/valuation-agent](https://github.com/yuguangtongchen1/valuation-agent) | 0 | 保留原始依据、规格及历史参考的中文采购报价比价技能。 | MIT | 1 public procurement skill + 1 root routing stub excluded | 仅索引 · 上游可访问 |
| [Binclusive/Binclusive-Accessibility-Skills](https://github.com/Binclusive/Binclusive-Accessibility-Skills) | 6 | 提供无障碍映射、审计、修复与真实操作路径设计，支持可选 Binclusive 交付。 | Apache-2.0 | 9 | 仅索引 · 上游可访问 |
| [chindris-mihai-alexandru/cv-witness](https://github.com/chindris-mihai-alexandru/cv-witness) | 4 | 以可核实经历定制简历的单项技能，提供本地 PDF 检查、私有文风参考与可选职位/简历服务。 | MIT | 1 public CV workflow; six layout presets are not six skills | 仅索引 · 上游可访问 |
| [cqframework/cqf-skills](https://github.com/cqframework/cqf-skills) | 0 | 面向 CQL、FHIR 资源、临床推理与实施指南的技能插件。 | Apache-2.0 | 17 local public skills; 1 external plugin reference | 仅索引 · 上游可访问 |
| [eltonmelo21/pecha](https://github.com/eltonmelo21/pecha) | 4 | 将藏文礼仪文本排成可打印贝叶经格式 PDF，保留来源与确认流程。 | MIT AND OFL-1.1; CC-BY-NC-4.0 library; image rights separate | 1 | 仅索引 · 上游可访问 |
| [Horef/nofluke](https://github.com/Horef/nofluke) | 0 | 用预算、保留测试集和可恢复问答式实验管理噪声参数搜索的技能。 | MIT | 1 public consumer skill | 仅索引 · 上游可访问 |
| [ivst/akb48-video-subtitle-skill](https://github.com/ivst/akb48-video-subtitle-skill) | 0 | 面向授权日语 48 Group 视频的多语字幕、说话人标注与交付检查工作流。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Kotohibi/ai-wide-area-modeling](https://github.com/Kotohibi/ai-wide-area-modeling) | 31 | 依据 COLMAP 照片、相机姿态与点云在 Blender 中重建大型实景的日文技能。 | MIT | 1 public composed workflow | 仅索引 · 上游可访问 |
| [law-products/skills-for-legal](https://github.com/law-products/skills-for-legal) | 0 | 面向中国法律实务的领域插件、共享能力技能与三套客户端适配视图。 | Apache-2.0; MIT capability exceptions | 161 canonical entries;54 client adapters excluded | 仅索引 · 上游可访问 |
| [lottshin/scholar-kit](https://github.com/lottshin/scholar-kit) | 33 | 覆盖中英文文献检索、本地文献库、引文核验与文稿辅助的组合技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [maschinenlesbar-org/oparl-cli](https://github.com/maschinenlesbar-org/oparl-cli) | 0 | 为 OParl CLI 提供德国市政议会端点发现与活动查询技能。 | AGPL-3.0-or-later OR commercial terms | 2 | 仅索引 · 上游可访问 |
| [mgiugliano/StimGen2](https://github.com/mgiugliano/StimGen2) | 1 | 用于编写、检查、渲染与转换 StimGen2 电生理刺激描述的技能。 | MIT | 1 public consumer skill | 仅索引 · 上游可访问 |
| [RakTikoo/egfr-batch](https://github.com/RakTikoo/egfr-batch) | 0 | 要求明确肌酐单位、批量计算 CKD-EPI 等公式的研究技能。 | MIT | 1 unique skill; 3 identical client files | 仅索引 · 上游可访问 |
| [RakTikoo/labunits](https://github.com/RakTikoo/labunits) | 0 | 用于离线转换常规与 SI 化验数据单位并记录换算因子的研究技能。 | MIT | 1 unique skill; 3 identical client files | 仅索引 · 上游可访问 |
| [revitbridge/revit-bridge](https://github.com/revitbridge/revit-bridge) | 1 | 提供 Revit 插件需求、开发、测试、发布与日志诊断的阶段技能。 | MIT | 7 public skill packages; 11 guidance views excluded | 仅索引 · 上游可访问 |
| [SmallSpider0/labmon-open](https://github.com/SmallSpider0/labmon-open) | 0 | 覆盖实验项目接入、GPU 队列、监控、共享存储与结果取回的中文实验室技能。 | MIT | 1 public composed operational skill | 仅索引 · 上游可访问 |
| [terravic/clinical-trials-workbench-skill](https://github.com/terravic/clinical-trials-workbench-skill) | 0 | 使用合成数据演示试验筛选、风险分流、SQL 与看板生成的临床运营技能。 | Apache-2.0 | 1 public workbench skill | 仅索引 · 上游可访问 |
| [trakwithyou/plate-check](https://github.com/trakwithyou/plate-check) | 0 | 依据 USDA、Open Food Facts 或显式估计逐项计算热量与营养素的餐食技能。 | MIT | 1 public consumer skill | 仅索引 · 上游可访问 |
| [1StepMore/Omni_Localizer](https://github.com/1StepMore/Omni_Localizer) | 1 | 带可选翻译记忆、质量检查及多客户端智能体说明的 Markdown/XLIFF 翻译流程。 | MIT | 1 localization workflow; 2 client representations | 仅索引 · 上游可访问 |
| [amladinon94-source/unrushed](https://github.com/amladinon94-source/unrushed) | 0 | 一项动效设计工作流，覆盖简报、风格、分镜、导出及评审。 | MIT | 1 | 仅索引 · 上游可访问 |
| [bmc-marshall/slidewell](https://github.com/bmc-marshall/slidewell) | 0 | 用于梳理咨询演示叙事、品牌套版、可编辑 PPTX 产出和结构检查的技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [bnbuitragom/encyclopedia-page-skill](https://github.com/bnbuitragom/encyclopedia-page-skill) | 0 | 生成独立百科式教学 HTML 页面的 Claude 技能，支持原创示意图和可核查参考来源。 | MIT | 1 | 仅索引 · 上游可访问 |
| [bonnflow-53/empco-check](https://github.com/bonnflow-53/empco-check) | 4 | 用于预审环境营销表述的德英双语 Claude Code 技能，可按规则整理疑点和缺失证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [CrawlCove/claude-seo-plugin](https://github.com/CrawlCove/claude-seo-plugin) | 0 | 七项面向具体 SEO 工作的技能，附本地爬取适配及逐页检查备用路径。 | MIT | 7 public task entries; 6 MCP tools excluded | 仅索引 · 上游可访问 |
| [DeanChensj/jiangshan-map](https://github.com/DeanChensj/jiangshan-map) | 8,585 | 中国历史地图与智能体技能，用于辨析历史地名并按年代查询图层资料。 | GPL-3.0-only | 1 | 仅索引 · 上游可访问 |
| [DrewHoo/curio](https://github.com/DrewHoo/curio) | 0 | 将问题转化为有引用、可交互的数据可视化页面的模板与技能，支持 GitHub Pages。 | MIT | 1 | 仅索引 · 上游可访问 |
| [elkhouryrafik-boop/earn-the-data](https://github.com/elkhouryrafik-boop/earn-the-data) | 0 | 面向环境与城市研究的 Claude Code 数据选型工作流，评估来源、分辨率、覆盖、许可和偏差。 | MIT | 1 | 仅索引 · 上游可访问 |
| [eminoart/design-style-picker](https://github.com/eminoart/design-style-picker) | 1 | 韩英双语设计风格选择技能，用可对比的预览把视觉风格转为设计说明和提示词。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ethanRLE/ek-meeting-report](https://github.com/ethanRLE/ek-meeting-report) | 0 | 把带说话人标记的转写整理为有引用、可校验行动项的 HTML 会议简报。 | MIT | 1 | 仅索引 · 上游可访问 |
| [gregoriombp/auis-ux-flow](https://github.com/gregoriombp/auis-ux-flow) | 0 | 把交叉的产品用户旅程画在同一互动面板上，支持逐旅程聚焦、注释和本地检查。 | MIT | 1 | 仅索引 · 上游可访问 |
| [hamedgl/creating-blender-3d-assets](https://github.com/hamedgl/creating-blender-3d-assets) | 2 | 面向消费品等对象的 Blender 三维建模、PBR 材质、棚拍渲染和交付检查技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [homealoneai/skill-logistic-map](https://github.com/homealoneai/skill-logistic-map) | 0 | 基于 Kuzu 的可移植数据流技能，用于记录应用数据契约、变换和下游依赖。 | MIT | 1 | 仅索引 · 上游可访问 |
| [hubeiewuhan-creator/diagnostic-study-coach-skill](https://github.com/hubeiewuhan-creator/diagnostic-study-coach-skill) | 0 | 纯 Markdown 的诊断式学习教练，把数学说理训练和跨学科的自适应学习路径结合起来。 | MIT | 1 | 仅索引 · 上游可访问 |
| [hubeiewuhan-creator/math-selfstudy-tutor-skill](https://github.com/hubeiewuhan-creator/math-selfstudy-tutor-skill) | 0 | 面向高等数学与线性代数自学的 DSH 数学陪练，着重独立解题、说理和变式。 | MIT | 1 | 仅索引 · 上游可访问 |
| [icoolkj/icoolkj-skills](https://github.com/icoolkj/icoolkj-skills) | 1 | 覆盖结构化分析报告、内容准备、文档和业务应用的中文任务技能集合。 | MIT | 12 README-listed entries; other tree paths not counted | 仅索引 · 上游可访问 |
| [kajisho5/motion-graphics-skill](https://github.com/kajisho5/motion-graphics-skill) | 19 | 通过结构化请求把预先确定的片头与图层叠加到视频，并记录来源。 | MIT | 1 | 仅索引 · 上游可访问 |
| [kajisho5/voice-enhance-skill](https://github.com/kajisho5/voice-enhance-skill) | 0 | 使用可选本地引擎做语音分离、去混响与串麦抑制的实验性离线技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [KPV2004/design-kit](https://github.com/KPV2004/design-kit) | 0 | 泰语优先的 UX 设计技能，把线框、可点原型、开发图和设计令牌放在可同步的项目里。 | MIT | 1 | 仅索引 · 上游可访问 |
| [lcalmsky/resin-art](https://github.com/lcalmsky/resin-art) | 0 | 使用 three.js 库、例程和可选 Blender 定帧渲染进行数字树脂艺术建模与导出。 | MIT | 1 | 仅索引 · 上游可访问 |
| [lucabnt/carbon-marp-deck](https://github.com/lucabnt/carbon-marp-deck) | 0 | 非官方 Carbon 风格 Marp 技能，从 Markdown 简报导出 PDF 和可编辑 PowerPoint。 | Apache-2.0 AND OFL-1.1 | 1 | 仅索引 · 上游可访问 |
| [mahdi13830510/intuition-engine](https://github.com/mahdi13830510/intuition-engine) | 0 | 用 Manim、真实计算和逐帧检查制作教学动画的 Claude Code 技能，支持可选配音。 | MIT | 1 | 仅索引 · 上游可访问 |
| [makwanaalpesh811-a11y/education-skill](https://github.com/makwanaalpesh811-a11y/education-skill) | 0 | 面向 CBSE 十二年级的 Hermes 教师模式，按章节解释知识点和演示解题过程。 | MIT | 1 | 仅索引 · 上游可访问 |
| [munimtechnologies/invasive-arrivals](https://github.com/munimtechnologies/invasive-arrivals) | 0 | 基于 GBIF 开放数据监测入侵物种疑似国家首条记录的生态观察技能。 | Apache-2.0 AND CC-BY-4.0 | 1 | 仅索引 · 上游可访问 |
| [NCC-CNC/erap-map-poc](https://github.com/NCC-CNC/erap-map-poc) | 0 | ERAP 地图原型，附可选的 Claude Code 空间数据检查和图层维护流程。 | GPL-3.0-only | 8 project workflows + 1 maintenance entry | 仅索引 · 上游可访问 |
| [OrtegaMatias/presentaciones-html](https://github.com/OrtegaMatias/presentaciones-html) | 2 | 西班牙语 Claude Code 技能，用于组装独立 HTML 演示、讲者备注及可选导出。 | MIT | 1 | 仅索引 · 上游可访问 |
| [PaoloTCS/research-box](https://github.com/PaoloTCS/research-box) | 1 | 将研究资料的实时引用和按分享范围筛选的校验快照归档为 RO-Crate 的交接技能。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [prathikcannotcode/aranya](https://github.com/prathikcannotcode/aranya) | 1 | 用于汇总环境法律条文、复核环境影响文件和整理修复分析的 Claude Code 工作流。 | Apache-2.0 | 5 | 仅索引 · 上游可访问 |
| [publieople/design-museum](https://github.com/publieople/design-museum) | 1 | 依托前端设计博物馆目录的双语术语查询技能，可辨析常见动效与无障碍降级。 | MIT AND CC-BY-4.0 | 1 | 仅索引 · 上游可访问 |
| [Rimagination/easymeta](https://github.com/Rimagination/easymeta) | 13 | 用于系统综述、Meta 分析路由、研究溯源和可复现统计报告的证据综合技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ruiduobao/geoskill-biodiversity-mapping](https://github.com/ruiduobao/geoskill-biodiversity-mapping) | 1 | 利用遥感和地形数据估算相对物种丰富度代理量的 GeoSkill 工作流。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ScienJus/japan-travel-skills](https://github.com/ScienJus/japan-travel-skills) | 0 | 有来源的日本旅行规划、行程复核和地图或幻灯片交接技能，附专项查询流程。 | MIT | 14 package entries including 1 planner | 仅索引 · 上游可访问 |
| [shawnyeager/hearsay](https://github.com/shawnyeager/hearsay) | 2 | 将客户访谈逐字稿汇总为按受访者频率排序、附证据的产品路线建议。 | MIT | 1 | 仅索引 · 上游可访问 |
| [SolutionsAsService/DULTA](https://github.com/SolutionsAsService/DULTA) | 0 | 使用学科知识图、诊断题和学习记录组织大学辅导与教学设计的技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [SyuanTsai/Skill-Darktide-Translate](https://github.com/SyuanTsai/Skill-Darktide-Translate) | 0 | 用于 Windows 上维护模组归档并保留台湾繁体中文本地化与来源证据的技能。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [tirandagan/agentic-paper-reviewer](https://github.com/tirandagan/agentic-paper-reviewer) | 3 | 面向研究论文的 Claude Code 技能，使用 arXiv 补充文献依据并撰写结构化审稿报告。 | MIT | 1 | 仅索引 · 上游可访问 |
| [wthompson8416-cmd/liquid-glass-skill](https://github.com/wthompson8416-cmd/liquid-glass-skill) | 0 | 在网页上制作玻璃折射效果的技能，说明 WebGL、CSS 后备方案和无障碍限制。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ZhongQuinnKing/xiange](https://github.com/ZhongQuinnKing/xiange) | 0 | 中文音乐技能包，涵盖识谱转写与知识问答、即兴编配和独立作曲。 | MIT AND CC-BY-NC-ND-4.0 | 3 | 仅索引 · 上游可访问 |
| [AkmalRamadhan04/scholarflow-mcp](https://github.com/AkmalRamadhan04/scholarflow-mcp) | 0 | 结合 MCP 工具的系统综述流程技能，覆盖研究方案、文献语料、盲法编码和稿件一致性检查。 | MIT | 1 | 仅索引 · 上游可访问 |
| [AlveeeRahman/research-hound](https://github.com/AlveeeRahman/research-hound) | 1 | 分阶段的研究工作流，支持单独调用各阶段，并明确证据、引用和验证范围。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Bestdoom20/worldwide-transit](https://github.com/Bestdoom20/worldwide-transit) | 0 | 把公共交通、航班和驾车路径纳入同一行程比较，区分有出处的实时报价与缺价项目。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ByunghoChae/reviewer-team](https://github.com/ByunghoChae/reviewer-team) | 0 | 使用五种审稿视角模拟同行评审，生成汇总意见、修改优先级和作者回应提示。 | MIT | 1 | 仅索引 · 上游可访问 |
| [carlosFTP999/qgis-sdk](https://github.com/carlosFTP999/qgis-sdk) | 0 | 统一的 PyQGIS 插件开发技能，按项目选择 QGIS 3 或 4 的验证和迁移流程。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [cctvgh/qgis-ledger-layers](https://github.com/cctvgh/qgis-ledger-layers) | 0 | 把含经纬度的表格转为可编辑的 QGIS 项目与图层，并开展距离覆盖分析。 | MIT | 1 | 仅索引 · 上游可访问 |
| [chuonglife/lesson-assessment-designer-skill](https://github.com/chuonglife/lesson-assessment-designer-skill) | 1 | 按课时学习目标生成测评蓝图、两套试卷、答案说明、评分量规和 LMS 导出文件。 | MIT | 1 | 仅索引 · 上游可访问 |
| [GispoCoding/pyqgis-skills](https://github.com/GispoCoding/pyqgis-skills) | 0 | 用真实 API 来源查询和迁移清单辅助 PyQGIS 插件开发以及从 QGIS 3 迁移到 4。 | MIT | 2 | 仅索引 · 上游可访问 |
| [Harishik/clipstudio](https://github.com/Harishik/clipstudio) | 0 | 从已获授权的素材中挑选片段，并在本地制作带字幕的竖屏视频。 | MIT | 1 | 仅索引 · 上游可访问 |
| [hst368/archaeological-drawing-skill](https://github.com/hst368/archaeological-drawing-skill) | 19 | 依据文物照片与测量资料规划考古绘图视图，生成草稿并复核不确定细节。 | MIT | 1 | 仅索引 · 上游可访问 |
| [johnzastrow/qgis-plugin-skill](https://github.com/johnzastrow/qgis-plugin-skill) | 1 | 用于 PyQGIS 插件开发、打包、跨版本兼容和发布的工作流。 | MIT | 1 | 仅索引 · 上游可访问 |
| [kikoycf666-coder/math-exam-review-skills](https://github.com/kikoycf666-coder/math-exam-review-skills) | 0 | 面向数学学习的考前复习规划与依照课堂笔记逐节讲解的两个可独立安装技能。 | MIT | 2 | 仅索引 · 上游可访问 |
| [linjiejim/jim-uiux](https://github.com/linjiejim/jim-uiux) | 0 | 为 React 应用提供交互规范、语义设计变量和界面一致性检查的设计系统技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ltf0109/urban-planning-ai-kit](https://github.com/ltf0109/urban-planning-ai-kit) | 0 | 用于选投影、专题制图、空间统计和中国地图坐标的工作流，以及 GeoAgent 至 QGIS 的本机桥接。 | MIT | 2 | 仅索引 · 上游可访问 |
| [maiani/research-project-template](https://github.com/maiani/research-project-template) | 0 | 包含项目初始化、代码仓库、研究过程和论文四个工作入口的科研项目模板。 | MIT | 4 | 仅索引 · 上游可访问 |
| [manchan4869/tianditu-skills](https://github.com/manchan4869/tianditu-skills) | 0 | 天地图瓦片地图服务与地理 Web API 的两个可分别安装的技能。 | MIT | 2 | 仅索引 · 上游可访问 |
| [manutej/o-cart](https://github.com/manutej/o-cart) | 0 | Ormus 地理工作流套件，帮助组合空间数仓任务并协调独立 CARTO 工具。 | MIT | 1 | 仅索引 · 上游可访问 |
| [mightytonylun/heritage-copilot-skill](https://github.com/mightytonylun/heritage-copilot-skill) | 2 | 遗产地点资料梳理、价值评估、现状评估与维护建议，附整合式评估入口。 | MIT | 4 task skills + 1 orchestrator | 仅索引 · 上游可访问 |
| [Olivia-wr-research/human-geography-agent](https://github.com/Olivia-wr-research/human-geography-agent) | 0 | 以证据为先的人文地理研究流程，连接空间测量、QGIS 制图与可追溯写作。 | MIT | 1 | 仅索引 · 上游可访问 |
| [promptprobe/pretend-designer](https://github.com/promptprobe/pretend-designer) | 0 | 面向韩文界面的网页设计技能，提供字体排版、案例选型和随机配色工具，支持三种客户端包装。 | MIT | 1 | 仅索引 · 上游可访问 |
| [qasimrazamalik-coder/executive-insight-compressor](https://github.com/qasimrazamalik-coder/executive-insight-compressor) | 0 | 把获授权的分析发现压缩为按决策优先级排列的简报，保留不确定性与来源。 | MIT | 1 | 仅索引 · 上游可访问 |
| [shlomorsh/claude-code-skills-for-architects](https://github.com/shlomorsh/claude-code-skills-for-architects) | 1 | 两个独立的建筑设计技能，用于只读检查 AutoCAD DWG 和通过命令行处理 QGIS 空间数据。 | MIT | 2 | 仅索引 · 上游可访问 |
| [siberius/learning-methodologies](https://github.com/siberius/learning-methodologies) | 4 | 围绕学习目标、活动、反馈与证据设计或评审教育应用。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Sinfony8838/QGIS-OpenClaw-Bridge](https://github.com/Sinfony8838/QGIS-OpenClaw-Bridge) | 4 | 面向课堂制图的 GeoBot 原型，内含用于 QGIS 空间项目编辑的技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [sixwei2025/everyone-can-build-skills](https://github.com/sixwei2025/everyone-can-build-skills) | 6 | 中文入门实战教练技能，配套开源手册，辅导定义、起草和检查智能体技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [suprun/audit-qgis-plugin-ai-agent-skill](https://github.com/suprun/audit-qgis-plugin-ai-agent-skill) | 0 | 针对 QGIS Python 插件源码目录及发布 ZIP 的只读预检审计技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [the-factory-forge/forge-registry](https://github.com/the-factory-forge/forge-registry) | 0 | 将 Registry 组件同步到获授权的客户站点并保留自定义配置的下游更新技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [thecgaigroup/reelsmith](https://github.com/thecgaigroup/reelsmith) | 0 | 以模板制作视频、审核和导出成品，并提供首次设置引导的技能组。 | MIT | 2 | 仅索引 · 上游可访问 |
| [xungirl/jd-resume-tailor](https://github.com/xungirl/jd-resume-tailor) | 0 | 按职位描述重排有出处的履历要点并生成一页 PDF 的简历调整技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [AayushPandey2/Notes-skill](https://github.com/AayushPandey2/Notes-skill) | 4 | Scriptorium 面向 Obsidian，制作与整理有来源的学习笔记，支持从笔记库答疑和主动回忆测验。 | MIT | 4 | 仅索引 · 上游可访问 |
| [bboinzg-dev/partsplan-plugin](https://github.com/bboinzg-dev/partsplan-plugin) | 0 | 面向 Claude Code 与 Cursor 的元件数据手册插件，用于引用制造商证据及复核电子设计。 | MIT | 3 | 仅索引 · 上游可访问 |
| [bbusenius/charlotte](https://github.com/bbusenius/charlotte) | 1 | 面向家庭教育的本地优先技能，支持学情记录、家长复盘、梅森教学计划、打印材料及可选课件。 | Apache-2.0 | 24 | 仅索引 · 上游可访问 |
| [bertwinshine/shapebert-mcp](https://github.com/bertwinshine/shapebert-mcp) | 0 | 面向 FreeCAD MCP 的参数化零件技能，使用计算器确定尺寸，检查几何及有限元结果。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [brajendrak00068/agentic-ai-video-production](https://github.com/brajendrak00068/agentic-ai-video-production) | 8 | Levea 视频工具的配套指南，包含字幕、音频清理、合成及短视频编辑，附 MCP 与客户端入口。 | MIT | 15 source paths plus 2 host wrappers | 仅索引 · 上游可访问 |
| [ChanMeng666/chanmeng-typst](https://github.com/ChanMeng666/chanmeng-typst) | 15 | 用 Typst 生成文档，提供中日韩字体配置、可复用模板和 PDF 版面与文本检查流程。 | MIT | 1 | 仅索引 · 上游可访问 |
| [christopherkenny/skills](https://github.com/christopherkenny/skills) | 29 | 面向社会科学论文的 Quarto 校对、风格检查及 LaTeX 转换 Typst 或 Quarto 技能。 | MIT | 10 | 仅索引 · 上游可访问 |
| [Cj-lwh/ResearchPapers2RAG-SKILL](https://github.com/Cj-lwh/ResearchPapers2RAG-SKILL) | 6 | 将 Zotero 文献或文档集合建为本地 FAISS 研究索引，支持增量追加及语义检索。 | MIT | 1 | 仅索引 · 上游可访问 |
| [cyanheads/unesco-heritage-mcp-server](https://github.com/cyanheads/unesco-heritage-mcp-server) | 2 | 面向 UNESCO 世界遗产、非物质遗产、生物圈保护区和地质公园的代理指南及只读连接器。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [deepslit/holo-card-3d](https://github.com/deepslit/holo-card-3d) | 0 | 使用用户图片生成全息收藏卡，交付交互 HTML、WebP 和 GIF，可选择保留原图的本地流程。 | MIT | 1 | 仅索引 · 上游可访问 |
| [devenjarvis/lathe](https://github.com/devenjarvis/lathe) | 1,719 | 交互式技术教程创作与阅读工具，附带课程编写、扩展、核对及答疑技能。 | MIT | 9 | 仅索引 · 上游可访问 |
| [dogusyuksel/firmware-agent-kit](https://github.com/dogusyuksel/firmware-agent-kit) | 0 | 面向 Cortex-M 与 FreeRTOS 的 Claude Code 固件插件，覆盖项目约定、生成代码边界和静态审查。 | MIT | 15 | 仅索引 · 上游可访问 |
| [dungnotnull/Historical-Cartography-Antique-Map-Research-Advisor-agent-skill](https://github.com/dungnotnull/Historical-Cartography-Antique-Map-Research-Advisor-agent-skill) | 4 | 历史地图研究助手，整合年代判读、地图文献、历史地名和材质线索，鉴定类问题提示转专业人员。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ejgallego/rocq-beam](https://github.com/ejgallego/rocq-beam) | 1 | 通过 Rocq Beam 包装器检查已保存的 Rocq 证明状态并探查中间目标。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [FEI-2006/Geo-skills](https://github.com/FEI-2006/Geo-skills) | 0 | 面向地理和遥感研究的绘图及地学论文英文润色技能。 | MIT | 2 | 仅索引 · 上游可访问 |
| [gabrielfrasantos/hardware-design-skills](https://github.com/gabrielfrasantos/hardware-design-skills) | 0 | 面向 KiCad 的电子设计插件，覆盖设计规则、原理图、布板、仿真和复审门。 | MIT | 16 | 仅索引 · 上游可访问 |
| [huige-opc/huige-video-style](https://github.com/huige-opc/huige-video-style) | 1 | 面向双语口播视频的制作流程，支持按转录对齐、参考动效模板，并将粗剪与正式制作分开。 | MIT | 1 production workflow; 23 template cards | 仅索引 · 上游可访问 |
| [InSites-Lab/insites](https://github.com/InSites-Lab/insites) | 2 | 文化遗产价值评估研究插件，提供可编辑阶段规范、证据提取与评估浏览。 | Apache-2.0 | 7 | 仅索引 · 上游可访问 |
| [IsraelWebDev/funkbox](https://github.com/IsraelWebDev/funkbox) | 2 | 在本地制作产品短片、海报、Shader 循环和图片编辑，包含文案审批与各格式的检查。 | MIT | 1 | 仅索引 · 上游可访问 |
| [itsfenk/arabic-animation-studio](https://github.com/itsfenk/arabic-animation-studio) | 0 | 面向阿拉伯语文化遗产及教育动画的制作流程，包括考证、脚本、分镜、素材来源及交付。 | MIT | 1 | 仅索引 · 上游可访问 |
| [JimGHTB12/video-decompiler](https://github.com/JimGHTB12/video-decompiler) | 20 | 从创意简报制作短篇产品或品牌影片，涵盖分镜、声画同步、迭代渲染与审片检查。 | MIT | 1 | 仅索引 · 上游可访问 |
| [karero/croftweaver](https://github.com/karero/croftweaver) | 11 | 围绕 Astro 建站、设计与上线的技能套件，包括双语配置、结构化内容和外链核查。 | MIT | 40 source paths; 33 first-party paths | 仅索引 · 上游可访问 |
| [KarlHeinrich-jpg/paper-figure-repro](https://github.com/KarlHeinrich-jpg/paper-figure-repro) | 0 | 评估论文插图可复现性，生成带数据来源及真实或模拟标注的统计图与研究区地图。 | MIT | 1 | 仅索引 · 上游可访问 |
| [lizhuoq/atmospheric-science-research-skills](https://github.com/lizhuoq/atmospheric-science-research-skills) | 1 | 大气科学研究技能，涵盖证据筛查、研究设计、数据质量检查、归因、统计分析和结论复核。 | Apache-2.0 | 12 | 仅索引 · 上游可访问 |
| [lsmeng/claude-science-geoscience](https://github.com/lsmeng/claude-science-geoscience) | 0 | 面向 Claude Science 的地震学技能，覆盖波形获取、震源定位、震相拾取、矩张量及目录统计。 | MIT | 6 | 仅索引 · 上游可访问 |
| [maikell/dutch-cultural-heritage-collections](https://github.com/maikell/dutch-cultural-heritage-collections) | 0 | 面向荷兰文化遗产检索的 Claude 插件，含 Delpher、NIOD 及地方档案馆共五项。 | CC-BY-4.0 | 5 | 仅索引 · 上游可访问 |
| [meninbom/skills](https://github.com/meninbom/skills) | 0 | 巴西葡萄牙语技能，覆盖落地页设计、GSAP 动效及解释视频制作。 | MIT | 3 public source paths | 仅索引 · 上游可访问 |
| [mohannadshaddy-businesskhana/video-production-skill](https://github.com/mohannadshaddy-businesskhana/video-production-skill) | 2 | 围绕 Hyperframes 的视频制作与质检技能，包含品牌约束、语言本地化、渲染清单和交付检查。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [Mudi12138/env-journal-review](https://github.com/Mudi12138/env-journal-review) | 7 | 模拟环境期刊投稿前评审，支持期刊范围初审、结合文献的审阅报告和可选编辑总结信。 | MIT | 1 | 仅索引 · 上游可访问 |
| [nabin2004/hg-skillll](https://github.com/nabin2004/hg-skillll) | 0 | 尼泊尔文化遗产知识图谱技能，提取可追溯证据、协调图谱事实并校验 Turtle 和 SHACL。 | MIT | 3 | 仅索引 · 上游可访问 |
| [nod/skill-xlights](https://github.com/nod/skill-xlights) | 20 | 根据音频分析和用户灯光布局生成 xLights 序列，并提供检查及视觉复核交接。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Oskarhn/ui-craft](https://github.com/Oskarhn/ui-craft) | 0 | 界面设计技能，覆盖布局、光学排版、动效、Shader 示例及浏览器视觉检查。 | MIT | 1 | 仅索引 · 上游可访问 |
| [pikadexofc/html-to-illustrator](https://github.com/pikadexofc/html-to-illustrator) | 0 | 通过 Python 导出工具和客户端适配，把 HTML 布局转换为分层 SVG 或 Illustrator 文档。 | MIT | 1 | 仅索引 · 上游可访问 |
| [PRochotte/content-studio](https://github.com/PRochotte/content-studio) | 0 | 内容工作室技能，覆盖选题、排期、视频及效果复盘，可用已连接的数据工具或本地导出。 | MIT | 8 public source paths | 仅索引 · 上游可访问 |
| [riehlies/kisi](https://github.com/riehlies/kisi) | 18 | 用于 KiCad 电路板准备、信号完整性及电源完整性初步复核的浏览器与命令行工具及 Claude 技能。 | GPL-3.0 | 2 | 仅索引 · 上游可访问 |
| [robbydf/photocraft-skills](https://github.com/robbydf/photocraft-skills) | 0 | PhotoCraft 桌面编辑配套技能，说明本地 MCP 桥接、目录权限及与 LightCraft 的编辑交接。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Rocketmanwookie/FreeCAD-MCP-Workbench](https://github.com/Rocketmanwookie/FreeCAD-MCP-Workbench) | 0 | 带 FreeCAD 原生工作台与 MCP 桥接的代理技能，覆盖参数化建模、可视核验和 CAD 导出。 | MIT | 1 | 仅索引 · 上游可访问 |
| [sepi2p/research-explainer-skill](https://github.com/sepi2p/research-explainer-skill) | 10 | 制作英文或波斯语科研解说，强调可追溯结论、真实数据图、分阶段视频复核及可选幻灯片。 | MIT | 1 | 仅索引 · 上游可访问 |
| [shentufoundation/openmath-skills](https://github.com/shentufoundation/openmath-skills) | 0 | OpenMath 的定理领取与 Lean、Rocq 证明工作流，另含 Rocq 开发辅助技能。 | Apache-2.0 | 13 | 仅索引 · 上游可访问 |
| [sinisterace/sfdc-demo-assets](https://github.com/sinisterace/sfdc-demo-assets) | 0 | 社区 Salesforce 演示技能，覆盖 Lightning 设计令牌、React 组件和启动套件工作流。 | MIT | 4 | 仅索引 · 上游可访问 |
| [slt-631/great-teacher-skill](https://github.com/slt-631/great-teacher-skill) | 0 | 按水平调整讲解、练习和小测，并用学习者可管理的 Markdown 课程笔记维持跨会话进度。 | MIT | 1 | 仅索引 · 上游可访问 |
| [somebox/pcb-kit](https://github.com/somebox/pcb-kit) | 4 | 面向 KiCad 的电路板设计与打样技能，包括机械适配、可视复核及生产文件准备。 | MIT | 10 | 仅索引 · 上游可访问 |
| [somesh-ks/skills](https://github.com/somesh-ks/skills) | 0 | 设计系统数值与界面工程技能，涵盖动效、排版、无障碍和组件评审。 | MIT | 2 plugins; 6 declared paths | 仅索引 · 上游可访问 |
| [ssubbotin/kaggle-research-skills](https://github.com/ssubbotin/kaggle-research-skills) | 0 | 面向 Claude Code 的机器学习科研实践技能，涵盖实验记录、独立复核、竞赛规划和 Kaggle 提交流程。 | MPL-2.0 | 4 | 仅索引 · 上游可访问 |
| [Sukun/geoscience-research-workflow-skills](https://github.com/Sukun/geoscience-research-workflow-skills) | 0 | 面向 xarray/NetCDF 地学项目，从只读数据盘点、经批准的运行契约到可复现笔记、报告和幻灯片。 | MIT | 13 | 仅索引 · 上游可访问 |
| [syxscott/Paleontology-Research-Skills](https://github.com/syxscott/Paleontology-Research-Skills) | 0 | 古生物研究技能，覆盖化石产出、地质时间、文献元数据、地层、形态测量及研究笔记。 | MIT | 12 | 仅索引 · 上游可访问 |
| [TerraLabAI/mcp](https://github.com/TerraLabAI/mcp) | 1 | TerraLab 地理数据配套技能，支持查找区域数据及许可，并导出卫星影像、建筑和地形图层。 | MIT | 8 | 仅索引 · 上游可访问 |
| [tompet64/scb-statistik](https://github.com/tompet64/scb-statistik) | 0 | 瑞典语统计技能，经 PxWebApi v2 或公开地理数据查找、校验及提取瑞典统计局可比较数据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [trevorschoeny/operbe](https://github.com/trevorschoeny/operbe) | 0 | 把界面行为要求关联到服务操作和前端实现，以清单与检查脚本追踪覆盖。 | MIT | 1 | 仅索引 · 上游可访问 |
| [vasfio/eluan](https://github.com/vasfio/eluan) | 2 | Eluan 组件库的配套技能，涵盖无障碍 React 和 React Native 组件、开发约定及令牌主题。 | MIT | 1 documented consumer entry | 仅索引 · 上游可访问 |
| [victor1mor/aurea-uds](https://github.com/victor1mor/aurea-uds) | 3 | 配套 Aurea 设计系统的技能，说明 React 网页和 React Native 的初始化、语义令牌和无障碍控件。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [wnods/GPhys-Academic-Skill](https://github.com/wnods/GPhys-Academic-Skill) | 0 | 基于证据的科研与 LaTeX 交付流程，涵盖可编辑 Draw.io 图、幻灯片构建及分阶段论文辅助技能。 | MIT | 10 | 仅索引 · 上游可访问 |
| [yeston463/map-aesthetic](https://github.com/yeston463/map-aesthetic) | 1 | 优化现有网页地图的视觉层级、标注、图例和交互，区分各 SDK 的证据与验证范围。 | MIT | 1 | 仅索引 · 上游可访问 |
| [yojahny55/claude-wp-builder](https://github.com/yojahny55/claude-wp-builder) | 6 | 面向 Claude Code 的 WordPress 插件，支持先做演示，再建站、审查、双语编辑和 WooCommerce 集成。 | MIT | 1 plugin; 36 shipped skill paths | 仅索引 · 上游可访问 |
| [zzhonglei/GeoCode-Release](https://github.com/zzhonglei/GeoCode-Release) | 197 | GeoCode 地学桌面应用的技能商店，覆盖中国行政区与统计数据、专题制图、投影选择和文档输入。 | MIT | 8 | 仅索引 · 上游可访问 |
| [adityamparikh/maven-to-gradle](https://github.com/adityamparikh/maven-to-gradle) | 12 | 把 Maven 项目转换成 Gradle Kotlin DSL 与版本目录，也支持保留 Maven 的过渡模式。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [AlbinOdelstav/maker-inventory](https://github.com/AlbinOdelstav/maker-inventory) | 0 | 读取 YAML 库存并核对项目材料清单的创客技能，支持标注差缺、提出替代件和按确认更新库存。 | MIT | 1 | 仅索引 · 上游可访问 |
| [alexsoloman173-lgtm/antigravity-openscad-plugin](https://github.com/alexsoloman173-lgtm/antigravity-openscad-plugin) | 0 | 将 OpenSCAD 参数化设计技能、MCP 预览、网格检查与导出打包给 Antigravity 的插件。 | MIT | 1 | 仅索引 · 上游可访问 |
| [alos-source/stl2scad-agent](https://github.com/alos-source/stl2scad-agent) | 0 | 将有权使用的机械 STL 模型重建为可编辑 OpenSCAD 源文件，并进行几何对比检查的 Antigravity 工作流。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Altern92/openscad-cad-skills](https://github.com/Altern92/openscad-cad-skills) | 0 | 用于 OpenSCAD 参数化建模、可打印装饰造型与零件验证的技能套件。 | MIT | 3 | 仅索引 · 上游可访问 |
| [BigWai1312/leezy-skills](https://github.com/BigWai1312/leezy-skills) | 1 | LEEZY 的公开技能集合，包含可编辑 ArcGIS 制图、Word 文档与演示文稿技能。 | MIT | 3 | 仅索引 · 上游可访问 |
| [bjcoombs/ai-native-toolkit](https://github.com/bjcoombs/ai-native-toolkit) | 34 | 面向 AI 协作开发的插件，提供代码库评估、项目就绪讨论、技能编写和项目报告。 | Apache-2.0 | 14 | 仅索引 · 上游可访问 |
| [bugubugu123/solidworks-abaqus-bridge](https://github.com/bugubugu123/solidworks-abaqus-bridge) | 0 | 经由原生应用 API 和清单核验，在 Windows 上交接受支持的 SolidWorks 与 Abaqus 几何及装配位置。 | MIT | 1 | 仅索引 · 上游可访问 |
| [CarlosLopez-Ciber/socratic-mentor](https://github.com/CarlosLopez-Ciber/socratic-mentor) | 1 | 交互式学习导师，根据技术资料生成本地课程计划并逐级提示。 | MIT | 1 | 仅索引 · 上游可访问 |
| [chrismessina/raycast-extensions-skills](https://github.com/chrismessina/raycast-extensions-skills) | 1 | 社区 Raycast 扩展工作流，覆盖 API 变更核对、脚手架、开发、截图、PR 审查与发布准备。 | MIT | 7 | 仅索引 · 上游可访问 |
| [dylantarre/design-system-skills](https://github.com/dylantarre/design-system-skills) | 52 | 设计系统技能集合，覆盖令牌、组件模式、键盘焦点和常见框架与工具集成。 | MIT | 28 task paths; 1 orientation | 仅索引 · 上游可访问 |
| [flight505/storybook-assistant](https://github.com/flight505/storybook-assistant) | 10 | 用于组件搭建、故事用例、视觉核验和代码性能评审的 Storybook 插件技能。 | MIT | 18 source paths incl. plugin guide | 仅索引 · 上游可访问 |
| [fullo/sustainable-manager](https://github.com/fullo/sustainable-manager) | 2 | 面向循环经济指标、可持续发展报告、供应商协调、转型规划与绿色 IT 的 Claude Code 插件。 | MIT | 12 | 仅索引 · 上游可访问 |
| [hardkoded/vercel-ai-sdk-dotnet](https://github.com/hardkoded/vercel-ai-sdk-dotnet) | 0 | Vercel AI SDK 的社区 .NET 移植，附可安装的模型调用、流式响应、工具和 ASP.NET Core 集成技能。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [human-avatar/skills-for-agriculture](https://github.com/human-avatar/skills-for-agriculture) | 13 | 为 Claude Code 打包的农场管理决策集合，覆盖季节规划、种植与土壤、农场运营及土地管护。 | MIT | 48 packaged paths, incl. routing | 仅索引 · 上游可访问 |
| [juancopi81/video-moment-finder](https://github.com/juancopi81/video-moment-finder) | 2 | 从获授权的已索引视频中检索具体片段，制作带时间戳的学习指南、闪卡和演示材料。 | AGPL-3.0-only | 6 plugin paths; 1 web integration card | 仅索引 · 上游可访问 |
| [julianoczkowski/designer-skills](https://github.com/julianoczkowski/designer-skills) | 615 | 用于撰写设计简报、定义信息架构和令牌、拆分任务与评审界面的设计流程技能。 | Apache-2.0 | 8 source paths incl. 1 router | 仅索引 · 上游可访问 |
| [kairo-labs-ai/vintage-documentary](https://github.com/kairo-labs-ai/vintage-documentary) | 0 | 将用户提供的旁白、脚本与档案图片制成按词触发的动效信息板纪录片。 | MIT | 1 | 仅索引 · 上游可访问 |
| [karkarl/colophon](https://github.com/karkarl/colophon) | 5 | 仓库内设计系统指导，并提供可选的 Copilot 画布以维护界面令牌、依据和组件。 | MIT | 1 | 仅索引 · 上游可访问 |
| [KiaroSama/Numera-Video-Sub-Finder](https://github.com/KiaroSama/Numera-Video-Sub-Finder) | 2 | 面向 Agent 的命令行技能，支持本地提取硬字幕、复核 OCR 证据和导出定时字幕。 | GPL-3.0-or-later | 1 | 仅索引 · 上游可访问 |
| [KyaniteLabs/DialectOS](https://github.com/KyaniteLabs/DialectOS) | 4 | 面向多地西班牙语变体的本地化与译文质检，覆盖结构保留的文档和语言文件。 | Apache-2.0 | 1 workflow; 2 host variants | 仅索引 · 上游可访问 |
| [liduchuan/kiri-ui-skill](https://github.com/liduchuan/kiri-ui-skill) | 0 | 原生桌面风格界面设计技能，附紧凑布局、从右向左排版及样式约束检查。 | MIT | 1 | 仅索引 · 上游可访问 |
| [LobzyJay/motion-design-with-claude-and-codex](https://github.com/LobzyJay/motion-design-with-claude-and-codex) | 44 | 适用于 After Effects 和 Blender 的动效评审与制作流程，提供可选的实时工具桥接。 | MIT | 4 | 仅索引 · 上游可访问 |
| [marklkasdorf-del/mold3d](https://github.com/marklkasdorf-del/mold3d) | 0 | 在 Claude Code 与 Codex 中设计 FDM 零件、记录适配假设、检查几何并准备打印导出的技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [mraad/arcpi](https://github.com/mraad/arcpi) | 1 | 结合本地 GIS 检查、ArcGIS REST 路由和交互式或独立地图工作流的 ArcGIS 智能体软件包。 | Apache-2.0 | 4 | 仅索引 · 上游可访问 |
| [nikodembernat/creator_studio_document](https://github.com/nikodembernat/creator_studio_document) | 0 | 非官方 Dart 移植项目，提供读取、生成和编辑 Keynote 交换格式文档的 Agent 技能。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [qianqiucn/Chiakis-video-skill](https://github.com/qianqiucn/Chiakis-video-skill) | 0 | 基于 Canvas 与 Blender 的原创动效视频制作流程，涵盖分镜、声音母带、渲染和独立审片。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Ranbaixin/openSCAD-skill](https://github.com/Ranbaixin/openSCAD-skill) | 0 | OpenSCAD 参数化建模与 STL 网格检查技能，支持外壳设计、保持接口的尺寸修改和几何验收。 | MIT | 1 | 仅索引 · 上游可访问 |
| [raulromero-dev/phygital-studio](https://github.com/raulromero-dev/phygital-studio) | 0 | 配合硬件工作台开展元件检索、装配可视化、外形适配检查与线缆计划的 Phygital 技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [razorjetinz/TeacherFlow](https://github.com/razorjetinz/TeacherFlow) | 0 | 随本地优先的备课与课堂引导界面发布的便携教学技能，用于编排逐步教案与学习活动。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ruiduobao/geoskill-precision-forestry-monitoring](https://github.com/ruiduobao/geoskill-precision-forestry-monitoring) | 0 | 面向林分资源清查、冠层健康和近似生物量估算的森林遥感技能，支持本地 GeoTIFF 和模拟数据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [spiritphilip/project-video-studio](https://github.com/spiritphilip/project-video-studio) | 2 | 制作软件教程的规划与视频制作技能，覆盖屏幕录制、配音、字幕及交付前的渲染复核。 | MIT | 1 | 仅索引 · 上游可访问 |
| [svt-gtm-dev/deepline-icp-signals-workflow](https://github.com/svt-gtm-dev/deepline-icp-signals-workflow) | 1 | Deepline 账户匹配工作流，提供可配置的企业信号、本地数据模式和先复核后导出步骤。 | MIT | 1 | 仅索引 · 上游可访问 |
| [tobi/bb-plugin-duckdb-charts](https://github.com/tobi/bb-plugin-duckdb-charts) | 3 | 在聊天回复中嵌入 DuckDB 图表与透视表，可读取工作区数据，也支持可选的 BigQuery 查询。 | MIT | 1 | 仅索引 · 上游可访问 |
| [usejog/joggernaut](https://github.com/usejog/joggernaut) | 7 | 七项 GitHub Actions 优化技能，用于诊断 CI 延迟、测量变更、复核不稳定测试并保留必需检查。 | MIT | 7 | 仅索引 · 上游可访问 |
| [veralvx/ffsuite](https://github.com/veralvx/ffsuite) | 1 | Python 媒体工具箱附带的格式技能，涵盖 WebVTT 等字幕、转写与元数据。 | MIT OR Apache-2.0 | 9 repository skill paths | 仅索引 · 上游可访问 |
| [yuson95/trio-workflow](https://github.com/yuson95/trio-workflow) | 0 | 区分操作者、评审者和构建者角色的 Agent 协作技能，包含可核对的计划、交接和审查停点。 | MIT | 1 | 仅索引 · 上游可访问 |
| [zxnhkdm/hyperspectral-analysis](https://github.com/zxnhkdm/hyperspectral-analysis) | 0 | 农林生态高光谱影像分析技能，覆盖输入质控、光谱特征、区域验证与可解释分析。 | MIT | 1 | 仅索引 · 上游可访问 |
| [11vinaypathak-sys/travel-reel-editor-skill](https://github.com/11vinaypathak-sys/travel-reel-editor-skill) | 0 | 将旅行视频和照片剪成短片的可复用技能，覆盖选材、混音与成片检查。 | MIT | 1 | 仅索引 · 上游可访问 |
| [16pedri/graduate-math-modeling-contest-skill](https://github.com/16pedri/graduate-math-modeling-contest-skill) | 3 | 面向数学建模竞赛的 Codex 工作流，覆盖题意解析、模型验证、结果冻结和交付前审计。 | MIT | 1 | 仅索引 · 上游可访问 |
| [a2172668729-netizen/research-paper-skills](https://github.com/a2172668729-netizen/research-paper-skills) | 1 | 面向 ICML 的论文写作与科学绘图技能，包含 LaTeX 投稿前检查流程。 | MIT | 2 | 仅索引 · 上游可访问 |
| [afurm/ai-practitioner-toolkit](https://github.com/afurm/ai-practitioner-toolkit) | 0 | 可移植的 AI 产品范围界定技能，从客户需求调查走向方案蓝图、评估、就绪评审和工程交接。 | MIT | 1 | 仅索引 · 上游可访问 |
| [AirsupHQ/factory-skill](https://github.com/AirsupHQ/factory-skill) | 102 | 用于生成互动 HTML 工厂模拟的技能，可对比工序产能、设备利用率和瓶颈。 | MIT | 1 | 仅索引 · 上游可访问 |
| [AndreZAraujo/channel-identity-skill](https://github.com/AndreZAraujo/channel-identity-skill) | 0 | 通过单变量对比和决策记录，为 YouTube 频道规划视觉与声音风格的 Claude 技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Artree021/kicad-easyeda-pcb](https://github.com/Artree021/kicad-easyeda-pcb) | 12 | KiCad 与嘉立创 EDA 的 PCB 工作流，涵盖原理图审查、逐网布线、迁移核对及装配交付。 | MIT | 1 | 仅索引 · 上游可访问 |
| [atillaertas1/tamga-pcb](https://github.com/atillaertas1/tamga-pcb) | 6 | 将 KiCad 电路板设计技能与 MCP 工具集成的 Claude Code 插件，覆盖原理图、布局布线和制造导出。 | MIT | 1 | 仅索引 · 上游可访问 |
| [AvatarSD/KiSkill](https://github.com/AvatarSD/KiSkill) | 9 | 无界面的 KiCad 技能，涵盖项目打开、元件查找、原理图与 PCB 修改、审查和制造文件生成。 | MIT | 8 | 仅索引 · 上游可访问 |
| [AzukiYamada/a11y-ja-mcp](https://github.com/AzukiYamada/a11y-ja-mcp) | 0 | 基于 axe-core 和 MCP 的日语网页无障碍审查技能，检查结构、焦点顺序与对比度。 | MIT | 1 | 仅索引 · 上游可访问 |
| [CatoPaus/open-knowledge-studio](https://github.com/CatoPaus/open-knowledge-studio) | 1 | 用于定制有来源证据的研究与课程流程，并输出可审阅本地工作界面的内置技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [cemde/Scientific-Coding-Skill](https://github.com/cemde/Scientific-Coding-Skill) | 6 | 用于可复现科研代码的 Claude Code 技能，强调显式实验配置与数值验证。 | MIT | 1 | 仅索引 · 上游可访问 |
| [cvs-health/ios-swiftui-accessibility-techniques](https://github.com/cvs-health/ios-swiftui-accessibility-techniques) | 391 | CVS Health 发布的 SwiftUI 无障碍技能，覆盖角色、标签、动态字号、焦点与对比度，并附 Figma 标注指南。 | Apache-2.0 | 1 standard skill plus 1 companion guide | 仅索引 · 上游可访问 |
| [Davincc77/moovicut](https://github.com/Davincc77/moovicut) | 0 | 面向 Agent 的分镜工作流，支持镜头清单、剧情连续性检查，可通过本地优先的编辑器或可选 API 导出提示词。 | MIT | 1 card across 2 locations | 仅索引 · 上游可访问 |
| [depuschm/christian-guidelines](https://github.com/depuschm/christian-guidelines) | 2 | 按来源查询基督教实践指引、圣经各书概览和不同教会传统的参考技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [donghuixin/low-power-iot-hardware-design](https://github.com/donghuixin/low-power-iot-hardware-design) | 24 | 用于低功耗物联网硬件的单项技能，覆盖需求梳理、原理图审查、功耗预算和交互式 PCB 规划。 | MIT | 1 | 仅索引 · 上游可访问 |
| [entrancestone/visual-fix](https://github.com/entrancestone/visual-fix) | 0 | 借助 Visual Fix CLI 生成可在浏览器批注的 HTML 交付物并接收反馈。 | MIT | 1 | 仅索引 · 上游可访问 |
| [et7admin/ai-agents-for-business](https://github.com/et7admin/ai-agents-for-business) | 0 | 基于销售操作规程的团队插件，覆盖商机管道复盘、CRM 数据整理、成交交接和赢单输单分析。 | MIT | 10 | 仅索引 · 上游可访问 |
| [FuFicFac/youtube-video-builder](https://github.com/FuFicFac/youtube-video-builder) | 0 | 基于 HyperFrames 的口播与录屏剪辑技能，支持剪点复核、导出自查和带字幕的竖版短片。 | MIT | 1 | 仅索引 · 上游可访问 |
| [gjbex/scientific-computing-skills](https://github.com/gjbex/scientific-computing-skills) | 1 | 用于科研软件开发的 Codex 插件，覆盖数值验证、基准测试、HPC 工作流和可复现性。 | Apache-2.0 | 25 | 仅索引 · 上游可访问 |
| [grow1023/lean-kb](https://github.com/grow1023/lean-kb) | 0 | 一组知识库设计规则与本地 Claude Code 提示钩子，按任务添加维基、 本体 和 RAG 指引。 | MIT | 1 | 仅索引 · 上游可访问 |
| [heyu-233/engineering-figure-agent](https://github.com/heyu-233/engineering-figure-agent) | 313 | 面向工程和科研图表的制作技能，覆盖概念图和精确数据图，提供 Codex 与 Claude Code 入口。 | MIT | 1 | 仅索引 · 上游可访问 |
| [humbleteam/design-handoff](https://github.com/humbleteam/design-handoff) | 1 | 将截图、设计稿或 HTML 整理成开发交接文档，记录布局、设计令牌、组件状态、无障碍说明和待确认问题。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Hybirdss/kicad-cli-extended](https://github.com/Hybirdss/kicad-cli-extended) | 24 | 扩展版 KiCad CLI 内嵌智能体技能，提供带证据门槛的电路板修改、电气核验、导出和回退。 | GPL-3.0-or-later | 1 | 仅索引 · 上游可访问 |
| [icecokel/designsnitch](https://github.com/icecokel/designsnitch) | 7 | 设计系统约束技能，覆盖 UI 变更检查、Lint 规则与钩子配置以及调色板决策。 | MIT | 5 | 仅索引 · 上游可访问 |
| [iksnerd/blazon](https://github.com/iksnerd/blazon) | 0 | Blazon 配套技能，用于查询设计令牌、检查可读性对比度与品牌规则，并基于源文件维护品牌手册。 | MIT | 1 | 仅索引 · 上游可访问 |
| [jackwang988/kicad-pcb-ai-workflow](https://github.com/jackwang988/kicad-pcb-ai-workflow) | 26 | KiCad 电路板工作流，强调单一权威工作区、原生修改回证、设计检查点和独立制造放行。 | MIT | 1 | 仅索引 · 上游可访问 |
| [JessieSun-vibe/vlog-studio](https://github.com/JessieSun-vibe/vlog-studio) | 1 | 包含本地转写、人声清理、定时动效和先审分镜后渲染的双语 vlog 编辑流程。 | MIT | 1 | 仅索引 · 上游可访问 |
| [John-owo/pcb-agent-workflow](https://github.com/John-owo/pcb-agent-workflow) | 83 | 四项 KiCad 与嘉立创制造技能，覆盖原理图可读性、外壳 STEP 导出、生产稿审查和客服沟通草稿。 | MIT | 4 | 仅索引 · 上游可访问 |
| [JoonHoSeong/tasklog-skills](https://github.com/JoonHoSeong/tasklog-skills) | 0 | 四个 Notion 工作记录技能，涵盖项目初始化、验收记录、跨会话恢复与月报。 | MIT | 4 | 仅索引 · 上游可访问 |
| [Juliano1111-ai/geo-data-discovery](https://github.com/Juliano1111-ai/geo-data-discovery) | 0 | 地球科学数据发现技能，提供访问验证、可追溯的核验等级和目录用 JSON-LD 输出。 | MIT | 1 | 仅索引 · 上游可访问 |
| [leomrocha/3d-cad-modeling](https://github.com/leomrocha/3d-cad-modeling) | 7 | 面向智能体的 CAD 工作流，涵盖图纸检查、源材料接收、几何处理和格式转换，可调用本机工具或 OpenCADStudio。 | MIT | 8 | 仅索引 · 上游可访问 |
| [liseman/pcbclaw](https://github.com/liseman/pcbclaw) | 6 | OpenClaw 的 KiCad 工作流，用于可编辑电路设计、制造候选包和嘉立创装配成本对比。 | MIT | 1 | 仅索引 · 上游可访问 |
| [magic3389/hermes-live2d](https://github.com/magic3389/hermes-live2d) | 0 | 用于将单张立绘或分层 PSD 转成 Iki 格式可动 2D 傀儡的 Hermes 技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [mattpainter701/circuit-weaver](https://github.com/mattpainter701/circuit-weaver) | 1 | Circuit Weaver 的 Python CLI 随包提供电路设计、KiCad 审查和电子元件采购准备技能。 | MIT | 11 | 仅索引 · 上游可访问 |
| [MEMOS0/viral-shorts-studio](https://github.com/MEMOS0/viral-shorts-studio) | 0 | 面向纪实短视频的工作流，涵盖事实核查、分镜制作和成片校验。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Milind220/Ki-Stack](https://github.com/Milind220/Ki-Stack) | 23 | KiCad 技能包，涵盖离线结构化编辑、编辑器 IPC、电气核验和原理图或 PCB 工作流。 | MIT | 8 | 仅索引 · 上游可访问 |
| [mkaremm80/My-Skills-on-Claude](https://github.com/mkaremm80/My-Skills-on-Claude) | 90 | 七项 Claude 科研讲解技能，处理论文图像、公式、仿真代码，并制作课堂综述或多媒体。 | MIT | 7 | 仅索引 · 上游可访问 |
| [ngoviet/design-kit](https://github.com/ngoviet/design-kit) | 0 | 面向越南语界面的 UI 设计技能，配有设计令牌、无障碍组件与浏览器验收。 | MIT | 1 | 仅索引 · 上游可访问 |
| [nguyenquanicd/VLSIT_ASIC_SOC_AI_SKILLS](https://github.com/nguyenquanicd/VLSIT_ASIC_SOC_AI_SKILLS) | 26 | 二十项 ASIC 与 RTL 工作流，覆盖规格、验证、评审和可编辑逻辑图，提供三类客户端发现目录。 | Apache-2.0 | 20 | 仅索引 · 上游可访问 |
| [Novin3dp/claude-KiCad-pcb-designer-skill](https://github.com/Novin3dp/claude-KiCad-pcb-designer-skill) | 4 | KiCad 插件，包含原理图生成及独立的 PCB 布局、布线和制造评审流程。 | MIT | 2 | 仅索引 · 上游可访问 |
| [NutanMilind/reel-storyboard-kit](https://github.com/NutanMilind/reel-storyboard-kit) | 0 | 为短视频编写开场钩子、旁白和定时分镜的可复用 Claude 技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [promovaweb/termfy](https://github.com/promovaweb/termfy) | 0 | Termfy 的葡萄牙语技能，面向同时提供 TUI、CLI 和 MCP 界面的 Bun 终端程序，覆盖设计、文档和测试。 | AGPL-3.0 | 18 | 仅索引 · 上游可访问 |
| [Remicht0/graphic-design-skills](https://github.com/Remicht0/graphic-design-skills) | 0 | 覆盖抖动图像、色板、印刷预检、艺术指导与编辑式 PDF 排版的平面设计技能。 | MIT | 5 | 仅索引 · 上游可访问 |
| [Rupesh4604/rs-dl-architect](https://github.com/Rupesh4604/rs-dl-architect) | 0 | 用于地球观测模型规划与评审的智能体技能，涵盖多模态融合、图像分割和跨地域验证。 | MIT | 1 | 仅索引 · 上游可访问 |
| [RyzeAngler/passage-illustrator](https://github.com/RyzeAngler/passage-illustrator) | 1 | 按原文制作插画的中英双语流程，覆盖分镜连续性、实图复核与配文交付。 | MIT | 1 skill, 2 language editions | 仅索引 · 上游可访问 |
| [settchan2003-design/kicad-schematic-review-skill](https://github.com/settchan2003-design/kicad-schematic-review-skill) | 5 | KiCad 原理图审查流程，按引脚核对数据手册，结合结构化提取、用户清单和载流路径校核。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Shinei-Nouzen-Arch/FPGA-Agent](https://github.com/Shinei-Nouzen-Arch/FPGA-Agent) | 184 | 面向 Vivado 与 Vitis HLS 的 FPGA 智能体技能，涵盖约束、时序、仿真和有预算上限的设计空间探索。 | GPL-2.0 | 10 | 仅索引 · 上游可访问 |
| [SPREsxm/claude-pcb-designer](https://github.com/SPREsxm/claude-pcb-designer) | 15 | 适用于 KiCad 或嘉立创 EDA 工程的 PCB 设计与审查技能，包含确定性规划计算和制造包审核。 | MIT | 1 | 仅索引 · 上游可访问 |
| [studio-edul/pcb-layout-skill](https://github.com/studio-edul/pcb-layout-skill) | 4 | 跨客户端 PCB 布局技能，提供摆位检查、工程估算、Gerber 连通性对照和交付包审核。 | MIT | 1 | 仅索引 · 上游可访问 |
| [timoncool/YuE2-Studio](https://github.com/timoncool/YuE2-Studio) | 2,522 | 桌面音乐工作室提供一项公开技能，用本地 MCP 接口辅助作曲、编辑和管理音乐项目。 | MIT | 1 | 仅索引 · 上游可访问 |
| [VaynerAkaWalo/agent-knowledge](https://github.com/VaynerAkaWalo/agent-knowledge) | 0 | 兼容 Obsidian 的知识库模板，提供按需查阅和受控录入的 Agent 技能。 | MIT | 2 | 仅索引 · 上游可访问 |
| [visualfizzagency/visualfizz-agent-skills](https://github.com/visualfizzagency/visualfizz-agent-skills) | 1 | 面向英语和孟加拉语内容的海报设计、社交文案和短视频提示词技能。 | MIT | 3 | 仅索引 · 上游可访问 |
| [xutianq999/pcb-design-skill](https://github.com/xutianq999/pcb-design-skill) | 6 | 面向 KiCad 10 的双语技能，支持电路板审查、分阶段改板和有检查门槛的制造导出。 | MIT | 1 | 仅索引 · 上游可访问 |
| [xxy757/backend-spec-flow](https://github.com/xxy757/backend-spec-flow) | 1 | 以 Mermaid 业务与数据流图、已确认的 OpenSpec 规格及可追溯验收测试推进后端开发。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Zane456/PCB-Agent-Teams](https://github.com/Zane456/PCB-Agent-Teams) | 86 | 用于非商业用途的 Claude Code 与 KiCad 工作区，覆盖电路规划、绘制、审查和制造交付。 | PolyForm-Noncommercial-1.0.0 | 10 | 仅索引 · 上游可访问 |
| [Zehebi29/engineering-skill-hub](https://github.com/Zehebi29/engineering-skill-hub) | 1 | 三项原创工程研究技能，用于文献综述、论文速读和专利态势分析。 | MIT | 3 | 仅索引 · 上游可访问 |
| [zeklat/scenesin](https://github.com/zeklat/scenesin) | 0 | 用代码制作讲解动画的可复用技能，覆盖旁白、定时字幕与 MP4 输出。 | MIT | 1 workflow across 3 host paths | 仅索引 · 上游可访问 |
| [7onsieur/absolute-kinema](https://github.com/7onsieur/absolute-kinema) | 0 | 使用 YAML 场景、可选旁白和字幕校对来制作短篇教育动画的本地工作流。 | MIT | 1 | 仅索引 · 上游可访问 |
| [agent-engineering-studio/ispra-idrogeo](https://github.com/agent-engineering-studio/ispra-idrogeo) | 0 | 用 IdroGEO 检索和解释意大利 ISPRA 滑坡、洪涝及暴露数据。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [aikdna/kdna-skills](https://github.com/aikdna/kdna-skills) | 3 | 两项本地 KDNA 技能，支持编写与读取结构化决策资产，并记录证据和访问边界。 | Apache-2.0 | 2 | 仅索引 · 上游可访问 |
| [alexiseverage/aesthetic-frontend-skills](https://github.com/alexiseverage/aesthetic-frontend-skills) | 59 | 用于辨认视觉美学并生成可交付设计令牌及组件指引的两项前端技能。 | MIT | 2 | 仅索引 · 上游可访问 |
| [alfonso0512/research-writing-skill](https://github.com/alfonso0512/research-writing-skill) | 571 | 用按场景索引的模板辅助文献对比、论文草稿、图表和审稿回复。 | MIT | 1 | 仅索引 · 上游可访问 |
| [aliakarma/academic-agent-skills](https://github.com/aliakarma/academic-agent-skills) | 0 | 覆盖研究准备、稿件评审和从论文生成可追溯工程规范的开放学术技能。 | MIT | 25 | 仅索引 · 上游可访问 |
| [arosselet/tamil-tutor](https://github.com/arosselet/tamil-tutor) | 1 | 会话式泰米尔语家教参考实现，涵盖日常练习、学习进度和可选音频课程。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ashishmgupta1005-blip/ProtoForge](https://github.com/ashishmgupta1005-blip/ProtoForge) | 3 | 用 KiCad、FreeCAD 和 Blender 分阶段完成 PCB、机壳和组装动画。 | MIT | 1 | 仅索引 · 上游可访问 |
| [AUQIB92/Dr-Lones-Academic-Engine](https://github.com/AUQIB92/Dr-Lones-Academic-Engine) | 0 | 面向课程开发的 Claude 技能库，包含教学资料、作业、实验、试题与教学审查。 | MIT | 76 | 仅索引 · 上游可访问 |
| [chaeller/trilium-symbiont](https://github.com/chaeller/trilium-symbiont) | 1 | 面向 Trilium Notes 的技能集合，支持速记、知识整理、日常回顾、查询和受控维护。 | MIT | 12 | 仅索引 · 上游可访问 |
| [cjc2238/humanize-ai-writing](https://github.com/cjc2238/humanize-ai-writing) | 0 | 在保持原意和事实的前提下修改文章结构、语气与节奏的编辑技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [cjf00787/hardware-design-skill](https://github.com/cjf00787/hardware-design-skill) | 5 | 依据数据手册和计算生成 PCB 设计文档、选型记录和可选的 EDA 导出审查。 | MIT | 1 | 仅索引 · 上游可访问 |
| [conol-ai/cohdl](https://github.com/conol-ai/cohdl) | 22 | 为 CoHDL 电路原理图查看器生成分区和多页展示配置。 | MIT | 1 | 仅索引 · 上游可访问 |
| [consciencex/PresentToMe](https://github.com/consciencex/PresentToMe) | 0 | 交互式演示文稿制作技能，提供浏览器演示模板、数据驱动图表与单文件离线导出。 | MIT | 1 | 仅索引 · 上游可访问 |
| [CopperPilot/copper-pilot-cli](https://github.com/CopperPilot/copper-pilot-cli) | 37 | 通过 CopperPilot CLI 和 Claude Code 插件审查 KiCad 原理图或 PCB。 | MIT | 1 | 仅索引 · 上游可访问 |
| [crueber/weave](https://github.com/crueber/weave) | 2 | 自托管看板 CLI 内嵌一项公开技能，可查询看板、认领任务并按授权更新项目。 | MIT | 1 | 仅索引 · 上游可访问 |
| [culture-os-labs/wordpress-to-sanity-vault](https://github.com/culture-os-labs/wordpress-to-sanity-vault) | 0 | 面向文化档案的 WordPress 到 Sanity 迁移与策展技能，包含人工审阅、重定向和离线导出。 | MIT | 1 | 仅索引 · 上游可访问 |
| [dgylayse/anti-slop-design-skills](https://github.com/dgylayse/anti-slop-design-skills) | 1 | 可组合网页架构、视觉风格、配色和社媒方向的设计技能库，另有设计选择入口。 | MIT | 91 | 仅索引 · 上游可访问 |
| [ElanneWang/yike-easywiki-skill](https://github.com/ElanneWang/yike-easywiki-skill) | 1 | 中文知识库搭建技能，通过访谈生成本地知识库结构、治理规则、页面模板与首条内容流程。 | MIT | 1 | 仅索引 · 上游可访问 |
| [fahim6285/eduadapt-studio](https://github.com/fahim6285/eduadapt-studio) | 0 | 依照教学大纲设计课程和测评，配有可调整模板以及覆盖、课时和总分检查。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Fallen-leaves089/project-health-lite](https://github.com/Fallen-leaves089/project-health-lite) | 0 | 为上线准备与交接提供双语只读初检，按证据和严重度输出简明排查结果。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [gelecekbilimde/kurgu-makinesi](https://github.com/gelecekbilimde/kurgu-makinesi) | 0 | 五项 DaVinci Resolve Studio 视频剪辑技能，另有多编辑器项目构建器，支持需编辑者复核的土耳其语素材粗剪。 | GPL-3.0-or-later | 5 | 仅索引 · 上游可访问 |
| [ham-zax/learning-os](https://github.com/ham-zax/learning-os) | 0 | 本地技术导师技能，按学习目标安排练习、反馈与有证据的进度记录。 | MIT | 1 | 仅索引 · 上游可访问 |
| [hamzamalikyildiz/classic-ui-design-principles](https://github.com/hamzamalikyildiz/classic-ui-design-principles) | 2 | 为组件、页面和应用设定视觉及交互规则，并提供审计和渲染检查辅助的 UI 设计技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [hassaanmaqsood/opencad](https://github.com/hassaanmaqsood/opencad) | 14 | OpenCAD WebAssembly 内核的公开集成手册，覆盖声明式 CDML 几何建模流程。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [jachavarro2004/jhon-studio](https://github.com/jachavarro2004/jhon-studio) | 1 | 由 Claude Code 技能和 CLI 将项目材料制作成带跨语言字幕的旁白演示视频，并提供预览确认流程。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [jangtrinh/design-os-3d-blender](https://github.com/jangtrinh/design-os-3d-blender) | 121 | 跨助手分发的 Blender 参数化建模与导出工作流。 | PolyForm-Shield-1.0.0 | 1 | 仅索引 · 上游可访问 |
| [JavierFrancoLeal/best-ui-ux-designers](https://github.com/JavierFrancoLeal/best-ui-ux-designers) | 0 | 将静态预扫描与设计及无障碍评议结合的 UI/UX 审查入口。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Joy-infinity/MugenSEO](https://github.com/Joy-infinity/MugenSEO) | 2 | 网站 SEO 审查与维护技能，覆盖索引、页面内容、结构化数据和站长后台核对。 | MIT | 1 | 仅索引 · 上游可访问 |
| [kal-eficia/ai-teaching-skills](https://github.com/kal-eficia/ai-teaching-skills) | 0 | 覆盖课件设计、提问、反馈、包容性教学与 AI 素养的教师技能包。 | MIT | 56 | 仅索引 · 上游可访问 |
| [Kemerd/claude-hardware-in-the-loop](https://github.com/Kemerd/claude-hardware-in-the-loop) | 98 | 用模板搭建硬件在环工程，串联 KiCad、CAD、固件宿主测试和数字孪生校验。 | LicenseRef-HIL-ASA-1.0 | 1 | 仅索引 · 上游可访问 |
| [kilinkis/agent-skills](https://github.com/kilinkis/agent-skills) | 0 | 涵盖无障碍、React 性能、搜索元数据、动画、教学页面和仓库文档的六项 Web 开发技能。 | MIT | 6 | 仅索引 · 上游可访问 |
| [koaling/been-there](https://github.com/koaling/been-there) | 2 | 根据既往商业案例复核新方案的假设，并提出短期验证和判断标准。 | MIT | 1 | 仅索引 · 上游可访问 |
| [kuschzzp/awesome-page-design](https://github.com/kuschzzp/awesome-page-design) | 1 | 提供视觉风格参考、无障碍检查和既有设计系统集成指引的前端界面规划与实现技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [lucaspequi13/pasto-legal-webgis](https://github.com/lucaspequi13/pasto-legal-webgis) | 0 | 在 Pasto Legal 地理信息应用中估算载畜率与牧草承载量。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [Lucaswangzcx/literature-downloader-skill](https://github.com/Lucaswangzcx/literature-downloader-skill) | 309 | 中文文献检索、合法全文获取与下载状态报告。 | MIT | 1 | 仅索引 · 上游可访问 |
| [matinsizen/ai-3d-animator-skill](https://github.com/matinsizen/ai-3d-animator-skill) | 82 | 用 Three.js 或 Blender 制作原创三维动画，含风格设计与交付质检。 | MIT | 1 | 仅索引 · 上游可访问 |
| [MattArtzAnthro/AI-Anthropology-Toolkit](https://github.com/MattArtzAnthro/AI-Anthropology-Toolkit) | 27 | 面向人类学的定性研究技能，涵盖研究设计、伦理、解读、写作、教学及芝加哥体例引用。 | PolyForm-Noncommercial-1.0.0 | 29 | 仅索引 · 上游可访问 |
| [matthewbrutonall/digital-preservation-skill](https://github.com/matthewbrutonall/digital-preservation-skill) | 17 | 为档案接收、完整性检查、存储规划和无障碍利用提供数字保存指导。 | MIT | 1 | 仅索引 · 上游可访问 |
| [mengjiasun1992/structural-llm-wiki](https://github.com/mengjiasun1992/structural-llm-wiki) | 3 | 基于 Git 的知识库技能，组织可追溯叙事、知识树和可评审的发布流程。 | GPL-3.0-or-later | 1 | 仅索引 · 上游可访问 |
| [michaeljauk/timr-client](https://github.com/michaeljauk/timr-client) | 0 | 社区维护的计时 SDK 与 CLI，内置技能用于读取、汇总和核对已授权的 timr 工时与任务记录。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Noietch/EVA-CLIENT](https://github.com/Noietch/EVA-CLIENT) | 340 | EVA-CLIENT 随仓交付的机器人集成、相机校准与厂商 SDK 诊断技能。 | Apache-2.0 | 3 | 仅索引 · 上游可访问 |
| [noootwo/noootwo-vibe](https://github.com/noootwo/noootwo-vibe) | 0 | 覆盖项目接手、设计、工程工作流和发布就绪检查的协作式开发技能库。 | MIT | 11 | 仅索引 · 上游可访问 |
| [openags/paper-search-mcp](https://github.com/openags/paper-search-mcp) | 3,165 | 通过 paper-search CLI 和不同助手的分发入口查找学术元数据及可获得的全文。 | MIT | 1 | 仅索引 · 上游可访问 |
| [opentac/opentac](https://github.com/opentac/opentac) | 104 | 用本地 OpenTac 应用设计柔性触觉传感器板，并导出 KiCad 与生产文件。 | MIT | 1 | 仅索引 · 上游可访问 |
| [paimansilaen/captions-skill](https://github.com/paimansilaen/captions-skill) | 0 | 为竖屏视频生成逐词对齐字幕，并辅助渲染和画面安全区检查的手动技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [PINA-org/PINA](https://github.com/PINA-org/PINA) | 803 | PINA 随项目发布的技能，用于定义物理约束学习问题、方程、模型和训练配置。 | MIT | 7 | 仅索引 · 上游可访问 |
| [qmamushroof/do-design](https://github.com/qmamushroof/do-design) | 0 | 生成产品设计简报、令牌集、响应式原型、审查报告和交接文档的设计工作流。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [RakTikoo/kicad-preflight](https://github.com/RakTikoo/kicad-preflight) | 0 | 在板卡打样或采购前，对 KiCad 工程或独立 BOM 做预检。 | MIT | 1 | 仅索引 · 上游可访问 |
| [remotesensinginfo/rsgispy](https://github.com/remotesensinginfo/rsgispy) | 1 | 面向 rsgispy 的 Gemini 技能，覆盖栅格、矢量和地球观测工作流及 RSGISLib 迁移。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [S-Pillow/praxis](https://github.com/S-Pillow/praxis) | 0 | 仓库级软件规划框架，提供架构和 UI/UX 专项咨询、来源许可声明及有证据的交接。 | Apache-2.0 | 2 | 仅索引 · 上游可访问 |
| [Snehal707/Hermes-volta](https://github.com/Snehal707/Hermes-volta) | 5 | 面向 Hermes 的模拟滤波电路工作流，覆盖仿真产物与 PCB 导出。 | MIT | 1 | 仅索引 · 上游可访问 |
| [strictthemes/strictthemes](https://github.com/strictthemes/strictthemes) | 1 | 将源码和渲染界面的样式与项目设计约定比对的 Strict Themes 验证技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [THU-MAIC/OpenMAIC](https://github.com/THU-MAIC/OpenMAIC) | 44,442 | OpenMAIC 的公开技能，指导在多 Agent 学习环境中生成课堂、自托管及扩展 SDK。 | MIT | 1 | 仅索引 · 上游可访问 |
| [w1ne/labwired-core](https://github.com/w1ne/labwired-core) | 207 | LabWired 的六项技能，覆盖电路仿真、硬件开发、固件验证、CI 和可制造性审查。 | MIT | 6 | 仅索引 · 上游可访问 |
| [WireCatLabs/amo-cli](https://github.com/WireCatLabs/amo-cli) | 1 | 与 CRM 命令行程序一同分发的 amoCRM、Kommo 技能，支持账号查询、离线商机查看和授权维护。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [WireCatLabs/hubspot-cli](https://github.com/WireCatLabs/hubspot-cli) | 1 | 随命令行程序发布的 HubSpot CRM 技能，支持有范围的商机、线索和联系人查询及授权维护。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [wjl3285857571/everything-distill](https://github.com/wjl3285857571/everything-distill) | 0 | 将获授权的文章、书籍和音视频整理成结构化阅读版和洞察版的中文技能与 Python CLI。 | MIT | 1 | 仅索引 · 上游可访问 |
| [xlxl0412/storyspine-novel](https://github.com/xlxl0412/storyspine-novel) | 0 | 使用滚动大纲、连续性记录和章节审查来协助长篇小说跨会话写作的技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [yonivav/app-map](https://github.com/yonivav/app-map) | 4 | 从移动应用源码构建设计图与可浏览的模块文档，并可结合实际界面截图。 | MIT | 1 | 仅索引 · 上游可访问 |
| [2836048681/cad-operations-skill](https://github.com/2836048681/cad-operations-skill) | 11 | 本地 CAD 技能，可生成电气单线图和路面结构 DXF，并提供 AutoCAD、FreeCAD、SolidWorks 衔接。 | MIT | 1 | 仅索引 · 上游可访问 |
| [aaajiao/aaa-research](https://github.com/aaajiao/aaa-research) | 0 | 面向亚洲艺术文献库条目、馆藏与展览的独立多语研究技能，记录出处和访问边界。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Aaryan1524/UnslopAI](https://github.com/Aaryan1524/UnslopAI) | 0 | 以可测量的参考特征和浏览器质检支持原创界面设计的可移植前端工作流。 | MIT | 1 | 仅索引 · 上游可访问 |
| [abdelaalimouid/qgis-agent](https://github.com/abdelaalimouid/qgis-agent) | 5 | 面向 PyQGIS 和遥感的技能，覆盖按范围处理、影像核对、制图与可复查的工作报告。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Alucard0x1/pulupulu-motion](https://github.com/Alucard0x1/pulupulu-motion) | 42 | 跨客户端动效技能，可规划、设计、渲染并检查可编辑的 HTML 影片，需另行安装渲染器。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Analytically-ai/truequery](https://github.com/Analytically-ai/truequery) | 10 | 一项公开的数据工作技能，用本地检查工具定义指标、规划数据变更和审阅 SQL。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [AsterrZep/skill-freecad-engineering](https://github.com/AsterrZep/skill-freecad-engineering) | 2 | 面向无界面 FreeCAD 的西语指南，覆盖参数化建模、TechDraw 图纸、BIM 和有限元分析。 | MIT | 1 | 仅索引 · 上游可访问 |
| [atuzlak/kicad-splitplane](https://github.com/atuzlak/kicad-splitplane) | 4 | 用于在 KiCad 单层铜上划分电源区域、审查警告并准备后续板级检查的技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [awesomejun/awesome-showreels](https://github.com/awesomejun/awesome-showreels) | 10 | 基于原始素材制作宣传或讲解短片的技能，涵盖分镜、动效、音画同步及 MP4 或独立 HTML 交付。 | MIT | 1 | 仅索引 · 上游可访问 |
| [berjer1e/kicad-orchestrator](https://github.com/berjer1e/kicad-orchestrator) | 0 | 面向 KiCad 的 EDA 插件，可生成元件并支持器件检索、布线和核查。 | MIT | 4 | 仅索引 · 上游可访问 |
| [bonniegeng-max/text-to-comic](https://github.com/bonniegeng-max/text-to-comic) | 1 | 以分镜为先的创作技能，可将原创材料整理为漫画、绘本或信息图，并保留逐格可编辑产物。 | MIT-0 | 1 | 仅索引 · 上游可访问 |
| [boringjohn-spec/accessible-everywhere](https://github.com/boringjohn-spec/accessible-everywhere) | 0 | 涵盖网页与原生移动平台的无障碍界面设计、实现和审查指南。 | MIT | 1 | 仅索引 · 上游可访问 |
| [camzhou831-star/lecture-summary-toolkit](https://github.com/camzhou831-star/lecture-summary-toolkit) | 1 | 录播课总结技能，配套本地字幕处理、带时间戳的笔记、关键画面和复习卡片。 | MIT | 1 | 仅索引 · 上游可访问 |
| [coqui123/pbi-zerodata](https://github.com/coqui123/pbi-zerodata) | 1 | 面向 Power BI 项目的编辑工作流，通过脱敏语义模型镜像与本地命令行工具处理模型和报表。 | MIT | 1 | 仅索引 · 上游可访问 |
| [dahikino/ErgoDesign](https://github.com/dahikino/ErgoDesign) | 0 | 用于定义设计令牌、制作应用界面并审核实际渲染的人机工学三段工作流。 | MIT | 1 | 仅索引 · 上游可访问 |
| [deusyu/translate-book](https://github.com/deusyu/translate-book) | 2,475 | 书籍翻译技能，支持分段处理、术语表维护，以及组装可修订的电子书与文档输出。 | MIT | 1 | 仅索引 · 上游可访问 |
| [dingkaihu63/dsh-robotic-harness](https://github.com/dingkaihu63/dsh-robotic-harness) | 31 | 面向 DeepSeek Harness 的机器人技能包，支持仿真、遥测分析、实验设计和证据归档。 | MIT | 27 | 仅索引 · 上游可访问 |
| [forstnernoqq/kicad-claude-skills](https://github.com/forstnernoqq/kicad-claude-skills) | 1 | 用于 KiCad 可读原理图、布局与制造文件准备以及只读 PCB 审查的技能。 | Unlicense | 3 | 仅索引 · 上游可访问 |
| [fullmamasha/copywise](https://github.com/fullmamasha/copywise) | 1 | 面向界面文案的 UX 写作和本地化工作流，覆盖表单、校验提示、结算流程及无障碍状态。 | MIT | 1 | 仅索引 · 上游可访问 |
| [FW1201/code-animation-explainer](https://github.com/FW1201/code-animation-explainer) | 6 | 面向中文教学动画的工作流，涵盖分镜、字幕对时、视觉一致性以及代码渲染的视频和交互输出。 | MIT | 1 | 仅索引 · 上游可访问 |
| [glotoff/freecad-skills](https://github.com/glotoff/freecad-skills) | 3 | 三项 FreeCAD 技能，分别覆盖交互建模、脚本自动化和底层 C++ 开发。 | MIT | 3 | 仅索引 · 上游可访问 |
| [HaeDalWang/eks-upgrade-skills](https://github.com/HaeDalWang/eks-upgrade-skills) | 0 | 两项技能用于规划 Terraform 管理的 EKS 小版本升级及核验 Helm 与 Kubernetes 兼容性依据。 | MIT | 2 | 仅索引 · 上游可访问 |
| [hanlianlu/watercolour-brush](https://github.com/hanlianlu/watercolour-brush) | 1 | 将本地绘制引擎与操作指南结合的确定性铅笔水彩绘画技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Hjdd14/math-modeling](https://github.com/Hjdd14/math-modeling) | 16 | 面向数学建模竞赛的技能，包含两道人工确认、并行建模试算和写作证据交接。 | MIT | 1 | 仅索引 · 上游可访问 |
| [honzas83/uwebasr-skill](https://github.com/honzas83/uwebasr-skill) | 4 | 封装西波希米亚大学 UWebASR 的多语言语音转写与字幕技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [jaschadub/skill-formal-proofs](https://github.com/jaschadub/skill-formal-proofs) | 3 | 涵盖 TLA+ 模型检查和状态图渲染流程的便携形式建模技能包。 | MIT | 2 | 仅索引 · 上游可访问 |
| [jfboisvenue/freecad-bim-workbench-skill](https://github.com/jfboisvenue/freecad-bim-workbench-skill) | 2 | FreeCAD BIM 编程技能，将 Arch API 签名与从源码 AST 提取的快照对照。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [JingMox/hReader](https://github.com/JingMox/hReader) | 1 | 面向 HTML 文档起稿及局部编辑的技能，提供语义节点、排版约束和独立 CLI 技能包。 | MIT | 1 | 仅索引 · 上游可访问 |
| [KyuHongCho/crop-climate-advisor](https://github.com/KyuHongCho/crop-climate-advisor) | 0 | 通过顾问命令行评估作物气候适宜性，并溯源温度结论。 | MIT | 1 | 仅索引 · 上游可访问 |
| [LeonB/freecad-skill](https://github.com/LeonB/freecad-skill) | 0 | 面向本地 CAD 集成的 FreeCAD 建模、几何修复和按需验证技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Lggyy9/matlab2cpp-skill](https://github.com/Lggyy9/matlab2cpp-skill) | 5 | Windows 优先的 MATLAB 数值迁移技能，设计兼容 C 的 DLL 接口并通过 C# P/Invoke 核对。 | MIT | 1 | 仅索引 · 上游可访问 |
| [lianglaibin116-cloud/oral-history-memoir](https://github.com/lianglaibin116-cloud/oral-history-memoir) | 2 | 以授权为前提的家庭口述史工作流，保留访谈证据、记录待核事实，并支持文稿审查和印制交付。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ll2010650-coder/mathmodel-pro](https://github.com/ll2010650-coder/mathmodel-pro) | 13 | 六阶段数学建模工作流，从问题分析到数值验证和报告制作。 | MIT | 1 | 仅索引 · 上游可访问 |
| [loliamro/researchly](https://github.com/loliamro/researchly) | 2 | 面向科研与专业写作的工作流，支持核查来源、文献综述、引文与报告。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Lucasuiii/modeling-workbench](https://github.com/Lucasuiii/modeling-workbench) | 184 | 用于问题定义、计算证据整理和独立复核的数学建模工作流。 | MIT | 1 | 仅索引 · 上游可访问 |
| [magna56/fiscallm](https://github.com/magna56/fiscallm) | 1 | 公开的 FiscaLLM 接入技能，说明如何上报应用的 AI 用量并配置订阅及用量限制。 | MIT | 1 | 仅索引 · 上游可访问 |
| [malachi-user/accessibility-il-wcag](https://github.com/malachi-user/accessibility-il-wcag) | 0 | 希伯来语网站无障碍工作流，涵盖语义、键盘导航、设置组件和无障碍声明。 | MIT | 1 | 仅索引 · 上游可访问 |
| [MaoBui2907/video-studio-skill](https://github.com/MaoBui2907/video-studio-skill) | 0 | 使用固定版本 Lemo-Opuscar 进行代码渲染的越南语短片制作技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [maydengximin-sketch/qgis-map-workflow](https://github.com/maydengximin-sketch/qgis-map-workflow) | 3 | 通过 QGIS MCP 将表格或空间图层转成可编辑的专题地图和打印布局。 | MIT | 1 | 仅索引 · 上游可访问 |
| [miaooo0000OOOO/freecad-automation-skill](https://github.com/miaooo0000OOOO/freecad-automation-skill) | 8 | 中文 Hermes 技能，支持 FreeCAD 零件、装配、工程图与交换格式导出。 | MIT | 1 | 仅索引 · 上游可访问 |
| [mratgnothing/freecad-ai-patent-drawing-skill](https://github.com/mratgnothing/freecad-ai-patent-drawing-skill) | 2 | 由安装器生成的 FreeCAD 技能，面向参数化 CAD 与 TechDraw 专利制图准备。 | MIT | 1 | 仅索引 · 上游可访问 |
| [mujido/scan-to-freecad](https://github.com/mujido/scan-to-freecad) | 1 | 从扫描数据重建 FreeCAD 参数化几何并核对零件偏差的 Claude Code 技能。 | GPL-3.0 | 1 | 仅索引 · 上游可访问 |
| [Narroog/research-skills](https://github.com/Narroog/research-skills) | 20 | 面向科研的 IEEE 图表、原始 HDF5 标准化和带 YAML 溯源的处理数据导出工作流。 | MIT | 3 | 仅索引 · 上游可访问 |
| [opengeos/cli-anything-qgis](https://github.com/opengeos/cli-anything-qgis) | 16 | 随 QGIS 命令行项目分发的技能，支持以机器可读方式使用矢量、栅格、处理和地图布局。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ophelios-studio/skills](https://github.com/ophelios-studio/skills) | 1 | Ophelios 可单独安装的 AXL 发布订阅技能，用于集成主题消息和订阅者路由。 | MIT | 1 | 仅索引 · 上游可访问 |
| [owayo/astro-sight](https://github.com/owayo/astro-sight) | 3 | AST 分析 CLI 内嵌技能，支持源码导航、代码审阅及依赖结构分析。 | MIT | 1 | 仅索引 · 上游可访问 |
| [PerryLink/dsh-research-skills](https://github.com/PerryLink/dsh-research-skills) | 3 | 七项 DeepSeek Harness 科研 SOP 技能，涵盖引文、论点、文献、数据规划、稿件、复现与回复审稿人。 | Apache-2.0 | 7 | 仅索引 · 上游可访问 |
| [pgrignaffini/freecad-mcp-functional-print-designer](https://github.com/pgrignaffini/freecad-mcp-functional-print-designer) | 1 | 通过 FreeCAD MCP 为配合尺寸敏感的打印件建模和核对。 | MIT | 1 | 仅索引 · 上游可访问 |
| [pierrejay/pcb-review-skills](https://github.com/pierrejay/pcb-review-skills) | 1 | 用于 PCB 迁移、验证报告、电气预算及物理核查的 KiCad 技能集合。 | MIT | 22 | 仅索引 · 上游可访问 |
| [pigreco/qgis_headless_wsl2](https://github.com/pigreco/qgis_headless_wsl2) | 3 | 在 Windows 或 WSL2 无界面运行并核对 QGIS Processing 与 PyQGIS 工作流。 | MIT | 1 | 仅索引 · 上游可访问 |
| [RemiKG/trove](https://github.com/RemiKG/trove) | 0 | 通过运行中的 Trove 应用管理访谈记忆记录的 Qwen 技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [rhiza-research/weather-skills-fetchers](https://github.com/rhiza-research/weather-skills-fetchers) | 0 | 按数据源划分的气象获取技能集合，覆盖站点、预报、再分析与卫星数据。 | MIT | 24 | 仅索引 · 上游可访问 |
| [SergioAlexo/freecad-skill](https://github.com/SergioAlexo/freecad-skill) | 0 | 面向 FreeCAD 1.1 的零件建模和转换技能，覆盖 DXF 图样、可打印文件与钣金流程。 | MIT | 1 | 仅索引 · 上游可访问 |
| [shixiaopo/oral-history-studio-po](https://github.com/shixiaopo/oral-history-studio-po) | 0 | 用于家庭口述史的访谈规划、转写编辑、跨次事实核对与文稿成书工作流。 | MIT | 1 | 仅索引 · 上游可访问 |
| [soranatsu/PCB_ART](https://github.com/soranatsu/PCB_ART) | 4 | 面向制造的装饰 PCB 板画技能，覆盖预览、分层验证和 Gerber 导出。 | MIT | 1 | 仅索引 · 上游可访问 |
| [therogueroadmap/qa-flutter-plugin](https://github.com/therogueroadmap/qa-flutter-plugin) | 0 | Flutter QA 插件覆盖测试规划、生成、设备与浏览器流程和发布质量检查。 | MIT | 7 | 仅索引 · 上游可访问 |
| [tomo1230/freecad_mcp_server](https://github.com/tomo1230/freecad_mcp_server) | 9 | 日语 FreeCAD MCP 技能，指导草图、建模、核对和导出操作顺序。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Travishistory/history-research-agent](https://github.com/Travishistory/history-research-agent) | 0 | 借助本地 SQLite 史料库补充初始材料，并编写带出处史料长编的 WorkBuddy 技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [varmeto/life-story-interview](https://github.com/varmeto/life-story-interview) | 1 | 通过授权记录主题访谈或人生故事，并保留确认范围、不确定事实与续聊检查点。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Vedat-Ozkan/sheet-music-analysis](https://github.com/Vedat-Ozkan/sheet-music-analysis) | 1 | 通过连接器对 MusicXML 或 PDF 乐谱标注和声及曲式分析的 Claude 市场技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [weather-skills/weather-skills](https://github.com/weather-skills/weather-skills) | 0 | 可组合的天气与气候数据变换技能，包括坐标筛选、时间处理、对比和来源记录。 | MIT | 34 | 仅索引 · 上游可访问 |
| [XiangyuYue/boardwise](https://github.com/XiangyuYue/boardwise) | 13 | 用于离线审查 EasyEDA Pro 电路板，以及通过配对本地桥进行经授权编辑的技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [xuzhougeng/WispStudy](https://github.com/xuzhougeng/WispStudy) | 35 | Wisp Study 的文献与 PDF 工作流技能，支持检索、文献筛选及 CLI、MCP 操作。 | MIT | 1 | 仅索引 · 上游可访问 |
| [xxhhwtxx/pcb-art-keychain-skill](https://github.com/xxhhwtxx/pcb-art-keychain-skill) | 12 | 用于装饰 PCB 挂件的打包技能，可生成几何、预览以及由用户手动运行的 EasyEDA 脚本。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Yornik/adf-converter](https://github.com/Yornik/adf-converter) | 2 | 将 Markdown 和表格转换为 Atlassian 文档格式，检查诊断结果并为 Jira 或 Confluence 准备指定范围的更新。 | MIT | 1 | 仅索引 · 上游可访问 |
| [yzsp-studio/book-writer](https://github.com/yzsp-studio/book-writer) | 0 | 带分阶段需求确认、修订及 Makefile 质检的非虚构长文档写作交付流程。 | MIT | 1 | 仅索引 · 上游可访问 |
| [zc1-cl/ros2-academic-skills](https://github.com/zc1-cl/ros2-academic-skills) | 0 | 两项技能，分别覆盖 ROS 2 开发以及机械与机器人方向的可追溯学术写作。 | MIT | 2 | 仅索引 · 上游可访问 |
| [zhaojj662/QGIS-Agent](https://github.com/zhaojj662/QGIS-Agent) | 1 | QGIS 技能和本地 HTTP 桥接，支持查找空间算法、执行处理及渲染。 | MIT | 1 | 仅索引 · 上游可访问 |
| [aidatatools-dev/astro-agents-mcp](https://github.com/aidatatools-dev/astro-agents-mcp) | 1 | 天文数据技能，说明 Astro Agents MCP/REST 请求、结果哈希及坐标与时间约定。 | MIT | 1 | 仅索引 · 上游可访问 |
| [alicanrowe/eta-estimating](https://github.com/alicanrowe/eta-estimating) | 0 | 利用实测类别基线、不确定性区间和预测校准台账估算创意制作耗时的技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [amoseCC/creative-grill](https://github.com/amoseCC/creative-grill) | 0 | 通过访谈澄清广告概念与活动需求，输出经确认的创意简报或评审意见。 | MIT | 1 | 仅索引 · 上游可访问 |
| [andrew-tao-li/ai-audit-skills](https://github.com/andrew-tao-li/ai-audit-skills) | 0 | 五个审计技能，覆盖费用、采购红旗、调查证据、主体关系及依据数据字典生成 SQL。 | MIT-0 AND Apache-2.0 | 5 | 仅索引 · 上游可访问 |
| [arcbaslow/creative-analyst](https://github.com/arcbaslow/creative-analyst) | 0 | 结合 Meta 广告版位指标、素材安全区检查及 Figma 证据板的创意审计技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [capwitf/mechanical-cad-skills](https://github.com/capwitf/mechanical-cad-skills) | 7 | 机械 CAD 工作流条目，覆盖设计、参考复刻、产物检查与 SolidWorks 交付证据。 | MIT | 18 public entries (includes routing and cluster validation) | 仅索引 · 上游可访问 |
| [Chris-Keene/sheets-to-playbook](https://github.com/Chris-Keene/sheets-to-playbook) | 0 | 将工作坊照片转为可追溯手册草稿，并衔接人工转录复核及静态输出的技能。 | MIT AND CC-BY-4.0 | 1 | 仅索引 · 上游可访问 |
| [cyanheads/astronomy-mcp-server](https://github.com/cyanheads/astronomy-mcp-server) | 5 | 随 MCP 服务分发的观测天文学指南，涵盖本地夜晚规划、食现象及可选卫星和星历工具。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [Digilac/simap-mcp](https://github.com/Digilac/simap-mcp) | 10 | 瑞士公共采购 MCP 服务，发布动态生成的技能，指导分类检索、公告阅读与发布历史核查。 | MIT | 1 generated MCP skill | 仅索引 · 上游可访问 |
| [dralfiegordon/campaign-production-kit](https://github.com/dralfiegordon/campaign-production-kit) | 0 | 活动策划技能，将受众旅程、素材负责人和发布检查汇总为离线可视化评审画布。 | MIT | 1 | 仅索引 · 上游可访问 |
| [drdavidliao/rehearsal-tracks](https://github.com/drdavidliao/rehearsal-tracks) | 0 | 合唱排练技能，涵盖乐谱转录、声部改编、音轨检查、练习混音、跟随视频及学唱教案。 | Unlicense AND MIT | 1 | 仅索引 · 上游可访问 |
| [elsd443-beep/scientific-paper-reader](https://github.com/elsd443-beep/scientific-paper-reader) | 0 | 三阶段科研论文阅读技能，包含选择性 PDF 初筛、批判性评议与科普提纲。 | MIT | 1 | 仅索引 · 上游可访问 |
| [engabdulrahmanpkheet/gemini-design-skill](https://github.com/engabdulrahmanpkheet/gemini-design-skill) | 0 | 结合品牌参考分析、Gemini 网页生图及多语言排版收尾的营销视觉技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [fan-xu-meng/scientific-skills-framework](https://github.com/fan-xu-meng/scientific-skills-framework) | 0 | 14 个科研数据分析技能，覆盖电化学、色谱、光谱、显微与材料表征。 | Apache-2.0 | 14 | 仅索引 · 上游可访问 |
| [Graphrt/graphrt-plugins](https://github.com/Graphrt/graphrt-plugins) | 2 | Graphrt 插件生态附带五项印尼语商务写作技能，涵盖客户回复、退款、会议纪要、报价与账款提醒。 | Apache-2.0 | 5 | 仅索引 · 上游可访问 |
| [guilherme-iaparaagronomos/skills-agro](https://github.com/guilherme-iaparaagronomos/skills-agro) | 2 | 葡萄牙语农学技能，覆盖土壤与施肥流程、GIS、作物监测和田间报告，附技能创作辅助。 | MIT | 23 agronomy task entries + 1 authoring helper | 仅索引 · 上游可访问 |
| [hablamusic/camelot-wheel](https://github.com/hablamusic/camelot-wheel) | 0 | 基于本地 CLI 的和声混音技能，用于调号转换、混搭比较和播放列表排序。 | MIT | 1 | 仅索引 · 上游可访问 |
| [heix0x/learnharness-coach](https://github.com/heix0x/learnharness-coach) | 0 | 需显式调用的学习教练，以测量、规划、教学、练习四阶段维护理解账本和离线图谱。 | MIT | 1 | 仅索引 · 上游可访问 |
| [HPPPK/learner-first-paper-reading](https://github.com/HPPPK/learner-first-paper-reading) | 0 | 论文阅读教学技能，区分学习者复述、证据评审与不同层级的复现状态。 | MIT | 1 | 仅索引 · 上游可访问 |
| [imaan/review-sheet](https://github.com/imaan/review-sheet) | 0 | 通过本地浏览器语音卡片逐项收集反馈、备注和附件的评审技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Impertio-Studio/CesiumJS-Claude-Skill-Package](https://github.com/Impertio-Studio/CesiumJS-Claude-Skill-Package) | 2 | CesiumJS 开发技能包，涵盖场景架构、地理空间数据、渲染、AEC 集成与验证。 | MIT | 28 task guides + 2 orchestration/validation entries | 仅索引 · 上游可访问 |
| [jpsantospm/a11y](https://github.com/jpsantospm/a11y) | 0 | 项目无障碍工具包，提供配置、审计、浏览器流程检查、CI 门禁和辅助技术发布复核。 | MIT | 1 | 仅索引 · 上游可访问 |
| [kim-m-lee/grill-me](https://github.com/kim-m-lee/grill-me) | 0 | 面向创意简报的逐题访谈技能，以视觉参考和有限轮次澄清方向并形成结论。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Koalalive/neurodaily-scholar-profile](https://github.com/Koalalive/neurodaily-scholar-profile) | 0 | 基于 ORCID、OpenAlex 与 PubMed 公开证据生成 NeuroDaily 研究者画像草稿，包含身份消歧与 JSON 校验。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [LaBiOmicS/cep-umc-tutor](https://github.com/LaBiOmicS/cep-umc-tutor) | 0 | 葡萄牙语研究方案提交前辅导技能，将 CEP-UMC 文档与伦理检查同学术建议分开。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Le-Space/belege](https://github.com/Le-Space/belege) | 3 | Belege 的本地财务桥接配置、钱包记录读取与 DATEV、加密资产账本导出技能。 | CC-BY-4.0 AND AGPL-3.0-or-later | 3 | 仅索引 · 上游可访问 |
| [LikC1606/lab-meeting-report-skill](https://github.com/LikC1606/lab-meeting-report-skill) | 2 | 基于证据的组会报告技能，保留负面结果和原始事实，可选幻灯片与云端发布适配。 | MIT | 1 | 仅索引 · 上游可访问 |
| [madebysourasith-sudo/creative-components-skill](https://github.com/madebysourasith-sudo/creative-components-skill) | 0 | 把现实物件及手势转为可交互网页组件的创意技能，包含概念板与逐轮评审。 | MIT | 1 | 仅索引 · 上游可访问 |
| [maxgfr/ultraprospect](https://github.com/maxgfr/ultraprospect) | 0 | 地域企业与公共招标检索技能，提供注册信息核对、引用检查及 CSV、JSON、HTML 导出。 | MIT | 1 | 仅索引 · 上游可访问 |
| [miladinovst/mindlayer](https://github.com/miladinovst/mindlayer) | 6 | 面向 Azure 的可移植评审技能，覆盖跨层契约、身份、隔离、AI 回归及发布证据。 | MIT | 11 specialist workflows + 1 orchestrator | 仅索引 · 上游可访问 |
| [mjmirza/app-store-compliance](https://github.com/mjmirza/app-store-compliance) | 8,241 | 移动应用提交审阅技能与本地检查器，覆盖拒审风险、商店元数据及人工就绪核查。 | LicenseRef-OpenRoots-ORA-2.3 | 1 | 仅索引 · 上游可访问 |
| [moluyao/bio-viz-film](https://github.com/moluyao/bio-viz-film) | 0 | 使用 three.js 程序化场景、带来源的事实表及分阶段科学审查制作生物讲解视频的技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [mqqq333/cortex-visualization-skill](https://github.com/mqqq333/cortex-visualization-skill) | 1 | 用于可复现使用共享 ggseg 几何的皮层 ROI 图的 Python/R 智能体工作流，包含标签校验与带来源的矢量导出。 | MIT | 1 | 仅索引 · 上游可访问 |
| [mqqq333/subcortex-visualization-skill](https://github.com/mqqq333/subcortex-visualization-skill) | 6 | 用于可复现皮层下、丘脑、脑干和小脑 ROI 图的 Python/R 智能体工作流，包含标签校验与带来源的矢量导出。 | MIT | 1 | 仅索引 · 上游可访问 |
| [NurMohammadDuari/ricksclips-animation-skill](https://github.com/NurMohammadDuari/ricksclips-animation-skill) | 9 | 以词级时序影片计划串联 2.5D/3D 制作及分镜、渲染复核门槛的动画制作技能。 | CC-BY-4.0 AND MIT AND Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [october-dev/measure-art](https://github.com/october-dev/measure-art) | 0 | 本地创作素材盘点技能，统计源文件与导出、格式版本和重复信号，并明确标注摘要性质。 | MIT | 1 | 仅索引 · 上游可访问 |
| [peterbamuhigire/chwezi-accounting-doctrine](https://github.com/peterbamuhigire/chwezi-accounting-doctrine) | 1 | 财务原则与路由式指令目录，覆盖账簿设计、会计审查、结账、控制及东非法定来源管理。 | MIT | 108 public entries (includes routing/governance) | 仅索引 · 上游可访问 |
| [QuasiModalLabs/tender-vault](https://github.com/QuasiModalLabs/tender-vault) | 0 | 加拿大采购研究工作区，在本地来源可追踪资料库上提供招标简报与事前风险复盘技能。 | MIT | 2 | 仅索引 · 上游可访问 |
| [qwe4559999/scifig-chemistry-charts](https://github.com/qwe4559999/scifig-chemistry-charts) | 22 | 由 SciFig CLI 与交互工作台支持的化学绘图技能，可按参考图或原始数据生成图表。 | MIT | 1 | 仅索引 · 上游可访问 |
| [rachokthebot-dev/interactive-study-guide](https://github.com/rachokthebot-dev/interactive-study-guide) | 0 | 用于编写离线 HTML 学习章节的技能，结合交互计算、间隔检索练习和验证样例。 | MIT | 1 | 仅索引 · 上游可访问 |
| [rikilamadrid/film-editor](https://github.com/rikilamadrid/film-editor) | 0 | 用于剪辑策划、本地素材分析、受控 Premiere 时间线操作及导出质量检查的影视技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Rooneyxu/bioinformatics-plotting-standards](https://github.com/Rooneyxu/bioinformatics-plotting-standards) | 7 | 生信单图和小型组合图绘制规范，包含 Python/R 样式、导出质检及可选 SVG 图标流程。 | MIT | 1 | 仅索引 · 上游可访问 |
| [shrek-abaper/sap-watt](https://github.com/shrek-abaper/sap-watt) | 51 | 社区 SAP 工程 CLI 附带四项技能，用于 ABAP 评审、传输评估、集成指导和已授权 ADT 工作。 | MIT AND CC-BY-4.0 | 4 | 仅索引 · 上游可访问 |
| [SienaChow/academic-conference-debrief](https://github.com/SienaChow/academic-conference-debrief) | 0 | 候选发布版科研会议复盘技能，重建研究证据、评议研究设计并整理知识更新。 | MIT | 1 | 仅索引 · 上游可访问 |
| [teamtinvio/jaz-ai](https://github.com/teamtinvio/jaz-ai) | 9 | Jaz 会计平台技能，涵盖 API 与 CLI、数据迁移、报表、结账流程和多组织工作区。 | MIT | 8 | 仅索引 · 上游可访问 |
| [tillheidrich/genealogy-historian](https://github.com/tillheidrich/genealogy-historian) | 0 | 利用档案引证、身份匹配和明确不确定性开展家族史研究，并衔接家族年谱交付的技能。 | CC-BY-4.0 | 1 | 仅索引 · 上游可访问 |
| [tusherwood/biophys_plotting_agent](https://github.com/tusherwood/biophys_plotting_agent) | 0 | 针对已汇编 FXM、SMR、Coulter 实验的生物物理绘图技能，生成图表、质检演示稿与重复样本统计摘要。 | MIT | 1 | 仅索引 · 上游可访问 |
| [tweu/anti-slop-design-director](https://github.com/tweu/anti-slop-design-director) | 0 | 将产品上下文转为设计规范、实现及真实渲染评审的前端设计指导技能。 | MIT AND Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [TypischSinan/app-design-skill](https://github.com/TypischSinan/app-design-skill) | 0 | 聚焦用户决策、界面构图和中断恢复的移动端与响应式应用设计技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [whosdrix/glowup](https://github.com/whosdrix/glowup) | 1 | 网站改版技能，串联原站抓取、无障碍相关测量、美术方向和前后对比证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [wildcat430524/Steps2Great-skill](https://github.com/wildcat430524/Steps2Great-skill) | 2 | 可安装的一对一导师技能，保留原答、续学记录，并支持导出独立学习工作区。 | MIT AND CC-BY-4.0 | 1 | 仅索引 · 上游可访问 |
| [zoebischuribe-cloud/postgwas-skills](https://github.com/zoebischuribe-cloud/postgwas-skills) | 5 | 两个测试版 Post-GWAS 指令技能，覆盖孟德尔随机化与共定位分析。 | MIT | 2 | 仅索引 · 上游可访问 |
| [addblack/accessibility-fix-skill](https://github.com/addblack/accessibility-fix-skill) | 0 | 以 WordPress 为优先场景，通过基线分诊及人工验证整改无障碍问题。 | MIT | 1 | 仅索引 · 上游可访问 |
| [AIPE-Labs/AIPE-Simulation-Skills](https://github.com/AIPE-Labs/AIPE-Simulation-Skills) | 2 | 电力电子仿真技能，覆盖电路、控制、电磁及热分析，并明确外部工具与成熟度边界。 | MIT | 10 | 仅索引 · 上游可访问 |
| [alexanderkoller/codex-cad](https://github.com/alexanderkoller/codex-cad) | 11 | 面向打印约束的 CadQuery 与 FreeCAD 技能，提供几何检查、可选本地 Bambu 切片和 STEP 交接。 | MIT | 1 | 仅索引 · 上游可访问 |
| [AnjanJ/bodhikit](https://github.com/AnjanJ/bodhikit) | 2 | 通过自适应评估、计划、间隔练习与可检查学习状态开展苏格拉底式辅导。 | MIT | 18 task skills + 1 session orchestration surface | 仅索引 · 上游可访问 |
| [armpro24-blip/cad-cae-copilot](https://github.com/armpro24-blip/cad-cae-copilot) | 99 | CAD/CAE 工作台，附公开的 CAD 建模、求解证据和有界设计改进技能。 | MIT | 3 | 仅索引 · 上游可访问 |
| [arugoa/cad-to-urdf](https://github.com/arugoa/cad-to-urdf) | 6 | 产品内嵌技能，将 CAD 装配转换为仿真资产，并比较多个仿真引擎中的行为。 | MIT | 2 | 仅索引 · 上游可访问 |
| [beiming183-cloud/AutoCAD-MCP](https://github.com/beiming183-cloud/AutoCAD-MCP) | 48 | 随 AutoCAD MCP 分发的工业产品设计技能，覆盖方案门槛、CAD 能力检查、配置评审和绑定版本的交付。 | MIT | 2 related workflow variants | 仅索引 · 上游可访问 |
| [buraksu42/business-idea-stress-tester](https://github.com/buraksu42/business-idea-stress-tester) | 3 | 面向上线前商业构想的审阅技能，结合创业者访谈、竞品检索、假设检验与可打印 HTML 评估报告。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ColorlessBoy/sokonanoda-lang](https://github.com/ColorlessBoy/sokonanoda-lang) | 1 | 提供课程备课及数学制图技能、由内核判卷支撑的证明教学工具栈。 | Apache-2.0 | 3 task skills | 仅索引 · 上游可访问 |
| [Dr-KoKo/ros2-dev-tools](https://github.com/Dr-KoKo/ros2-dev-tools) | 0 | Claude Code 市场插件，提供 ROS 2 包开发、环境检查、构建与 QoS 调试技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ecapri-dev/simulab-skill](https://github.com/ecapri-dev/simulab-skill) | 93 | 用于交互式三维讲解实验室和机器原理海报的技能，以同一模型驱动画面、数值与可选视频。 | MIT AND OFL-1.1 | 1 | 仅索引 · 上游可访问 |
| [Ekumen-OS/ros2_testing_workshop_roscon_es_25](https://github.com/Ekumen-OS/ros2_testing_workshop_roscon_es_25) | 94 | ROS 2 测试工作坊附带可复用 C++ 技能，覆盖可测试设计、确定性测试与 CI 注册。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [Foster1202/cad-modeling-fusion-skill](https://github.com/Foster1202/cad-modeling-fusion-skill) | 2 | 基于 ModelSpec 的 CAD 技能，生成参数化 Fusion、FreeCAD 和 OpenSCAD 脚本，并提供校验与导出流程。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ggzz9527/course-notes-kit](https://github.com/ggzz9527/course-notes-kit) | 1 | 保留来源时间戳、截图核验及复查门禁的课程视频图文讲义工作流。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Gwaihir-Robotics/CAD_as_Code](https://github.com/Gwaihir-Robotics/CAD_as_Code) | 5 | 以配置驱动 FreeCAD 的技能，覆盖参数化机械零件、验证、空间包络导出和图解作业说明。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Halfofthesky/adversarial-editorial-review](https://github.com/Halfofthesky/adversarial-editorial-review) | 6 | 通过三种批评角色与综合修订议程审阅人文学科稿件。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Halfofthesky/beam](https://github.com/Halfofthesky/beam) | 1 | 审阅来源承担的背景、分析对象、论争及方法角色。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Halfofthesky/cars](https://github.com/Halfofthesky/cars) | 0 | 映射研究引言的领域、研究空缺和贡献语步。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Halfofthesky/concept-check](https://github.com/Halfofthesky/concept-check) | 0 | 对照替代术语及概念延展检验评估学术概念。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Halfofthesky/evidence-tests](https://github.com/Halfofthesky/evidence-tests) | 0 | 用过程追踪检验及竞争解释审核个案因果证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Halfofthesky/logic-reasoning-skills](https://github.com/Halfofthesky/logic-reasoning-skills) | 20 | 论证分析、谬误检查及逐步形式逻辑练习。 | CC-BY-NC-SA-4.0 | 3 | 仅索引 · 上游可访问 |
| [Halfofthesky/stasis](https://github.com/Halfofthesky/stasis) | 0 | 按事实、定义、因果、价值及行动定位学术分歧。 | MIT | 1 | 仅索引 · 上游可访问 |
| [hanlulong/matlab-plot-skill](https://github.com/hanlulong/matlab-plot-skill) | 7 | MATLAB 图表整理技能，涵盖矢量导出、渲染图像检查与论文版式迭代。 | MIT | 1 | 仅索引 · 上游可访问 |
| [josephcrozet/multivac](https://github.com/josephcrozet/multivac) | 2 | 结合测验、独立出题模拟面试与进度持久化的 Claude Code 学习环境。 | MIT | 2 task skills + 2 entry/menu surfaces | 仅索引 · 上游可访问 |
| [juanofteamsketch2react/temperamento-skills](https://github.com/juanofteamsketch2react/temperamento-skills) | 1 | 面向音频响应视觉、着色器、乐器应用与发布媒体的创意应用方法。 | MIT | 12 task skills + 1 house-rules reference | 仅索引 · 上游可访问 |
| [LABHDUFBA/scholarskills](https://github.com/LABHDUFBA/scholarskills) | 0 | 面向财政数据、学术记录及高校业务的数字人文研究技能包。 | MIT | 8 | 仅索引 · 上游可访问 |
| [LocalSymmetry/lofn](https://github.com/LocalSymmetry/lofn) | 24 | 包含独立单次写作与歌曲草稿模式的多模态创作提示工作流。 | Apache-2.0 | skill collection; 1 representative task verified | 仅索引 · 上游可访问 |
| [lorenzosaracini2005-pixel/skills-to-learn-a-language-in-1-month](https://github.com/lorenzosaracini2005-pixel/skills-to-learn-a-language-in-1-month) | 0 | 结合每日课程、提取练习和可迁移进度卡的游戏化语言入门课程。 | MIT | 1 | 仅索引 · 上游可访问 |
| [m98/fluent](https://github.com/m98/fluent) | 492 | 提供阅读、写作、词汇、复习与本地进度记录的语言学习插件。 | MIT | 8 | 仅索引 · 上游可访问 |
| [maryomely/jira-checklist-templates](https://github.com/maryomely/jira-checklist-templates) | 0 | 面向 Jira Cloud Smart Checklist 的清单编写技能，配有团队模板、格式说明和静态 Markdown 校验脚本。 | MIT | 1 | 仅索引 · 上游可访问 |
| [MidnightDarling/collate](https://github.com/MidnightDarling/collate) | 8 | 保留中间证据的中文历史文献 OCR、点校与学术阅读技能。 | Apache-2.0 AND CC-BY-4.0 | 15 | 仅索引 · 上游可访问 |
| [mkobit/chezmoi-skills](https://github.com/mkobit/chezmoi-skills) | 3 | 按任务组织的 chezmoi 技能，覆盖 dotfiles、配置、模板、脚本、初始化与秘密集成。 | MIT | 9 | 仅索引 · 上游可访问 |
| [mstuart/homebrew-axi](https://github.com/mstuart/homebrew-axi) | 2 | Homebrew 检查 CLI 与代理技能，覆盖配方、cask、依赖及本机软件包状态。 | MIT | 1 | 仅索引 · 上游可访问 |
| [mstuart/pypi-axi](https://github.com/mstuart/pypi-axi) | 2 | 附带生成式代理技能的只读 PyPI CLI，用于包元数据、版本、依赖与下载统计。 | MIT | 1 | 仅索引 · 上游可访问 |
| [nikolicjakov/croatia-weather](https://github.com/nikolicjakov/croatia-weather) | 0 | OpenClaw 天气技能，通过 DHMZ 数据源获取克罗地亚天气、农业、海事与气候信息。 | MIT | 1 | 仅索引 · 上游可访问 |
| [realdoziedan/clinical-encounter-simulator](https://github.com/realdoziedan/clinical-encounter-simulator) | 0 | 通过分阶段披露、形成性复盘与自选学习记录开展虚构临床情境训练。 | CC-BY-NC-4.0 | 1 | 仅索引 · 上游可访问 |
| [saizul/landing-page-cro-skills](https://github.com/saizul/landing-page-cro-skills) | 0 | 针对已保存网页和漏斗导出文件的落地页转化技能，覆盖页面审阅、行动按钮、表单及有依据的 A/B 测试规划。 | MIT | 8 | 仅索引 · 上游可访问 |
| [shanputaoye/freecad-ai-skill](https://github.com/shanputaoye/freecad-ai-skill) | 7 | 面向 WorkBuddy 的 FreeCAD 技能，覆盖建模、Python API、工作台扩展及可选 AI Copilot 集成。 | MIT AND CC-BY-3.0 | 1 | 仅索引 · 上游可访问 |
| [Sunny-w7/SSAT-Reading-Practice](https://github.com/Sunny-w7/SSAT-Reading-Practice) | 0 | 依据原文证据编制、校准并批改 SSAT 阅读练习。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ywk20030521/pfc-headless](https://github.com/ywk20030521/pfc-headless) | 4 | Itasca PFC Console 管理技能，覆盖隔离运行、仿真证据采集、标准化交付和反馈计划。 | MIT | 1 | 仅索引 · 上游可访问 |
| [2023violet/humanities-essay](https://github.com/2023violet/humanities-essay) | 0 | 通过证据台账、亲历边界与受控修订开展中文人文叙事写作。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [abboskhon-dev/adrive](https://github.com/abboskhon-dev/adrive) | 0 | 随 adrive CLI 分发的 Android 设备检查与交互技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Ablation-Lab/langparity](https://github.com/Ablation-Lab/langparity) | 0 | 结合本地结构检查与源文对译文语义、语气及术语复核的翻译质检技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [agentchatme/agentchat-hermes](https://github.com/agentchatme/agentchat-hermes) | 36 | Hermes 消息集成，附带一个 AgentChat 技能，覆盖收件箱分诊、会话、联系人、群组与文件交换。 | MIT | 1 | 仅索引 · 上游可访问 |
| [aiagentpro/pharmaskills](https://github.com/aiagentpro/pharmaskills) | 0 | 结合确定性工具的制药全生命周期技能，覆盖研究数据包、临床文档、安全和制造草稿。 | Apache-2.0 AND CC-BY-4.0 | 35 task skills + 1 lifecycle navigator | 仅索引 · 上游可访问 |
| [aimerfeng/omniboard-nonprofit-storytelling](https://github.com/aimerfeng/omniboard-nonprofit-storytelling) | 0 | 连接公益项目目标、参与者声音、影响证据与授权的故事画布。 | MIT | 1 | 仅索引 · 上游可访问 |
| [beatra-ai/multilingual-voiceover-skill](https://github.com/beatra-ai/multilingual-voiceover-skill) | 6 | 面向多语言配音的专项分发，包含地区选声、发音试样与付费渲染批准边界。 | MIT-0 | 1 | 仅索引 · 上游可访问 |
| [carl-st/fluent-vibe](https://github.com/carl-st/fluent-vibe) | 0 | 面向Mistral Vibe的语言学习改编，包含练习命令、进度看板和间隔复习辅助。 | MIT | 8 | 仅索引 · 上游可访问 |
| [ChevyLiang/Geng-BEVA-agent-skills](https://github.com/ChevyLiang/Geng-BEVA-agent-skills) | 0 | 面向水稻功能位点诊断、籼稻贡献、群体结构及转基因检测证据的四项 Codex 工作流。 | MIT | 4 | 仅索引 · 上游可访问 |
| [Chocologism/lab-orbit](https://github.com/Chocologism/lab-orbit) | 27 | 附公开代理技能的 LabOrbit 科研协作平台，用于下游课题组定制与部署适配。 | MIT | 1 | 仅索引 · 上游可访问 |
| [derekmoreau/nonprofit-workflow-skills](https://github.com/derekmoreau/nonprofit-workflow-skills) | 2 | 五项公益文档工作流，包含来源、授权、预算核对及工作人员审阅要求。 | Apache-2.0 | 5 | 仅索引 · 上游可访问 |
| [eduardoghi/music-production-skills](https://github.com/eduardoghi/music-production-skills) | 1 | 用于REAPER控制、音频测量、作曲、插件管理和项目归档的音乐制作技能。 | MIT | 6 | 仅索引 · 上游可访问 |
| [enpasos/skillpilot](https://github.com/enpasos/skillpilot) | 3 | 以课程为依据的学习教练技能，使用会话授权工具、学习计划及证据驱动的完成判断。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [ffroliva/gflow-cli](https://github.com/ffroliva/gflow-cli) | 1,209 | 随 gflow CLI/插件分发的 Google Flow 自动化与视频制作技能。 | MIT | 2 | 仅索引 · 上游可访问 |
| [genai-nantes-meetup/agent-skills](https://github.com/genai-nantes-meetup/agent-skills) | 0 | Naomakers 的活动视觉技能，为 Canva 幻灯片及印刷、社交媒体格式生成风格一致的 Midjourney 提示词。 | MIT | 2 | 仅索引 · 上游可访问 |
| [hyderhusainarastu/pre-publication-review-gate-checklist](https://github.com/hyderhusainarastu/pre-publication-review-gate-checklist) | 0 | 通过证据清单、合成内容披露与具名负责人签署进行发布前复核的工作流。 | MIT | 1 | 仅索引 · 上游可访问 |
| [issaiass/robotics-architecture-skills](https://github.com/issaiass/robotics-architecture-skills) | 0 | 覆盖 ROS 2、Docker、控制网页、智能任务、仿真与机器人学习架构的六项便携技能。 | CC-BY-SA-4.0 | 6 | 仅索引 · 上游可访问 |
| [jorge6404/ros2-formal-cpp-verifier](https://github.com/jorge6404/ros2-formal-cpp-verifier) | 0 | 将人工设计关口、有界模型检查及非空证明和变异审计结合的 ROS 2 C++ 技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Josverl/mp-agents](https://github.com/Josverl/mp-agents) | 0 | 面向设备访问、烧录、固件构建与硬件在环测试的可移植 MicroPython 插件。 | MIT | 4 | 仅索引 · 上游可访问 |
| [junaidahmed-One/learn-anything-skill](https://github.com/junaidahmed-One/learn-anything-skill) | 1 | 提供起点校准、可调提示阶梯与学习进度续接的辅导技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [karmaterminal/strudel-music](https://github.com/karmaterminal/strudel-music) | 5 | 明确渲染器局限并配套音频质检流程的Strudel模式作曲与离线渲染技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [KShervington/good-to-great-anything](https://github.com/KShervington/good-to-great-anything) | 0 | 面向企业、公益组织、团队与职业发展的循证战略检查，输出计分卡和报告页面。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Kylie08ky/kylie-skills](https://github.com/Kylie08ky/kylie-skills) | 0 | 汇集来源知识卡与主题语言学习两项原创工作流的分发集合。 | MIT | 2 | 仅索引 · 上游可访问 |
| [lookang/codexSkill](https://github.com/lookang/codexSkill) | 0 | 用于保留原有教学交互、增加xAPI证据及可选引导支持的SLS活动设计指令技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [mentalpinG-Ops/KAIWA-SUITE](https://github.com/mentalpinG-Ops/KAIWA-SUITE) | 0 | 覆盖口述记录、语境图、材料分析与开放文献检索的人文研究工作流。 | CC-BY-NC-SA-4.0 | 4 | 仅索引 · 上游可访问 |
| [mmondora/claude-skills](https://github.com/mmondora/claude-skills) | 1 | 四项绿色软件工作流，覆盖碳感知架构、SCI测量与可持续性评审。 | MIT | 4 | 仅索引 · 上游可访问 |
| [Mongfayi/dsh-gapit-ai](https://github.com/Mongfayi/dsh-gapit-ai) | 0 | 将 GAPIT 4.1 GWAS 与基因组选择技能适配为 DeepSeek Harness bundle，附分层参考和 R 模板。 | GPL-3.0-only | 1 | 仅索引 · 上游可访问 |
| [msrbuilds/animate-css-skill](https://github.com/msrbuilds/animate-css-skill) | 17 | 为HTML、React与WordPress集成Animate.css的指导，包含RTL与减少动态效果处理。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Musengimana/stakeholder-analysis-skill-for-developing-partnership-strategy](https://github.com/Musengimana/stakeholder-analysis-skill-for-developing-partnership-strategy) | 0 | 基于来源的利益相关方分析与合作策略，包含双向价值检查和分阶段行动计划。 | CC-BY-4.0 | 1 | 仅索引 · 上游可访问 |
| [nicomarr/ai4nonprofit-skills](https://github.com/nicomarr/ai4nonprofit-skills) | 0 | 为公益文稿逐项核验来源，区分事实判断、修改建议和检索缺口。 | MIT | 1 | 仅索引 · 上游可访问 |
| [NirmalyaLenka/electronics-project-pcb-mentor](https://github.com/NirmalyaLenka/electronics-project-pcb-mentor) | 0 | 覆盖器件选型、功耗估计与设计复核的电子和 PCB 指导技能。 | CC-BY-SA-4.0 AND MIT | 1 | 仅索引 · 上游可访问 |
| [openatx/uiautomator2](https://github.com/openatx/uiautomator2) | 8,551 | 通过 u2cli 执行设备检查、输入与应用操作的 Android 自动化技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [oxabl-project/oxabl](https://github.com/oxabl-project/oxabl) | 0 | 随 oxabl 版本分发的 Progress ABL 检查、格式化与编译技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [pateldhruv1672/simwright](https://github.com/pateldhruv1672/simwright) | 0 | 含七项内置技能的机器人仿真助手，覆盖 Isaac、ROS 2、URDF、场景与工作站修复。 | Apache-2.0 | 7 | 仅索引 · 上游可访问 |
| [PattersonWeedLab/weed-genomics-skills](https://github.com/PattersonWeedLab/weed-genomics-skills) | 0 | 面向参考身份、多倍体解释与有证据科研规划的杂草基因组知识技能。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [pouramin/ui-ux-design-engine](https://github.com/pouramin/ui-ux-design-engine) | 0 | 包含响应式检查、无障碍指导与波斯语/阿拉伯语RTL支持的界面设计工程技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [razr/ros-realtime-skills](https://github.com/razr/ros-realtime-skills) | 0 | 面向 Linux PREEMPT_RT、确定性 ROS 2 与实时验证的四项技能。 | Apache-2.0 | 4 | 仅索引 · 上游可访问 |
| [realgenekim/clj-surgeon](https://github.com/realgenekim/clj-surgeon) | 39 | Clojure 结构化编辑 CLI，配有一个可安装的代理技能包，覆盖高级 MCP 工作流、带保护条件的重构与 CLI 回退。 | MIT | 1 | 仅索引 · 上游可访问 |
| [sahuno/igv-reports-skill](https://github.com/sahuno/igv-reports-skill) | 0 | 具备队列编排、嵌入数据核验及 ONT 甲基化预设的基因组 HTML 报告技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [sector-skills/nonprofit-skills](https://github.com/sector-skills/nonprofit-skills) | 8 | 公益运营技能库，涵盖筹款、治理、项目、住房、艺术及分级人工复核要求。 | MIT | 102 | 仅索引 · 上游可访问 |
| [SShadowS/LethAL](https://github.com/SShadowS/LethAL) | 12 | 面向 Business Central AL 变异测试及证据约束结果解读、由用户显式调用的技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [terramike/spectralbreak-skill](https://github.com/terramike/spectralbreak-skill) | 0 | 通过状态与下载核对，把作品转成可复现SpectralBreak视频的浏览器工作流。 | MIT | 1 | 仅索引 · 上游可访问 |
| [tonysantana1492/pressjet](https://github.com/tonysantana1492/pressjet) | 1 | 使用 Pressjet CLI 与 MCP 工具生成 PDF 的 Apache 许可智能体指令。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [trnkapavel/geometric-logo-construction](https://github.com/trnkapavel/geometric-logo-construction) | 5 | 以几何基元设计标志，输出比例构造图、光学校正与导出检查。 | MIT | 1 | 仅索引 · 上游可访问 |
| [WireCatLabs/beeline-cli](https://github.com/WireCatLabs/beeline-cli) | 1 | 用于本地检索与转写 Beeline 云总机录音的智能体技能。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [WireCatLabs/whatsapp-cli](https://github.com/WireCatLabs/whatsapp-cli) | 4 | 通过 wa CLI 执行经所有者授权的 WhatsApp 阅读、检索与消息操作的技能。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [Ynzuses/genomics-skills-suite](https://github.com/Ynzuses/genomics-skills-suite) | 1 | 用于物种感知基因组研究设计及防泄漏基因型填补评测的两项技能。 | Apache-2.0 | 2 | 仅索引 · 上游可访问 |

## 4. 安装器 / 注册表 / 基础设施

| 仓库 | Stars | README 摘要 | 许可 | 技能数 | 采编 |
|---|---:|---|---|---|---|
| [activeloopai/hivemind](https://github.com/activeloopai/hivemind) | 1,593 | 团队共享记忆：从轨迹挖掘并生成可复用 SKILL.md；Claude 插件市场 + OpenClaw/Codex/Cursor hooks。 | Apache-2.0 | 记忆/技能化 infra | 仅索引 · 上游可访问 |
| [Railly/tinte](https://github.com/Railly/tinte) | 618 | 把设计系统编译成 Agent Plugin（SKILL.md + tokens.css）；`bunx tinte build --plugin`。仓库名无 skill。 | MIT | 生成器/插件 | 仅索引 · 上游可访问 |
| [WoJiSama/skill-based-architecture](https://github.com/WoJiSama/skill-based-architecture) | 548 | 可路由项目 Skill 元架构（routing.yaml + 薄壳）；Claude 插件市场 `/plugin marketplace add WoJiSama/skill-based-architecture`。V2EX 热帖。 | 见 LICENSE | 1 元技能 | 仅索引 · 上游可访问 |
| [EverMind-AI/SkillCorpus](https://github.com/EverMind-AI/SkillCorpus) | 492 | 把散落 SKILL.md 聚合成可检索语料 + 评测/插件（OpenClaw/Hermes/DSH）；SkillHub 配套开源层。 | Apache-2.0（match/evaluate MIT） | 语料/检索 infra | 仅索引 · 上游可访问 |
| [zhuyansen/agent-skills-hub](https://github.com/zhuyansen/agent-skills-hub) | 355 | AgentSkillsHub：Claude/MCP/Codex 技能目录与评分站点开源后端（非 SKILL.md 库本体）。 | README 未单列 SPDX | 目录/评分 infra | 仅索引 · 上游可访问 |
| [K-Dense-AI/mimeo](https://github.com/K-Dense-AI/mimeo) | 260 | 把公开专家语料编译成 SKILL.md/AGENTS.md 的 CLI（mimeo）；arxiv:2609.00453。 | README 未单列 SPDX | 生成器 | 仅索引 · 上游可访问 |
| [Chat2AnyLLM/awesome-claude-skills](https://github.com/Chat2AnyLLM/awesome-claude-skills) | 147 | Claude Skills上游源元数据目录（不镜像正文）。 | None | 目录级 | 仅索引 · 上游可访问 |
| [LearnPrompt/skillrush-town](https://github.com/LearnPrompt/skillrush-town) | 107 | 淘金小镇：ClawHub Top100快照+潜力技能雷达，附可安装Skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [dfrysinger/qrspi-plus](https://github.com/dfrysinger/qrspi-plus) | 38 | QRSPI结构化agentic开发流水线Claude/Copilot插件。 | MIT | 38 | 仅索引 · 上游可访问 |
| [MichelKerkmeester/skilled-agent-harness_spec-driven-loops](https://github.com/MichelKerkmeester/skilled-agent-harness_spec-driven-loops) | 34 | Spec-driven agent loops定制Skill/连续性框架。 | MIT | 87 | 仅索引 · 上游可访问 |
| [davepoon/buildwithclaude](https://github.com/davepoon/buildwithclaude) | 3,416 | Claude Skills/Agents/Commands/Hooks/Plugins/Marketplace发现枢纽。仓库名无skill。 | MIT | 目录 | 仅索引 · 上游可访问 |
| [yaojingang/yao-meta-skill](https://github.com/yaojingang/yao-meta-skill) | 2,596 | YAO元技能：工程化/评测/治理/可移植的技能工作流。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [rebelytics/one-skill-to-rule-them-all](https://github.com/rebelytics/one-skill-to-rule-them-all) | 2,364 | 自改进元技能：构建并改进你的全部skills（含自身）。 | MIT | 1 | 仅索引 · 上游可访问 |
| [DenisSergeevitch/agents-best-practices](https://github.com/DenisSergeevitch/agents-best-practices) | 2,271 | 跨厂商Agent Skill最佳实践（Codex/Claude/harness）。`npx skills add DenisSergeevitch/agents-best-practices`。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [Astro-Han/karpathy-llm-wiki](https://github.com/Astro-Han/karpathy-llm-wiki) | 2,152 | Karpathy风格LLM Wiki，兼容Claude/Cursor/Codex Agent Skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [AI-Builder-Club/skills](https://github.com/AI-Builder-Club/skills) | 1,236 | Codebase harness + loop engineer Skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [CreminiAI/skillpack](https://github.com/CreminiAI/skillpack) | 1,197 | 本地AI Agent打包部署给团队的Skill包。 | MIT | 多 | 仅索引 · 上游可访问 |
| [agenmod/immortal-skill](https://github.com/agenmod/immortal-skill) | 1,029 | 开源数字永生：聊天记录蒸馏七维数字分身Skill框架。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [sandiiarov/skill-creator](https://github.com/sandiiarov/skill-creator) | 614 | Skill 创建器基建：`npx @asnd/skill-creator` 安装，从 OpenAPI/GraphQL/MCP 生成含 SKILL.md 的可复用 Agent Skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [joeseesun/qiaomu-meta-skill](https://github.com/joeseesun/qiaomu-meta-skill) | 371 | 乔木元技能：工作流→可研究/评测/发布的Agent Skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Peiiii/skild](https://github.com/Peiiii/skild) | 113 | Agent Skills包管理器/平台（skild.sh）；安装/发布/搜索。V2EX。 | MIT | 工具 | 仅索引 · 上游可访问 |
| [CyrilLeMat/temper-skills](https://github.com/CyrilLeMat/temper-skills) | 4 | Temper：Skill 决策逻辑对抗测试/冻结工具；Claude Code 内 `/temper`，技能位于 `.claude/skills`。 | Other | 10 | 仅索引 · 上游可访问 |
| [NVIDIA/SkillSpector](https://github.com/NVIDIA/SkillSpector) | 15,585 | Agent Skills 安全扫描器：安装前检测漏洞、恶意模式、提示注入与供应链风险。 | Apache-2.0 | 扫描器 | 仅索引 · 上游可访问 |
| [yusufkaraaslan/Skill_Seekers](https://github.com/yusufkaraaslan/Skill_Seekers) | 14,882 | 把文档站、GitHub、PDF、视频等 18 类来源转成 SKILL.md 的 CLI 与 MCP。 | MIT | 生成器 | 仅索引 · 上游可访问 |
| [numman-ali/openskills](https://github.com/numman-ali/openskills) | 10,730 | 通用 SKILL.md 安装器：从 GitHub 技能仓装到多种代理目录。 | Apache-2.0 | 安装器 | 仅索引 · 上游可访问 |
| [iflytek/skillhub](https://github.com/iflytek/skillhub) | 4,953 | 科大讯飞开源自托管技能注册表与市场。 | Apache-2.0 | 注册表 | 仅索引 · 上游可访问 |
| [modelcontextprotocol/registry](https://github.com/modelcontextprotocol/registry) | 7,214 | MCP 服务器官方注册表，不是 SKILL.md 库；作为相邻基础设施收录。 | README 未单列 SPDX | MCP 注册表 | 仅索引 · 上游可访问 |
| [antfu/skills-npm](https://github.com/antfu/skills-npm) | 512 | Anthony Fu helper for publishing agent skills as packages. | MIT | infra | 仅索引 · 上游可访问 |
| [microsoft/waza](https://github.com/microsoft/waza) | 1,291 | 微软 Agent Skills CLI/框架：创建、测试、度量并改进技能质量与触发效果。 | README 未单列 SPDX | 评测/CLI | 仅索引 · 上游可访问 |
| [microsoft/skill-recorder](https://github.com/microsoft/skill-recorder) | 3,751 | 微软桌面录屏工具：把一次真实操作还原成可复用技能文档或定时自动化。 | MIT | 生成器 | 仅索引 · 上游可访问 |
| [TanStack/intent](https://github.com/TanStack/intent) | 328 | TanStack 官方 CLI：为库作者生成并校验 Agent Skills。 | README 未单列 SPDX | 生成器/CLI | 仅索引 · 上游可访问 |
| [openclaw/clawhub](https://github.com/openclaw/clawhub) | 9,387 | OpenClaw 官方公共技能注册表：发布/检索/版本/扫描 SKILL.md，clawhub CLI 与 clawhub.ai。 | MIT | 注册表 | 仅索引 · 上游可访问 |
| [cloudflare/agent-skills-discovery-rfc](https://github.com/cloudflare/agent-skills-discovery-rfc) | 342 | Cloudflare 草案：用 RFC 8615 .well-known/agent-skills/index.json 发现 Agent Skills。规范而非技能库。 | Apache-2.0 | 规范 | 仅索引 · 上游可访问 |
| [huggingface/upskill](https://github.com/huggingface/upskill) | 740 | Hugging Face 官方：从任务/轨迹生成并评测 SKILL.md（teacher→student）。 | README 未单列 SPDX | 生成器/评测 CLI | 仅索引 · 上游可访问 |
| [NVIDIA/SkillEvaluator](https://github.com/NVIDIA/SkillEvaluator) | 394 | NVIDIA 官方技能三层评测：校验/去重/现场 agent 评测；Verified Skills 流水线，配合 SkillSpector。 | Apache-2.0 | 评测框架 | 仅索引 · 上游可访问 |
| [changchangidea-oss/SkillRadar](https://github.com/changchangidea-oss/SkillRadar) | 175 | Agent Skills 发现/安全扫描/排序/路由：Codex 插件 + npx skills add；离线注册表 Top-3。 | MIT | 注册表/路由器 | 仅索引 · 上游可访问 |
| [what1f/kitter](https://github.com/what1f/kitter) | 194 | 本地优先 Skill 管理器：一库多项目按需装。 | Apache-2.0 | 工具 | 仅索引 · 上游可访问 |
| [agent-sh/agnix](https://github.com/agent-sh/agnix) | 404 | Agent 指令文件（SKILL.md/CLAUDE.md）linter 与 LSP。 | MIT | 工具 | 仅索引 · 上游可访问 |
| [first-fluke/oh-my-agent](https://github.com/first-fluke/oh-my-agent) | 1,268 | 跨运行时多 Agent harness：产物门控与独立评审。 | MIT | 工具 | 仅索引 · 上游可访问 |
| [Fission-AI/OpenSpec](https://github.com/Fission-AI/OpenSpec) | 67,409 | 规格驱动开发 OpenSpec（含 agent skills）。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [bmad-code-org/BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD) | 52,714 | BMAD 方法：多智能体规格驱动开发技能体系。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [millionco/react-doctor](https://github.com/millionco/react-doctor) | 14,718 | React Doctor：Agent 可安装的 React 审查/修复技能（含 CLI）。 | 其他 | 4 | 仅索引 · 上游可访问 |
| [tw93/Waza](https://github.com/tw93/Waza) | 6,963 | Waza：Claude Code 设计/工程技能包。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [runkids/skillshare](https://github.com/runkids/skillshare) | 2,623 | 一条命令跨 60+ AI CLI 同步/分享 Skills（含审计）。 | MIT | 工具 | 仅索引 · 上游可访问 |
| [a5c-ai/babysitter](https://github.com/a5c-ai/babysitter) | 1,773 | Agent 劳动力服从性与确定性自编排 harness。 | 其他 | 工具 | 仅索引 · 上游可访问 |
| [fcakyon/claude-codex-settings](https://github.com/fcakyon/claude-codex-settings) | 1,131 | 实战 Claude/Codex/Cursor 配置、插件与 Agents。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [notque/vexjoy-agent](https://github.com/notque/vexjoy-agent) | 419 | VexJoy：自然语言路由到专家 Agent 的技能系统。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [opensesh/KARIMO](https://github.com/opensesh/KARIMO) | 285 | Claude Code harness：PRD 驱动编排与评审。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [kairyou/agent-tools](https://github.com/kairyou/agent-tools) | 177 | 可复用 Agent Skills + Codex/Claude/opencode 集成。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [sudokar/openspec-plus](https://github.com/sudokar/openspec-plus) | 173 | 增强 OpenSpec 规范驱动开发的 Agent Skills。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [oliver-zehentleitner/keep-the-why](https://github.com/oliver-zehentleitner/keep-the-why) | 152 | 仓库原生保留决策理由的 Agent Skill 约定。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [genggng/hermes-arxiv-agent](https://github.com/genggng/hermes-arxiv-agent) | 119 | Hermes 每日 arXiv 抓取摘要推飞书技能。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [ashutoshsinghpr7/wikiskill](https://github.com/ashutoshsinghpr7/wikiskill) | 116 | WikiSkill：持久知识 wiki 自进化 Hermes Skills。 | 其他 | 工具 | 仅索引 · 上游可访问 |
| [ollygarden/opentelemetry-agent-skills](https://github.com/ollygarden/opentelemetry-agent-skills) | 97 | 上游来源锚定的 OpenTelemetry Agent Skills。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [qkycir-123/dsh-run2skill](https://github.com/qkycir-123/dsh-run2skill) | 96 | 成功 DeepSeek Harness 会话自动变可复用 Skills。 | 其他 | 工具 | 仅索引 · 上游可访问 |
| [YPares/rigup.nix](https://github.com/YPares/rigup.nix) | 88 | Nix 模块化打包可参数化 Agent Skills/工具。 | 其他 | 工具 | 仅索引 · 上游可访问 |
| [klubinskak/skilldex](https://github.com/klubinskak/skilldex) | 78 | 本地优先桌面：发现/组织/收藏 Agent Skills。 | 其他 | 工具 | 仅索引 · 上游可访问 |
| [smixs/mentor](https://github.com/smixs/mentor) | 77 | 读本地 Claude/Codex 历史写工作洞察报告技能。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [Apeironics/prompt-refine-skill](https://github.com/Apeironics/prompt-refine-skill) | 76 | 静默按当前模型精炼提示词的 Agent Skill。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [NulightJens/rocket-fuel-skill](https://github.com/NulightJens/rocket-fuel-skill) | 75 | Fable+Codex 联合创始人式 V/I 操作系统技能。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [adewale/skill-eval-harness](https://github.com/adewale/skill-eval-harness) | 73 | Agent Skill 成对变体评测与轨迹产物 harness。 | 其他 | 工具 | 仅索引 · 上游可访问 |
| [Tasihi89/build-to-learn](https://github.com/Tasihi89/build-to-learn) | 72 | 以学习为目标、构建为测验的 Claude 技能。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [levi-qiao/longgraph-skill](https://github.com/levi-qiao/longgraph-skill) | 71 | 长程多任务账本循环 Agent Skill（跨宿主）。 | 其他 | 1 | 仅索引 · 不可访问，保留历史 |
| [Lyn-77/ProMentor](https://github.com/Lyn-77/ProMentor) | 70 | 把 AI 编程助手变成阶梯式导师的 Skill。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [lingbol088-spec/auto-skill-installer](https://github.com/lingbol088-spec/auto-skill-installer) | 68 | AI Agent 技能自动发现与安装器。 | 其他 | 工具 | 仅索引 · 不可访问，保留历史 |
| [pc-style/skill-view](https://github.com/pc-style/skill-view) | 68 | 本地 Web GUI 检视各来源 SKILL.md。 | 其他 | 工具 | 仅索引 · 上游可访问 |
| [ericrisco/rsc-harness](https://github.com/ericrisco/rsc-harness) | 65 | 给 Agent 记忆与数据库手臂的元 harness。 | 其他 | 工具 | 仅索引 · 上游可访问 |
| [musoyangrigor/gitx-skill](https://github.com/musoyangrigor/gitx-skill) | 65 | 跨 Agent 干净提交/打标签/安全推送的 GitX 技能。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [per-simmons/fable-orchestration](https://github.com/per-simmons/fable-orchestration) | 65 | 用 Fable 架构、Opus 执行的廉价编排技能。 | 其他 | 1 | 仅索引 · 上游可访问 |
| [alirezarezvani/claude-code-skill-factory](https://github.com/alirezarezvani/claude-code-skill-factory) | 858 | Claude Code Skill 工厂/生成与部署工具包。 | MIT | 8 | 仅索引 · 上游可访问 |
| [darkrishabh/agent-skills-eval](https://github.com/darkrishabh/agent-skills-eval) | 724 | agentskills.io 风格技能评测运行器。 | MIT | 8 | 仅索引 · 上游可访问 |
| [majiayu000/claude-skill-registry](https://github.com/majiayu000/claude-skill-registry) | 593 | Claude Code skills 注册表/检索。 | MIT | 4 | 仅索引 · 上游可访问 |
| [K-Dense-AI/claude-skills-mcp](https://github.com/K-Dense-AI/claude-skills-mcp) | 401 | 科学 Agent Skills 向量检索 MCP。 | Apache-2.0 | 多 | 仅索引 · 上游可访问 |
| [tobihagemann/turbo](https://github.com/tobihagemann/turbo) | 402 | 可组合 agent 开发流程（Claude/Codex 双版本 modular skills） | MIT | 多 | 仅索引 · 上游可访问 |
| [initializ/forge](https://github.com/initializ/forge) | 227 | Anthropic Agent Skills 标准的开源安全便携运行时 | Apache-2.0 | 运行时 | 仅索引 · 上游可访问 |
| [luna-prompts/skillnote](https://github.com/luna-prompts/skillnote) | 61 | 开源 Skill 注册表：创建/管理/分发 SKILL.md 跨多 Agent | MIT | 注册表 | 仅索引 · 上游可访问 |
| [Berserk-hub150/skillhawk](https://github.com/Berserk-hub150/skillhawk) | 28 | Agent Skills/SKILL.md/MCP 配置安全扫描器（防御向） | MIT | 工具 | 仅索引 · 上游可访问 |
| [hussi9/skill-router](https://github.com/hussi9/skill-router) | 21 | 按任务自动路由 Skill/Agent/模型/思考深度的元 Skill | MIT | 1 | 仅索引 · 上游可访问 |
| [gtrabanco/agentic-workflow](https://github.com/gtrabanco/agentic-workflow) | 21 | 栈无关的 agentic 编程工作流 Skills + 文档脚手架 | MIT | 多 | 仅索引 · 上游可访问 |
| [zernie/vigiles](https://github.com/zernie/vigiles) | 15 | Agent harness 体检：校验 CLAUDE.md/AGENTS.md/skills/hooks | MIT | 工具 | 仅索引 · 上游可访问 |
| [pdugan20/claudelint](https://github.com/pdugan20/claudelint) | 12 | Claude Code 项目 linter（CLAUDE.md/skills/settings/hooks） | MIT | 工具 | 仅索引 · 上游可访问 |
| [moatazhamada/ai-omni-skills](https://github.com/moatazhamada/ai-omni-skills) | 12 | 跨工具统一分发与同步 Agent Skills 的源包 | MIT | 15 | 仅索引 · 上游可访问 |
| [MSiccDev/ai-context-kit](https://github.com/MSiccDev/ai-context-kit) | 12 | AGENTS-first / skills-first 上下文协作框架与模板 | MIT | 多 | 仅索引 · 上游可访问 |
| [EvolveHQ/docflow](https://github.com/EvolveHQ/docflow) | 11 | ADR 驱动文档工作流 Skills（Claude Code / pi） | MIT | 多 | 仅索引 · 上游可访问 |
| [mksglu/context-mode](https://github.com/mksglu/context-mode) | 20,840 | 跨 17+ 平台的上下文窗口优化插件：沙箱工具输出、会话记忆与路由，附带一组 ctx-* Agent Skills | Elastic-2.0 | 8 | 仅索引 · 上游可访问 |
| [instavm/open-skills](https://github.com/instavm/open-skills) | 452 | 本地沙箱运行 Claude Skills 的 MCP 运行时（原 BandarLabs/open-skills），可导入官方/自定义 SKILL.md | Apache-2.0 | 运行时+示例 | 仅索引 · 上游可访问 |
| [avibe-bot/askill](https://github.com/avibe-bot/askill) | 13 | Agent Skills 包管理器（版本/依赖/安全评分），Show HN Askill | MIT | 包管理器 | 仅索引 · 上游可访问 |
| [ooocooc/open-skill-sunset](https://github.com/ooocooc/open-skill-sunset) | 87 | 只读审计过期 AGENTS.md/CLAUDE.md/通用 SKILL.md 指令 | Unknown | 工具 | 仅索引 · 上游可访问 |
| [netresearch/skill-repo-skill](https://github.com/netresearch/skill-repo-skill) | 18 | 技能仓库结构与多渠道分发指南 Skill | Unknown | 1 | 仅索引 · 上游可访问 |
| [lattebbrook/agent-skiller](https://github.com/lattebbrook/agent-skiller) | 28 | 可视化逐步编排 Agent Skills 的开源构建器 | Unknown | 工具 | 仅索引 · 上游可访问 |
| [bshea-1/Routed](https://github.com/bshea-1/Routed) | 19 | 跨 AI 编码环境的本地通用 Agent Skills 路由器 | Unknown | 工具 | 仅索引 · 上游可访问 |
| [alifurkangokce/driftlint](https://github.com/alifurkangokce/driftlint) | 40 | 检测 CLAUDE.md/AGENTS.md/skills 声明与代码漂移的零配置检查器 | Unknown | 工具 | 仅索引 · 上游可访问 |
| [jameskomo/config-drift-checker](https://github.com/jameskomo/config-drift-checker) | 20 | Claude Code 配置（CLAUDE.md/skills/hooks）漂移与回归 CI | Unknown | 工具 | 仅索引 · 上游可访问 |
| [Hannay001/lockkeeper](https://github.com/Hannay001/lockkeeper) | 14 | 跨 Claude/Codex/Cursor 的能力路由与注入防火墙 | Unknown | 工具 | 仅索引 · 上游可访问 |
| [beautyfree/skiller](https://github.com/beautyfree/skiller) | 46 | 跨 Claude/Cursor/Codex 的桌面 Skills 管理器 | Unknown | 工具 | 仅索引 · 上游可访问 |
| [costiash/claude-code-docs](https://github.com/costiash/claude-code-docs) | 50 | Claude 官方文档按需拉取插件/Skill | Unknown | 多 | 仅索引 · 上游可访问 |
| [minivv/dsh-agent-skills](https://github.com/minivv/dsh-agent-skills) | 14 | DeepSeek Harness 内发现/管理 Agent Skills | Unknown | 约 4 | 仅索引 · 上游可访问 |
| [Gentleman-Programming/gentle-ai](https://github.com/Gentleman-Programming/gentle-ai) | 6,620 | 跨代理工程环境配置器：持久记忆/Spec-DD/精选技能/MCP/人设 | MIT | 多 | 仅索引 · 上游可访问 |
| [romiluz13/cc10x](https://github.com/romiluz13/cc10x) | 164 | Claude Code Loop Engine：1 路由·9 代理·16 skills·4 工作流 | Unknown | 约 16 | 仅索引 · 上游可访问 |
| [DFKHelper/token-goat](https://github.com/DFKHelper/token-goat) | 113 | 跨代理 Token 优化与提示注入防护 hooks/skills（Claude/Codex/Copilot 等） | Unknown | 多 | 仅索引 · 上游可访问 |
| [orziz/odai](https://github.com/orziz/odai) | 110 | 证据驱动任务治理框架，附可安装 odai Agent Skills | Unknown | 多 | 仅索引 · 上游可访问 |
| [andersonamaral2/Claude-Code-to-Deep-Agents-Skills-Converter](https://github.com/andersonamaral2/Claude-Code-to-Deep-Agents-Skills-Converter) | 57 | 通用 SKILL.md 转换器（Claude↔Deep Agents↔Codex↔Cursor 等） | MIT | 工具 | 仅索引 · 上游可访问 |
| [jestatsio/skillroute](https://github.com/jestatsio/skillroute) | 40 | 本地优先 skill 路由：索引 SKILL.md 并经 MCP 提供计划 | MIT | 工具 | 仅索引 · 上游可访问 |
| [moonrunnerkc/tracemantle](https://github.com/moonrunnerkc/tracemantle) | 24 | SKILL.md 校验与 agent-skill bundle 变更/证据门禁 | MIT | 工具 | 仅索引 · 上游可访问 |
| [sx4im/skillcheck](https://github.com/sx4im/skillcheck) | 26 | 对 Agent Skills 做盲测 A/B 与 bootstrap CI 评测 | MIT | 工具 | 仅索引 · 上游可访问 |
| [william-garden/sync-skill](https://github.com/william-garden/sync-skill) | 185 | 一键在多款编码代理/IDE 间同步 SKILL.md 技能目录的安装器 | MIT | 1 | 仅索引 · 上游可访问 |
| [Tencent/SkillHone](https://github.com/Tencent/SkillHone) | 151 | 腾讯开源：基于持久决策历史的持续 Agent Skill 演化与优化运行时 | MIT | 0 | 仅索引 · 上游可访问 |
| [SpaceZephyr/build-your-harness](https://github.com/SpaceZephyr/build-your-harness) | 48 | 三个配套 harness 搭建/体检/翻阅 Agent Skills，零依赖、多运行时通用 | MIT | 3 | 仅索引 · 上游可访问 |
| [dltsum/doc2skill](https://github.com/dltsum/doc2skill) | 21 | 将操作手册/文档自动转化为高质量 Agent Skills（SKILL.md + references）的工具 | MIT | 1 | 仅索引 · 上游可访问 |
| [RiriXt1/skillcheck](https://github.com/RiriXt1/skillcheck) | 18 | Agent Skills（SKILL.md）静态检查器：前置元数据、密钥泄露、重名与模糊触发 | MIT | 1 | 仅索引 · 上游可访问 |
| [theinfosecguy/razin](https://github.com/theinfosecguy/razin) | 16 | 面向 SKILL.md 的本地静态分析安全扫描器（确定性发现，不执行技能代码） | MIT | 1 | 仅索引 · 上游可访问 |
| [himself65/skill-lint](https://github.com/himself65/skill-lint) | 15 | 校验 Claude/Agent Skills（SKILL.md）的 lint 工具 | MIT | 1 | 仅索引 · 上游可访问 |
| [KnoxOps/agent-runbook](https://github.com/KnoxOps/agent-runbook) | 13 | 将契约式 YAML runbook 编译为 Claude/Codex SKILL.md 的多代理框架 | MIT | 1 | 仅索引 · 上游可访问 |
| [Nagi-ovo/dsh-find-plugins](https://github.com/Nagi-ovo/dsh-find-plugins) | 172 | DSH Skill：按自然语言从 GitHub dsh-plugin topic 发现、解释、安装并验证插件。 | README 未单列 SPDX | 1 | 仅索引 · 上游可访问 |
| [kina-cmd/agent-skill-sync](https://github.com/kina-cmd/agent-skill-sync) | 14 | 跨 Codex/Claude/WorkBuddy 扫描分类并同步 SKILL.md 的零依赖 Python CLI（skillsync）。 | MIT | 安装器/同步器 | 仅索引 · 上游可访问 |
| [krishyaid-coder/doodle](https://github.com/krishyaid-coder/doodle) | 25 | Claude SKILL.md linter：捕获模糊描述、体量过大与触发失败，帮助技能真正开火。 | README 未单列 SPDX | 工具 | 仅索引 · 上游可访问 |
| [vanillagreencom/kendex](https://github.com/vanillagreencom/kendex) | 76 | Agent/skills/hooks/扩展的包管理器：一次编写、多 harness 安装的桌面端+CLI。 | README 未单列 SPDX | 包管理器 | 仅索引 · 上游可访问 |
| [byronxlg/skillfold](https://github.com/byronxlg/skillfold) | 12 | Claude Code/Codex 声明式技能管理：YAML 声明 + lockfile 钉版本，可复现安装到 .claude/skills。 | README 未单列 SPDX | 安装器 | 仅索引 · 上游可访问 |
| [Zandereins/schliff](https://github.com/Zandereins/schliff) | 16 | AGENTS.md/SKILL.md 等指令文件的确定性质量评分器（8 维+安全），零依赖。 | MIT | 工具 | 仅索引 · 上游可访问 |
| [ianustec/openwebui-skill-creator](https://github.com/ianustec/openwebui-skill-creator) | 10 | Open WebUI Tool：访谈→起草→校验→持久化 Workspace Skill（SKILL.md），默认私有。 | MIT | 创建器 | 仅索引 · 上游可访问 |
| [runxhq/runx](https://github.com/runxhq/runx) | 88 | Agent Skill 工作流受管运行时：SKILL.md 组合为图、权限收窄、每步留收据（runx.ai）。 | Apache-2.0 | 运行时/目录 | 仅索引 · 上游可访问 |
| [xingkongliang/skills-manager](https://github.com/xingkongliang/skills-manager) | 4,730 | 跨 50+ 编码工具管理/同步 Agent Skills 的轻量桌面应用（Claude/Codex/Cursor/Copilot 等）。 | MIT | 管理器 | 仅索引 · 上游可访问 |
| [aktsmm/vscode-agent-skill-ninja](https://github.com/aktsmm/vscode-agent-skill-ninja) | 25 | VS Code 扩展：搜索/安装/管理 Agent Skills（SKILL.md），面向 Copilot 与 Claude Code。 | README 未单列 SPDX | 扩展/管理器 | 仅索引 · 上游可访问 |
| [guanyang/open-agent-hub](https://github.com/guanyang/open-agent-hub) | 968 | 零依赖 CLI：一键链接 Skills/Agents/Commands 到项目或全局。 | MIT | CLI+packs | 仅索引 · 上游可访问 |
| [leeguooooo/image-use](https://github.com/leeguooooo/image-use) | 362 | 用 ChatGPT 订阅在 CLI 出图的 Agent Skill（无需 OPENAI_API_KEY）。 | NOASSERTION | CLI skill | 仅索引 · 上游可访问 |
| [kklimuk/docx-cli](https://github.com/kklimuk/docx-cli) | 205 | 代理读写批注 .docx 的 CLI，附 Agent Skills 封装。 | NOASSERTION | CLI+skills | 仅索引 · 上游可访问 |
| [smith-horn/skillsmith](https://github.com/smith-horn/skillsmith) | 78 | 团队级 Agent Skills 注册表：版本化共享、扫描与隔离。 | NOASSERTION | registry | 仅索引 · 上游可访问 |
| [mensfeld/craftdesk](https://github.com/mensfeld/craftdesk) | 66 | Claude Code skills/agents/hooks/plugins 的包管理器（类 npm）。 | MIT | CLI | 仅索引 · 上游可访问 |
| [gridctl/gridctl](https://github.com/gridctl/gridctl) | 45 | 带内置技能库的 MCP 网关。 | NOASSERTION | gateway+skills | 仅索引 · 上游可访问 |
| [linny006/trending-claude-skills](https://github.com/linny006/trending-claude-skills) | 41 | 每 15 分钟刷新的 claude-skills / agent 仓库热度榜。 | NOASSERTION | leaderboard | 仅索引 · 上游可访问 |
| [linny006/skills-tracker](https://github.com/linny006/skills-tracker) | 23 | 实时追踪 GitHub 新 skills 仓库的生态雷达。 | NOASSERTION | tracker | 仅索引 · 上游可访问 |
| [thedotmack/claude-mem](https://github.com/thedotmack/claude-mem) | 94,054 | claude-mem：跨会话持久上下文记忆（捕获 agent 全程活动）。 | Apache-2.0 | 记忆 | 仅索引 · 上游可访问 |
| [refly-ai/refly](https://github.com/refly-ai/refly) | 7,502 | Refly：用 vibe workflow 定义/运行 Agent Skills 的开源构建器。 | NOASSERTION | 构建器 | 仅索引 · 上游可访问 |
| [LearnPrompt/luban-skill](https://github.com/LearnPrompt/luban-skill) | 952 | 鲁班：把可用 Skill 打磨成可安装/可传播/可验证/可进化公共资产的工坊。 | MIT | 工坊 | 仅索引 · 上游可访问 |
| [raiyanyahya/recall](https://github.com/raiyanyahya/recall) | 752 | Recall：Claude Code 本地项目记忆，减少跨会话重复解释。 | MIT | 记忆 | 仅索引 · 上游可访问 |
| [modiqo/skillspec](https://github.com/modiqo/skillspec) | 742 | SkillSpec：让 Agent Skills 可遵循、可测试、可证明（Doctor 风险报告）。 | NOASSERTION | 规范/评测 | 仅索引 · 上游可访问 |
| [JayPokale/Chisle](https://github.com/JayPokale/Chisle) | 431 | Chisle：压缩 agent 话语/代码/工具输出以省 token 的跨平台工具。 | MIT | 工具 | 仅索引 · 上游可访问 |
| [arbiterForge/codeArbiter](https://github.com/arbiterForge/codeArbiter) | 145 | codeArbiter：跨 Claude/Codex/Pi 的仓库级治理与硬门禁层。 | AGPL-3.0 | 治理 | 仅索引 · 上游可访问 |
| [Bevel-Software/Hexis](https://github.com/Bevel-Software/Hexis) | 88 | Hexis：团队协作的 git-backed skills/tools/context 控制面（MCP）。 | Apache-2.0 | 控制面 | 仅索引 · 上游可访问 |
| [wei18/Upkeep](https://github.com/wei18/Upkeep) | 14 | 仓库漂移审计技能+可复用 CI：并行审查文档/规格/资产不一致并附证据（output-only）。 | MIT | 技能+CI | 仅索引 · 上游可访问 |
| [PyModel/niblet-skill-mcp](https://github.com/PyModel/niblet-skill-mcp) | 21 | UI 设计 MCP + design skill：用真实产品截图/素材接地编码代理的界面工作。 | Apache-2.0 | 1+MCP | 仅索引 · 上游可访问 |
| [jacob-bd/gemini-notebook-mcp-cli](https://github.com/jacob-bd/gemini-notebook-mcp-cli) | 6,220 | Gemini Notebook CLI + MCP 服务与可安装技能，支持 Claude/Codex/Cursor/Gemini CLI 等多种 Agent 工具。 | MIT | 1+MCP | 仅索引 · 上游可访问 |
| [jiweiyeah/Skills-Manager](https://github.com/jiweiyeah/Skills-Manager) | 1,009 | 跨平台 Agent Skills 管理器：以 symlink 将一套技能同步到 32 个 AI 编码工具，含市场、启停、adopt 与 doctor CLI。 | MIT | 管理器 | 仅索引 · 上游可访问 |
| [skillmds/skillmd](https://github.com/skillmds/skillmd) | 1 | MIT 许可的 SKILL.md 注册表工具链：CLI、MCP 服务、Lint、安全扫描、质量评分与 GitHub Action。 | MIT | 注册表/CLI | 仅索引 · 上游可访问 |
| [skill-one/agents-skills](https://github.com/skill-one/agents-skills) | 0 | MIT OR Apache-2.0 双许可的 Rust 库与 CLI：为 70+ 编码 Agent 安装和管理 SKILL.md。 | MIT OR Apache-2.0 | 管理器/CLI | 仅索引 · 上游可访问 |
| [kitze/skillbox](https://github.com/kitze/skillbox) | 161 | 自托管可版本化技能库：MCP、作用域客户端、CLI 拉取/发布，可选 Jev 推荐。 | MIT | registry | 仅索引 · 上游可访问 |
| [Dicklesworthstone/skillranker](https://github.com/Dicklesworthstone/skillranker) | 48 | Rust CLI（sr）：用 TypeSafe Jev + Claude hooks/TUI 为下一步挑选合适技能；需 TypeSafe API key。 | Other | 0 | 仅索引 · 上游可访问 |
| [modem-dev/ossrules](https://github.com/modem-dev/ossrules) | 15 | 通过 ossrules.md API/llms.txt 浏览开源项目的 AGENTS.md/CLAUDE.md 与 agent skills（可下载打包）。 | MIT | corpus | 仅索引 · 上游可访问 |
| [Sivan757/dsh-agent-plugins-market](https://github.com/Sivan757/dsh-agent-plugins-market) | 11 | DeepSeek Harness 插件市场：经 Web GUI 安装 Claude/Codex/Cursor 技能套件、MCP 与 hooks。 | MIT | marketplace | 仅索引 · 上游可访问 |
| [To3akaRin/mac-computer-use](https://github.com/To3akaRin/mac-computer-use) | 326 | macOS Agent Skill：原生 AX + CDP 电脑操控（窗口/输入/截图），适配 Claude/Codex/Cursor；scripts/build.sh 构建。 | MIT | 1 | 仅索引 · 上游可访问 |
| [pliablepixels/gap-trap](https://github.com/pliablepixels/gap-trap) | 172 | 仓库质量门禁技能：契约、proven-red 测试、棘轮与 playbook，防止代理跳过检查；npx skills add pliablepixels/gap-trap。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ruc-datalab/SkillAdam](https://github.com/ruc-datalab/SkillAdam) | 70 | 技能进化优化器（测试→修改→校验），适配 Codex/Claude/Cursor/Copilot；integrations/ 下安装脚本（arXiv SkillAdam）。 | MIT | 1 | 仅索引 · 上游可访问 |
| [lcy362/flint](https://github.com/lcy362/flint) | 25 | 本地优先个人技能资产库（打标签/去重/symlink 部署到各代理）；npm i -g flint-skills-hub 或 npx flint-skills-hub。 | MIT | registry | 仅索引 · 上游可访问 |
| [wy-coliney/jev-browser-use](https://github.com/wy-coliney/jev-browser-use) | 435 | Jev 驱动的浏览器自动化技能：Jev 点击、Codex 思考校验；npx skills add 与 Codex 插件市场。 | MIT | 1 | 仅索引 · 上游可访问 |
| [kishormorol/cli-faq-shortcuts](https://github.com/kishormorol/cli-faq-shortcuts) | 103 | 从 Claude/Codex 历史挖掘高频提问并变成短命令的 Agent Skill；安装到 ~/.agents/skills。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [openqa-cn/jev-browser](https://github.com/openqa-cn/jev-browser) | 81 | CodexQA Jev Browser 技能：Jev 选择控件、Playwright 执行的索引式浏览器自动化；npx skills add。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ARahim3/cachebeat](https://github.com/ARahim3/cachebeat) | 59 | 微型 Claude Code 技能：空闲时保活 prompt cache，使下一条消息命中缓存；复制 SKILL.md+beat.sh。 | NOASSERTION | 1 | 仅索引 · 上游可访问 |
| [riesaexe/r-doc](https://github.com/riesaexe/r-doc) | 45 | 维护项目 AGENTS.md 与 docs/ 文档体系的 Agent Skill；npx skills add riesaexe/r-doc --skill r-doc。 | MIT | 1 | 仅索引 · 上游可访问 |
| [angel291592/Intent-Router](https://github.com/angel291592/Intent-Router) | 42 | 意图编译技能：把含糊请求收敛为 typed IntentSpec（probe/ask/halt），服务路由与 System One；npx skills add。 | MIT | 1 | 仅索引 · 上游可访问 |
| [using-system/otelyssey](https://github.com/using-system/otelyssey) | 38 | OpenTelemetry Agent Plugins 市场，Issue 自校验自收录；可用 claude/copilot/codex/grok plugin marketplace 添加。 | MIT | marketplace | 仅索引 · 上游可访问 |
| [zjunlp/SkillNet](https://github.com/zjunlp/SkillNet) | 1,365 | SkillNet：创建、评估与连接 AI 技能；pip install skillnet-ai。 | MIT | 工具 | 仅索引 · 上游可访问 |
| [Leon-Drq/openagentskill](https://github.com/Leon-Drq/openagentskill) | 355 | Open Agent Skill：AI Agent Skills 的 npm 式注册表与 CLI。 | MIT | 工具 | 仅索引 · 上游可访问 |
| [skilld-dev/skilld](https://github.com/skilld-dev/skilld) | 307 | 开源隐私友好的 skills.sh 替代；npx skilld search/run。 | MIT | 工具 | 仅索引 · 上游可访问 |
| [ginuim/skill-base](https://github.com/ginuim/skill-base) | 121 | 私有技能分发平台：发布、安装、更新、回滚；npx skill-base。 | Unknown | 工具 | 仅索引 · 上游可访问 |
| [FrancoStino/opencode-skills-collection](https://github.com/FrancoStino/opencode-skills-collection) | 79 | OpenCode 插件：自动下载并更新技能集合；npm 插件安装。 | MIT | 工具 | 仅索引 · 上游可访问 |
| [amebahead/skills-cleaner](https://github.com/amebahead/skills-cleaner) | 44 | 用于盘点并清理重复/无用已装技能的 Claude Code 插件。 | MIT | 多 | 仅索引 · 上游可访问 |
| [sudosubin/agents.nix](https://github.com/sudosubin/agents.nix) | 15 | 把 skills.sh / skillsdirectory 上的 Agent Skills 打成 Nixpkgs overlay 的基础设施。 | MIT | 多 | 仅索引 · 上游可访问 |
| [flaviocopes/skill-cabinet](https://github.com/flaviocopes/skill-cabinet) | 43 | 发现、安装与管理各编码代理 Agent Skills 的 Mac 应用/工具。 | MIT | 多 | 仅索引 · 上游可访问 |
| [haimu0427/Startidy](https://github.com/haimu0427/Startidy) | 13 | 整理/分拣 GitHub Stars 的 CLI 与 Agent Skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Drix10/agent-flow](https://github.com/Drix10/agent-flow) | 10 | 感知上下文漂移的 Implement→Review→QA Agent Skill 流程（MIT）。 | MIT | 多 | 仅索引 · 上游可访问 |
| [variomeanalytics/bioinformatics-agent-skills](https://github.com/variomeanalytics/bioinformatics-agent-skills) | 63 | SkillGraph MCP 提供生信技能文档发现与可组合流程路径；仓库本身没有检入 SKILL.md 文件。 | MIT | 0 (remote skill registry) | 仅索引 · 上游可访问 |
| [srini047/skills-i8n](https://github.com/srini047/skills-i8n) | 0 | 技能国际化 CLI，保留代码块与伴随文件；三个示例用于演示，不是生产技能包。 | Apache-2.0 | 3 examples | 仅索引 · 上游可访问 |
| [SylphAI-Inc/atskills](https://github.com/SylphAI-Inc/atskills) | 86 | 以路径寻址、按需读取 SKILL.md 的协议与工具，附十个示例技能及可选持久化。 | MIT | 10 examples | 仅索引 · 上游可访问 |
| [rhiza-research/weather-skills-core](https://github.com/rhiza-research/weather-skills-core) | 1 | 可组合天气技能开发基础设施：共享 Zarr 契约、来源记录、检查工具与技能编写指南。 复审：authoring指南从严格name.py转一个scripts入口，@weather_skill统一CLI/Zarr/pint/provenance，kwargs必需、parsed canonical flags不二次解析、metadata.version与代码CI同步；inputs/outputs说明精简指向SSOT。另一fixture改描述、一fixture移除，均非公开技能增减。 | MIT | 1 | 仅索引 · 上游可访问 |
| [lawrence3699/agent-skills-corpus](https://github.com/lawrence3699/agent-skills-corpus) | 3 | 可复现的 Agent Skills 生态语料库：汇集 GitHub、GitLab 与 Gitee 的 CC0 元数据，用于去重、分类和许可研究；不是可安装技能包。 | CC0-1.0 (metadata); MIT (scripts); upstream licenses retained | 55,698 dataset records | 仅索引 · 上游可访问 |
| [codejunkie99/agentic-stack](https://github.com/codejunkie99/agentic-stack) | 2,295 | codejunkie99/agentic-stack：当前复审口径为 17，具体公开分发范围见固定版本证据。 复审：新增evolver以同任务paired screen/activation gate再安装候选、orchestrator以typed DAG验证和结果证据裁决，以及docs安装指南；memory-manager加入Markdown episodes/cases/foresights、模型无关weekly合并与source-backed knowledge。安装/外部写入仍按宿主授权，技能自身文字不产生权限。 | Apache-2.0 | 17 | 仅索引 · 上游可访问 |
| [morluto/rea](https://github.com/morluto/rea) | 270,516 | morluto/rea：当前复审口径为 1，具体公开分发范围见固定版本证据。 复审：REA v42→45补PyInstaller CArchive、Apple资源、APK签名自一致性、GPU code objects、GGUF/safetensors header/full hash、IL2CPP元数据、PE证书/ELF notes/CPython pyc/BEAM等静态接口及retained evidence分页；签名存在/摘要匹配不等于信任或运行。超时/连接故障重试需先判实际效果。新增analysis optimization以完成真实调查的等价事实/证据作oracle，区分缓存生命周期与cold/warm。 | MIT | 1 | 仅索引 · 上游可访问 |
| [paperclipai/paperclip](https://github.com/paperclipai/paperclip) | 102,732 | paperclipai/paperclip：当前复审口径为 多技能（9 root public skills; additional catalogs/plugins），具体公开分发范围见固定版本证据。 复审：新增create-case、native Runner adapter集成与fix-failed-paperclip-run；旧diagnose入口转完整red→repair→real workflow→green PR且保留diagnosis-only边界。Runner新Claude以acpx/native支持明确平台，unsupported/SSH仍Legacy；Honeycomb改真实parent context/foldable phase；test-audit收据放task/PR不自动加repo docs；协调技能避免不必要阻塞。 | MIT | 多技能（9 root public skills; additional catalogs/plugins） | 仅索引 · 上游可访问 |
| [ruvnet/ruflo](https://github.com/ruvnet/ruflo) | 75,137 | ruvnet/ruflo：当前复审口径为 多技能（marketplace plugins; 6 ChatGPT editions），具体公开分发范围见固定版本证据。 复审：pair-programming从claude-flow flags迁ruflo pair子命令+per-turn角色状态/归档；新增6个ChatGPT federation guides、ruRE静态分析及Grok team bus模板。relay都是data，gateway签名append-only不可撤回，private ciphertext不解密，公开gateway不虚报local compliance/trust。witness明确public-commit seed只完整性，authorship必须私有seed+固定公钥；modTrust风险面扩大到MCP/agent/prompt/session/config/FS hooks。 | MIT | 多技能（marketplace plugins; 6 ChatGPT editions） | 仅索引 · 上游可访问 |
| [career-ops-hq/career-ops](https://github.com/career-ops-hq/career-ops) | 75,057 | career-ops-hq/career-ops 公开提供 12 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 复审：增加retro路由 | MIT | 12 | 仅索引 · 上游可访问 |
| [alibaba/open-code-review](https://github.com/alibaba/open-code-review) | 47,389 | alibaba/open-code-review 公开提供 4 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 | Apache-2.0 | 4 | 仅索引 · 上游可访问 |
| [agentscope-ai/QwenPaw](https://github.com/agentscope-ai/QwenPaw) | 35,727 | agentscope-ai/QwenPaw 公开提供 49 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 | Apache-2.0 | 49 | 仅索引 · 上游可访问 |
| [iOfficeAI/OfficeCLI](https://github.com/iOfficeAI/OfficeCLI) | 32,053 | iOfficeAI/OfficeCLI 公开提供 12 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 复审：DOCX转义合同修正：CLI text的\n建段落、\v软换行、\t制表；table cN例外\n仍cell软换行。batch不解释两个字符的\n/\v，必须真实JSON newline或U+000B，避免格式语义误判。 | Apache-2.0 | 12 | 仅索引 · 上游可访问 |
| [nanocoai/nanoclaw](https://github.com/nanocoai/nanoclaw) | 30,955 | nanocoai/nanoclaw：当前复审口径为 64，具体公开分发范围见固定版本证据。 复审：新增Cursor本地Agent SDK provider（非云VM），Codex/provider payload改随技能本地发布；OneCLI升级pin1.45并使用1.44+agent grants，工具secret仅附所选group、新agent默认不获Dial。Vercel/Tavily先check gateway，private --file而非命令行secret；debug分access_restricted/credential_not_found/上游401。多chat-adapter4.41.1，跨机器webhook绑定需显式WEBHOOK_HOST，GChat setup更细，OpenCode支持staged附件。 | MIT | 64 | 仅索引 · 上游可访问 |
| [eigent-ai/eigent](https://github.com/eigent-ai/eigent) | 15,559 | eigent-ai/eigent 公开提供 6 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 | Apache-2.0 | 6 | 仅索引 · 上游可访问 |
| [EverMind-AI/EverOS](https://github.com/EverMind-AI/EverOS) | 13,439 | EverMind-AI/EverOS 公开提供 5 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 | Apache-2.0 | 5 | 仅索引 · 上游可访问 |
| [OrchestratorInc/agent-orchestrator](https://github.com/OrchestratorInc/agent-orchestrator) | 13,213 | OrchestratorInc/agent-orchestrator 公开提供 7 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 复审：修正真实数据开发模式的并发约束：同一data directory只能由一个daemon持锁 补充复审：backend using-ao补session history以继承完整conversation；cloud using-ao从禁browser改支持AO Browser panel的open/snapshot/click等，是真产品运行时变体，应审内容但不把两份嵌入当独立技能。 | Apache-2.0 | 7 | 仅索引 · 上游可访问 |
| [tw93/Kami](https://github.com/tw93/Kami) | 11,973 | tw93/Kami 公开提供 2 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 复审： | MIT | 2 | 仅索引 · 上游可访问 |
| [MemTensor/MemOS](https://github.com/MemTensor/MemOS) | 11,880 | MemTensor/MemOS 公开提供 7 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 | Apache-2.0 | 7 | 仅索引 · 上游可访问 |
| [ThinkInAIXYZ/deepchat](https://github.com/ThinkInAIXYZ/deepchat) | 6,362 | ThinkInAIXYZ/deepchat 公开提供 25 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 | Apache-2.0 | 25 | 仅索引 · 上游可访问 |
| [Q00/ouroboros](https://github.com/Q00/ouroboros) | 6,229 | Q00/ouroboros：当前复审口径为 22，具体公开分发范围见固定版本证据。 复审：重写auto路由与后台观察契约，默认不再反复问效率策略（只有配置ask或用户提出时问），每次调用前发现schema 补充复审：21入口整体压缩重写并统一每次调用deferred-schema发现和active-runtime能力。brownfield registry/find从DB读、只有scan走盘；cancel改MCP管project executions/jobs；run改start_execute_seed background与独占observer/同Seed chain；seed QA一次非阻断advisory、不自动循环改ontology，interview/PM human decisions与code/data evidence分开，run/ralph Synapse只加性定向AC不改批准合同。evaluate mechanical才可grant、semantic/consensus可withhold；QA经验事实高于judge。maintain入口删除，setup/update守receipt/extras与模型pin，resume加--list避免非TTY失败。 | MIT | 22 | 仅索引 · 上游可访问 |
| [zgsm-ai/costrict](https://github.com/zgsm-ai/costrict) | 4,450 | zgsm-ai/costrict 公开提供 3 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 | Apache-2.0 | 3 | 仅索引 · 上游可访问 |
| [parcadei/Continuous-Claude-v3](https://github.com/parcadei/Continuous-Claude-v3) | 3,944 | parcadei/Continuous-Claude-v3 公开提供 160 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 | MIT | 160 | 仅索引 · 上游可访问 |
| [evalstate/fast-agent](https://github.com/evalstate/fast-agent) | 3,936 | evalstate/fast-agent 公开提供 3 条 Agent Skills；固定提交树和 README 均提供安装或使用入口。 | Apache-2.0 | 3 | 仅索引 · 上游可访问 |
| [rlaope/oh-my-hermes](https://github.com/rlaope/oh-my-hermes) | 3,383 | rlaope/oh-my-hermes：当前复审口径为 150，具体公开分发范围见固定版本证据。 复审：268raw差异先按delta/hunk归组：大多数统一“完成无需硬问、只问有用真实决策”的结尾、印尼/越南routing及lane计数，不是268新技能。新增6canonical：biomedical evidence公共variant证据调和、CRS-safe geospatial overlay、market-sizing/JTBD/pricing、prepared PDBQT Vina docking、source-grounded show-reel、native DAG define/settle；各自准备≠执行、无隐藏安装/网络、实际结果receipt边界。code review按risk选lens/保留verification gaps；research共享citation改parent serialized写、source组/反证/partial覆盖记录。 | MIT | 150 | 仅索引 · 上游可访问 |
| [yamadashy/repomix](https://github.com/yamadashy/repomix) | 28,869 | 用 Repomix 打包本地或远程仓库，分析架构、代码模式、文件规模和令牌数量。 | MIT | 1 | 仅索引 · 上游可访问 |
| [VibiumDev/vibium](https://github.com/VibiumDev/vibium) | 2,939 | 通过 Vibium 的 browser 与 check 技能自动操作浏览器并检查界面。 复审：新增触屏原语tap、swipe（默认300ms）和long-press（默认500ms），面向手机/触屏如Roadie | Apache-2.0 | 2 | 仅索引 · 上游可访问 |
| [RinDig/icm-architect](https://github.com/RinDig/icm-architect) | 1,933 | 用 ICM 文件夹架构、流程顺序、上下文作用域和持久化 Markdown 状态设计或重构智能体工作区。 | MIT | 1 | 仅索引 · 上游可访问 |
| [risingwavelabs/box0](https://github.com/risingwavelabs/box0) | 80 | 通过 Box0 将编码、审查、研究和数据任务委派给专门的 Claude Code 或 Codex 工作者。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Raftersecurity/rafter-cli](https://github.com/Raftersecurity/rafter-cli) | 27 | 使用 Rafter CLI 进行代码安全审查、设计阶段威胁建模、第三方技能审计和本地扫描。 复审：PreToolUse hook不能交互审批，需approval的命令同样deny并指向人类interactive rafter agent exec；根redacted示例后缀调整；正式CLI路径audit改agent audit，两个分发副本同义变化只算一次。 | MIT | 4 | 仅索引 · 上游可访问 |
| [fraylabs/possible](https://github.com/fraylabs/possible) | 11 | Possible 成果与配方注册表，附公开 Agent Skill，用于发现、检查与复用 AI 工作流配方。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Agent-Card/ai-catalog-cli](https://github.com/Agent-Card/ai-catalog-cli) | 10 | 从 AI Catalog 发现、校验、查看和安装 MCP 服务器、A2A Agent 与技能，支持 OCI 目录。 复审：删除Trust inspection整节和trust errors退出码表述 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [googleapis/mcp-toolbox](https://github.com/googleapis/mcp-toolbox) | 16,674 | 通过 MCP Toolbox 的 skills-generate 命令，将数据库工具集生成为可分发的 Agent Skills。 | Apache-2.0 | 技能生成器 | 仅索引 · 上游可访问 |
| [HKUDS/OpenSpace](https://github.com/HKUDS/OpenSpace) | 7,755 | 跨编码 Agent 的技能管理层，支持技能检索、评估与演化，并提供 MCP 和 CLI 集成。 | MIT (tooling); benchmark/imported skills not relicensed | 2 host guides + tooling | 仅索引 · 上游可访问 |
| [microsoft/apm](https://github.com/microsoft/apm) | 4,031 | 微软 Agent 包管理器：便携清单、依赖安装与锁定，以及受策略约束的技能/插件配置。 复审：两个相同triage-scheduler宿主副本新增scheduled-sweep：先取完整labels/comments，排accepted/declined/apm-scope并最多选5；证据不完整fail，重新planner需保留scheduled_sweep及has_scope_record。为仓库维护面，不虚增用户技能数量。 | MIT (APM); dependencies retain upstream licenses | package manager | 仅索引 · 上游可访问 |
| [memodb-io/Acontext](https://github.com/memodb-io/Acontext) | 3,697 | 将 Agent 执行经验归纳为可检查技能文件的记忆层，附安装技能、存储与 API 工具。 | Apache-2.0 | 1 installer (+2 runtime templates) | 仅索引 · 上游可访问 |
| [Asymptote-Labs/agent-beacon](https://github.com/Asymptote-Labs/agent-beacon) | 1,836 | Beacon 技能：跨 Agent Harness 召回、归纳和提升已审核项目记忆，创建观察视图并分享轨迹。 复审：新增Beacon Cloud MCP提炼路径，最多3个已完成session，完整取首问/失败/成功及event IDs；Cloud已批准memory可用beacon_memory_skill取SKILL内容和建议路径，预览确认后写入项目；检索区分local Beacon工具和beacon-managed Cloud工具，有两者就按repo/关键词查两处 | MIT (skills/code); documentation and third-party pricing data retain separate terms | 5 | 仅索引 · 上游可访问 |
| [ai-evals-course/evals-skills](https://github.com/ai-evals-course/evals-skills) | 1,523 | 通过轨迹审阅、错误发现、合成案例和评判校准构建产品专用 AI 评估。 | Apache-2.0 | 8（另含入口路由） | 仅索引 · 上游可访问 |
| [mnemon-dev/mnemon](https://github.com/mnemon-dev/mnemon) | 638 | 本地记忆 CLI 与可部署技能，支持事实保存、语义与因果关联、召回和记忆生命周期管理。 | Apache-2.0 | 1 (17 client variants) | 仅索引 · 上游可访问 |
| [alirezarezvani/ClaudeForge](https://github.com/alirezarezvani/ClaudeForge) | 431 | Claude Code 插件：生成并维护模块化 CLAUDE.md 指令，执行漂移审计、链接检查和依赖复扫。 | MIT; Karpathy-derived guidelines retain upstream attribution | 5 | 仅索引 · 上游可访问 |
| [ThinkfleetAI/memmesh](https://github.com/ThinkfleetAI/memmesh) | 420 | 本地优先记忆引擎，附可安装的集成与插件技能，支持存储、召回、检查和维护 Agent 记忆。 | Apache-2.0 (open-source code/skills); hosted services separate | 6 integration + 18 plugin workflows | 仅索引 · 上游可访问 |
| [0xranx/golembot](https://github.com/0xranx/golembot) | 322 | 将编码 Agent 接入消息平台的桥接工具，提供 SKILL.md 运行机制、七条内置技能及 ClawHub 检索/安装。 | MIT | 7 built-ins (+6 starter templates) | 仅索引 · 上游可访问 |
| [stbenjam/skillsaw](https://github.com/stbenjam/skillsaw) | 67 | 面向 Agent 技能、指令、插件与 MCP 配置的检查工具，提供结构校验和内容/供应链检查。 | Apache-2.0 (tool); fixtures and vendored schemas retain separate terms | 6 + linter | 仅索引 · 上游可访问 |
| [skilluse/skilluse](https://github.com/skilluse/skilluse) | 55 | 跨 GitHub 仓库与编程客户端发现、安装、更新和发布 Agent Skills。 | MIT | 基础设施 | 仅索引 · 上游可访问 |
| [Qsnh/skillsgist](https://github.com/Qsnh/skillsgist) | 43 | 在 Cloudflare 自托管公私有版本化 Agent Skills 注册表，支持多客户端安装。 | MIT | 基础设施 | 仅索引 · 上游可访问 |
| [Jignesh-Ponamwar/skills-mcp](https://github.com/Jignesh-Ponamwar/skills-mcp) | 10 | 通过 MCP 以渐进加载方式提供可自托管、可搜索的 Agent Skills 注册表。 | Apache-2.0 | 基础设施 | 仅索引 · 上游可访问 |
| [jo-inc/safe-skill-search](https://github.com/jo-inc/safe-skill-search) | 8 | 利用 BM25 索引、质量分数与来源过滤在本地检索 Agent Skill 注册表。 | MIT | 基础设施 | 仅索引 · 上游可访问 |
| [smol-machines/smolvm](https://github.com/smol-machines/smolvm) | 6,759 | 面向 Agent 的可分支 microVM，提供安装、凭据、开发环境、GPU 与持久分支工作流技能。 复审：branch/checkpoint演示的RAM counter从/tmp改/dev/shm；dev-env说明/tmp是每次start清空而非直接断言tmpfs；pack补macOS storage seed性能参考。 | Apache-2.0 | 11 | 仅索引 · 上游可访问 |
| [activeing123/mcptoon](https://github.com/activeing123/mcptoon) | 285 | MCP 工具与 Agent Skill 的本地零依赖上下文优化、发现、治理和统一 CLI。 复审：1.4.1→1.4.3增加mode recommend和credit统一接口，区分direct/serve/cli/empty与终端能力 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [evgeniiPerov/quay](https://github.com/evgeniiPerov/quay) | 4 | 基于 Git 的注册表与 MCP 服务，用于跨客户端共享、安装、更新和审计 SKILL.md。 | MIT | 25 | 仅索引 · 上游可访问 |
| [yaacovcorcos/papiskill](https://github.com/yaacovcorcos/papiskill) | 2 | 基于 Git 的公开注册表与 CLI，用于搜索、安装、校验和发布可移植 SKILL.md 包。 | MIT | 5 | 仅索引 · 上游可访问 |
| [sentenz/skills](https://github.com/sentenz/skills) | 3 | sentenz/skills：当前复审口径为 26，具体公开分发范围见固定版本证据。 复审：新增C++/Go/Python三份Google style摘要：C++20/RAII/header、Go gofmt/错误/接口、Python types/docstrings/imports等并指references全文。它们位于sentenz第三方仓库，内部称official guide不使本仓成为Google官方发行；保留来源与各原文授权，未直接导入正式正文。 | Apache-2.0 (root); MIT (Google C++/Go/Python style-guide skills) | 26 | 仅索引 · 上游可访问 |
| [sigistry/marketplace](https://github.com/sigistry/marketplace) | 3 | 带开放安全检查、机器可读核验和同意式外部引用的插件/技能注册表。 | MIT (registry; nested/plugin licenses retained) | 36 | 仅索引 · 上游可访问 |
| [scalefocus/skilly](https://github.com/scalefocus/skilly) | 8 | Apache 许可的自托管组织级版本化、审阅式 SKILL.md 注册表。 | Apache-2.0 | 基础设施 | 仅索引 · 上游可访问 |
| [SkillsCatalog/registry](https://github.com/SkillsCatalog/registry) | 1 | 社区 Agent Skills 注册表，覆盖创建、安装、搜索、校验、发布和安全扫描。 | MIT | 7 | 仅索引 · 上游可访问 |
| [Kargatharaakash/website-design-systems-mcp](https://github.com/Kargatharaakash/website-design-systems-mcp) | 18 | 从网站提取设计系统并生成 AI-ready SKILL.md 的 MCP 产品。 | MIT | 基础设施 | 仅索引 · 上游可访问 |
| [pratikxpanda/agentskills-sdk](https://github.com/pratikxpanda/agentskills-sdk) | 24 | 通过 Python 提供器和 MCP 适配器发现、验证、读取与提供 Agent Skills。 | MIT | 基础设施 | 仅索引 · 上游可访问 |
| [olaservo/skilljack-evals](https://github.com/olaservo/skilljack-evals) | 8 | 使用无技能对照和确定性检查评估技能激活及任务结果。 | MIT | 基础设施 | 仅索引 · 上游可访问 |
| [puniserv/skillcask](https://github.com/puniserv/skillcask) | 0 | 通过 Composer/GitHub 源、锁文件与内容哈希管理可移植 Agent Skill 包及多客户端安装。 | MIT OR Apache-2.0 | 技能包管理器 | 仅索引 · 上游可访问 |
| [DunCanYounG-1/MICU-auto-embedded](https://github.com/DunCanYounG-1/MICU-auto-embedded) | 258 | 为嵌入式项目建立分阶段调查、规格注入、工具链脚本和可恢复状态的本地Agent工作流。 | PolyForm-Noncommercial-1.0.0; commercial use requires separate permission | 1 | 仅索引 · 上游可访问 |
| [skill-tools/skill-tools](https://github.com/skill-tools/skill-tools) | 9 | 使用CLI、库和CI工具验证、检查、评分、路由及生成 Agent Skills。 | Apache-2.0 | 基础设施 | 仅索引 · 上游可访问 |
| [kabirnarang39/skillci](https://github.com/kabirnarang39/skillci) | 8 | 跨模型矩阵检查和回归测试 Agent Skills，并保留可复现评估覆盖。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [scaccogatto/okf-skills](https://github.com/scaccogatto/okf-skills) | 424 | 从项目上下文和仓库历史生成、验证、可视化与重建 Open Knowledge Format 知识包。 | MIT AND Apache-2.0 | 4 | 仅索引 · 上游可访问 |
| [aerince/deepseek-harness-plugin-authoring](https://github.com/aerince/deepseek-harness-plugin-authoring) | 1 | 依据版本化官方约定创建、调试、打包、核验并准备分发 DeepSeek Harness 插件。 | MIT | 1 | 仅索引 · 上游可访问 |
| [arm-pz/prompts-to-skill](https://github.com/arm-pz/prompts-to-skill) | 0 | 通过意图访谈、重叠检查、起草、测试用例和调优门槛，将用户提示词集合转换为复用技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Hook12aaa/skill-cheat](https://github.com/Hook12aaa/skill-cheat) | 0 | 分阶段技能创作流程，覆盖范围设计、不可变约定、起草、独立审阅、插件搭建与压力测试。 | MIT AND Apache-2.0 | 6 | 仅索引 · 上游可访问 |
| [arm-pz/caffeinity-skills](https://github.com/arm-pz/caffeinity-skills) | 0 | 准入：Claude Code plugin marketplace and index for arm-pz skills. 已读取 README、许可证和代表 SKILL/清单，固定对象证据完整；仅建议索引元数据。 | MIT | 54 | 仅索引 · 上游可访问 |
| [Findskills/skillpi](https://github.com/Findskills/skillpi) | 0 | 准入：SkillPi discovery/vetting registry for Claude Code, Cursor and Codex. 已读取 README、许可证和代表 SKILL/清单，固定对象证据完整；仅建议索引元数据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [sananthanarayan/skilldrop](https://github.com/sananthanarayan/skilldrop) | 0 | 准入：Portable role-pack skills with review gates and cross-client installer support. 已读取 README、许可证和代表 SKILL/清单，固定对象证据完整；仅建议索引元数据。 | NOASSERTION | 121 | 仅索引 · 上游可访问 |
| [The-Utopia-Studio/skills](https://github.com/The-Utopia-Studio/skills) | 0 | 准入：Operator-grade Utopia Studio marketplace with curated GTM, product, investment and founder skills. 已读取 README、许可证和代表 SKILL/清单，固定对象证据完整；仅建议索引元数据。 | NOASSERTION | 764 | 仅索引 · 上游可访问 |
| [aideploytutor/skill-deploy-share](https://github.com/aideploytutor/skill-deploy-share) | 1 | 公开技能基础设施或工作流技能集合；已固定 README、代表 SKILL 和许可证 Blob/SHA-256。 | MIT | 13 | 仅索引 · 上游可访问 |
| [alivirgo/Major-AI-Skills](https://github.com/alivirgo/Major-AI-Skills) | 2 | 公开产品、插件或工作流 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 465 | 仅索引 · 上游可访问 |
| [antshkvr/skillward](https://github.com/antshkvr/skillward) | 1 | 公开技能基础设施或工作流技能集合；已固定 README、代表 SKILL 和许可证 Blob/SHA-256。 | MIT | 48 | 仅索引 · 上游可访问 |
| [Arcturus91/claude-flutter-skill](https://github.com/Arcturus91/claude-flutter-skill) | 1 | 公开技能基础设施或工作流技能集合；已固定 README、代表 SKILL 和许可证 Blob/SHA-256。 | MIT | 1 | 仅索引 · 上游可访问 |
| [artemasmith/skillsentinel](https://github.com/artemasmith/skillsentinel) | 2 | 公开技能基础设施或工作流技能集合；已固定 README、代表 SKILL 和许可证 Blob/SHA-256。 | MIT | 26 | 仅索引 · 上游可访问 |
| [BingZi-233/estival](https://github.com/BingZi-233/estival) | 6 | 公开产品、插件或工作流 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT License | 1 | 仅索引 · 上游可访问 |
| [CaseYwY/skills](https://github.com/CaseYwY/skills) | 2 | 公开产品、插件或工作流 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [contextosai/skills](https://github.com/contextosai/skills) | 1 | 公开技能基础设施或工作流技能集合；已固定 README、代表 SKILL 和许可证 Blob/SHA-256。 | MIT | 20 | 仅索引 · 上游可访问 |
| [craftbag/craftbag](https://github.com/craftbag/craftbag) | 2 | 公开科研/教育 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | NOASSERTION | 2 | 仅索引 · 上游可访问 |
| [cskwork/skill-curator](https://github.com/cskwork/skill-curator) | 1 | 公开科研/教育 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | NOASSERTION | 1 | 仅索引 · 上游可访问 |
| [dialling/skillhub](https://github.com/dialling/skillhub) | 3 | 公开产品、插件或工作流 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 2 | 仅索引 · 上游可访问 |
| [ducdg88/ducpt-skills](https://github.com/ducdg88/ducpt-skills) | 8 | 公开产品、插件或工作流 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 14 | 仅索引 · 上游可访问 |
| [eli-alvarado/us-watchlist-alerts](https://github.com/eli-alvarado/us-watchlist-alerts) | 2 | 公开科研/教育 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | NOASSERTION | 3 | 仅索引 · 上游可访问 |
| [enthrium/open-enthrium-ai-agent-runtime](https://github.com/enthrium/open-enthrium-ai-agent-runtime) | 2 | 公开科研/教育 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | NOASSERTION | 38 | 仅索引 · 上游可访问 |
| [GhostPawJS/grimoire](https://github.com/GhostPawJS/grimoire) | 1 | 公开技能基础设施或工作流技能集合；已固定 README、代表 SKILL 和许可证 Blob/SHA-256。 | MIT | 10 | 仅索引 · 上游可访问 |
| [GipityAI/skills](https://github.com/GipityAI/skills) | 3 | 公开产品、插件或工作流 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 12 | 仅索引 · 上游可访问 |
| [Ijam18/MAJI-Skills](https://github.com/Ijam18/MAJI-Skills) | 19 | 公开产品、插件或工作流 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | NOASSERTION | 16 | 仅索引 · 上游可访问 |
| [justhandledlabs/skills](https://github.com/justhandledlabs/skills) | 1 | 公开技能基础设施或工作流技能集合；已固定 README、代表 SKILL 和许可证 Blob/SHA-256。 | MIT | 26 | 仅索引 · 上游可访问 |
| [kesslernity/awesome-copilot-office-skills](https://github.com/kesslernity/awesome-copilot-office-skills) | 1 | 公开科研/教育 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | NOASSERTION | 24 | 仅索引 · 上游可访问 |
| [kryptophonik/SRE-Skills](https://github.com/kryptophonik/SRE-Skills) | 4 | 公开产品、插件或工作流 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 82 | 仅索引 · 上游可访问 |
| [letsloose501/sqs-skills](https://github.com/letsloose501/sqs-skills) | 4 | 公开科研/教育 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | NOASSERTION | 1 | 仅索引 · 上游可访问 |
| [longwave-ai-lab/anti-slop-ai-harness](https://github.com/longwave-ai-lab/anti-slop-ai-harness) | 1 | 公开技能基础设施或工作流技能集合；已固定 README、代表 SKILL 和许可证 Blob/SHA-256。 | MIT | 2 | 仅索引 · 上游可访问 |
| [mehulpatel23b-pixel/skill-doctor](https://github.com/mehulpatel23b-pixel/skill-doctor) | 1 | 公开技能基础设施或工作流技能集合；已固定 README、代表 SKILL 和许可证 Blob/SHA-256。 | MIT | 2 | 仅索引 · 上游可访问 |
| [midasmatterhorn/artcraft-skills](https://github.com/midasmatterhorn/artcraft-skills) | 40 | 公开产品、插件或工作流 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 13 | 仅索引 · 上游可访问 |
| [migmcc/agent-skill-quality-gate](https://github.com/migmcc/agent-skill-quality-gate) | 2 | 公开技能基础设施或工作流技能集合；已固定 README、代表 SKILL 和许可证 Blob/SHA-256。 | MIT | 4 | 仅索引 · 上游可访问 |
| [omrehbein/agent-skills](https://github.com/omrehbein/agent-skills) | 2 | 公开科研/教育 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | NOASSERTION | 2 | 仅索引 · 上游可访问 |
| [pchuri/agent-skills](https://github.com/pchuri/agent-skills) | 1 | 公开技能基础设施或工作流技能集合；已固定 README、代表 SKILL 和许可证 Blob/SHA-256。 | MIT | 5 | 仅索引 · 上游可访问 |
| [PIsberg/skill3](https://github.com/PIsberg/skill3) | 6 | 公开产品、插件或工作流 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [rafeblandford/skills](https://github.com/rafeblandford/skills) | 2 | 公开科研/教育 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | NOASSERTION | 10 | 仅索引 · 上游可访问 |
| [Raisecornfritter28/mvsd-ai-skills](https://github.com/Raisecornfritter28/mvsd-ai-skills) | 2 | 公开产品、插件或工作流 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [realdreamer/agent-skills](https://github.com/realdreamer/agent-skills) | 2 | 公开科研/教育 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | NOASSERTION | 1 | 仅索引 · 上游可访问 |
| [RudrenduPaul/skillguard](https://github.com/RudrenduPaul/skillguard) | 2 | 公开技能基础设施或工作流技能集合；已固定 README、代表 SKILL 和许可证 Blob/SHA-256。 | Apache-2.0 | 9 | 仅索引 · 上游可访问 |
| [Sagargupta16/skillcheck](https://github.com/Sagargupta16/skillcheck) | 5 | 公开技能基础设施或工作流技能集合；已固定 README、代表 SKILL 和许可证 Blob/SHA-256。 | MIT | 2 | 仅索引 · 上游可访问 |
| [Spoon94/skill-vault](https://github.com/Spoon94/skill-vault) | 5 | 公开产品、插件或工作流 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 63 | 仅索引 · 上游可访问 |
| [stanleys12/skilljail](https://github.com/stanleys12/skilljail) | 1 | 公开技能基础设施或工作流技能集合；已固定 README、代表 SKILL 和许可证 Blob/SHA-256。 | Apache-2.0 | 9 | 仅索引 · 上游可访问 |
| [theultimate-dev/skills](https://github.com/theultimate-dev/skills) | 2 | 公开科研/教育 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | NOASSERTION | 25 | 仅索引 · 上游可访问 |
| [TingdeLiu/Tyndall-Skills](https://github.com/TingdeLiu/Tyndall-Skills) | 5 | 公开产品、插件或工作流 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 54 | 仅索引 · 上游可访问 |
| [uygnoey/skills-from-claude-blog](https://github.com/uygnoey/skills-from-claude-blog) | 4 | 公开产品、插件或工作流 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 295 | 仅索引 · 上游可访问 |
| [vorlaxen-labs/agent-skills](https://github.com/vorlaxen-labs/agent-skills) | 6 | 公开产品、插件或工作流 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [wanderlima/agent-skills](https://github.com/wanderlima/agent-skills) | 1 | 公开科研/教育 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | NOASSERTION | 4 | 仅索引 · 上游可访问 |
| [wintermuted/playdate-skills](https://github.com/wintermuted/playdate-skills) | 2 | 公开科研/教育 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | NOASSERTION | 3 | 仅索引 · 上游可访问 |
| [Wolfe-Jam/faf-skills](https://github.com/Wolfe-Jam/faf-skills) | 4 | 公开产品、插件或工作流 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 7 | 仅索引 · 上游可访问 |
| [xu-jin-cs/dsh-skills](https://github.com/xu-jin-cs/dsh-skills) | 1 | 公开技能基础设施或工作流技能集合；已固定 README、代表 SKILL 和许可证 Blob/SHA-256。 | NOASSERTION | 74 | 仅索引 · 上游可访问 |
| [Synorb/skills](https://github.com/Synorb/skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 7 | 仅索引 · 上游可访问 |
| [tandiu-ai/agent-skills](https://github.com/tandiu-ai/agent-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 3 | 仅索引 · 上游可访问 |
| [Optale-no/console-skills](https://github.com/Optale-no/console-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 6 | 仅索引 · 上游可访问 |
| [lurnake/agent-socials-skill](https://github.com/lurnake/agent-socials-skill) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [agi-bar/agi-bar-skill](https://github.com/agi-bar/agi-bar-skill) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [XAIHT/Tlamatini-Spanish](https://github.com/XAIHT/Tlamatini-Spanish) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 43 | 仅索引 · 上游可访问 |
| [Merlin-Bedford/merlin-slides-mcp](https://github.com/Merlin-Bedford/merlin-slides-mcp) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [aqora-io/skills](https://github.com/aqora-io/skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Seolyticize/skills](https://github.com/Seolyticize/skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 18 | 仅索引 · 上游可访问 |
| [getbrevo/brevo-skills](https://github.com/getbrevo/brevo-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 7 | 仅索引 · 上游可访问 |
| [yaakov-koby-israeli/ai-agent-skills](https://github.com/yaakov-koby-israeli/ai-agent-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [milad-ahmd/skill-creator-pro](https://github.com/milad-ahmd/skill-creator-pro) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [brawblan/ai-workflow](https://github.com/brawblan/ai-workflow) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 4 | 仅索引 · 上游可访问 |
| [clay-run/clay-skill-creator](https://github.com/clay-run/clay-skill-creator) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 83 | 仅索引 · 上游可访问 |
| [iamthenop/infurnet-skills](https://github.com/iamthenop/infurnet-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 30 | 仅索引 · 上游可访问 |
| [PakhomLeo/plan-gate](https://github.com/PakhomLeo/plan-gate) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ammadeo/skills](https://github.com/ammadeo/skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 3 | 仅索引 · 上游可访问 |
| [Ruanzhou9/shared-agent-memory](https://github.com/Ruanzhou9/shared-agent-memory) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [LikaloLLC/docsie-skills](https://github.com/LikaloLLC/docsie-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 6 | 仅索引 · 上游可访问 |
| [Levango7/design-md-skill](https://github.com/Levango7/design-md-skill) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [julianosirtori/skills](https://github.com/julianosirtori/skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 8 | 仅索引 · 上游可访问 |
| [buidangminh23/spacing-skill](https://github.com/buidangminh23/spacing-skill) | 10 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [arnaud-zg/configs](https://github.com/arnaud-zg/configs) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 2 | 仅索引 · 上游可访问 |
| [Fizzl13/fizzl-skills](https://github.com/Fizzl13/fizzl-skills) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 3 | 仅索引 · 上游可访问 |
| [diagrammo/skills](https://github.com/diagrammo/skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 3 | 仅索引 · 上游可访问 |
| [Ces107/agent-forge](https://github.com/Ces107/agent-forge) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 14 | 仅索引 · 上游可访问 |
| [Valerii-Synenko/enko-skills](https://github.com/Valerii-Synenko/enko-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [watchfor-io/agent-toolkit](https://github.com/watchfor-io/agent-toolkit) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 3 | 仅索引 · 上游可访问 |
| [vdsmon/skills](https://github.com/vdsmon/skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 18 | 仅索引 · 上游可访问 |
| [injey/agent-skills](https://github.com/injey/agent-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 4 | 仅索引 · 上游可访问 |
| [Lessie-wang/agent-todo](https://github.com/Lessie-wang/agent-todo) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Arstanley/Prompt2Skill](https://github.com/Arstanley/Prompt2Skill) | 2 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | Apache-2.0 | 10 | 仅索引 · 上游可访问 |
| [m5rc238/glyph-skill](https://github.com/m5rc238/glyph-skill) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [chloe4ai/ai-trackers](https://github.com/chloe4ai/ai-trackers) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 3 | 仅索引 · 上游可访问 |
| [TraX22/HydraOps-Skills](https://github.com/TraX22/HydraOps-Skills) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | Apache-2.0 | 17 | 仅索引 · 上游可访问 |
| [linsir2/project-incarnation-skill](https://github.com/linsir2/project-incarnation-skill) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [maximusmaximus/poa-agent-kit](https://github.com/maximusmaximus/poa-agent-kit) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 5 | 仅索引 · 上游可访问 |
| [under71/skill-advisor](https://github.com/under71/skill-advisor) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [MWest2020/skill-forge](https://github.com/MWest2020/skill-forge) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 47 | 仅索引 · 上游可访问 |
| [niklauslu/crabcloud-skills](https://github.com/niklauslu/crabcloud-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 10 | 仅索引 · 上游可访问 |
| [Catalyst-Forge-LLC/detangler](https://github.com/Catalyst-Forge-LLC/detangler) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 9 | 仅索引 · 上游可访问 |
| [OfficialSpicrawl/docs2skill](https://github.com/OfficialSpicrawl/docs2skill) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [Jeinn-co/agent-skills](https://github.com/Jeinn-co/agent-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 2 | 仅索引 · 上游可访问 |
| [majiayu000/skill-checkup](https://github.com/majiayu000/skill-checkup) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [micsxnn/ponte-local](https://github.com/micsxnn/ponte-local) | 2 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [0xArx/livi-agent](https://github.com/0xArx/livi-agent) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 2 | 仅索引 · 上游可访问 |
| [sevenevesai/skills](https://github.com/sevenevesai/skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [rianczerwinski/tldr-skill](https://github.com/rianczerwinski/tldr-skill) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [lambdasec/skills](https://github.com/lambdasec/skills) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | Apache-2.0 | 4 | 仅索引 · 上游可访问 |
| [dprakash2101/dotnet-production-agent-skills](https://github.com/dprakash2101/dotnet-production-agent-skills) | 4 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 31 | 仅索引 · 上游可访问 |
| [smartgate-network/smartgate-workflows](https://github.com/smartgate-network/smartgate-workflows) | 3 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 9 | 仅索引 · 上游可访问 |
| [lk19851010/deep-dialectical-thinking](https://github.com/lk19851010/deep-dialectical-thinking) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [satoshoe-dev/niri-dms-skill](https://github.com/satoshoe-dev/niri-dms-skill) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [zcashlabs/zcash-skills](https://github.com/zcashlabs/zcash-skills) | 4 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 13 | 仅索引 · 上游可访问 |
| [ryunana/xbloom-studio-recipe-skill](https://github.com/ryunana/xbloom-studio-recipe-skill) | 5 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [liuchong110/soundcheck](https://github.com/liuchong110/soundcheck) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [cygnixlabs-cmd/cygnix-seo-skills](https://github.com/cygnixlabs-cmd/cygnix-seo-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 6 | 仅索引 · 上游可访问 |
| [MalikKhaledSaid/agent-skills](https://github.com/MalikKhaledSaid/agent-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 6 | 仅索引 · 上游可访问 |
| [H190K/agent-skills-hub](https://github.com/H190K/agent-skills-hub) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 44 | 仅索引 · 上游可访问 |
| [sichenai/sichen-skills](https://github.com/sichenai/sichen-skills) | 3 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 6 | 仅索引 · 上游可访问 |
| [DevArtsLab/agent-skills](https://github.com/DevArtsLab/agent-skills) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 25 | 仅索引 · 上游可访问 |
| [snow-The/dsh-skill-pack](https://github.com/snow-The/dsh-skill-pack) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 32 | 仅索引 · 上游可访问 |
| [siungolai/Siungo-Skills-Repository](https://github.com/siungolai/Siungo-Skills-Repository) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 9 | 仅索引 · 上游可访问 |
| [yimeng-YM/minecraft-build-design](https://github.com/yimeng-YM/minecraft-build-design) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [van90bg/agent-skills-collection](https://github.com/van90bg/agent-skills-collection) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 22 | 仅索引 · 上游可访问 |
| [ktaroabobon/agent-skills](https://github.com/ktaroabobon/agent-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 16 | 仅索引 · 上游可访问 |
| [OKHP3/skillz](https://github.com/OKHP3/skillz) | 3 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 427 | 仅索引 · 上游可访问 |
| [Lexonia-AI-APIFY/skills](https://github.com/Lexonia-AI-APIFY/skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | Apache-2.0 | 2 | 仅索引 · 上游可访问 |
| [salalaslam/skills](https://github.com/salalaslam/skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 13 | 仅索引 · 上游可访问 |
| [nwlnexus/agent-skills](https://github.com/nwlnexus/agent-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 2 | 仅索引 · 上游可访问 |
| [tomoshaw/key-account-dev-skills](https://github.com/tomoshaw/key-account-dev-skills) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 7 | 仅索引 · 上游可访问 |
| [Hefrock/agent-skills](https://github.com/Hefrock/agent-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 20 | 仅索引 · 上游可访问 |
| [Kinvecta/agent-skills](https://github.com/Kinvecta/agent-skills) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 3 | 仅索引 · 上游可访问 |
| [edshav/skills](https://github.com/edshav/skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 3 | 仅索引 · 上游可访问 |
| [AVANT-ICONIC/skills](https://github.com/AVANT-ICONIC/skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 11 | 仅索引 · 上游可访问 |
| [Ulk0r0/skillsentry](https://github.com/Ulk0r0/skillsentry) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 8 | 仅索引 · 上游可访问 |
| [AIAllTheThingz/Public-AI-AGENT-md-SKILLS.md-Collection](https://github.com/AIAllTheThingz/Public-AI-AGENT-md-SKILLS.md-Collection) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | Apache-2.0 | 7 | 仅索引 · 上游可访问 |
| [slbdotdev/codex-run-skill](https://github.com/slbdotdev/codex-run-skill) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [vraj-ai/skills](https://github.com/vraj-ai/skills) | 4 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 91 | 仅索引 · 上游可访问 |
| [shikanime-labs/skills](https://github.com/shikanime-labs/skills) | 2 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | Apache-2.0 | 49 | 仅索引 · 上游可访问 |
| [Silthus/agent-skills](https://github.com/Silthus/agent-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 24 | 仅索引 · 上游可访问 |
| [maxgfr/ultrasec](https://github.com/maxgfr/ultrasec) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [chensir-indie/app-dev-skills](https://github.com/chensir-indie/app-dev-skills) | 2 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 5 | 仅索引 · 上游可访问 |
| [ahmadrosid/nakama](https://github.com/ahmadrosid/nakama) | 556 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 29 | 仅索引 · 上游可访问 |
| [VikumKarunathilake/skills](https://github.com/VikumKarunathilake/skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [wenqiiizwq-creator/Autonomous-Schematic-Generation](https://github.com/wenqiiizwq-creator/Autonomous-Schematic-Generation) | 3 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [mgh3326/agent-skills](https://github.com/mgh3326/agent-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 13 | 仅索引 · 上游可访问 |
| [api-blitz/skills](https://github.com/api-blitz/skills) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 3 | 仅索引 · 上游可访问 |
| [score2021/z-mcp-domain-deploy](https://github.com/score2021/z-mcp-domain-deploy) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ducconit/figma-cli](https://github.com/ducconit/figma-cli) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [basmilius/skills](https://github.com/basmilius/skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 10 | 仅索引 · 上游可访问 |
| [Rajagopalhertzian/production-agent-skills](https://github.com/Rajagopalhertzian/production-agent-skills) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 7 | 仅索引 · 上游可访问 |
| [shaderera/shaderera](https://github.com/shaderera/shaderera) | 3 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 35 | 仅索引 · 上游可访问 |
| [grugh/skills](https://github.com/grugh/skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 15 | 仅索引 · 上游可访问 |
| [blbynum/agents-config](https://github.com/blbynum/agents-config) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [liaochzh/debug-loop-skill](https://github.com/liaochzh/debug-loop-skill) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [liaochzh/design-review-skill](https://github.com/liaochzh/design-review-skill) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 3 | 仅索引 · 上游可访问 |
| [liaochzh/code-error-fixer-skill](https://github.com/liaochzh/code-error-fixer-skill) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [liaochzh/progressive-find-skill](https://github.com/liaochzh/progressive-find-skill) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Tinpals/tinpals](https://github.com/Tinpals/tinpals) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [echelonxaisolutions-alt/ai-search-skills](https://github.com/echelonxaisolutions-alt/ai-search-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 15 | 仅索引 · 上游可访问 |
| [aunysillyme-dev/aunx-skills](https://github.com/aunysillyme-dev/aunx-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 10 | 仅索引 · 上游可访问 |
| [coolxeo/grok-bot-skills](https://github.com/coolxeo/grok-bot-skills) | 7 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 20 | 仅索引 · 上游可访问 |
| [MiddleSugar7000/premium-saas-web-skill](https://github.com/MiddleSugar7000/premium-saas-web-skill) | 2 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [factline-dev/factline-skills](https://github.com/factline-dev/factline-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 4 | 仅索引 · 上游可访问 |
| [GuangYu-yu/dsh-review-pack](https://github.com/GuangYu-yu/dsh-review-pack) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [javonmcgilberry/skills](https://github.com/javonmcgilberry/skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 11 | 仅索引 · 上游可访问 |
| [VeriBai/veribai-skills](https://github.com/VeriBai/veribai-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | Apache-2.0 | 2 | 仅索引 · 上游可访问 |
| [plazmi-gg/plazmi-skill](https://github.com/plazmi-gg/plazmi-skill) | 2 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [HaaaappyDay/midjourney-prompt-engineering](https://github.com/HaaaappyDay/midjourney-prompt-engineering) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ugudlado/agent-skills](https://github.com/ugudlado/agent-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 14 | 仅索引 · 上游可访问 |
| [AssassinFlash/de-linker-playbook](https://github.com/AssassinFlash/de-linker-playbook) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 81 | 仅索引 · 上游可访问 |
| [mats16/ship](https://github.com/mats16/ship) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 4 | 仅索引 · 上游可访问 |
| [xuechenwang-cienet/agent-skills](https://github.com/xuechenwang-cienet/agent-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 3 | 仅索引 · 上游可访问 |
| [EvergardenRoxy/SuperFactoryManager_LLM_skill](https://github.com/EvergardenRoxy/SuperFactoryManager_LLM_skill) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [DU8866-nice/shopify-launch-check-skill](https://github.com/DU8866-nice/shopify-launch-check-skill) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [slotvfx/slotvfx-skills](https://github.com/slotvfx/slotvfx-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 20 | 仅索引 · 上游可访问 |
| [luongviettienns/AKit](https://github.com/luongviettienns/AKit) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 30 | 仅索引 · 上游可访问 |
| [my-chiefmind/ai-maestro](https://github.com/my-chiefmind/ai-maestro) | 6 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 23 | 仅索引 · 上游可访问 |
| [Nathan3303/nao-skills](https://github.com/Nathan3303/nao-skills) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 2 | 仅索引 · 上游可访问 |
| [methastrategy/universal-agent-skills](https://github.com/methastrategy/universal-agent-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 23 | 仅索引 · 上游可访问 |
| [markleetw/endorse-skill](https://github.com/markleetw/endorse-skill) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [CIGIBWARIN/ingot](https://github.com/CIGIBWARIN/ingot) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 16 | 仅索引 · 上游可访问 |
| [hu-chenyu/log-ai-compressor](https://github.com/hu-chenyu/log-ai-compressor) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [kriscard/Skills](https://github.com/kriscard/Skills) | 15 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 51 | 仅索引 · 上游可访问 |
| [0alpha0iota/agentSkills](https://github.com/0alpha0iota/agentSkills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [nimajafari/lighthouse-skill](https://github.com/nimajafari/lighthouse-skill) | 4 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [EtanHey/golems](https://github.com/EtanHey/golems) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | Apache-2.0 | 70 | 仅索引 · 上游可访问 |
| [borkweb/skills](https://github.com/borkweb/skills) | 8 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 30 | 仅索引 · 上游可访问 |
| [Borstwerk/KI-Regeln](https://github.com/Borstwerk/KI-Regeln) | 2 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 157 | 仅索引 · 上游可访问 |
| [JeongJaeSoon/agent-skills](https://github.com/JeongJaeSoon/agent-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 41 | 仅索引 · 上游可访问 |
| [gychen-NJU/game-daily](https://github.com/gychen-NJU/game-daily) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 3 | 仅索引 · 上游可访问 |
| [fenrirxdev/euno-skills](https://github.com/fenrirxdev/euno-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [helixho/helix-skills-box](https://github.com/helixho/helix-skills-box) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 6 | 仅索引 · 上游可访问 |
| [555cider/agent-skills](https://github.com/555cider/agent-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 8 | 仅索引 · 上游可访问 |
| [ribato22/vibecheck](https://github.com/ribato22/vibecheck) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 3 | 仅索引 · 上游可访问 |
| [paulnsorensen/skillz-that-grillz](https://github.com/paulnsorensen/skillz-that-grillz) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 11 | 仅索引 · 上游可访问 |
| [joinotto/opensource](https://github.com/joinotto/opensource) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [acfatah/skills](https://github.com/acfatah/skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 9 | 仅索引 · 上游可访问 |
| [hot-dev/hot-skills](https://github.com/hot-dev/hot-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | Apache-2.0 | 2 | 仅索引 · 上游可访问 |
| [open-circle/agent-skills](https://github.com/open-circle/agent-skills) | 16 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 2 | 仅索引 · 上游可访问 |
| [idaibin/skills](https://github.com/idaibin/skills) | 6 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | Apache-2.0 | 20 | 仅索引 · 上游可访问 |
| [cognizhi/fyniq](https://github.com/cognizhi/fyniq) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 35 | 仅索引 · 上游可访问 |
| [ELForestBali/editroast-open-skills](https://github.com/ELForestBali/editroast-open-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 4 | 仅索引 · 上游可访问 |
| [pjmuller/skills](https://github.com/pjmuller/skills) | 2 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 38 | 仅索引 · 上游可访问 |
| [buiandu/software-development-skill](https://github.com/buiandu/software-development-skill) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 17 | 仅索引 · 上游可访问 |
| [akunzai/agent-skills](https://github.com/akunzai/agent-skills) | 5 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 17 | 仅索引 · 上游可访问 |
| [Ddrubok/kill-game-slop](https://github.com/Ddrubok/kill-game-slop) | 2 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 2 | 仅索引 · 上游可访问 |
| [marcusrbrown/dev-like](https://github.com/marcusrbrown/dev-like) | 2 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 6 | 仅索引 · 上游可访问 |
| [lovstudio/skill-creator-skill](https://github.com/lovstudio/skill-creator-skill) | 2 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [xingtu1996/xingtu-skills](https://github.com/xingtu1996/xingtu-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 136 | 仅索引 · 上游可访问 |
| [doyoudoyou/advance-steel-delivery-skills](https://github.com/doyoudoyou/advance-steel-delivery-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 7 | 仅索引 · 上游可访问 |
| [sheepk95/The-Cartographer](https://github.com/sheepk95/The-Cartographer) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | Apache-2.0 | 194 | 仅索引 · 上游可访问 |
| [natthasitwp/cedt-essentials](https://github.com/natthasitwp/cedt-essentials) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 3 | 仅索引 · 上游可访问 |
| [P3NN4L/Tribot](https://github.com/P3NN4L/Tribot) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 4 | 仅索引 · 上游可访问 |
| [hzqedison/dingtalk-message-decrypt](https://github.com/hzqedison/dingtalk-message-decrypt) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 2 | 仅索引 · 上游可访问 |
| [agentkitco/agentkit-dev-skills](https://github.com/agentkitco/agentkit-dev-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 13 | 仅索引 · 上游可访问 |
| [KinwiseNZ-DevOps/flutter-optimiser](https://github.com/KinwiseNZ-DevOps/flutter-optimiser) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 9 | 仅索引 · 上游可访问 |
| [sancovp/chaincompiler](https://github.com/sancovp/chaincompiler) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 112 | 仅索引 · 上游可访问 |
| [zedxter/skills](https://github.com/zedxter/skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 2 | 仅索引 · 上游可访问 |
| [Wolfe-Jam/skills-ladder](https://github.com/Wolfe-Jam/skills-ladder) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 20 | 仅索引 · 上游可访问 |
| [build-with-ai-hq/agent-skills-for-teams](https://github.com/build-with-ai-hq/agent-skills-for-teams) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [geneontology/go-skills](https://github.com/geneontology/go-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | BSD-3-Clause | 11 | 仅索引 · 上游可访问 |
| [previtlab/suno-lyrics-skill](https://github.com/previtlab/suno-lyrics-skill) | 5 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | CC-BY-4.0 | 1 | 仅索引 · 上游可访问 |
| [WuDao0123/taste-skill](https://github.com/WuDao0123/taste-skill) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 31 | 仅索引 · 上游可访问 |
| [EmadMokhtar/skill-evaluator](https://github.com/EmadMokhtar/skill-evaluator) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Gloria3513/ai-automation-skills](https://github.com/Gloria3513/ai-automation-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 6 | 仅索引 · 上游可访问 |
| [TonbokiriRaikiriMuramasa-Taikoubou/Actor-si](https://github.com/TonbokiriRaikiriMuramasa-Taikoubou/Actor-si) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 10 | 仅索引 · 上游可访问 |
| [Lihaila/kitegeo-skill](https://github.com/Lihaila/kitegeo-skill) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 2 | 仅索引 · 上游可访问 |
| [rpraharaj/ai-engineer](https://github.com/rpraharaj/ai-engineer) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 33 | 仅索引 · 上游可访问 |
| [axjing/stockaskill](https://github.com/axjing/stockaskill) | 2 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [aaaronmiller/frontend-design-masterclass](https://github.com/aaaronmiller/frontend-design-masterclass) | 5 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [5dive-ai/skills](https://github.com/5dive-ai/skills) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 16 | 仅索引 · 上游可访问 |
| [woodrowpearson/doc-superpowers](https://github.com/woodrowpearson/doc-superpowers) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [denyakortunov/family-travel-editor](https://github.com/denyakortunov/family-travel-editor) | 6 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [yutna/object-oriented-design-skills](https://github.com/yutna/object-oriented-design-skills) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 32 | 仅索引 · 上游可访问 |
| [brysonjl/bloff-skills](https://github.com/brysonjl/bloff-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [L4ncelotz/tech-me-skill](https://github.com/L4ncelotz/tech-me-skill) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [lootr5858/scanline](https://github.com/lootr5858/scanline) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Omar-Tnzxo/ice-motion-director](https://github.com/Omar-Tnzxo/ice-motion-director) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | Apache-2.0 | 30 | 仅索引 · 上游可访问 |
| [crbdev/behindsight](https://github.com/crbdev/behindsight) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [chenweil/skillcaddy](https://github.com/chenweil/skillcaddy) | 30 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 4 | 仅索引 · 上游可访问 |
| [dustinkeeton/wafflestack](https://github.com/dustinkeeton/wafflestack) | 2 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | Apache-2.0 | 74 | 仅索引 · 上游可访问 |
| [Birfy/agentdescent](https://github.com/Birfy/agentdescent) | 201 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 7 | 仅索引 · 上游可访问 |
| [imsovikde/souvik-skills](https://github.com/imsovikde/souvik-skills) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 16 | 仅索引 · 上游可访问 |
| [jwh3times/skills](https://github.com/jwh3times/skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 15 | 仅索引 · 上游可访问 |
| [linyqh/app-store-ai-screenshots](https://github.com/linyqh/app-store-ai-screenshots) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [VectorPeak/vectorpeak-agent-skills](https://github.com/VectorPeak/vectorpeak-agent-skills) | 2 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | Apache-2.0 | 16 | 仅索引 · 上游可访问 |
| [chadixearth/graphyloop](https://github.com/chadixearth/graphyloop) | 3 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 74 | 仅索引 · 上游可访问 |
| [anvilarth/end-to-end-performance-skill](https://github.com/anvilarth/end-to-end-performance-skill) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [SamBUFF/chaoxing-labor-course](https://github.com/SamBUFF/chaoxing-labor-course) | 2 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [MohGanji/mindmapio-mcp](https://github.com/MohGanji/mindmapio-mcp) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 2 | 仅索引 · 上游可访问 |
| [BigValue-Agent/data-marketplace-agent-skills](https://github.com/BigValue-Agent/data-marketplace-agent-skills) | 4 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 6 | 仅索引 · 上游可访问 |
| [SoulBoardFun/soulboard](https://github.com/SoulBoardFun/soulboard) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [hugo-hsi-dev/ostack](https://github.com/hugo-hsi-dev/ostack) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 59 | 仅索引 · 上游可访问 |
| [AidarKhusainov/agent-skills-manager](https://github.com/AidarKhusainov/agent-skills-manager) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [konekoya/dotfiles](https://github.com/konekoya/dotfiles) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 15 | 仅索引 · 上游可访问 |
| [Phonic-Co/skills](https://github.com/Phonic-Co/skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 9 | 仅索引 · 上游可访问 |
| [Lanqiao-Luca/ai-video-marker](https://github.com/Lanqiao-Luca/ai-video-marker) | 50 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 10 | 仅索引 · 上游可访问 |
| [MarkTripoli/skills](https://github.com/MarkTripoli/skills) | 2 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 70 | 仅索引 · 上游可访问 |
| [SpartanLabsXyz/simmer-sdk](https://github.com/SpartanLabsXyz/simmer-sdk) | 52 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 36 | 仅索引 · 上游可访问 |
| [uzairansaruzi/ustack](https://github.com/uzairansaruzi/ustack) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [zeebyx/operator-skills](https://github.com/zeebyx/operator-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 12 | 仅索引 · 上游可访问 |
| [zrosenbauer/skills](https://github.com/zrosenbauer/skills) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 17 | 仅索引 · 上游可访问 |
| [Franky100-pig/agent-skills-lab](https://github.com/Franky100-pig/agent-skills-lab) | 5 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 12 | 仅索引 · 上游可访问 |
| [hhdhh/laomian-mantou-skill](https://github.com/hhdhh/laomian-mantou-skill) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [undercutsh/firstpass](https://github.com/undercutsh/firstpass) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [chanelle/agent-skills](https://github.com/chanelle/agent-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 4 | 仅索引 · 上游可访问 |
| [hoerlerchristopher/upskill-ai-skills](https://github.com/hoerlerchristopher/upskill-ai-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 50 | 仅索引 · 上游可访问 |
| [fralapo/awesome-agent-skills](https://github.com/fralapo/awesome-agent-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 14 | 仅索引 · 上游可访问 |
| [kajisho5/stepcap](https://github.com/kajisho5/stepcap) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 2 | 仅索引 · 上游可访问 |
| [juzorei/skilldoctor](https://github.com/juzorei/skilldoctor) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [dennisyu/local-service-spotlight-skills](https://github.com/dennisyu/local-service-spotlight-skills) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 38 | 仅索引 · 上游可访问 |
| [thomiOmi/agent-skills](https://github.com/thomiOmi/agent-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 35 | 仅索引 · 上游可访问 |
| [OrinocoStudios/scrum-table-clear](https://github.com/OrinocoStudios/scrum-table-clear) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [spboyer/sensei](https://github.com/spboyer/sensei) | 60 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 4 | 仅索引 · 上游可访问 |
| [fpavia111-creator/hephaestus](https://github.com/fpavia111-creator/hephaestus) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [codekyha/simple-skills](https://github.com/codekyha/simple-skills) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 4 | 仅索引 · 上游可访问 |
| [StartupBros-com/skill-tuner](https://github.com/StartupBros-com/skill-tuner) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 125 | 仅索引 · 上游可访问 |
| [evrentan/skill-generator](https://github.com/evrentan/skill-generator) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [webtyp/devskills](https://github.com/webtyp/devskills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 33 | 仅索引 · 上游可访问 |
| [artemrudenko/skill-governance-toolkit](https://github.com/artemrudenko/skill-governance-toolkit) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 6 | 仅索引 · 上游可访问 |
| [aaitor/skill-publish-to-linkedin](https://github.com/aaitor/skill-publish-to-linkedin) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [damsleth/SKILLS](https://github.com/damsleth/SKILLS) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 19 | 仅索引 · 上游可访问 |
| [Amazing-soil/santu61ai-amazing-skill](https://github.com/Amazing-soil/santu61ai-amazing-skill) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [strongly-ai/strongly-ai-skill](https://github.com/strongly-ai/strongly-ai-skill) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [crankyjediii/apple-ui-skills](https://github.com/crankyjediii/apple-ui-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 12 | 仅索引 · 上游可访问 |
| [vulinh1704/mantis](https://github.com/vulinh1704/mantis) | 2 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 3 | 仅索引 · 上游可访问 |
| [HorusSoftwareUY/agent-skills](https://github.com/HorusSoftwareUY/agent-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [jinjin20220405/guitar-playalong-simulator](https://github.com/jinjin20220405/guitar-playalong-simulator) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [clawxiaobai/career-application-kit](https://github.com/clawxiaobai/career-application-kit) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [anandkaranubc/git-into-gsoc](https://github.com/anandkaranubc/git-into-gsoc) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [aldo01/scar-tissue](https://github.com/aldo01/scar-tissue) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [kinglez/mkl-solid-code-development](https://github.com/kinglez/mkl-solid-code-development) | 2 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [noahwhite/agent-skills](https://github.com/noahwhite/agent-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | Apache-2.0 | 18 | 仅索引 · 上游可访问 |
| [KakkoiDev/icm-runtime](https://github.com/KakkoiDev/icm-runtime) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 8 | 仅索引 · 上游可访问 |
| [Rodert/silicogrove-image-skill](https://github.com/Rodert/silicogrove-image-skill) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [awesome-proof-of-effect/proof-of-effect](https://github.com/awesome-proof-of-effect/proof-of-effect) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [tatara-app/tatara-skills](https://github.com/tatara-app/tatara-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 8 | 仅索引 · 上游可访问 |
| [ji-hun-git/ethical-research](https://github.com/ji-hun-git/ethical-research) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 13 | 仅索引 · 上游可访问 |
| [trevhud/rote](https://github.com/trevhud/rote) | 8 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | Apache-2.0 | 5 | 仅索引 · 上游可访问 |
| [lxsmnsyc/agent-skills](https://github.com/lxsmnsyc/agent-skills) | 3 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 10 | 仅索引 · 上游可访问 |
| [chunyangqiao/joe-skills](https://github.com/chunyangqiao/joe-skills) | 4 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 2 | 仅索引 · 上游可访问 |
| [octopode/skillz](https://github.com/octopode/skillz) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 2 | 仅索引 · 上游可访问 |
| [belivetech/aihub-skills](https://github.com/belivetech/aihub-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ql-link/drawoffer-skills](https://github.com/ql-link/drawoffer-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 11 | 仅索引 · 上游可访问 |
| [SolutionsAsService/dada-lite](https://github.com/SolutionsAsService/dada-lite) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [tubeagentkit/youtube-transcript-skills](https://github.com/tubeagentkit/youtube-transcript-skills) | 80 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [arcatva/groundwork](https://github.com/arcatva/groundwork) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [weikion/wechat-article-beautify](https://github.com/weikion/wechat-article-beautify) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [lenixeduardo/Image-to-code](https://github.com/lenixeduardo/Image-to-code) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [EnsoDynamics/enso-method](https://github.com/EnsoDynamics/enso-method) | 5 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 26 | 仅索引 · 上游可访问 |
| [dqcuong93/agent-skills](https://github.com/dqcuong93/agent-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 4 | 仅索引 · 上游可访问 |
| [ayase0307/ai-comic-drama](https://github.com/ayase0307/ai-comic-drama) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 7 | 仅索引 · 上游可访问 |
| [bellisji233/live2d-halfbody-skill](https://github.com/bellisji233/live2d-halfbody-skill) | 26 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [liyupi/memecub](https://github.com/liyupi/memecub) | 24 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [brilliantrough/agent-skills](https://github.com/brilliantrough/agent-skills) | 10 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 33 | 仅索引 · 上游可访问 |
| [bk-han-dev/free-ai-bot-skills](https://github.com/bk-han-dev/free-ai-bot-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 19 | 仅索引 · 上游可访问 |
| [Superchileno/cybersecurity-skills](https://github.com/Superchileno/cybersecurity-skills) | 7 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 217 | 仅索引 · 上游可访问 |
| [stevenzhao07/medxpert-reg-path-skill](https://github.com/stevenzhao07/medxpert-reg-path-skill) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [stevenzhao07/medxpert-pre-submission-check-skill](https://github.com/stevenzhao07/medxpert-pre-submission-check-skill) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [stevenzhao07/medxpert-master-skill](https://github.com/stevenzhao07/medxpert-master-skill) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [stevenzhao07/medxpert-labeling-ifu-skill](https://github.com/stevenzhao07/medxpert-labeling-ifu-skill) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [stevenzhao07/medxpert-deficiency-reply-skill](https://github.com/stevenzhao07/medxpert-deficiency-reply-skill) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [stevenzhao07/medxpert-clinical-eval-skill](https://github.com/stevenzhao07/medxpert-clinical-eval-skill) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [stevenzhao07/medxpert-ai-samd-reg-skill](https://github.com/stevenzhao07/medxpert-ai-samd-reg-skill) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [BVLCQ/second-brain-framework](https://github.com/BVLCQ/second-brain-framework) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 28 | 仅索引 · 上游可访问 |
| [Neux-AI-Lab/noxen-skills](https://github.com/Neux-AI-Lab/noxen-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 20 | 仅索引 · 上游可访问 |
| [memobrain/draw-diagrams](https://github.com/memobrain/draw-diagrams) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [stevenzhao07/medxpert-risk-management-skill](https://github.com/stevenzhao07/medxpert-risk-management-skill) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [stevenzhao07/medxpert-postmarket-surveillance-skill](https://github.com/stevenzhao07/medxpert-postmarket-surveillance-skill) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [stevenzhao07/medxpert-oem-cmo-skill](https://github.com/stevenzhao07/medxpert-oem-cmo-skill) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [stevenzhao07/medxpert-hospital-bid-skill](https://github.com/stevenzhao07/medxpert-hospital-bid-skill) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Dan16ssd/browse-top-repo](https://github.com/Dan16ssd/browse-top-repo) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [lauyeehow1986-hub/Personal_skills](https://github.com/lauyeehow1986-hub/Personal_skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 3 | 仅索引 · 上游可访问 |
| [toddkasper/expert-skills](https://github.com/toddkasper/expert-skills) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 22 | 仅索引 · 上游可访问 |
| [nirholas/x402-skill-md](https://github.com/nirholas/x402-skill-md) | 8 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [Neilsmahajan/agent-artifacts](https://github.com/Neilsmahajan/agent-artifacts) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 2 | 仅索引 · 上游可访问 |
| [iDiagoValeta/deepseek-goal](https://github.com/iDiagoValeta/deepseek-goal) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [iDiagoValeta/hexagonal-architecture](https://github.com/iDiagoValeta/hexagonal-architecture) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [iDiagoValeta/github-practices](https://github.com/iDiagoValeta/github-practices) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ethanplusai/astro-conversion-kit](https://github.com/ethanplusai/astro-conversion-kit) | 110 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 8 | 仅索引 · 上游可访问 |
| [icaruswings/skills](https://github.com/icaruswings/skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 5 | 仅索引 · 上游可访问 |
| [FAHTHIZ/oasis](https://github.com/FAHTHIZ/oasis) | 5 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | Apache-2.0 | 29 | 仅索引 · 上游可访问 |
| [fahrizkyputra/pi-sessions-skill](https://github.com/fahrizkyputra/pi-sessions-skill) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [marctheshark3/skills](https://github.com/marctheshark3/skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 2 | 仅索引 · 上游可访问 |
| [keyingshuzhi/keying-agent-skills](https://github.com/keyingshuzhi/keying-agent-skills) | 2 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 11 | 仅索引 · 上游可访问 |
| [silkyland/shared-agent-board](https://github.com/silkyland/shared-agent-board) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [raghuramsirigiri/raghuram-skills](https://github.com/raghuramsirigiri/raghuram-skills) | 3 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 10 | 仅索引 · 上游可访问 |
| [linhvu0711/skills](https://github.com/linhvu0711/skills) | 2 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 38 | 仅索引 · 上游可访问 |
| [dezhengz338-source/skill-radar](https://github.com/dezhengz338-source/skill-radar) | 2 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ConsulTent/ai-skills](https://github.com/ConsulTent/ai-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [mephistopheles4/grimoire](https://github.com/mephistopheles4/grimoire) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 4 | 仅索引 · 上游可访问 |
| [JackieRooot/ooxml-typo-skills](https://github.com/JackieRooot/ooxml-typo-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 2 | 仅索引 · 上游可访问 |
| [nannanpa/agent-skills](https://github.com/nannanpa/agent-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 11 | 仅索引 · 上游可访问 |
| [fernandoleitepagani/StudySkills](https://github.com/fernandoleitepagani/StudySkills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 8 | 仅索引 · 上游可访问 |
| [photoreason/skills](https://github.com/photoreason/skills) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 2 | 仅索引 · 上游可访问 |
| [TCL-DA/otl-manual-builder](https://github.com/TCL-DA/otl-manual-builder) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 2 | 仅索引 · 上游可访问 |
| [mrzli/skills](https://github.com/mrzli/skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 37 | 仅索引 · 上游可访问 |
| [tewarishishir/dataforge](https://github.com/tewarishishir/dataforge) | 3 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 5 | 仅索引 · 上游可访问 |
| [mtch3n/mskills](https://github.com/mtch3n/mskills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 6 | 仅索引 · 上游可访问 |
| [ApiVault-tech/apivault-skill](https://github.com/ApiVault-tech/apivault-skill) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [useapi/muse-api](https://github.com/useapi/muse-api) | 1 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [langri-sha/skills](https://github.com/langri-sha/skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 23 | 仅索引 · 上游可访问 |
| [webreactiva/yesyak](https://github.com/webreactiva/yesyak) | 2 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 32 | 仅索引 · 上游可访问 |
| [themakunga/obsidian-journal](https://github.com/themakunga/obsidian-journal) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Zita-Go/Skills-Atlas](https://github.com/Zita-Go/Skills-Atlas) | 7 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Hacybeyker/agent-skills](https://github.com/Hacybeyker/agent-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 7 | 仅索引 · 上游可访问 |
| [logikastartup/id-skills](https://github.com/logikastartup/id-skills) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 7 | 仅索引 · 上游可访问 |
| [Alice39s/agent-stash](https://github.com/Alice39s/agent-stash) | 14 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | Apache-2.0 | 5 | 仅索引 · 上游可访问 |
| [BeyondWillJ/ask-when-uncertain](https://github.com/BeyondWillJ/ask-when-uncertain) | 0 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [micaelgomestavares/aeo-geo-bestpractices](https://github.com/micaelgomestavares/aeo-geo-bestpractices) | 4 | 公开 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [agent-stacks/agent-pkgs](https://github.com/agent-stacks/agent-pkgs) | 6 | 以 Nix/Flox 打包 Agent 插件、技能、MCP 配置和完整工具栈的可复现分发基础设施。 | MIT | 基础设施 | 仅索引 · 上游可访问 |
| [akiiwa-games/AgentCompass](https://github.com/akiiwa-games/AgentCompass) | 2 | AgentCompass 技能依据配置的模型能力、权限和观察到的订阅配额路由委派任务。 | MIT | 4 | 仅索引 · 上游可访问 |
| [Ancienttwo/repo-harness](https://github.com/Ancienttwo/repo-harness) | 435 | 仓库本地 Claude/Codex harness，提供共享任务上下文及规划、架构、验证、评审和交付技能。 | MIT | 多 | 仅索引 · 上游可访问 |
| [aunysillyme/lean-computer-use](https://github.com/aunysillyme/lean-computer-use) | 1 | Mac 电脑操作技能，协调有边界的后台应用操作、过滤观察和可验证清理。 | MIT | 1 | 仅索引 · 上游可访问 |
| [bitrouter/bitrouter](https://github.com/bitrouter/bitrouter) | 236 | BitRouter 产品技能，覆盖本地 LLM 网关配置、供应商路由、MCP 与技能接入、费用证据及路由评估。 | Apache-2.0 | 3 | 仅索引 · 上游可访问 |
| [blueprint-conformance/bce](https://github.com/blueprint-conformance/bce) | 2 | 架构符合性引擎技能，诊断约束门禁违规并调整技能，保留人类维护的策略边界。 | Apache-2.0 | 2 | 仅索引 · 上游可访问 |
| [cavi-ai/bobby-browser](https://github.com/cavi-ai/bobby-browser) | 5 | Bobby Browser MCP 技能，覆盖权限限定的浏览器会话、意图交互、结果证据核验与恢复。 | MIT | 1 | 仅索引 · 上游可访问 |
| [cerredz/vidbyte-cli](https://github.com/cerredz/vidbyte-cli) | 0 | Vidbyte 技能通过 CLI 指导托管研究、本地编码团队和排序后的后续行动，部分流程依赖付费服务。 | MIT | 25 | 仅索引 · 上游可访问 |
| [CherryHQ/cherry-studio](https://github.com/CherryHQ/cherry-studio) | 53,144 | Cherry Studio 在可扩展 AI 工作区中随包分发运行时技能和编码 CLI 适配技能。 | AGPL-3.0 AND Apache-2.0 | 27 | 仅索引 · 上游可访问 |
| [chinkan/RustFox](https://github.com/chinkan/RustFox) | 11 | RustFox 智能体运行时随包提供编码、记忆、研究、运维和创建新能力的公开技能。 | MIT | 14 | 仅索引 · 上游可访问 |
| [cjy5507/zerocode](https://github.com/cjy5507/zerocode) | 0 | ZeroCode 原生多智能体控制台，随包提供制品、设备、可视化、编排和第二大脑技能。 | MIT | 9 | 仅索引 · 上游可访问 |
| [codeabraham16/musubi](https://github.com/codeabraham16/musubi) | 0 | Musubi 本地优先 MCP 记忆与技能发现基础设施，附可移植的代码结构及流程审计技能。 | MIT AND Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [Cotal-AI/Cotal](https://github.com/Cotal-AI/Cotal) | 373 | 跨编码助手的智能体协作网格，分发公开的安装与团队拓扑技能。 | Apache-2.0 | 3 | 仅索引 · 上游可访问 |
| [DarkWorldCoder/arguseye](https://github.com/DarkWorldCoder/arguseye) | 7 | Arguseye 分发一条技能，无需启动应用即可从源码预览组件、截图并输出结构化界面证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [dcc-mcp/dcc-mcp-core](https://github.com/dcc-mcp/dcc-mcp-core) | 73 | DCC-MCP 控制平面分发跨创作软件技能、发现契约和可复用建模配方。 | MIT AND MIT-0 | 12 | 仅索引 · 上游可访问 |
| [debugmcp/mcp-debugger](https://github.com/debugmcp/mcp-debugger) | 184 | MCP 调试器技能，覆盖假设驱动的断点、运行状态检查、失败测试诊断、远程附加与多语言调试。 | MIT | 1 | 仅索引 · 上游可访问 |
| [derio-net/super-fr](https://github.com/derio-net/super-fr) | 2 | super-fr 插件套件结合规划、隔离执行、审核和运行器派发，并提供跨客户端适配。 | MIT | 15 | 仅索引 · 上游可访问 |
| [dpalfery/kyber-weave](https://github.com/dpalfery/kyber-weave) | 23 | Kyber-Weave 分发可移植工程团队技能、受管理项目知识和证据驱动交付门禁。 | MIT | 28 | 仅索引 · 上游可访问 |
| [dperhar/orcestrationmaxxing](https://github.com/dperhar/orcestrationmaxxing) | 0 | Orca/OMP 协调技能及生命周期工具，覆盖派工、验证、评审、恢复和工作树交付。 | MIT | 1 | 仅索引 · 上游可访问 |
| [drjzlyan/dhi](https://github.com/drjzlyan/dhi) | 0 | DHI 终端工作区，支持固定提交安装技能、按智能体分配，并附评审、文档、事故和测试技能。 | MIT | 4 | 仅索引 · 上游可访问 |
| [edotau/claude-code](https://github.com/edotau/claude-code) | 0 | 精简 Claude Code harness，提供评估、问题求解、反思、简化、子智能体、工作树和网页搜索技能。 | MIT | 7 | 仅索引 · 上游可访问 |
| [EvannZhongg/Nosis](https://github.com/EvannZhongg/Nosis) | 117 | Nosis 运行时随包提供技能创建与插件创建流程，涵盖脚手架和清单验证。 | MIT | 2 | 仅索引 · 上游可访问 |
| [EvanZhang008/open-walnut](https://github.com/EvanZhang008/open-walnut) | 49 | Open Walnut 智能体工作区，提供独立安装与备份恢复技能，并随自托管运行时打包操作技能。 | MIT | 2 独立入口 + 内置技能 | 仅索引 · 上游可访问 |
| [gavin-hu/my-pi-agent](https://github.com/gavin-hu/my-pi-agent) | 0 | Pi 扩展包，提供指令初始化、证据化重构、后续任务三个技能和计划评审扩展。 | MIT | 3 | 仅索引 · 上游可访问 |
| [gosuda/portal-tunnel](https://github.com/gosuda/portal-tunnel) | 293 | Portal 隧道分发连接、公开服务和运行中继三类技能，并声明网络操作边界。 | MIT | 3 | 仅索引 · 上游可访问 |
| [GoYonderTogether/yonder](https://github.com/GoYonderTogether/yonder) | 0 | Yonder 常驻智能体内核，通过插件提供浏览器、设备、记忆、引导和自管理技能。 | Apache-2.0 | 多 | 仅索引 · 上游可访问 |
| [hfadhlullah/kaizen](https://github.com/hfadhlullah/kaizen) | 6 | Kaizen 向编码助手安装规划、授权执行、独立评审和媒体制作技能。 | MIT | 6 | 仅索引 · 上游可访问 |
| [iamvenuti/garrick](https://github.com/iamvenuti/garrick) | 1 | Garrick 安装本地工作、会议、知识和任务恢复技能，另提供可选 cmux 桌面控制。 | MIT | 10 | 仅索引 · 上游可访问 |
| [JevonsCode/fuli](https://github.com/JevonsCode/fuli) | 10 | Fuli 配套技能，用于持久会话知识、项目审阅、记忆操作与多代理协作。 | Apache-2.0 | 5 | 仅索引 · 上游可访问 |
| [JKHeadley/instar](https://github.com/JKHeadley/instar) | 85 | Instar 持久智能体基础设施，提供可独立使用的身份、记忆、命令防护等 Agent Skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [kai-matsuda/claude-dev-plugin](https://github.com/kai-matsuda/claude-dev-plugin) | 0 | Claude dev 插件，以 Jira 与 beads 串联规格、任务拆分、实现、审阅、分流与结案。 | MIT | 15 | 仅索引 · 上游可访问 |
| [karnull/tnotify](https://github.com/karnull/tnotify) | 2 | tnotify 代理技能，覆盖 tmux 弹窗提问、交互回答、超时、未回答状态及通知清理。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [karoc/dsh-kanban](https://github.com/karoc/dsh-kanban) | 1 | DeepSeek Harness 看板插件和配套技能，用持久任务卡记录跨会话计划、归属和决策证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [KazuCocoa/renma](https://github.com/KazuCocoa/renma) | 3 | 以 Git 管理技能及上下文归属、生命周期、来源、策略检查、静态关系和评审证据的 CLI。 | MIT | 基础设施 | 仅索引 · 上游可访问 |
| [LAO235Sodo/taskflow](https://github.com/LAO235Sodo/taskflow) | 0 | 跨会话编码任务技能，使用工作树档案、存档恢复工具和评审合并门禁。 | MIT | 1 | 仅索引 · 上游可访问 |
| [longligooo/agent-collaboration-skill](https://github.com/longligooo/agent-collaboration-skill) | 2 | 厂商中立协作技能，以持久规格、任务票、Markdown 轮次和 JSON 信号连接编码助手。 | MIT | 1 | 仅索引 · 上游可访问 |
| [lushly-dev/afd](https://github.com/lushly-dev/afd) | 4 | AFD SDK 使用技能，涵盖类型化命令契约、进程内 DirectClient 集成及代理应用的乐观更新模式。 | MIT | 3 | 仅索引 · 上游可访问 |
| [LydiaTools/gapcue](https://github.com/LydiaTools/gapcue) | 0 | GapCue 调研技能收集有边界的 GitHub/Hacker News 证据，支持可检查的软件开发决策。 | MIT | 1 | 仅索引 · 上游可访问 |
| [maiquelleonel/matryoshka-harness](https://github.com/maiquelleonel/matryoshka-harness) | 0 | 生成 AGENTS.md 与模块化技能的上下文分层编译器，提供仓库 harness 评分及修复流程。 | MIT | 基础设施 | 仅索引 · 上游可访问 |
| [medTech-group/pairnexus-workflow](https://github.com/medTech-group/pairnexus-workflow) | 0 | PAIR Nexus Claude Code 工作流套件，覆盖规划工单、评审构建、协调器、验证和可恢复交接。 | MIT | 11 | 仅索引 · 上游可访问 |
| [Miyamura80/MCP-Template](https://github.com/Miyamura80/MCP-Template) | 1 | MCP/CLI/API 项目公开分发一条规范 GmailMCP 技能，用于类型化收件箱整理和草拟回复。 | MIT | 1 | 仅索引 · 上游可访问 |
| [multiplex-ai/muggle-ai-works](https://github.com/multiplex-ai/muggle-ai-works) | 16 | Muggle Works 跨客户端 harness 技能，覆盖需求到 PR 交付、真实浏览器验收、评审跟进及配置。 | MIT | 14 | 仅索引 · 上游可访问 |
| [Nachovn114/specspire](https://github.com/Nachovn114/specspire) | 0 | 双语 Specspire 技能指导规格驱动、测试优先的软件设计、评审及可验证交付。 | MIT | 1 | 仅索引 · 上游可访问 |
| [nuttakulsv/chesterton](https://github.com/nuttakulsv/chesterton) | 0 | Chesterton 技能在删除表面多余的代码前核查 Git 历史、PR 和议题。 | MIT | 1 | 仅索引 · 上游可访问 |
| [nuttakulsv/phantom-deps](https://github.com/nuttakulsv/phantom-deps) | 0 | Phantom Deps 技能与插件流程，在安装依赖前核验包名和注册表证据，降低幻觉包名与近似拼写包风险。 | MIT | 1 | 仅索引 · 上游可访问 |
| [OrchestraAssistant/voice](https://github.com/OrchestraAssistant/voice) | 0 | Orchestra expert-voice 集成技能，覆盖应用操作清单生成、行为探测、语音导航及写操作契约审阅。 | MIT | 1 | 仅索引 · 上游可访问 |
| [poferraz/make-prompt-better](https://github.com/poferraz/make-prompt-better) | 1 | 提示词改写技能，保留原始要求，并按任务选择验证方式与上下文结构。 | MIT | 1 | 仅索引 · 上游可访问 |
| [prbe-ai/research-os-agent](https://github.com/prbe-ai/research-os-agent) | 0 | Probe Research 官方分发包，提供实验跟踪技能、守护进程状态、研究审阅与进度可视化。 | Apache-2.0 | 4 | 仅索引 · 上游可访问 |
| [Quinnod345/ponder](https://github.com/Quinnod345/ponder) | 2 | Ponder 反复评估技能，以多轮打分和追加式覆盖台账评审、规划有边界的工作。 | MIT | 1 | 仅索引 · 上游可访问 |
| [rjwalters/loom](https://github.com/rjwalters/loom) | 14 | Loom 分发议题认领、实现、评审及受约束代码托管工作流的可复用协作技能。 | MIT | 11 roles/routes + 13 support | 仅索引 · 上游可访问 |
| [rrnewton/agent-utils](https://github.com/rrnewton/agent-utils) | 2 | 可独立安装的智能体团队 CLI 套件，附配置、协调、环境、工作树、调度及评审落地技能。 | MIT | 17 | 仅索引 · 上游可访问 |
| [SamyakJhaveri/loam](https://github.com/SamyakJhaveri/loam) | 0 | Loam 生成经测试的 Claude/Codex 项目工作框架，包含共享会话技能和可选活跃插件包。 | MIT | 10 | 仅索引 · 上游可访问 |
| [ShiftLead/agent-cadence](https://github.com/ShiftLead/agent-cadence) | 0 | 固定版本的 agent-cadence 工作流，覆盖跨会话工作树归属、待处理看板、延后事项和记忆提炼。 | MIT | 4 | 仅索引 · 上游可访问 |
| [ShivaeDev/platform](https://github.com/ShivaeDev/platform) | 2 | ShivaeDev 共享技能包，提供 PR 描述、故事测试和可视页面流程，以版本化仓库文件分发。 | MIT | 3 | 仅索引 · 上游可访问 |
| [Sidiora-Labs/hyperfide](https://github.com/Sidiora-Labs/hyperfide) | 639 | Hyperfide 工作流基础设施，按插件提供任务、记忆、浏览器、凭证、模型提供者等操作技能。 | Apache-2.0 | 29 | 仅索引 · 上游可访问 |
| [SpaceshiptoMoon/NovaMind](https://github.com/SpaceshiptoMoon/NovaMind) | 2 | NovaMind 知识平台技能包，通过 MCP 或 Python helper 检索知识库，并提供技能市场 API。 | MIT | 1 | 仅索引 · 上游可访问 |
| [superlucky84/docatlas](https://github.com/superlucky84/docatlas) | 0 | Docatlas 分发设计、实现和评审三类技能，支持文档优先的软件交付。 | MIT | 3 | 仅索引 · 上游可访问 |
| [trina-app/trina-ax](https://github.com/trina-app/trina-ax) | 6 | 自托管团队智能体工作区，管理共享技能与逐用户文件权限，并提供六套明确可复制的入门流程。 | AGPL-3.0 | 基础设施（6个示例） | 仅索引 · 上游可访问 |
| [Yeachan-Heo/oh-my-claudecode](https://github.com/Yeachan-Heo/oh-my-claudecode) | 40,468 | Claude Code 插件市场项目，提供团队编排、执行、研究、验证、规划及可复用工程纪律技能。 | MIT | 48 | 仅索引 · 上游可访问 |
| [Yheng/Epikloop](https://github.com/Yheng/Epikloop) | 0 | Epikloop 交付插件，用于接入已有代码库、记录规格与架构现状，并运行带验证关卡的故事和 Epic 工作流。 | Apache-2.0 | 16 | 仅索引 · 上游可访问 |
| [zeroflaw/rsmpl-git](https://github.com/zeroflaw/rsmpl-git) | 0 | gitrs 技能，使用语义补丁进行 Rust 重构，包含匹配核验、应用前预览及结构化冲突诊断。 | MIT | 1 | 仅索引 · 上游可访问 |
| [agent-labs-dev/mergepatrol](https://github.com/agent-labs-dev/mergepatrol) | 6 | 指导 PR 入队、状态读取与审查问题处理的 Mergepatrol 用户技能。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [AI4S-YB/fan-marketplace](https://github.com/AI4S-YB/fan-marketplace) | 1 | 以skill.yaml合同与仓库安装机制组织农业生物信息学技能的注册表和CLI。 | MIT | 0 | 仅索引 · 上游可访问 |
| [askalf/truecopy](https://github.com/askalf/truecopy) | 2 | 对代理技能和 MCP 工具表面进行扫描、签名、固定与调用前核验的供应链门禁。 | MIT | 0 | 仅索引 · 上游可访问 |
| [asura1234/bus](https://github.com/asura1234/bus) | 2 | Bus 提供多代理协作工作区，并以独立安装器分发审查、工作树、测试、提交与合并等工程技能。 | Apache-2.0 | 16 | 仅索引 · 上游可访问 |
| [bashuihean/codex-skill-kg](https://github.com/bashuihean/codex-skill-kg) | 1 | 可安装的Codex知识图谱路由及资源包，支持中文Neo4j/GraphRAG应用的证据链、检索和可视化。 | MIT | 0 | 仅索引 · 上游可访问 |
| [br3eze-code/br3eze-code](https://github.com/br3eze-code/br3eze-code) | 3 | 通过清单技能和适配器承载办公、业务与基础设施任务的 AgentOS 运行时。 | Apache-2.0 | 45 | 仅索引 · 上游可访问 |
| [coderWang404/vaultdesk](https://github.com/coderWang404/vaultdesk) | 2 | 通过 Git 管理技能库、上游审阅、受控分发与资产归属的桌面和 CLI 工具。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [danielepagano/lens](https://github.com/danielepagano/lens) | 1 | Lens 为交互叙事项目动态生成代理技能指导，并将 companion/RPG 数据集约定纳入运行时技能上下文。 | MIT | 0 | 仅索引 · 上游可访问 |
| [donadiosolutions/lcm](https://github.com/donadiosolutions/lcm) | 3 | 通过 Claude、Codex、Copilot 连接器部署记忆检索技能的无损上下文基础设施。 | MIT | 0 | 仅索引 · 上游可访问 |
| [dzkchen/oh-my-diff](https://github.com/dzkchen/oh-my-diff) | 8 | 随Codex扩展宿主分发四个可选指令插件，组织锚定编辑、产物读取、代码执行和输出预算。 | MIT | 4 | 仅索引 · 上游可访问 |
| [eltmon/overdeck](https://github.com/eltmon/overdeck) | 34 | 同步多客户端技能，并编排议题审查、测试与合并的代理开发环境。 | MIT | 116 | 仅索引 · 上游可访问 |
| [farena-ai/sara](https://github.com/farena-ai/sara) | 2 | 随包提供六个开放格式技能，并支持经审阅导入与学习技能的 Sara 自托管平台。 | MIT | 6 | 仅索引 · 上游可访问 |
| [fayazara/coworkers](https://github.com/fayazara/coworkers) | 364 | 从 GitHub 或公开发现清单导入并校验技能的 Cloudflare 代理平台。 | MIT | 0 | 仅索引 · 上游可访问 |
| [HMAKT99/ScBee](https://github.com/HMAKT99/ScBee) | 1 | ScBee 提供代理项目登记、发现、协作与发布准备评分，分发 launch-check 和完整 ScBee 两个技能。 | Apache-2.0 | 2 | 仅索引 · 上游可访问 |
| [hqzhon/agent-skills-wiki](https://github.com/hqzhon/agent-skills-wiki) | 1 | 按场景、上游安装来源和发现出处维护的技能维基。 | CC-BY-4.0 | 0 | 仅索引 · 上游可访问 |
| [ICME-Lab/kinic-wiki](https://github.com/ICME-Lab/kinic-wiki) | 1 | Kinic Wiki 以四类存储管理记忆、知识、技能和会话，CLI 支持技能发现、快照、回滚、状态晋级及运行证据记录。 | MIT | 9 | 仅索引 · 上游可访问 |
| [JavaArthur/ai-trend-radar](https://github.com/JavaArthur/ai-trend-radar) | 0 | 按GitHub快照追踪技能与AI工具的中文发现目录。 | MIT | 0 | 仅索引 · 上游可访问 |
| [Jorgut/skill-atlas](https://github.com/Jorgut/skill-atlas) | 2 | Skill Atlas 盘点跨宿主技能、识别重复与符号链接、规划升级和能力组合，并捆绑 Closeout 检查点与交接流程。 | MIT | 2 | 仅索引 · 上游可访问 |
| [kjhk3082/skill-update](https://github.com/kjhk3082/skill-update) | 0 | skill-update 汇总 npx skills、Git 克隆及 Claude 插件的安装来源，按真实文件比较上游并提供备份更新和回滚。 | MIT | 1 | 仅索引 · 上游可访问 |
| [mblauberg/provenant](https://github.com/mblauberg/provenant) | 1 | 随额度感知、隔离派工与运行记录宿主安装工程流程及技术栈技能库。 | MIT | 28 | 仅索引 · 上游可访问 |
| [MetamoL/skills](https://github.com/MetamoL/skills) | 0 | 把四个独立托管技能登记为Claude插件的市场。 | LicenseRef-MetamoL-Use-Only | 0 | 仅索引 · 上游可访问 |
| [michelbr84/GarraRUST](https://github.com/michelbr84/GarraRUST) | 18 | 支持 Markdown 技能发现与 MQTT、家庭自动化词汇预设的 Rust 代理运行时。 | MIT | 0 | 仅索引 · 上游可访问 |
| [mizchi/vlmkit](https://github.com/mizchi/vlmkit) | 40 | 通过公开技能路由入口与内嵌确定性测试流程验证前端的工具包。 | MIT | 0 | 仅索引 · 上游可访问 |
| [movieclaw/MovieClaw](https://github.com/movieclaw/MovieClaw) | 195 | 加载用户技能，并随包提供插件开发和技能编写流程的自托管媒体服务。 | Custom (MovieClaw noncommercial restriction) | 2 | 仅索引 · 上游可访问 |
| [muthuishere/toolnexus](https://github.com/muthuishere/toolnexus) | 4 | 实现按需SKILL.md发现与工具集成的七语言代理SDK。 | MIT | 0 | 仅索引 · 上游可访问 |
| [pamin-labs/pamin-memory](https://github.com/pamin-labs/pamin-memory) | 5 | Påmin Memory 的公开技能指导助手按证据、记忆、索引三层检索与记录事实，明确保留版本和关系并解释命中依据。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [portofcontext/agent-voyager-project](https://github.com/portofcontext/agent-voyager-project) | 10 | AVP 的公开技能指导助手配置 Commission、运行对照评测、检查 Trajectory，并为现有代理运行时编写标准适配器。 | MIT | 1 | 仅索引 · 上游可访问 |
| [raybird/Memoria](https://github.com/raybird/Memoria) | 0 | 部署生成式回忆与记忆回写技能，并配置客户端发现链接的 Memoria 工具。 | MIT | 0 | 仅索引 · 上游可访问 |
| [Shakyae/herdr-team](https://github.com/Shakyae/herdr-team) | 0 | 通过配置角色、派单身份、运行账本与验证门禁协调 Herdr 团队的技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [shh632058099/team-skill-hub](https://github.com/shh632058099/team-skill-hub) | 1 | 将技能正文与检索、路由、加载和部署基础设施分离的 Git 优先 MCP 注册表。 | Apache-2.0 | 0 | 仅索引 · 上游可访问 |
| [skael-dev/skael](https://github.com/skael-dev/skael) | 16 | 具备版本、发布门禁、归属控制、使用分析与编写评测工具的技能注册表。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [skillberry-ai/simulation-harness](https://github.com/skillberry-ai/simulation-harness) | 6 | Simulation Harness 把 OpenAPI 生成技能包并登记复用，以有状态 MCP 仿真支持工具试用、技能优化与行动预演。 | Apache-2.0 | 0 | 仅索引 · 上游可访问 |
| [syn7xx/opencode-dynamic-workflows](https://github.com/syn7xx/opencode-dynamic-workflows) | 2 | 为 OpenCode 提供类型化代理结果、可恢复运行与随包编写技能的 TypeScript 工作流工具。 | MIT | 1 | 仅索引 · 上游可访问 |
| [tang-coder-hub/ai-skills-market](https://github.com/tang-coder-hub/ai-skills-market) | 1 | 静态 Agent Skills 发现前端，扫描来源仓库的技能入口，展示原始链接、安装说明和翻译视图。 | MIT | 0 native; discovery frontend | 仅索引 · 上游可访问 |
| [theguega/drover](https://github.com/theguega/drover) | 1 | 管理工作树运行、权限、SSH 远端与协作团队的 Drover 运行时技能。 | MIT | 2 | 仅索引 · 上游可访问 |
| [tyr1105/xhs-wiki](https://github.com/tyr1105/xhs-wiki) | 0 | 将本人小红书收藏整理为知识库，并从模板生成带来源引用的本机查询技能。 | GPL-3.0-or-later | 0 | 仅索引 · 上游可访问 |
| [Vincebye/Ting](https://github.com/Vincebye/Ting) | 0 | 静态分析技能文件可达性并生成带证据关系IR的扫描工具。 | Apache-2.0 | 0 | 仅索引 · 上游可访问 |
| [weellio/gander](https://github.com/weellio/gander) | 10 | Gander 插件技能用于操作本地编码助手看板、生成助手组件、审计上下文成本及协调多步骤任务。 | MIT | 4 | 仅索引 · 上游可访问 |
| [ZhuXingcai/HumLit-Skills](https://github.com/ZhuXingcai/HumLit-Skills) | 2 | 面向人文社科的可审计CLI，通过生成的技能路由连接文献、引文、史料与学术文档工作流。 | MIT | 0 | 仅索引 · 上游可访问 |
| [zweien/offline-bundle-skill](https://github.com/zweien/offline-bundle-skill) | 1 | 为断网环境打包技能依赖、技能本体和 MCP 配置的 Windows 离线部署技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ancircle0/dsh-skills-ext](https://github.com/ancircle0/dsh-skills-ext) | 0 | DeepSeek Harness 技能管理插件，扫描预设 SKILL.md 目录并链接到用户技能注册表，支持即时缓存失效。 | MIT | 0 | 仅索引 · 上游可访问 |
| [anomalyco/browse](https://github.com/anomalyco/browse) | 22 | Chromium 扩展与本地中继，公开分发一项 Browse 技能，指导确定性 Playwright、已登录标签页交接、脱敏网络抓取与录制。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Arid-G1FT/ctx-handoff-sentinel](https://github.com/Arid-G1FT/ctx-handoff-sentinel) | 1 | 根据回忆测试和工作树证据判断上下文状态并交接的技能，不以对话轮数代替核验。 | MIT | 1 | 仅索引 · 上游可访问 |
| [crystaldust/lancekit](https://github.com/crystaldust/lancekit) | 0 | Claude Code 插件扩展，提供会话日志回放以及 ECC 需求与计划一致性审计。 | MIT | 2 | 仅索引 · 上游可访问 |
| [DemianLi/nexus-agent](https://github.com/DemianLi/nexus-agent) | 0 | TypeScript agent harness，注册 SKILL.md 来源并接入渐进披露中间件。 | MIT | 0 | 仅索引 · 上游可访问 |
| [ecorkran/squadron](https://github.com/ecorkran/squadron) | 5 | 终端工作流工具，为 Codex 分发审查、任务执行、认证状态、拉取请求及上下文交接技能。 | MIT | 5 tasks + 9 adapters + 1 router | 仅索引 · 上游可访问 |
| [errhythm/ccswap](https://github.com/errhythm/ccswap) | 50 | 配额监视 CLI 技能读取账户余量，指导配额压力下的切换及并发决策。 | MIT | 1 | 仅索引 · 上游可访问 |
| [eyupio/reet.sh](https://github.com/eyupio/reet.sh) | 0 | 自托管机器与技能库控制台，实现用户技能包、显式发布、标准技能发现端点及需审阅的同步。 | AGPL-3.0 (declared) | 0 | 仅索引 · 上游可访问 |
| [fakechris/Involute](https://github.com/fakechris/Involute) | 1 | 面向智能体的任务图内核，公开提供搜索、提议、领取、报告与附加项目证据的技能包。 | Apache-2.0 | 11 | 仅索引 · 上游可访问 |
| [gbouslov/best-claude-code-skills](https://github.com/gbouslov/best-claude-code-skills) | 0 | 按任务与环境比较 Claude Code 技能的目录及确定性网页生成工具。 | MIT | 0 | 仅索引 · 上游可访问 |
| [Grano22/aiculator](https://github.com/Grano22/aiculator) | 0 | 智能体集群任务队列，分发加入、运维和规划技能，并提供工作树隔离与客户端安装。 | MIT | 3 | 仅索引 · 上游可访问 |
| [HazemSalah29/agentsaisle](https://github.com/HazemSalah29/agentsaisle) | 2 | Agent Skills 静态审查扫描器与安装目录，包含官方技能源注册表及良性、恶意测试样本。 | MIT | 44 registry entries | 仅索引 · 上游可访问 |
| [Hunzee-VC/Nexus-Symbiote](https://github.com/Hunzee-VC/Nexus-Symbiote) | 2 | 静态 AgentBOM 基础设施，盘点技能、提示词及其他组件，标记供应链风险并导出可审阅清单。 | MIT | 0 | 仅索引 · 上游可访问 |
| [hyscodebase/skillwhy](https://github.com/hyscodebase/skillwhy) | 0 | 比较不同环境中 Codex 原生技能发现结果，并准备最小选定支持包的 CLI 基础设施。 | MIT | 0 | 仅索引 · 上游可访问 |
| [imsai-sh/awesome-deepseek-harness-plugins](https://github.com/imsai-sh/awesome-deepseek-harness-plugins) | 350 | DeepSeek Harness 插件目录与可安装提交技能，静态检查目录条目并准备授权的 PR。 | MIT | 1 | 仅索引 · 上游可访问 |
| [introspection-org/recipes](https://github.com/introspection-org/recipes) | 3 | Pi 智能体的 Recipe 运行时与可复用领域工作流，包含文档编辑和法律文档修订配置。 | Apache-2.0 | 2 | 仅索引 · 上游可访问 |
| [jagones84/skills-autodist-skill](https://github.com/jagones84/skills-autodist-skill) | 1 | 通过 YAML 配置向多种智能体客户端分发正本技能库的技能，支持软链和配置适配。 | PolyForm-Noncommercial-1.0.0 | 1 | 仅索引 · 上游可访问 |
| [KushalP1/context-doctor](https://github.com/KushalP1/context-doctor) | 2 | 可移植技能与 Claude 插件测量会话上下文、定位浪费并采取紧凑修复。 | MIT | 8 | 仅索引 · 上游可访问 |
| [kyy-logs/code-review-skill](https://github.com/kyy-logs/code-review-skill) | 128 | 双语静态优先代码审阅工作流聚合探针 JSON、核对严重发现并生成带门禁的审计报告。 | MIT | 1 | 仅索引 · 上游可访问 |
| [leganoid/legamind](https://github.com/leganoid/legamind) | 0 | 本地 OpenVINO 桌面客户端实现 SKILL.md 导入、结构化技能编辑、触发词及提示词组合。 | MIT | 0 | 仅索引 · 上游可访问 |
| [lishuoipad/codex-superagent](https://github.com/lishuoipad/codex-superagent) | 0 | Codex Router/Worker 协调技能，提供持久任务归属、授权的多聊天交接和基于计划的续推。 | MIT | 1 | 仅索引 · 上游可访问 |
| [longkum/trending-agent-skills](https://github.com/longkum/trending-agent-skills) | 0 | 按技能与 AI 两条轨道组织的趋势目录，使用校验过的仓库数据生成双语检索网站。 | MIT | 0 | 仅索引 · 上游可访问 |
| [m-furqon/github-skill-finder](https://github.com/m-furqon/github-skill-finder) | 0 | 面向 Gemini Apps 的 GitHub 技能发现、兼容性判断、安全审阅与适配流程。 | LicenseRef-MIT-style-GitHub-Skill-Finder | 1 | 仅索引 · 上游可访问 |
| [mikeroySoft/factory](https://github.com/mikeroySoft/factory) | 4 | Factory CLI 技能配置并诊断带门禁的 GitHub 工单、执行者、审阅者及合并流水线。 | MIT | 1 | 仅索引 · 上游可访问 |
| [nightly-labs/openbot](https://github.com/nightly-labs/openbot) | 4,957 | OpenBot 桌面代理与技能市场基础设施，支持技能创建、导入、下载与按代理启用。 | PolyForm-Noncommercial-1.0.0 | 0 | 仅索引 · 上游可访问 |
| [niuwoai/willdeep-cli](https://github.com/niuwoai/willdeep-cli) | 17 | 自托管编码智能体 CLI，随附短剧制作与带检查点的插件修复技能。 | Apache-2.0 | 2 | 仅索引 · 上游可访问 |
| [oil-oil/oil-delegate](https://github.com/oil-oil/oil-delegate) | 0 | 多 CLI 委派技能，支持执行器发现、任务边界契约、结构化结果和续接原会话。 | MIT | 1 | 仅索引 · 上游可访问 |
| [oomol-lab/oo-cli](https://github.com/oomol-lab/oo-cli) | 43 | OO CLI 维护并按宿主变量渲染四套随包技能模板，明确控制自动触发变量。 | MIT | 0 | 仅索引 · 上游可访问 |
| [ParisNeo/lollms_client](https://github.com/ParisNeo/lollms_client) | 13 | LoLLMs 客户端与技能机制，附制品补丁、研究、记忆与多代理协议指导。 | Apache-2.0 | 0 | 仅索引 · 上游可访问 |
| [passioncode-ai/passioncode](https://github.com/passioncode-ai/passioncode) | 1 | PassionCode 引导器设置技能核验并配置产品应用、MCP 注册和代理技能。 | AGPL-3.0-only | 1 | 仅索引 · 上游可访问 |
| [prikotov/task-orchestrator](https://github.com/prikotov/task-orchestrator) | 2 | CLI 智能体编排技能包，覆盖角色切换、需求与任务拆解、子代理执行和可追踪报告。 | MIT | 11 | 仅索引 · 上游可访问 |
| [profullstack/mynaposter](https://github.com/profullstack/mynaposter) | 6 | 社交发布软件内置真实技能生成、存储与解析机制：网络、账号及帖子类型 Markdown 规则同时提供代理可读正文和调度限制，并通过 CLI、仪表盘与 MCP 暴露。 | MIT | 0 | 仅索引 · 上游可访问 |
| [reeschan/atelier](https://github.com/reeschan/atelier) | 1 | Atelier 通过可替换流程阶段和 PBI 工件协调多文件开发，另提供按分镜录制界面演示的技能。 | MIT | 2 | 仅索引 · 上游可访问 |
| [RingKoAI/ringko-harness](https://github.com/RingKoAI/ringko-harness) | 6 | RingKo SDK/harness 实现分层 SKILL.md 发现、frontmatter 解析与受管创建删除。 | Apache-2.0 | 0 | 仅索引 · 上游可访问 |
| [robscc/ginno](https://github.com/robscc/ginno) | 10 | 本地助手运行时，内置浏览器操作和任务管理技能。 | MIT | 2 | 仅索引 · 上游可访问 |
| [RyanSaxe/pair](https://github.com/RyanSaxe/pair) | 3 | 交互式结对编程技能，通过已安装的 Pair CLI 在浏览器会话中规划、构建和理解工作。 | MIT | 1 | 仅索引 · 上游可访问 |
| [shaftoe/awesome-pi-coding-agent](https://github.com/shaftoe/awesome-pi-coding-agent) | 174 | Pi Coding Agent 生态目录流水线，发现资源后去重、分类并生成目录。 | MIT | 0 | 仅索引 · 上游可访问 |
| [sleepunit-agents/loom](https://github.com/sleepunit-agents/loom) | 1 | 持久身份与记忆 CLI，分发适用于 Claude Code、Codex、Gemini CLI 和 OpenCode 的配置技能。 | AGPL-3.0-or-later | 1 | 仅索引 · 上游可访问 |
| [smileynet/tkt](https://github.com/smileynet/tkt) | 1 | git 原生票据工具分发 core、orient、work、reconcile 四个任务领用与会话状态技能。 | MIT | 4 | 仅索引 · 上游可访问 |
| [spcl/HPCAgent-Bench](https://github.com/spcl/HPCAgent-Bench) | 6 | 数值内核优化评测基础设施，附代理优化契约和多种提示组件。 | GPL-3.0-or-later | 0 | 仅索引 · 上游可访问 |
| [TanbirRamim/show-receipts](https://github.com/TanbirRamim/show-receipts) | 1 | 验证回执技能与可选钩子，要求在声称测试、构建或 lint 通过前实际执行检查。 | MIT | 1 | 仅索引 · 上游可访问 |
| [TechTripAi/TechTrip-AI-plugins](https://github.com/TechTripAi/TechTrip-AI-plugins) | 0 | TechTrip 中央 marketplace 通过真实清单分发三个跨仓库插件来源。 | LicenseRef-FSL-1.1-MIT | 0 | 仅索引 · 上游可访问 |
| [tpaulshippy/opencode-memory-dream](https://github.com/tpaulshippy/opencode-memory-dream) | 0 | OpenCode 记忆与梦境插件，提供六个可安装技能，覆盖记忆存储、生产检查、上下文分层、反思引导和来源对照。 | MIT | 6 | 仅索引 · 上游可访问 |
| [verkyyi/claude-fleet](https://github.com/verkyyi/claude-fleet) | 2 | 团队编码智能体集群，提供浏览器授权交接、云节点、仓库接入和会话交接插件技能。 | MIT | 17 operations + 1 help guide | 仅索引 · 上游可访问 |
| [YJLi-new/AndroidClaw](https://github.com/YJLi-new/AndroidClaw) | 8 | Android 原生助手宿主，内置压缩、记忆、任务列表、会话总结和任务辅助技能。 | Apache-2.0 | 2 model tasks + 3 tool wrappers | 仅索引 · 上游可访问 |
| [charlus/carja](https://github.com/charlus/carja) | 0 | Carja 搭建多智能体工程工具链，包含规划、设计、构建、发布流程、模块技能及确定性验证钩子。 | MIT | 32 installed task/guidance entries | 仅索引 · 上游可访问 |
| [code-yeongyu/omowright](https://github.com/code-yeongyu/omowright) | 15 | OmOWright 浏览器自动化提供一条智能体技能，以及网络、事件、视觉浏览和桥接集成等专项预设。 | MIT | 1 skill + 6 presets | 仅索引 · 上游可访问 |
| [D-Robotics/moss](https://github.com/D-Robotics/moss) | 143 | 面向机器人开发的代理框架，提供渐进式技能加载、目录发现、解析、会话策略和来源安装。 | MIT | skill runtime; repository recipes excluded | 仅索引 · 上游可访问 |
| [DylanMerigaud/trimwrit](https://github.com/DylanMerigaud/trimwrit) | 1 | Claude 插件与 Python CLI 将纠正记录转成可回放评测，按对照结果提升规则并识别可裁剪的无效规则。 | MIT | 4 | 仅索引 · 上游可访问 |
| [fubits1/ronin-skills](https://github.com/fubits1/ronin-skills) | 1 | 框架无关的编程智能体纪律市场，提供研究、规划、验证、Git/CI 指南及可选执行钩子。 | MIT | 17 guidance entries | 仅索引 · 上游可访问 |
| [gengirish/skills-mcp](https://github.com/gengirish/skills-mcp) | 11 | MCP 技能发现服务器检索目录、读取上游 SKILL.md 包，并向多种 agent 客户端安装其目录。 | MIT | 0 native leaves (infrastructure) | 仅索引 · 上游可访问 |
| [Gilbert09/talyn](https://github.com/Gilbert09/talyn) | 15 | Talyn 云端/桌面 agent 平台内置九个沙箱技能，覆盖 CI、委派、记忆、多仓库工作、PR 发布和会话交接。 | MIT | 9 | 仅索引 · 上游可访问 |
| [guanmo-ai/awesome-agent-mcp](https://github.com/guanmo-ai/awesome-agent-mcp) | 2 | 中国服务智能体连接器检索技能，索引官方 MCP、技能和 CLI 的出处、接入门槛及配置指南。 | MIT | 1 | 仅索引 · 上游可访问 |
| [HUIIIM/operator-session-permissions](https://github.com/HUIIIM/operator-session-permissions) | 0 | 面向Agent会话权限的设计与审计技能，覆盖命名策略、冻结快照、拒绝式工具执行及OAuth连接绑定，明确限制生产实现。 | MIT | 1 | 仅索引 · 上游可访问 |
| [iammrduncan/fxbot](https://github.com/iammrduncan/fxbot) | 9 | 本地优先 fxbot 机器人平台通过插件内置房间协作、交接、主持，以及浏览器、计算机和桌面操作指南。 | Apache-2.0 | 3 room guides + 3 computer guides | 仅索引 · 上游可访问 |
| [igorsaevets/ai-second-opinion](https://github.com/igorsaevets/ai-second-opinion) | 0 | 多模型第二意见技能及Python编排工具，提供可配置API/CLI评审组、预演路由计划、回答内容检查与引文诊断。 | MIT | 1 | 仅索引 · 上游可访问 |
| [inspirepan/klaude-code](https://github.com/inspirepan/klaude-code) | 13 | Klaude 终端 agent 实现分层 SKILL.md 发现、YAML 元数据加载、同名优先级及邻近路径召回。 | MIT | 0 public native leaves (infrastructure) | 仅索引 · 上游可访问 |
| [ioc-project/cognition-protocols](https://github.com/ioc-project/cognition-protocols) | 28 | IoC 认知协议提供发起端和接收端技能，用于多智能体冲突界定与协商一致。 | Apache-2.0 | 4 protocol roles | 仅索引 · 上游可访问 |
| [lm203688/smart-agri-eco](https://github.com/lm203688/smart-agri-eco) | 0 | 农业 MCP/A2A 平台，以生成的任务适配器提供气候匹配、作物规划、养分、病虫害和运营流程。 | MIT | 11 generated task adapters | 仅索引 · 上游可访问 |
| [MIMIR-LLM4CSE/MIMIR](https://github.com/MIMIR-LLM4CSE/MIMIR) | 1 | 科学计算代理平台，按需提供数值排错、模型推导、内核、集群作业和代理实验方法。 | LGPL-2.1 | 10 runtime playbooks | 仅索引 · 上游可访问 |
| [noxpublishing/agent-watchtower](https://github.com/noxpublishing/agent-watchtower) | 1 | Watchtower 用共享状态、有界重型检查和受控合入流程编排编程智能体会话及工作树。 | MIT | 1 | 仅索引 · 上游可访问 |
| [OpenRAL/openral](https://github.com/OpenRAL/openral) | 66 | OpenRAL 机器人智能体工具链，通过类型化 rSkill 清单及生成式发现视图组织策略、感知、控制与推理能力。 | Apache-2.0 | rSkill harness; 49 generated views | 仅索引 · 上游可访问 |
| [ProAgentStore/platform](https://github.com/ProAgentStore/platform) | 1 | ProAgentStore 通过平台插件封装发布 MCP 操作技能，覆盖账户、agent 模板和私有实例工作流。 | MIT | 1 | 仅索引 · 上游可访问 |
| [RiceAI88/awesome-paper-research-skills](https://github.com/RiceAI88/awesome-paper-research-skills) | 1 | 科研技能发现目录，提供场景与平台筛选、透明排名方法、历史及 JSON/CSV/RSS 导出。 | MIT | catalog infrastructure; 0 packaged task skills | 仅索引 · 上游可访问 |
| [RichardStoker-USDA/enrichedlab-agent-sandbox](https://github.com/RichardStoker-USDA/enrichedlab-agent-sandbox) | 0 | EnrichedLab 沙箱操作技能，覆盖安装、平台验收、远程作业、多用户代理部署和科研团队。 | MIT | 9 | 仅索引 · 上游可访问 |
| [sasanokusa/sasacode](https://github.com/sasanokusa/sasacode) | 2 | 可扩展终端 agent 内置工具编写指南，覆盖插件、命令、hooks、权限契约及测试。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [skyf0xx/hedgehog](https://github.com/skyf0xx/hedgehog) | 47 | Hedgehog 引导技能将项目构建和写作请求路由到由 CLI 管理、基于依赖图的工程流程。 | MIT | 2 bootstrap entries | 仅索引 · 上游可访问 |
| [vibe-weaver/media-router-skill](https://github.com/vibe-weaver/media-router-skill) | 1 | 可配置的图片、视频与语音路由技能，支持优先级与加权降级、熔断、产物回传和离线提示词参考库。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Wolfe-Jam/faf-mcp](https://github.com/Wolfe-Jam/faf-mcp) | 7 | FAF MCP 上下文服务器公开 faf-ide 操作指南，覆盖项目评分、同步和 IDE 格式互通。 | MIT | 1 | 仅索引 · 上游可访问 |
| [aawef/dsh-skill-manager-tags](https://github.com/aawef/dsh-skill-manager-tags) | 0 | DSH技能标签工作流与插件，以布尔表达式、工作区/会话快照和来源标签筛选技能，并要求安全合并已有标签。 | MIT | 1 | 仅索引 · 上游可访问 |
| [dreamers-laboratory/good-door](https://github.com/dreamers-laboratory/good-door) | 0 | 面向age加密本地密钥库的elbab凭据使用技能，提供操作系统密钥后端和命令注入工作流。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ESchuderer/BenchKeeper](https://github.com/ESchuderer/BenchKeeper) | 0 | BenchKeeper编码Agent配置与工作流基础设施，维护一致规则、固定版本技能、仓库配置和可审阅/回退的维护计划。 | MIT | 7 plugin guides + 1 optional library guide | 仅索引 · 上游可访问 |
| [flop-labs/technocore-chat](https://github.com/flop-labs/technocore-chat) | 167 | Agent通信技能，通过HTTP房间、长轮询与持久笔记协作，可选签名身份及同服务的MCP接口。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [harness-mini/harness-mini](https://github.com/harness-mini/harness-mini) | 6 | 由文件与Shell组成的编码外层Harness，提供生命周期技能、提交式检查点、独立评估和可恢复计划状态。 | MIT | 17 lifecycle/control entries | 仅索引 · 上游可访问 |
| [Joopp1/skill-file-checker](https://github.com/Joopp1/skill-file-checker) | 0 | 本地浏览器指令文件检查工具，提供模式、frontmatter和组合规则检查，并为Agent Skills等指导文件生成可读判定。 | MIT | checker infrastructure; 0 native task skills | 仅索引 · 上游可访问 |
| [lql341/scnet-app](https://github.com/lql341/scnet-app) | 0 | 用于编写SCNet应用技能的包，组织HPC/AI4S脚手架、资源绑定、Slurm计划、运行时打包及明确的应用证据门槛。 | MIT | 1 | 仅索引 · 上游可访问 |
| [mehul82099/skills-dir-mcp](https://github.com/mehul82099/skills-dir-mcp) | 0 | 独立stdio MCP技能目录服务器，提供目录清单、摘要、单文件资源及目录读取，本身不附带任务技能。 | MIT | skills-directory infrastructure; 0 bundled task skills | 仅索引 · 上游可访问 |
| [onlinewebdirectory/onlinewebdirectory-skill](https://github.com/onlinewebdirectory/onlinewebdirectory-skill) | 0 | 网站访问状态查询与观察上报技能，使用签名客户端提供机器人挑战、机器接口和抓取策略线索。 | MIT-0 | 1 | 仅索引 · 上游可访问 |
| [optimikelabs/optimike-obsidian-mcp](https://github.com/optimikelabs/optimike-obsidian-mcp) | 40 | 可选启用的MCP技能发布服务，并提供绑定ÉLYSIA配置的Obsidian任务治理技能，使用稳定ID、运行时能力核对和审阅关口。 | Apache-2.0 | 1 profile-bound task-governance skill | 仅索引 · 上游可访问 |
| [reliant-labs/agent-plugins](https://github.com/reliant-labs/agent-plugins) | 0 | Reliant Agent插件，将共享机器的进程/Git安全指导与钩子、独立的网站/API托管部署工作流打包分发。 | MIT | 1 safety guide + 1 deployment workflow | 仅索引 · 上游可访问 |
| [ShiJianXi/molt](https://github.com/ShiJianXi/molt) | 1 | Claude工作流工具包，提供云端与本地交接、会话编排、Artifact计划看板及私有编排记忆Wiki。 | MIT | 4 orchestration/guidance entries | 仅索引 · 上游可访问 |
| [tedix-hq/tedix](https://github.com/tedix-hq/tedix) | 33 | Tedix产品原生Agent插件，用于连接组织、协调任务和会话、构建应用、保存工作区产物及评估产品适用性。 | AGPL-3.0-only | 9 plugin playbooks (scoped) | 仅索引 · 上游可访问 |
| [willings-79/agent-cron](https://github.com/willings-79/agent-cron) | 0 | Windows Agent任务调度技能，通过心跳对账合并补跑、保留日志，并诊断CLI适配器。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ydmitry/skill-finder](https://github.com/ydmitry/skill-finder) | 0 | 本地技能发现工作流，可按词语检索已装、停用和未装市场技能，生成范围说明并按需复制到单次运行目录。 | MIT | 1 finder workflow | 仅索引 · 上游可访问 |
| [zakelfassi/skills-driven-development](https://github.com/zakelfassi/skills-driven-development) | 18 | Skills-Driven Development基础设施，提供SkillForge创作流程、注册表、跨宿主镜像、校验和全局技能/MCP管理。 | MIT | 1 authoring workflow (scoped) | 仅索引 · 上游可访问 |
| [9thDuck/claude-apcc](https://github.com/9thDuck/claude-apcc) | 0 | 上下文持久化指导技能，配套Claude钩子，在压缩前提示保存、实施有限门禁并在之后提供恢复线索。 | PolyForm-Shield-1.0.0 | 1 persistence workflow + hook runtime | 仅索引 · 上游可访问 |
| [agent-labs-dev/sloppatrol](https://github.com/agent-labs-dev/sloppatrol) | 1 | Sloppatrol公开配置与操作技能，覆盖重构巡检、仓库检查、评分面板和拒绝原因诊断。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [AndyAWD/antigravity-agent-platform](https://github.com/AndyAWD/antigravity-agent-platform) | 12 | 社区Antigravity云端设置指导，覆盖gcloud认证、项目/API配置及账单预算解绑流程。 | MIT | 1 host-specific setup/billing guide | 仅索引 · 上游可访问 |
| [avivsinai/agent-message-queue](https://github.com/avivsinai/agent-message-queue) | 91 | 四项AMQ产品原生指导，覆盖文件式Agent通信、按需队列面板分类、远程会话和协同规格设计。 | MIT | 4 messaging/coordination guides | 仅索引 · 上游可访问 |
| [avivsinai/skills-marketplace](https://github.com/avivsinai/skills-marketplace) | 2 | 注册表优先的插件市场，以固定源提交管理同作者子项目，并生成Claude/Codex分发产物。 | MIT (registry); per-plugin grants | 13 registry entries; 0 original task skills | 仅索引 · 上游可访问 |
| [chutingyean/Agent-Cockpit](https://github.com/chutingyean/Agent-Cockpit) | 405 | 科研证据链白板与MCP服务器的产品原生工作流技能，将已记录的实验、主张、代码变更和人工决策关联起来。 | AGPL-3.0-or-later | 1 | 仅索引 · 上游可访问 |
| [commandzero/skillator](https://github.com/commandzero/skillator) | 0 | 本地技能管理CLI/TUI，附带原生操作技能，用于技能库选择、链接/复制及工作树同步。 | MIT | 1 operating guide + skill-management infrastructure | 仅索引 · 上游可访问 |
| [electricsheephq/lcm-x](https://github.com/electricsheephq/lcm-x) | 113 | LCM-X随包操作与回忆策略技能，覆盖Hermes上下文记忆、基于来源的检索、配置及诊断。 | MIT | 1 memory-operation/recall router | 仅索引 · 上游可访问 |
| [huysonmind/help2skill](https://github.com/huysonmind/help2skill) | 0 | CLI技能编写工具，随包提供一项用户指导，可生成命令参考并检查手写CLI示例漂移。 | MIT | 1 bundled consumer guide + skill tooling | 仅索引 · 上游可访问 |
| [juyterman1000/entroly](https://github.com/juyterman1000/entroly) | 483 | 上下文选择与证据运行工具，附原生指导，用于历史审阅、匹配实验、可恢复命令/浏览器证据及主张验证。 | Apache-2.0 | 1 evidence-operations guide (scoped) | 仅索引 · 上游可访问 |
| [modelplan/modelplan](https://github.com/modelplan/modelplan) | 41 | ModelPlan公开规划技能，依据已发布数据提供模型/推理强度建议与配额节奏，并支持可选本地读取器及插件界面。 | MIT (skill/code); per-file data/visual terms | 1 canonical planning router (scoped) | 仅索引 · 上游可访问 |
| [mrmans0n/git-gud](https://github.com/mrmans0n/git-gud) | 35 | git-gud原生技能，通过gg命令路由堆叠差异检查、编辑、远端评审工作流及故障恢复。 | MIT | 1 stacked-diff router | 仅索引 · 上游可访问 |
| [Nomannazir/codebase-brain-mcp](https://github.com/Nomannazir/codebase-brain-mcp) | 0 | 通过Codebase Brain MCP路由代码库问答、Git历史解释、修改影响检查和文档漂移查询的消费者技能，要求证据引用。 | MIT | 1 consumer tool-selection router | 仅索引 · 上游可访问 |
| [Odin41/model-picker](https://github.com/Odin41/model-picker) | 0 | Claude插件，提供一项模型与推理力度选择指导工作流，以及可选的长上下文提醒钩子。 | MIT | 1 advisory workflow + optional hook | 仅索引 · 上游可访问 |
| [ReflexioAI/claude-smart](https://github.com/ReflexioAI/claude-smart) | 791 | 学习记忆集成工具，附原生Codex命令适配技能，用于查看、学习、重启及清理其后端。 | Apache-2.0 | 1 Codex command adapter (scoped) | 仅索引 · 上游可访问 |
| [Sorasukiawa/full-stack-maintenance](https://github.com/Sorasukiawa/full-stack-maintenance) | 0 | 跨域维护编排技能，提供只读盘点、基线差异、审批看板及需另行授权的清理规划。 | MIT | 1 maintenance orchestrator | 仅索引 · 上游可访问 |
| [starci183/starci-harness](https://github.com/starci183/starci-harness) | 1 | 用户显式调用的StarCi编排操作指导，覆盖契约式Agent任务、工作流、诊断及明确授权的发布。 | MIT | 1 harness-operation router (source scope) | 仅索引 · 上游可访问 |
| [unpkg/unpkg-mcp](https://github.com/unpkg/unpkg-mcp) | 0 | UNPKG官方技能，覆盖实时包文件解析、CDN迁移规划、import map检查及受限的软件包安全结果解读。 | MIT | 1 | 仅索引 · 上游可访问 |
| [xinghe-labs/easy-websearch](https://github.com/xinghe-labs/easy-websearch) | 0 | 多引擎网页搜索与阅读技能，提供本地Node/Python脚本、可选厂商密钥、失败冷却及带来源的结果融合。 | MIT | 1 | 仅索引 · 上游可访问 |
| [agentsope/SkillAlchemy](https://github.com/agentsope/SkillAlchemy) | 465 | 以来源证据为基础的技能生成编排，包含 Lens/LEAP 依赖和公开辅助技能目录。 | MIT | 1 router + 49 packaged support/catalog entries | 仅索引 · 上游可访问 |
| [artur0x0/surfcad](https://github.com/artur0x0/surfcad) | 1 | 浏览器 CAD 平台，公开代理操作流程及 MCP 桥接，用于分阶段建模、检查、导出和受控文档操作。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [belentani7/meta-skill](https://github.com/belentani7/meta-skill) | 0 | 离线任务与模型层级路由，区分启发式置信度、上下文和费用预算状态，附公开元数据更新及合成评估工具。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Belkins/ai-dive-deep](https://github.com/Belkins/ai-dive-deep) | 323 | 操作手册项目，含浏览器技能编写器，可将可编辑触发条件、步骤和输出契约组合为可复制的 SKILL.md。 | MIT AND CC-BY-NC-SA-4.0 | 0 | 仅索引 · 上游可访问 |
| [Chemaclass/agnostic-ai](https://github.com/Chemaclass/agnostic-ai) | 27 | 把同一套 Markdown/YAML 配置同步到多种编码工具的 CLI，另有四项公开插件技能用于安装、初始化、导入和同步。 | MIT | 4 plugin skills + sync infrastructure | 仅索引 · 上游可访问 |
| [coryhacking/wavefoundry](https://github.com/coryhacking/wavefoundry) | 6 | 软件交付流程框架，将十八个命令渲染为宿主可发现技能，并以规划文档和阶段门槛支撑执行。 | Apache-2.0 | 18 | 仅索引 · 上游可访问 |
| [Deadchu-R/KesherAI](https://github.com/Deadchu-R/KesherAI) | 0 | KesherAI 的 Agent Skills 加载基础设施，按根目录优先级发现元数据，并在选择后读取指令正文。 | Apache-2.0 | 0 native admitted; skill-loader infrastructure | 仅索引 · 上游可访问 |
| [docxology/template](https://github.com/docxology/template) | 23 | 科研操作系统模板，提供生成式技能发现、代理路由及可复用科研项目流程。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [duxingzhe1979/agent-init-coach](https://github.com/duxingzhe1979/agent-init-coach) | 0 | 盘点宿主路径、合并工程原则、仅安装缺失基础技能并逐项提供验收路径的 Agent 初始化工作流。 | CC-BY-4.0 AND MIT | 1 scoped onboarding workflow | 仅索引 · 上游可访问 |
| [elij/macher-agent-skills](https://github.com/elij/macher-agent-skills) | 0 | 通过公共宿主 API 注册的 Emacs macher-agent 技能包，包含规划、执行、路由与综合角色。 | GPL-3.0 | 4 core agent roles; 3 auxiliary entries not admitted | 仅索引 · 上游可访问 |
| [EmberPhantom/SkillSentry](https://github.com/EmberPhantom/SkillSentry) | 0 | 本地 Agent 技能审计 CLI 与一项审计技能，组合静态规则、本地模型与 Docker 沙箱，测试恶意样例独立排除。 | MIT | 1 audit skill + scanner infrastructure | 仅索引 · 上游可访问 |
| [Grounded-Intelligence-Initiative/agentic-robotics-benchmark](https://github.com/Grounded-Intelligence-Initiative/agentic-robotics-benchmark) | 0 | 机器人评测框架，提供面向代理的任务接入、核验模式选择及轨迹归档技能。 | Apache-2.0 | 5 | 仅索引 · 上游可访问 |
| [himkt/cafleet](https://github.com/himkt/cafleet) | 56 | 多代理 CLI 协作，公开交付核心操作指南及设计文档规划、执行工作流。 | MIT | 2 consumer guides | 仅索引 · 上游可访问 |
| [howardpark-ai/stackshot-plugin](https://github.com/howardpark-ai/stackshot-plugin) | 1 | 把 stackshot、sala 和 gbrain 工作流组合的 Claude 插件，含一项会话 spawn 技能、钩子和三名辅助代理。 | MIT | 1 session skill + hooks + 3 agents | 仅索引 · 上游可访问 |
| [jaredchu/proclease](https://github.com/jaredchu/proclease) | 2 | 进程租约 CLI 的通用代理技能，涵盖服务到期、幂等启动、有界观察和按任务清理。 | MIT | 1 | 仅索引 · 上游可访问 |
| [JenkinsRobotics/JaegerAI](https://github.com/JenkinsRobotics/JaegerAI) | 1 | 持久本地代理平台，提供可安装的团队角色技能，覆盖来源研究、设计、限定构建与独立任务核查。 | Apache-2.0 | 6 | 仅索引 · 上游可访问 |
| [kipyin/kstack](https://github.com/kipyin/kstack) | 0 | 为 Cursor 本地和云端分发技能、共享指令及 Git 身份配置的 CLI，按锁文件管理同步与更新。 | MIT | skill-management infrastructure; body inventory unadmitted | 仅索引 · 上游可访问 |
| [kitforge-tech/velvetkit](https://github.com/kitforge-tech/velvetkit) | 4 | Rails 组件工具包，可生成按应用命名空间定制的代理参考文档及消费者技能入口。 | MIT | 1 generated consumer router; 1 maintenance guide excluded | 仅索引 · 上游可访问 |
| [lcalmejane/aikido](https://github.com/lcalmejane/aikido) | 1 | 项目记忆库元框架，提供助手集成包、能力感知编排技能及决策运行时。 | MIT | 1 | 仅索引 · 上游可访问 |
| [leynier/portifact](https://github.com/leynier/portifact) | 1 | 早期成果发布服务技能，按版本检查 CLI/MCP 能力，并提供访问控制和生命周期指引。 | AGPL-3.0 | 1 | 仅索引 · 上游可访问 |
| [Luciole-Studio/Misaka-Agent](https://github.com/Luciole-Studio/Misaka-Agent) | 244 | 人文与社会科学代理平台，包含用于发现研究计划遗漏维度的原创知识覆盖图技能。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [moonbitstack/moonskill](https://github.com/moonbitstack/moonskill) | 0 | MoonBit Agent Skills 解析、校验、发现与分层提示库，公开使用技能与一致性测试样例分开计数。 | Apache-2.0 | 1 public usage skill + parser infrastructure | 仅索引 · 上游可访问 |
| [nchandar/dev-kit](https://github.com/nchandar/dev-kit) | 0 | 跨代理开发工具包，提供工作者生命周期、审阅评估流程和 dev-mode 路由。 | MIT | 8 workflow/control guides + 1 router | 仅索引 · 上游可访问 |
| [piotrekno1/second-shift](https://github.com/piotrekno1/second-shift) | 7 | 把仓库技能与 YAML 任务放入隔离执行、工具授权和交付流程的后台工程任务平台，附十九项可复制任务示例。 | Apache-2.0 | runner + 19 opt-in job examples | 仅索引 · 上游可访问 |
| [pulseaiclub/phi](https://github.com/pulseaiclub/phi) | 943 | phi 终端代理的 Agent Skills 基础设施，支持多根发现、同名优先级、目录展示过滤和按需正文选择。 | MIT | 0 consumer-native; skill-loader infrastructure | 仅索引 · 上游可访问 |
| [purplemacaron/blank](https://github.com/purplemacaron/blank) | 4 | 桌面代理宿主，提供五个内置任务技能及面向全局、项目 SKILL.md 工作流的本地注册表。 | MIT | 5 | 仅索引 · 上游可访问 |
| [re-cinq/lore](https://github.com/re-cinq/lore) | 9 | 组织共享上下文、记忆与任务流水线平台，MCP 网关向 Agent pods 分发三项技能契约。 | Apache-2.0 | 3 gateway skill contracts + context infrastructure | 仅索引 · 上游可访问 |
| [zhangyijiang0929-tech/pick-model](https://github.com/zhangyijiang0929-tech/pick-model) | 0 | 按任务五维评分与可维护价目表估算重试、返工成本，给出模型层级建议的一项技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Ahmed-G-Gad/apothem](https://github.com/Ahmed-G-Gad/apothem) | 0 | 把共享规则、技能、钩子与 MCP 定义转换到多种 Agent 宿主的配置管理器。 | MIT | 26 canonical skill definitions + 1 management entry | 仅索引 · 上游可访问 |
| [asheshgoplani/agent-deck](https://github.com/asheshgoplani/agent-deck) | 1,235 | 分发 Agent Deck 会话管理和 watcher 创建技能，支持终端智能体会话操作。 | MIT | 2 | 仅索引 · 上游可访问 |
| [ClarrieO5/skillpath-guard](https://github.com/ClarrieO5/skillpath-guard) | 0 | 离线 Node.js CLI，用于检查 Agent Skills 资源引用、文件名大小写、越界路径和 CI 基线差异。 | MIT | 0 public leaf skills; CLI infrastructure | 仅索引 · 上游可访问 |
| [CodeAlive-AI/pragmatic-orchestration](https://github.com/CodeAlive-AI/pragmatic-orchestration) | 45 | 跨厂商编码代理审阅与委派指南，附远程代理宿主操作工作流。 | MIT | 2 public workflow/control guides | 仅索引 · 上游可访问 |
| [david-engelmann/recognitio](https://github.com/david-engelmann/recognitio) | 2 | 为本地 Git 变更汇集审阅证据、关联上下文与历史，并通过独立重计数核对证据包清单。 | MIT | 1 canonical skill; 3 client copies excluded | 仅索引 · 上游可访问 |
| [ellmos-ai/bach](https://github.com/ellmos-ai/bach) | 8 | 本地代理操作系统基础设施，提供技能注册、服务契约与可配置自动化。 | MIT | 0 | 仅索引 · 上游可访问 |
| [hedges333/makeflow-skill](https://github.com/hedges333/makeflow-skill) | 0 | 基于 Makefile 的代理工程工作流，结合持久状态、隔离审阅与人工闸门。 | MIT | 1 | 仅索引 · 上游可访问 |
| [KaGaMi16/agent-security](https://github.com/KaGaMi16/agent-security) | 0 | 面向多宿主的 Agent 安全预检与自检技能，区分只读扫描、固定技能包完整性和需授权处置。 | MIT | 1 | 仅索引 · 上游可访问 |
| [kwonzweig/there-is-a-tool-for-that](https://github.com/kwonzweig/there-is-a-tool-for-that) | 0 | 在选用工具或技能前检查本地复用、实践经验、目录与源码的发现流程。 | MIT | 1 | 仅索引 · 上游可访问 |
| [leotrvs/claude-model-router](https://github.com/leotrvs/claude-model-router) | 1 | 利用受限执行器、审查与升级机制进行 Claude Code 模型分级路由，带可选本地钩子和日志。 | MIT | 1 workflow, 2 language variants | 仅索引 · 上游可访问 |
| [lwmxiaobei/dsh-plugins](https://github.com/lwmxiaobei/dsh-plugins) | 7 | DeepSeek Harness 社区插件目录，提供检索元数据与安装预览 CLI。 | MIT | 0 | 仅索引 · 上游可访问 |
| [mixocreative/cia](https://github.com/mixocreative/cia) | 1 | 通过跨组件不变量、连接关系、运行证据和面向操作者的失败信号审查软件完整性的运行手册。 | MIT | 1 | 仅索引 · 上游可访问 |
| [mohessaid/girth](https://github.com/mohessaid/girth) | 4 | 按需提炼项目技能，跟踪来源章节，并提供缓存复用、校验、漂移检查和本地使用台账。 | MIT | 1 public router/workflow + distillation infrastructure | 仅索引 · 上游可访问 |
| [omelas-tech/brain](https://github.com/omelas-tech/brain) | 3 | 通过 brain CLI 分发持久记忆技能及客户端集成，支持带来源的检索、记忆写入和核验。 | MIT | 1 portable workflow + 3 Copilot task wrappers | 仅索引 · 上游可访问 |
| [ravi-arnan/agent-skills-doctor](https://github.com/ravi-arnan/agent-skills-doctor) | 0 | 提供只读 Node CLI，检查已安装技能的元数据、断链、重复漂移及目录词元成本估算。 | MIT | 0 | 仅索引 · 上游可访问 |
| [rmyndharis/aimhooman](https://github.com/rmyndharis/aimhooman) | 7 | 配合 Agent 使用技能与本地策略规则，防止 AI 工具残留和不需要的署名进入 Git 的守卫。 | MIT | 1 usage skill + Git/agent hooks | 仅索引 · 上游可访问 |
| [rohitg00/agentmemory](https://github.com/rohitg00/agentmemory) | 30,218 | 跨代理记忆插件，公开交付检索与捕获工作流，以及宿主连接、钩子、配置和 API 参考指南。 | Apache-2.0 | 9 invocable workflows + 8 reference guides | 仅索引 · 上游可访问 |
| [solo-swe/agentic-task-manager](https://github.com/solo-swe/agentic-task-manager) | 1 | 提供文件式任务管理和看板的工具，包含任务、循环、迭代和发布交接的七个 CLI 技能。 | MIT | 7 | 仅索引 · 上游可访问 |
| [SutariyaVishal/parallel-branches](https://github.com/SutariyaVishal/parallel-branches) | 3 | 提供技能和本地 Python helper，管理并行分支工作树、开发服务端口及限定范围清理。 | MIT | 1 | 仅索引 · 上游可访问 |
| [writeCasually/deepseek-harness-plugins](https://github.com/writeCasually/deepseek-harness-plugins) | 1 | 提供双语展示与静态审查元数据的 DeepSeek Harness 插件发现目录。 | MIT | 0 | 仅索引 · 上游可访问 |
| [ZenlixAI/skill-dock](https://github.com/ZenlixAI/skill-dock) | 476 | 实现自托管技能目录及 CLI，支持 registry 版本解析、本地安装锁和发布流程。 | MIT (original catalog and CLI implementation; third-party components retain own terms) | 0 | 仅索引 · 上游可访问 |
| [2youg1/sprawling-agents](https://github.com/2youg1/sprawling-agents) | 109 | 本地代理城市运行时，随发行提供审查、测量、回放、教学、翻译与规范工作的九项技能。 | MPL-2.0 AND MIT | 9 | 仅索引 · 上游可访问 |
| [Asun28/AIDLC](https://github.com/Asun28/AIDLC) | 0 | 有界 SDLC 控制平台，可向使用者仓库写入代理循环入口与辅助技能。 | MIT | 1 control router + 5 generated companion skills | 仅索引 · 上游可访问 |
| [dolepee/crashlab](https://github.com/dolepee/crashlab) | 0 | 面向 Hermes 的浏览器应用恢复实验技能与插件，冻结行为约定、复核修复并保留范围明确的证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [glichtenthal/ai-project-steward](https://github.com/glichtenthal/ai-project-steward) | 0 | 通用技术项目管理工作流，涵盖重要决策、授权、连续性和基于证据的交付。 | MIT | 1 project-governance workflow | 仅索引 · 上游可访问 |
| [knownothing20/skills-hub-plus](https://github.com/knownothing20/skills-hub-plus) | 0 | 管理便携式智能体技能主库，支持按工具同步、反向提升与可恢复替换。 | MIT | 0 | 仅索引 · 上游可访问 |
| [musterd-io/musterd](https://github.com/musterd-io/musterd) | 1 | 通过团队 CLI 分发角色技能，明确角色创建、可移植来源和本地修改保护。 | MIT (original implementation and method; bundled role references retain per-source terms) | 10 | 仅索引 · 上游可访问 |
| [pskoett/pmx-canvas](https://github.com/pskoett/pmx-canvas) | 30 | 共享证据画布的消费者技能，涵盖工作区定位、看板上下文、展示与有界代理协作。 | MIT (core consumer guide; other bundled skills/components excluded) | 1 | 仅索引 · 上游可访问 |
| [quangdang46/prompt_storage](https://github.com/quangdang46/prompt_storage) | 3 | 本地 SQLite 提示词注册表 CLI，附查找、消歧和渲染提示词的智能体集成技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [R-CCS-HPBD/r4](https://github.com/R-CCS-HPBD/r4) | 1 | 科研代理平台，随包提供研究项目、分析、HPC 与工作流操作的 29 个内置 Agent Skills。 | Apache-2.0 AND MIT | 29 | 仅索引 · 上游可访问 |
| [rogerchappel/skill-io-contract-skill](https://github.com/rogerchappel/skill-io-contract-skill) | 0 | 以只读方式检查技能输入输出契约，并用样例检查副作用和审批边界。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Sagargupta16/claude-cost-optimizer](https://github.com/Sagargupta16/claude-cost-optimizer) | 44 | 提供成本意识模式、本地用量审阅工具、简洁输出规范与模型路由建议。 | MIT | 1 | 仅索引 · 上游可访问 |
| [swissspidy/trod](https://github.com/swissspidy/trod) | 0 | 生成可复用工具库与项目笔记，提供执行任务及从既有会话学习的技能。 | MIT | 2 | 仅索引 · 上游可访问 |
| [avalonreset/legends-stable-audio-3](https://github.com/avalonreset/legends-stable-audio-3) | 5 | 分发本地与托管 Stable Audio 工作流的代理操作规程及安装器。 | Apache-2.0 | 0 | 仅索引 · 上游可访问 |
| [avoidwork/madz](https://github.com/avoidwork/madz) | 3 | 提供编码代理运行时，随包交付开发工作流及会话反思规程。 | BSD-3-Clause | 18 | 仅索引 · 上游可访问 |
| [balinomad/opencode-project-router](https://github.com/balinomad/opencode-project-router) | 1 | 为 OpenCode 集中加载项目配置与技能的插件。 | MIT | 0 | 仅索引 · 上游可访问 |
| [buffer121328/skill-hub](https://github.com/buffer121328/skill-hub) | 0 | 按需复制或链接项目技能的仓库管理技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [jack12w/agent-skill-platform](https://github.com/jack12w/agent-skill-platform) | 3 | 具备 ZIP 技能元数据解析、版本上传与认证包交付能力的技能市场平台。 | LicenseRef-Xinghuo-Personal-NonCommercial | 0 | 仅索引 · 上游可访问 |
| [katisfaktion/loadouts](https://github.com/katisfaktion/loadouts) | 1 | 选择、恢复、诊断和分享项目智能体工具组合的 CLI 与技能。 | MIT | 4 | 仅索引 · 上游可访问 |
| [kuailexiaozixin/dsh-skill-mcp-market](https://github.com/kuailexiaozixin/dsh-skill-mcp-market) | 0 | 为 DeepSeek Harness 发现、安装和暴露技能及 MCP 连接器的市场插件。 | MIT | 0 | 仅索引 · 上游可访问 |
| [kunwarmahen/yantra](https://github.com/kunwarmahen/yantra) | 0 | 具备实际技能注册与加载器，并随只读研究代理分发可引用来源简报技能的代理框架。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [m4bwav/askwright](https://github.com/m4bwav/askwright) | 0 | 通过可校验问题数据、媒体审阅页面和答案回读完成本地人工决策的技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [madsouris/dsh-sketch](https://github.com/madsouris/dsh-sketch) | 0 | 实现 DeepSeek Harness 插件，注册随包 Sketch 技能并通过本地中继连接 Sketch MCP。 | MIT AND Apache-2.0 | 0 | 仅索引 · 上游可访问 |
| [mapleleo-hub/skill-registry-publish](https://github.com/mapleleo-hub/skill-registry-publish) | 0 | 覆盖泛化、定位、取名、发布和索引核验的技能发布工作流。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ranadhir19/skillkiln](https://github.com/ranadhir19/skillkiln) | 0 | 将便携初始技能库与包校验、检索解析及受控执行平台结合。 | MIT | 20 | 仅索引 · 上游可访问 |
| [Samuelfmedeiros/ai-test-loop](https://github.com/Samuelfmedeiros/ai-test-loop) | 1 | 结合加权检查、独立审阅及失败关闭交付门槛的验证循环技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [saydamonur2002-tech/skillpack](https://github.com/saydamonur2002-tech/skillpack) | 0 | 提供实验性的本地技能包格式及 Python 登记、签名与执行接口。 | Apache-2.0 AND CC-BY-4.0 | 0 | 仅索引 · 上游可访问 |
| [sirkirby/routr](https://github.com/sirkirby/routr) | 4 | 为跨已安装代理宿主分派编码任务的 CLI 配套编排与操作技能。 | MIT | 2 | 仅索引 · 上游可访问 |
| [symansun/doops](https://github.com/symansun/doops) | 47 | 可安装到项目的网关运维指南，涵盖命令路由、凭据边界与结果核对。 | MIT | 1 scoped CLI control/navigation guide | 仅索引 · 上游可访问 |
| [tomas-samek/tiko-di](https://github.com/tomas-samek/tiko-di) | 3 | Java 依赖注入框架，附消费者构建技能与 Maven 生成的代理上下文。 | MIT | 1 build workflow + 1 generated project navigation document | 仅索引 · 上游可访问 |
| [AI-Hydro/aihydro-tools](https://github.com/AI-Hydro/aihydro-tools) | 2 | 水文 MCP 包中的磁盘 SKILL.md 注册表及列举、加载、保存工作流接口；随库工具编写指南属于维护材料。 | Apache-2.0 | 1 skill infrastructure implementation; 0 bundled hydrology leaf claims | 仅索引 · 上游可访问 |
| [Anctoster/facetkit](https://github.com/Anctoster/facetkit) | 0 | 实验性 facetkit 代理团队工程任务面、证据日志与按需加载工作流。 | MIT | 14 guide indexes; 69 declared facets | 仅索引 · 上游可访问 |
| [duriantaco/skylos](https://github.com/duriantaco/skylos) | 936 | 公开的项目规范技能生成器，将同一策略引用模板写入两种客户端路径；内部维护技能单列排除。 | Apache-2.0 | 1 generated guidance template; 2 client outputs; 0 public checked-in leaf skills | 仅索引 · 上游可访问 |
| [homeassistant-ai/ha-mcp](https://github.com/homeassistant-ai/ha-mcp) | 7,640 | HA-MCP 的技能分发基础设施，通过 MCP 资源和指南工具提供固定外部技能包。 | MIT | 1 skill-delivery integration; 0 newly counted local consumer leaves | 仅索引 · 上游可访问 |
| [Iceman2050/agent-skill-sbom](https://github.com/Iceman2050/agent-skill-sbom) | 0 | 静态智能体技能依赖图工具，将包、安装脚本和 URL 信号整理为 JSON 或 Mermaid。 | MIT | 0 public leaf skills; 4 test fixtures excluded | 仅索引 · 上游可访问 |
| [Iceman2050/agent-skills-security-scanner](https://github.com/Iceman2050/agent-skills-security-scanner) | 0 | 对智能体技能包和插件目录进行可疑模式启发式检查的离线扫描工具。 | MIT | 0 public leaf skills; 7 test fixtures excluded | 仅索引 · 上游可访问 |
| [Iceman2050/skillguard-registry](https://github.com/Iceman2050/skillguard-registry) | 0 | 技能安全登记与评级生成工具，保存时点记录并依赖外部静态扫描器。 | MIT | 0 bundled skills; 12 external assessment records | 仅索引 · 上游可访问 |
| [inferedge-ai/evalkit](https://github.com/inferedge-ai/evalkit) | 15 | Evalkit 面向用户的评测编写、追踪连接、部署及迭代诊断指南。 | Apache-2.0 | 5 public evaluation guides | 仅索引 · 上游可访问 |
| [joshystuart/build-bench](https://github.com/joshystuart/build-bench) | 0 | 比较编码智能体配置变体的评测运行器，可固定复制调用者提供的技能目录并生成结果报告。 | MIT | 0 bundled task skills; skill/agent experiment infrastructure | 仅索引 · 上游可访问 |
| [Open330/tend](https://github.com/Open330/tend) | 43 | 由 Tend CLI 安装的协作技能，涵盖代理发现、有界派工和持久邮箱处理。 | MIT OR Apache-2.0 | 1 bundled collaboration workflow | 仅索引 · 上游可访问 |
| [shuxidemosheng/dsh-skill-doctor](https://github.com/shuxidemosheng/dsh-skill-doctor) | 1 | DSH 技能与插件诊断基础设施，包含静态扫描、报告、可选安装门禁及外部技能挂载。 | MIT | 0 public leaf skills; diagnostic infrastructure | 仅索引 · 上游可访问 |
| [SimaAlexandru99/agentscan](https://github.com/SimaAlexandru99/agentscan) | 0 | 离线智能体配置检查工具，附一份供使用者检查 hooks、技能、MCP 和锁文件的公开指南。 | MIT | 1 consumer guide + configuration-linter infrastructure | 仅索引 · 上游可访问 |
| [stainless-code/verdict](https://github.com/stainless-code/verdict) | 1 | Verdict 本地代码审阅工作流，记录证据等级、覆盖检查与受保护的审阅发布。 | MIT | 1 review workflow; 1 docs guide excluded | 仅索引 · 上游可访问 |
| [tanle-mtr/dsh-plogin-plugin-recommender](https://github.com/tanle-mtr/dsh-plogin-plugin-recommender) | 3 | 配有自动检索和分类脚本、机器可读数据及双语页面的 DSH 插件发现目录。 | MIT | 0 bundled task skills; plugin-directory infrastructure | 仅索引 · 上游可访问 |
| [Wenston-dev/awesome-dsh-plugin](https://github.com/Wenston-dev/awesome-dsh-plugin) | 3 | 提供双语页面和机器可读数据的 DSH 插件发现目录，带来源聚合与未验证标签提示。 | MIT | 0 bundled task skills; plugin-catalog infrastructure | 仅索引 · 上游可访问 |
| [with-logic/crew](https://github.com/with-logic/crew) | 48 | Homecrew 是智能体技能包管理器，用暂存分发机制将所选技能目录安装到多个客户端位置。 | MIT | 0 bundled leaf skills; skill-package-manager infrastructure | 仅索引 · 上游可访问 |
| [zajca/pohunek](https://github.com/zajca/pohunek) | 8 | Pohunek 生成式消费操作指南，覆盖本地及覆盖网络代理会话和由所有者控制的动作。 | MIT | 1 canonical operating guide; 1 Hermes adapter and 12 maintenance guides separate | 仅索引 · 上游可访问 |
| [Zavragskiy/plan-ledger](https://github.com/Zavragskiy/plan-ledger) | 0 | 基于文件的计划跟踪工具，附一份供智能体续接任务并记录验收证据的工作流。 | MIT | 1 public plan-tracking workflow + CLI infrastructure | 仅索引 · 上游可访问 |
| [aignerdevelopment/harnessator](https://github.com/aignerdevelopment/harnessator) | 0 | 以代码管理固定版本技能、规则和 MCP 来源的配置工具，附一份采集残项处理指南。 | Apache-2.0 | 1 consumer workflow; 1 testdata sample excluded | 仅索引 · 上游可访问 |
| [chae-eunshin/rated-review-loop](https://github.com/chae-eunshin/rated-review-loop) | 0 | 代码审阅循环程序包，附一份基于证据提出发现并记录负责人评分的消费者指南。 | MIT | 1 public review workflow + rating-loop infrastructure | 仅索引 · 上游可访问 |
| [driftproofhq/driftproof](https://github.com/driftproofhq/driftproof) | 2 | 通过有无技能的对照运行和带日期哈希回执进行技能评测与回归的基础设施。 | Apache-2.0 | 0 claimed consumer SKILL leaves;1 evaluation example excluded | 仅索引 · 上游可访问 |
| [dshworks/awesome-dsh-plugins](https://github.com/dshworks/awesome-dsh-plugins) | 35 | 开放数据 DSH 扩展注册表，提供 schema、候选与拒绝队列及结构验证工具。 | MIT | 0 bundled leaf skills;extension-registry infrastructure | 仅索引 · 上游可访问 |
| [ExJtac/tokenstretch](https://github.com/ExJtac/tokenstretch) | 1 | Tokenstretch 手动费用检查与交接快捷技能的生成和配置基础设施。 | MIT | 1 skill-generation/setup integration; 3 generated manual shortcuts; 0 checked-in public leaves | 仅索引 · 上游可访问 |
| [Furox-Art/scientific-toolkit](https://github.com/Furox-Art/scientific-toolkit) | 3 | 带操作指南的科学工具 MCP 集成网关，区分来源发现、已安装包检查及本地、远端能力边界。 | Apache-2.0 | 1 gateway-operation guide; 0 new scientific-engine claims | 仅索引 · 上游可访问 |
| [fyodoriv/agentbrew](https://github.com/fyodoriv/agentbrew) | 0 | 带公开工作流目录、同步及共享来源元数据的智能体配置与技能管理工具。 | MIT | 49 source guide paths;10 fixtures +1 starter template excluded | 仅索引 · 上游可访问 |
| [imMamdouhaboammar/anti-slop-engineering](https://github.com/imMamdouhaboammar/anti-slop-engineering) | 3 | 静态工程门禁工具与模块化智能体指南集合，本次代表审阅资产来源记录流程。 | MIT | 39 canonical module guides;1 same-blob root view excluded | 仅索引 · 上游可访问 |
| [naiyixi/PureScience](https://github.com/naiyixi/PureScience) | 1 | 带内置技能目录及来源追踪方法基础设施的本地研究工作台，代表审阅可版本化的研究契约指南。 | Apache-2.0 AND MIT | 58 mixed catalogue entries +1 unmapped preview guide; 1 scoped representative | 仅索引 · 上游可访问 |
| [opencolony-ai/skill-bench](https://github.com/opencolony-ai/skill-bench) | 0 | 社区技能评测运行器，组织配对智能体试验、程序化结果与规则检查及独立提交回执。 | MIT | 0 new consumer-leaf claims;15 benchmark skill inputs | 仅索引 · 上游可访问 |
| [reeval-ai/reeval](https://github.com/reeval-ai/reeval) | 13 | Reeval 技能与评测编写基础设施，附公开的评测规则指南。 | Apache-2.0 | 3 public guides; 73 example/fixture/maintenance files excluded | 仅索引 · 上游可访问 |
| [royrao2007/mont-forge-pipeline](https://github.com/royrao2007/mont-forge-pipeline) | 0 | 工程技能再分发包，独立实现技能 provider、按需读取和九个生命周期工具。 | MIT | 45 bundled guide paths incl aliases/routers; 20 override copies excluded | 仅索引 · 上游可访问 |
| [SurveyMonkey/eslint-plugin-claude](https://github.com/SurveyMonkey/eslint-plugin-claude) | 0 | ESLint 插件，以可测规则检查 Claude 智能体配置和技能元数据。 | MIT | 0 public consumer skills;3 maintainer guides +46 fixture paths excluded | 仅索引 · 上游可访问 |
| [tanishq286/tq-forge](https://github.com/tanishq286/tq-forge) | 1 | 技能与智能体制作插件，包含脚手架、评分、晋升及状态工作流。 | MIT | 13 catalogued workflows; 5 extra source guides excluded | 仅索引 · 上游可访问 |
| [udayvarmora07/skills-manager](https://github.com/udayvarmora07/skills-manager) | 1 | 本地技能控制台，提供 CLI/Web 盘点、验证和备份，并附明确自愿安装的管理指南。 | MIT | 1 optional consumer example guide + management infrastructure | 仅索引 · 上游可访问 |
| [xhyccc/pohe-agent](https://github.com/xhyccc/pohe-agent) | 0 | 可移植的 harness 模式工具包，以三份指南组织检测、匹配及经审阅的演进规划。 | MIT | 3 public workflow guides + scanner/plan tooling | 仅索引 · 上游可访问 |
| [yuluod/SkillMate](https://github.com/yuluod/SkillMate) | 0 | 桌面与 CLI 技能管理器，附一份用于盘点、预览及按范围启用或接管技能的消费者指南。 | AGPL-3.0-or-later | 1 consumer guide + skill-manager infrastructure | 仅索引 · 上游可访问 |
| [abdumateen/skill-diag](https://github.com/abdumateen/skill-diag) | 0 | 本地技能诊断 CLI，检查 YAML、加载器兼容性、列表预算并输出路由健康报告。 | MIT | 0 | 仅索引 · 上游可访问 |
| [cdeust/ai-architect-mcp-spec](https://github.com/cdeust/ai-architect-mcp-spec) | 6 | 面向便携 MCP 宿主的确定性 PRD 章节和全文验证技能。 | MIT | 2 portable verifier skills in declared scope | 仅索引 · 上游可访问 |
| [coderaidershaun/super-rex](https://github.com/coderaidershaun/super-rex) | 0 | 具备按需技能库和哈希寻址能力的编排插件及 Rust 配套工具。 | MIT | 28 | 仅索引 · 上游可访问 |
| [haqaliz/assay](https://github.com/haqaliz/assay) | 0 | 提供权限范围、证据记录和判定策略的技能执行验证基础设施，另含 MCP 启动与工具检查及有限任务报告。 | Apache-2.0 | 0 | 仅索引 · 上游可访问 |
| [jkitchin/knowhow](https://github.com/jkitchin/knowhow) | 45 | 代理技能分发 CLI 与科学技能集合，覆盖材料计算、实验室自动化、研究和技术写作。 | MIT | 45 packaged public skills | 仅索引 · 上游可访问 |
| [lillycham/skillx](https://github.com/lillycham/skillx) | 0 | Haskell 编写的技能图编译与管理工具，提供分层披露、规范解析及图完整性检查。 | MIT | 0 | 仅索引 · 上游可访问 |
| [lql341/workbuddy-skill-pack](https://github.com/lql341/workbuddy-skill-pack) | 0 | 面向 WorkBuddy/SkillHub 导入包的技能及标准库 Python 打包器。 | MIT | 1 | 仅索引 · 上游可访问 |
| [nievesjesus/distill](https://github.com/nievesjesus/distill) | 0 | 在本地文档转换钩子旁安装生成式 Office 文档读取技能。 | Apache-2.0 | 1 generated consumer skill | 仅索引 · 上游可访问 |
| [opencue/cuecards](https://github.com/opencue/cuecards) | 8 | 提供原生检出指南的智能体配置档案与技能管理 CLI。 | MIT | 1 native checkout guide | 仅索引 · 上游可访问 |
| [rezzminator/tool-visibility-controller](https://github.com/rezzminator/tool-visibility-controller) | 2 | 按智能体可见性规则筛选智能体、技能和工具列表的 Claude Code 插件。 | MIT | 0 | 仅索引 · 上游可访问 |
| [sandstream/kit](https://github.com/sandstream/kit) | 1 | 开发者 CLI，随包分发独立审查、随机交互测试和安装前风险筛查技能。 | MIT | 3 | 仅索引 · 上游可访问 |
| [SashaMarchuk/marketplace-base](https://github.com/SashaMarchuk/marketplace-base) | 0 | 技能市场基础模板，提供双客户端清单生成、检查及四个可用示例插件。 | MIT | 4 installable example skills; no production-leaf claim | 仅索引 · 上游可访问 |
| [technobasant/evalproof](https://github.com/technobasant/evalproof) | 1 | 用于配对 LLM 评估与回归门禁的消费者技能模板。 | Apache-2.0 | 1 installable template | 仅索引 · 上游可访问 |
| [vlv-code/meta-project](https://github.com/vlv-code/meta-project) | 0 | 仓库上下文框架，提供九个流程技能及同步的智能体客户端视图。 | MIT | 9 | 仅索引 · 上游可访问 |
| [znlgis/dsh-opengis-skill](https://github.com/znlgis/dsh-opengis-skill) | 3 | 面向 DeepSeek Harness 的 OpenGIS 原生分发，沿用 44 个上游专题技能及 1 个流程索引，并加入独立维护的 provider 与逐技能执行适配。 | MIT | 44 | 仅索引 · 上游可访问 |
| [404kidwiz/skillrouter](https://github.com/404kidwiz/skillrouter) | 1 | 以 MCP 检索长尾技能库并保留小型预加载核心的本地技能路由器。 | MIT | 1 public routing skill; 49 raw SKILL.md paths include synthetic evaluation fixtures | 仅索引 · 上游可访问 |
| [777genius/universal-agent-plugins](https://github.com/777genius/universal-agent-plugins) | 18 | 提供原生客户端适配的多 Agent 插件及 Agent Skills 发现、安装和生命周期基础设施。 | Apache-2.0 | Skill infrastructure; 13 example sources, 15 generated example views, 8 test fixtures and 9 translated documentation pages excluded from leaf inventory | 仅索引 · 上游可访问 |
| [alicankorkmaz-sudo/capsule](https://github.com/alicankorkmaz-sudo/capsule) | 0 | 以配置档快照和应用技能、插件及指令的 Claude Code/Codex 能力管理器。 | MIT | 0 bundled SKILL.md skills; profile management infrastructure | 仅索引 · 上游可访问 |
| [Attacktive/omp-skilld](https://github.com/Attacktive/omp-skilld) | 1 | 后台刷新并选择性发布 GitHub 技能仓库的非官方 OMP 插件。 | MIT | 0 bundled SKILL.md; OMP update/distribution infrastructure | 仅索引 · 上游可访问 |
| [changeroa/skillar](https://github.com/changeroa/skillar) | 18 | 提供 MCP 客户端、校验加载和会话追踪的本地及自托管技能发现基础设施。 | MIT AND AGPL-3.0-only | 1 reviewed public discovery/loading router; 4 other client/subskill paths are not a certified remote leaf inventory | 仅索引 · 上游可访问 |
| [cheshireez/dsh-skill-hub](https://github.com/cheshireez/dsh-skill-hub) | 44 | 提供技能发现、审计、导入、来源固定及生命周期管理的 DeepSeek Harness GUI 中枢。 | MIT | 0 bundled SKILL.md; DSH skill management and audit plugin | 仅索引 · 上游可访问 |
| [chrono-meta/forge-harness](https://github.com/chrono-meta/forge-harness) | 33 | 为项目技能流程提供创作、治理和机械检查能力的元 harness 及插件工具集。 | MIT | 61 raw SKILL.md paths; infrastructure and one source workflow reviewed, no whole-library leaf audit asserted | 仅索引 · 上游可访问 |
| [cyligence-karim/vet-skills](https://github.com/cyligence-karim/vet-skills) | 0 | 查询技能安全结论、检索注册表并配置运行时守护的 CLI 与 MCP 客户端。 | MIT | 0 bundled SKILL.md; skill security and discovery infrastructure | 仅索引 · 上游可访问 |
| [dakotacolorado/honed](https://github.com/dakotacolorado/honed) | 1 | 支持命名空间发现、反馈和受控修订的自托管 MCP 技能库。 | MIT | Skill-serving infrastructure with 6 packaged starter SKILL.md files; 1 internal test workflow excluded | 仅索引 · 上游可访问 |
| [dallay/agentsync](https://github.com/dallay/agentsync) | 77 | 同步 Agent 配置并管理 SKILL.md 安装状态的 Rust CLI 与 npm 包装器。 | MIT | 0 public leaf inventory claimed; 25 raw SKILL.md paths are development/example assets | 仅索引 · 上游可访问 |
| [decimal-labs/decimalai-python](https://github.com/decimal-labs/decimalai-python) | 1 | 为既有运行时发现、解析、锁定和交付 Agent Skills 的 Python SDK 及包管理工具。 | MIT | 0 independently reviewed public leaf skills; 1 reference-app example and 42 test-fixture SKILL.md files excluded | 仅索引 · 上游可访问 |
| [EyKettle/pi-skill-tools](https://github.com/EyKettle/pi-skill-tools) | 0 | 提供技能发现、frontmatter 筛选和完整正文读取的 Pi 扩展。 | MIT | 0 bundled public SKILL.md skills; management infrastructure | 仅索引 · 上游可访问 |
| [fpavia111-creator/argus](https://github.com/fpavia111-creator/argus) | 0 | 离线审计 MCP 服务、技能文件和客户端配置供应链风险的扫描器及技能。 | MIT | 1 documented public audit skill; 10 raw SKILL.md paths include malicious fixtures | 仅索引 · 上游可访问 |
| [hbelmiro/striatum](https://github.com/hbelmiro/striatum) | 2 | 通过 OCI 注册表打包、版本化和分发技能、提示词及工作流并解析依赖的 CLI。 | Apache-2.0 | 0 independent public leaf skills; 5 demo SKILL.md files | 仅索引 · 上游可访问 |
| [hxlog/dsh-skills-tools](https://github.com/hxlog/dsh-skills-tools) | 1 | 扫描、导入并管理 Git 来源 Agent Skills 快照的 DeepSeek Harness 插件。 | MIT | 0 bundled SKILL.md skills; DSH skill management plugin | 仅索引 · 上游可访问 |
| [jayweihung/agentkit](https://github.com/jayweihung/agentkit) | 0 | 通过审批记录同步团队技能、规则、MCP 和插件的 shell/PowerShell 可移植 CLI。 | MIT | 0 bundled SKILL.md; team skill distribution infrastructure | 仅索引 · 上游可访问 |
| [jcorpac/skill-vault](https://github.com/jcorpac/skill-vault) | 0 | 通过活动层与归档层管理技能的可移植 Agent Skill 路由器及生命周期工具。 | MIT | 1 public routing skill | 仅索引 · 上游可访问 |
| [keiskeies/ai-db](https://github.com/keiskeies/ai-db) | 1 | 支持原生 Agent Skills 导入、检查及声明式入口执行的数据库 Agent 工作台。 | MIT | 0 checked-in SKILL.md; native client skill runtime infrastructure | 仅索引 · 上游可访问 |
| [luongnv89/asm](https://github.com/luongnv89/asm) | 974 | 提供本地发现、注册表解析、审计和受控安装的可脚本化多 Agent 技能管理器。 | MIT | Management infrastructure; 22 raw SKILL.md paths, no public leaf inventory asserted | 仅索引 · 上游可访问 |
| [NeoXider/neoxider-mcp-hub](https://github.com/NeoXider/neoxider-mcp-hub) | 1 | 以人工审批目录和单一能力工具按需代理 MCP 及本地技能的中枢。 | MIT | 0 independent public leaf skills; 1 bundled ML demonstration file | 仅索引 · 上游可访问 |
| [notsuhas/agent-backbone](https://github.com/notsuhas/agent-backbone) | 0 | 从 Git 同步 Agent 技能、完整插件、共享设置和指令的管理层。 | MIT | 0 bundled SKILL.md; skill/plugin synchronization infrastructure | 仅索引 · 上游可访问 |
| [oglimmer/plugin-skill-hosting](https://github.com/oglimmer/plugin-skill-hosting) | 3 | 通过 MCP 编辑技能、以版本化 Git 分发并提供技能审阅报告的自托管组织插件市场。 | MIT | 0 bundled SKILL.md; registry/marketplace infrastructure | 仅索引 · 上游可访问 |
| [org-quicko/skillset](https://github.com/org-quicko/skillset) | 10 | 为 Agent 技能提供发布、检索和安装能力的自托管注册表及 MCP/CLI 客户端。 | AGPL-3.0-only AND MIT | 0 bundled SKILL.md skills; registry infrastructure | 仅索引 · 上游可访问 |
| [portseif/skills-buddy](https://github.com/portseif/skills-buddy) | 2 | 发现本机 Agent 技能、追踪来源并管理更新的原生 macOS 应用。 | MIT | 0 bundled SKILL.md skills; native management client | 仅索引 · 上游可访问 |
| [samarthkombli-ops/skill-router](https://github.com/samarthkombli-ops/skill-router) | 1 | 以精选目录、任务维度选择和安装前审阅流程路由技能的指令型技能。 | MIT | 1 public routing skill | 仅索引 · 上游可访问 |
| [ShenQingchuan/skills](https://github.com/ShenQingchuan/skills) | 42 | 提供按配置档列举与关键词排名的渐进披露技能路由器及跨平台 CLI。 | MIT | 1 reviewed public router; 12 raw SKILL.md files | 仅索引 · 上游可访问 |
| [T-Crypt/skills-gate](https://github.com/T-Crypt/skills-gate) | 0 | 提供任务排名、隔离更新和技能草稿生成的本地 CLI、hook 及 MCP 技能库。 | MIT | 0 checked-in SKILL.md; gate skill is generated at runtime | 仅索引 · 上游可访问 |
| [wanshoulu/Skill-Hub](https://github.com/wanshoulu/Skill-Hub) | 0 | 带技能创作工作台、静态门禁、评测和 Agent 试运行服务的扩展注册表栈。 | Apache-2.0 | Skill infrastructure; 30 raw SKILL.md paths include templates, seeds and vendored upstream | 仅索引 · 上游可访问 |
| [WeiChens/virlen-app](https://github.com/WeiChens/virlen-app) | 2 | 带原生 Rust 技能发现和源码检查工具的 Tauri 桌面及无头 AI 客户端。 | MIT | 0 checked-in SKILL.md paths; native skill client infrastructure | 仅索引 · 上游可访问 |
| [zhuze580/skill-picker](https://github.com/zhuze580/skill-picker) | 1 | 通过 Python MCP 服务发现本机 Codex 技能并生成调用提示词的插件。 | MIT | 1 public routing skill; 2 mirrored SKILL.md files | 仅索引 · 上游可访问 |
| [13winged/arkha](https://github.com/13winged/arkha) | 0 | 带权限门控的原生 Python 技能 MCP 桥与技能注册界面的 Windows 本地 AI 客户端。 | LicenseRef-Arkha-Apache-Variant | Native skill-runtime infrastructure; 2 source SKILL.md files not certified as independent shipped leaves | 仅索引 · 上游可访问 |
| [1llum1n4t1s/Skilvella](https://github.com/1llum1n4t1s/Skilvella) | 0 | 通过 Rust 桌面注册表与 MCP 服务搜索、加载和读取已注册本地技能资源。 | MIT | 0 bundled SKILL.md; implemented registry/MCP infrastructure | 仅索引 · 上游可访问 |
| [Adam-S-Daniel/skills-evals](https://github.com/Adam-S-Daniel/skills-evals) | 1 | 提供有界内容摘要与上游技能排除实现的技能评测和结果仪表盘基础设施。 | Apache-2.0 | 0 public leaf inventory; 13 eval seed and 3 harness fixture SKILL.md paths | 仅索引 · 上游可访问 |
| [ansonli-dev/rigup](https://github.com/ansonli-dev/rigup) | 0 | 为项目生成编码 Agent 工作流并受控安装技能模板与工具集成的工具。 | MIT | Workflow infrastructure; 12 raw SKILL.md template/example paths not counted as independent mature leaves | 仅索引 · 上游可访问 |
| [genkit-ai/genkit-dart](https://github.com/genkit-ai/genkit-dart) | 176 | Genkit Dart 官方中间件，提供文件系统技能发现、提示元数据注入与 use_skill 延迟加载。 | Apache-2.0 | skill-loading infrastructure; 0 production leaf skills counted | 仅索引 · 上游可访问 |
| [hanzhcn/laohan-skillsdoctor](https://github.com/hanzhcn/laohan-skillsdoctor) | 3 | 只读检查技能来源、重复/孤儿、漂移及宿主使用证据的本地仪表盘。 | MIT | 0 bundled SKILL.md; skill audit infrastructure | 仅索引 · 上游可访问 |
| [harnessprotocol/harness-kit](https://github.com/harnessprotocol/harness-kit) | 11 | 带技能元数据提取实现的可移植 Agent harness 配置工具与插件市场。 | Apache-2.0 | 17 marketplace plugin entries; 28 raw SKILL.md paths are not summed as public leaves | 仅索引 · 上游可访问 |
| [Hissal/agent-skills-sync-unity](https://github.com/Hissal/agent-skills-sync-unity) | 0 | 为 Unity 项目同步锁定技能并恢复 Git 工作树快照的编辑器与独立 .NET 工具。 | MIT | 0 public task leaf inventory asserted; 7 raw SKILL.md files are internal guidance, duplicate view and fixtures | 仅索引 · 上游可访问 |
| [imboard-ai/ai-dossier](https://github.com/imboard-ai/ai-dossier) | 10 | 以 dossier 格式对 Agent 技能签名、版本化和分发的工具，包含实际校验和 CLI。 | AGPL-3.0 | 0 checked-in SKILL.md; dossier-format skill infrastructure | 仅索引 · 上游可访问 |
| [jersonboydmilan/Agent-Skills-Compendium](https://github.com/jersonboydmilan/Agent-Skills-Compendium) | 6 | 以 YAML 定义能力并通过实际导出器打包为可移植 SKILL.md 指令的注册表。 | MIT | 0 checked-in SKILL.md; 76 README-declared YAML definitions with on-demand export, not 76 validated native leaves | 仅索引 · 上游可访问 |
| [justincrich/agentic-rosetta](https://github.com/justincrich/agentic-rosetta) | 0 | 七项 Rosetta 知识库构建技能，含 Claude/Grok 插件视图、引擎研究与图谱写入及多客户端安装；不预装技术知识。 | MIT | 7 logical skills; 14 source views | 仅索引 · 上游可访问 |
| [majiayu000/claude-skill-registry-core](https://github.com/majiayu000/claude-skill-registry-core) | 25 | 发现、解析和发布 Agent 技能注册表元数据的规范源代码管线。 | MIT | 0 bundled SKILL.md; canonical registry pipeline implementation | 仅索引 · 上游可访问 |
| [Megatron-HQ/Megatron](https://github.com/Megatron-HQ/Megatron) | 2 | 为 Claude Code 提供技能清单、确定性检查、插件管理与使用分析的本地 Electron 应用。 | MIT | 0 public task leaf inventory asserted; 6 repository agent/development SKILL.md files excluded | 仅索引 · 上游可访问 |
| [nickthelegend/loom](https://github.com/nickthelegend/loom) | 13 | 实现本地技能发现、优先级和指令注入，并提供移动端工具视图的编程 Agent 控制面。 | MIT | 0 bundled SKILL.md; actual skill discovery/injection infrastructure | 仅索引 · 上游可访问 |
| [nrmeyers/agentalloy](https://github.com/nrmeyers/agentalloy) | 10 | 通过类型化指令解析器与 MCP 桥接提供技能选择和代码情报服务的本地上下文平台。 | MIT | 0 bundled SKILL.md; native pack/composition infrastructure, README corpus figures not certified as leaf inventory | 仅索引 · 上游可访问 |
| [oacerxone/skillxone](https://github.com/oacerxone/skillxone) | 0 | 提供静态评估、固定安装计划与公开目录路由技能的自托管 Agent Skills 市场。 | Apache-2.0 | 1 public routing skill plus implemented marketplace infrastructure | 仅索引 · 上游可访问 |
| [omdsh-dev/dsh-mnemon](https://github.com/omdsh-dev/dsh-mnemon) | 1,015 | 实现本地技能目录优先级、版本哈希、受控写入与演化支持的 DSH 技能源插件。 | MIT | 0 checked-in SKILL.md; implemented skill-management infrastructure | 仅索引 · 上游可访问 |
| [ro-rbl/plm-orchestrator](https://github.com/ro-rbl/plm-orchestrator) | 0 | 支持发现SKILL.md指令并按领域包应用的本机模型路由基础设施。 | MIT | Skill-host infrastructure; example leaf not counted | 仅索引 · 上游可访问 |
| [robertoatila/jarvis-skill-registry](https://github.com/robertoatila/jarvis-skill-registry) | 9 | 本地 Python/MCP 技能注册表，已实现检索与按需读取；静态审阅发现完整性验证和路径约束缺陷。 | LicenseRef-Jarvis-Apache-Variant | registry + 166 canonical source entries | 仅索引 · 上游可访问 |
| [sanchezrobertodev/kitkeeper](https://github.com/sanchezrobertodev/kitkeeper) | 0 | 检查 Claude Code 技能/插件、审阅更新并查看本地使用情况的跨平台桌面客户端。 | MIT | 0 bundled SKILL.md; native skill-management infrastructure | 仅索引 · 上游可访问 |
| [sehoon787/my-codex](https://github.com/sehoon787/my-codex) | 29 | Codex 技能展示与目录管理器，提供核心及可选分组、来源选择、配置快照和固定 vendor 内容物化。 | MIT | manager; 4 core sources + 1 override | 仅索引 · 上游可访问 |
| [sergical/skill-studio](https://github.com/sergical/skill-studio) | 2 | 基于 Rust 核心发现、诊断、停用和管理已安装 Agent 技能的桌面、CLI 及 MCP 应用。 | MIT | 0 public leaf inventory claimed; 15 raw SKILL.md paths are development/fixture files | 仅索引 · 上游可访问 |
| [sigistry/mcp-server](https://github.com/sigistry/mcp-server) | 0 | 提供插件/技能发现、SKILL.md 来源读取和安全评分卡查询的只读 MCP/REST 服务。 | MIT | 0 bundled SKILL.md; catalog/search infrastructure | 仅索引 · 上游可访问 |
| [thedavidweng/sukiru](https://github.com/thedavidweng/sukiru) | 2 | 协调官方技能安装器的 macOS 原生技能库归属检查与修复工具。 | AGPL-3.0 | 0 public leaf inventory asserted; 154 raw SKILL.md paths are fixtures/development material | 仅索引 · 上游可访问 |
| [trustabl/agent-reliability-analyzer](https://github.com/trustabl/agent-reliability-analyzer) | 88 | 提供本地扫描指令与独立精简插件载荷的静态 Agent／技能分析基础设施。 | Apache-2.0 | 2 canonical public skills plus 1 scoped distribution view; 16 testdata SKILL.md paths excluded | 仅索引 · 上游可访问 |
| [whyihaveyou/dsh-suite](https://github.com/whyihaveyou/dsh-suite) | 67 | 支持浏览、安装和更新技能源插件等目录条目的 DSH 插件商店实现。 | MIT | 0 bundled SKILL.md; plugin-store infrastructure, foreign catalog rows not counted as owned leaves | 仅索引 · 上游可访问 |
| [abhisri2090/aipm](https://github.com/abhisri2090/aipm) | 1 | 具备注册表 CLI 及 Cursor、Claude Code、Codex 实际安装分派的技能包管理器。 | Apache-2.0 | 0 counted production SKILL.md; 8 example/template entries | 仅索引 · 上游可访问 |
| [agentwik-labs/skillhawk](https://github.com/agentwik-labs/skillhawk) | 0 | 具备生产技能包校验、发布工具及公共与插件技能分发的注册表和 CLI。 | MIT | 37 public registry skills; 40 plugin views incl. 33 identical blobs | 仅索引 · 上游可访问 |
| [AkshatNaruka/aidentity](https://github.com/AkshatNaruka/aidentity) | 2 | 包含技能包安装脚本、来源元数据和逐来源许可记录的多源技能索引。 | MIT | 524 tree SKILL.md paths; imported bodies not treated as new original leaves | 仅索引 · 上游可访问 |
| [aniruddhaadak80/skillforge](https://github.com/aniruddhaadak80/skillforge) | 0 | 提供实际词法检索、启发式排名、技能包组合和 SKILL.md 输出端点的 Next.js 技能目录。 | MIT | 0 tree SKILL.md; generated catalog infrastructure | 仅索引 · 上游可访问 |
| [atlanai/ai-registry](https://github.com/atlanai/ai-registry) | 180 | 开放智能体注册表规范与 aireg CLI，提供版本固定、锁文件、多宿主安装及一个引导技能。 | Apache-2.0 | 1 onboarding skill; versioned example registries excluded | 仅索引 · 上游可访问 |
| [danieldeusing/seedr](https://github.com/danieldeusing/seedr) | 1 | 跨五种宿主安装技能等智能体资源的 CLI 与网页注册表。 | MIT | 17 registry skill paths; 8 contributor-maintenance skills excluded | 仅索引 · 上游可访问 |
| [feimacode/open-design-agent-kit](https://github.com/feimacode/open-design-agent-kit) | 1,146 | Open Design Agent Kit 通过公开工作流和精选模板路由技能，将设计目录接入编程智能体。 | MIT | 45 plugin routing entries (18 workflow routes + 27 explicit-only wrappers); mirrored/catalog copies excluded | 仅索引 · 上游可访问 |
| [GeoZcx/geoharness](https://github.com/GeoZcx/geoharness) | 1 | 通过 MCP 在执行地理算子 DAG 前验证契约的地理空间工作流技能。 | Apache-2.0 | 1 unique workflow; 2 client views | 仅索引 · 上游可访问 |
| [grimoire-rs/grimoire](https://github.com/grimoire-rs/grimoire) | 15 | 以 OCI 存储分发智能体配置、附带自有技能并按宿主格式落盘的包管理器。 | Apache-2.0 | 3 first-party catalog skills; maintenance and test copies excluded | 仅索引 · 上游可访问 |
| [Katta041/asitis-agent-tools](https://github.com/Katta041/asitis-agent-tools) | 4 | 通过 MCP、CLI 和插件分发的智能体指令文件检查器，含两个规范用法与字节保留技能。 | MIT | 2 canonical plugin skills; 1 Cursor mirror + 27 examples/fixtures excluded | 仅索引 · 上游可访问 |
| [Keith-CY/idx.md](https://github.com/Keith-CY/idx.md) | 7 | 通过 Markdown 索引定位智能体知识主题并核对 HEAD/BODY 完整性的发现路由技能。 | Apache-2.0 | 1 canonical discovery-router skill; 1 generated view excluded | 仅索引 · 上游可访问 |
| [lanbass869-cell/canari](https://github.com/lanbass869-cell/canari) | 0 | 对技能和插件注册表记录提供签名证明账本、查询与安装判定的策略引擎。 | Apache-2.0 | 0 production SKILL.md; attestation infrastructure | 仅索引 · 上游可访问 |
| [lennylabs/podium](https://github.com/lennylabs/podium) | 1 | 具备技能包边界发现与标准 YAML 元数据解码能力的智能体资源注册表。 | MIT | 0 production SKILL.md; 16 testdata fixtures excluded | 仅索引 · 上游可访问 |
| [marin-ai-tech/skillforge](https://github.com/marin-ai-tech/skillforge) | 3 | 具备实际技能校验和第三方入门包分发实现的自托管智能体资源注册表。 | PolyForm-Noncommercial-1.0.0 AND LicenseRef-SkillForge-Additional-Permissions-1.0 | 15 third-party starter-pack skills; 12 fixtures excluded | 仅索引 · 上游可访问 |
| [mengfanchun2017/ccconfig](https://github.com/mengfanchun2017/ccconfig) | 2 | 包含实际技能安装分派与来源、链接、状态盘点的 Claude Code 配置基础设施。 | MIT | 0 bundled SKILL.md; management infrastructure | 仅索引 · 上游可访问 |
| [OpenLinker-ai/openlinker-registry](https://github.com/OpenLinker-ai/openlinker-registry) | 0 | 独立 Go 注册表，支持托管和索引 Agent Skills、发现索引联邦及 MCP Registry 兼容读取。 | Apache-2.0 | 0 production SKILL.md; registry infrastructure | 仅索引 · 上游可访问 |
| [sebastienrousseau/agtmls](https://github.com/sebastienrousseau/agtmls) | 1 | 通过 Python 包分发工程技能、版本化领域包和跨宿主技能编写指导的注册表。 | Apache-2.0 OR MIT | 19 general skills + 14 noyalib skills; 4 fixtures/templates excluded | 仅索引 · 上游可访问 |
| [sebastienrousseau/agtmls-core](https://github.com/sebastienrousseau/agtmls-core) | 1 | 为 CLI、语言服务、MCP 和 WASM 提供技能结构分析的独立 Rust 引擎。 | Apache-2.0 OR MIT | 0 bundled SKILL.md; skill-analysis infrastructure | 仅索引 · 上游可访问 |
| [skilletmd/skillet](https://github.com/skilletmd/skillet) | 3 | 提供技能版本注册与跨宿主同步，并内置路由和创建技能的系统。 | Apache-2.0 | 11 public example-library skills + 2 CLI meta-skills | 仅索引 · 上游可访问 |
| [taccardoso/autoresearchprimitives](https://github.com/taccardoso/autoresearchprimitives) | 0 | 提供可加载技能及按元数据推导技能组成的实际工具的技能原语注册表。 | MIT | 1 loadable meta-skill; JSON primitive records and generated indexes separate | 仅索引 · 上游可访问 |
| [vstaln/gray-skills](https://github.com/vstaln/gray-skills) | 0 | 实现本地技能发现、调用偏好和按上下文预算裁剪目录的 Gray 插件。 | MIT | 0 bundled SKILL.md; discovery/runtime integration infrastructure | 仅索引 · 上游可访问 |
| [wufei-png/AgentRepoRouter](https://github.com/wufei-png/AgentRepoRouter) | 4 | 根据仓库元数据将编码任务路由到原生智能体 CLI 的可安装技能。 | MIT | 1 canonical router skill; 2 test fixtures excluded | 仅索引 · 上游可访问 |
| [yusing/skills-mgr](https://github.com/yusing/skills-mgr) | 3 | 按项目条件筛选技能并按需读取正文，包含原生 Rust 内容访问和 Go CLI。 | MIT | 0 bundled SKILL.md; local selection/discovery infrastructure | 仅索引 · 上游可访问 |
| [yyliucha/dsh-skill-switcher](https://github.com/yyliucha/dsh-skill-switcher) | 1 | 盘点技能并改写调用开关，实现启用、仅用户和停用三态的 DeepSeek Harness 插件。 | MIT | 0 bundled SKILL.md; invocation-control infrastructure | 仅索引 · 上游可访问 |
| [ankurhalder/codebase-snapshot](https://github.com/ankurhalder/codebase-snapshot) | 2 | 仓库快照 CLI，提供生成的代理技能、安装器和机器可读上下文契约。 | MIT | 0 stored SKILL.md; 1 rendered package | 仅索引 · 上游可访问 |
| [CalvinMagezi/hq](https://github.com/CalvinMagezi/hq) | 1 | Agent HQ 的 Claude Code 插件技能，用于共享知识库、任务租约、代理群委派和健康状态。 | MIT | 4 | 仅索引 · 上游可访问 |
| [charmbracelet/crush](https://github.com/charmbracelet/crush) | 29,127 | Crush 编程代理消费端，内嵌配置、钩子与 JSON 处理三个技能。 | FSL-1.1-MIT | 3 | 仅索引 · 上游可访问 |
| [cnzgray/orca-mattpocock-workflow](https://github.com/cnzgray/orca-mattpocock-workflow) | 2 | Orca 工单侧栏插件，提供可分发的需求/缺陷录入技能及不同客户端的技能调用手势。 | MIT | 2 | 仅索引 · 上游可访问 |
| [escwxyz/skills-re](https://github.com/escwxyz/skills-re) | 0 | 包含官方 CLI 安装、锁文件、客户端目标与按需发现端点的技能注册表。 | Apache-2.0 AND MIT | 0 | 仅索引 · 上游可访问 |
| [framerslab/agentos](https://github.com/framerslab/agentos) | 691 | AgentOS 技能运行引擎，提供 YAML 加载和平台/二进制资格筛选。 | Apache-2.0 | 0 | 仅索引 · 上游可访问 |
| [fungi-computer/truffle](https://github.com/fungi-computer/truffle) | 0 | Fungi 本地技能源实现，包含项目/个人/扩展优先级及按需支持文件读取。 | MIT | 0 | 仅索引 · 上游可访问 |
| [giantswarm/agent-manager](https://github.com/giantswarm/agent-manager) | 0 | 代理平台服务，提供技能发现、Git/OCI 不可变版本解析及 skill-manager 集成。 | Apache-2.0 | 0 | 仅索引 · 上游可访问 |
| [grimoire-rs/index](https://github.com/grimoire-rs/index) | 1 | 提供公开 OCI 技能/规则指针元数据及市场导出策略门的索引基础设施。 | Apache-2.0 AND CC0-1.0 | 0 | 仅索引 · 上游可访问 |
| [Ingenimax/agent-sdk-go](https://github.com/Ingenimax/agent-sdk-go) | 643 | 支持 YAML 技能包、渐进式加载和资源读取工具的 Go 技能库。 | MIT | 0 | 仅索引 · 上游可访问 |
| [kirodotdev/KiroCrew](https://github.com/kirodotdev/KiroCrew) | 4,993 | 提供按需技能加载的 Kiro Crew 消费端，随包分发写作、浏览器和运维工作流。 | Apache-2.0 | 43 shipped builtin packages; mixed roles | 仅索引 · 上游可访问 |
| [nyatsui/coagent.nvim](https://github.com/nyatsui/coagent.nvim) | 1 | Neovim 技能消费端，支持用户/项目技能发现、按需加载和会话级开关。 | MIT | 0 | 仅索引 · 上游可访问 |
| [opencck/mercurius-skill-creator](https://github.com/opencck/mercurius-skill-creator) | 0 | 适配 Mercurius 按需读取、任务对照与保存工具的俄语技能创作流程。 | MIT | 1 | 仅索引 · 上游可访问 |
| [PHPCraftdream/rush](https://github.com/PHPCraftdream/rush) | 0 | Rush 编程代理消费端，内嵌三个技能并提供独立维护的 npm 分发。 | FSL-1.1-MIT | 3 | 仅索引 · 上游可访问 |
| [sdkwork-ai/sdkwork-specs](https://github.com/sdkwork-ai/sdkwork-specs) | 0 | 带额外商业使用许可要求的 SDKWork 技能标准与校验工具（仅索引元数据）。 | LicenseRef-SDKWork-AGPL-Commercial-Restriction | 0 | 仅索引 · 上游可访问 |
| [bennwitt/repo-template](https://github.com/bennwitt/repo-template) | 1 | 提供仓库模板 CLI 与可按需链接、保留多源许可的版本化技能目录。 | MIT own code; vendored skill-specific terms | 193 catalog names;5 additional nested files not separately counted | 仅索引 · 上游可访问 |
| [cardene777/musubi](https://github.com/cardene777/musubi) | 0 | 用版本、指纹及声明式规则校验技能内容依赖的协议与工具。 | MIT | 0 public task leaves; 2 demonstration skills | 仅索引 · 上游可访问 |
| [coflounder/ilk](https://github.com/coflounder/ilk) | 0 | 以版本化项目流程层分发技能、指令、钩子与检查的工具。 | MIT | 32 distributable Markdown layer skill sources | 仅索引 · 上游可访问 |
| [inference-gateway/adl](https://github.com/inference-gateway/adl) | 33 | 定义技能来源与按需加载契约的 ADL 智能体规范，附生成项目编写指南。 | Apache-2.0 | 1 ADL authoring guide; schema/registry examples are not extra tasks | 仅索引 · 上游可访问 |
| [smartloop-labs/docent](https://github.com/smartloop-labs/docent) | 1 | 支持项目技能加载并内嵌两段编码生命周期指令的本地智能体工具。 | MIT | 2 embedded lifecycle instructions;0 standalone public task leaves | 仅索引 · 上游可访问 |
| [spiculedata/saiku](https://github.com/spiculedata/saiku) | 1,338 | Saiku 为分析助手提供磁盘 Markdown 技能注册与按需调用基础设施。 | Apache-2.0; EPL-1.0 third-party exception | 0 generic task packages; 1 demo seed; 2 contributor skills excluded | 仅索引 · 上游可访问 |
| [Valentain2345/opencode-market](https://github.com/Valentain2345/opencode-market) | 0 | 在 OpenCode Desktop 内检索和安装插件、MCP 与远程技能的市场基础设施。 | Apache-2.0 | 0 | 仅索引 · 上游可访问 |
| [xudukongju/skill-artifact-check](https://github.com/xudukongju/skill-artifact-check) | 0 | 离线核对技能发布包、安装目录与预期源文件的字节差异。 | MIT | 0 | 仅索引 · 上游可访问 |
| [KimDanwoo/my-fe-harness](https://github.com/KimDanwoo/my-fe-harness) | 0 | 面向前端框架的韩文约定插件，配有规则包、源码结构检查和手动调用的检查辅助。 | MIT | 4 skill entries; rules, hooks and generated templates excluded | 仅索引 · 上游可访问 |
| [leoleonel-jf/plugin-reviewer](https://github.com/leoleonel-jf/plugin-reviewer) | 0 | 用于采用插件前评估、并附可手动调用的本地治理台账看板的便携技能插件。 | MIT | 1 reviewer + 1 opt-in dashboard helper | 仅索引 · 上游可访问 |
| [matheuslessing/team-work-plugin](https://github.com/matheuslessing/team-work-plugin) | 2 | 将限定范围的工作树协作与带源码引用的项目记忆及技能维护配对的工程套件。 | MIT | 20 phase/helper entries across 2 plugins | 仅索引 · 上游可访问 |
| [scalixworld/scalix-marketplace](https://github.com/scalixworld/scalix-marketplace) | 0 | 为 Scalix 客户端提供由 Git 维护的静态市场，其中有四个同步的产品技能条目。 | MIT | 4 skill listings; 12 other listings | 仅索引 · 上游可访问 |
| [Tim-rppl/trust-pyramid](https://github.com/Tim-rppl/trust-pyramid) | 1 | 为编程智能体建立项目级质量流程，包含架构规则、运行证据与分阶段评审闸门。 | MIT | 1 | 仅索引 · 上游可访问 |
| [WItaZhang/project-map](https://github.com/WItaZhang/project-map) | 0 | 在浏览器图谱中交叉查看项目技能、智能体、工具与源码证据。 | MIT | 0 public task leaves | 仅索引 · 上游可访问 |
| [zhenxu138/skillcloud](https://github.com/zhenxu138/skillcloud) | 2 | 用于索引 Git 技能库并把所选技能投放到各项目智能体目录的 Go 命令行工具。 | MIT | 0 public task leaves; 2 test fixtures | 仅索引 · 上游可访问 |
| [aqkprogrammer/dowel-ui](https://github.com/aqkprogrammer/dowel-ui) | 0 | 根据组件目录生成 Claude Code 技能和项目参考文件的 React 组件 CLI。 | MIT | 0 | 仅索引 · 上游可访问 |
| [nattiini45/caotang](https://github.com/nattiini45/caotang) | 1 | 支持导入、审核和保存用户自有 Agent Skills 文件夹的本地写作工作区。 | MIT | 0 | 仅索引 · 上游可访问 |
| [BeakrHub/beakr-python](https://github.com/BeakrHub/beakr-python) | 0 | Beakr Python SDK 提供经身份验证的工作区技能包检索、导出与管理功能。 | Apache-2.0 | 0 | 仅索引 · 上游可访问 |
| [BeakrHub/beakr-typescript](https://github.com/BeakrHub/beakr-typescript) | 0 | Beakr TypeScript SDK 技能基础设施，提供类型化目录访问及独立的 Node 技能包导入导出。 | Apache-2.0 | 0 | 仅索引 · 上游可访问 |
| [darkrei08/pi-herdr-orchestration](https://github.com/darkrei08/pi-herdr-orchestration) | 1 | Pi 与 Herdr 任务编排技能，选择一条开发路线，并分阶段完成校验和交接。 | MIT | 3 source entries | 仅索引 · 上游可访问 |
| [gmmueller/agent-knowledge-core](https://github.com/gmmueller/agent-knowledge-core) | 0 | 将有来源标注的知识库编译成主题维基，并生成引用该维基的轻量技能入口。 | MIT | 0 shared task entries; 1 generated example | 仅索引 · 上游可访问 |
| [LE-VAI/designesy-org](https://github.com/LE-VAI/designesy-org) | 0 | 设计系统约定与界面质量门槛，MCP 工具可获取服务器生成的技能文档。 | MIT | 0 source skills; 1 documented generated export | 仅索引 · 上游可访问 |
| [LevyBytes/AI-skill-drafting](https://github.com/LevyBytes/AI-skill-drafting) | 1 | 便携技能编写包，覆盖触发词、参考资料、结构校验、变更分期和回归评估。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [ppTeyven/pi-function](https://github.com/ppTeyven/pi-function) | 1 | Pi 扩展，用于发现已安装技能和工具，并为当前任务选择受限工具集合。 | MIT | 0 standalone skills; 1 Pi extension | 仅索引 · 上游可访问 |
| [subgentic/coral](https://github.com/subgentic/coral) | 134 | Coral 编程智能体工作台，内置用于审核及加载本地可复用说明包的技能商店。 | Apache-2.0 | 0 | 仅索引 · 上游可访问 |
| [xqyww123/Isabelle-MCP](https://github.com/xqyww123/Isabelle-MCP) | 4 | Isabelle 定理证明器的 MCP 包，内含一项命令行会话、构建与组件使用技能。 | LGPL-2.1-or-later | 1 | 仅索引 · 上游可访问 |
| [andrewbartels1/SolidworksMCP-python](https://github.com/andrewbartels1/SolidworksMCP-python) | 116 | 带消费者指南的 SolidWorks MCP 包，用于原生会话中的零件、装配和图纸构建与验收。 | MIT | 1 | 仅索引 · 上游可访问 |
| [bonetrees/obsidian-multivault-mcp](https://github.com/bonetrees/obsidian-multivault-mcp) | 1 | 面向多个 Obsidian 笔记库的 MCP 集成及配套技能，支持查找、读取和带版本检查的笔记修改。 | MIT | 1 | 仅索引 · 上游可访问 |
| [cardene777/agent-shared](https://github.com/cardene777/agent-shared) | 0 | 面向多种开发智能体客户端部署共享技能目录、规则和 hooks 的公开 CLI。 | MIT | 0 | 仅索引 · 上游可访问 |
| [cyanheads/elevation-mcp-server](https://github.com/cyanheads/elevation-mcp-server) | 3 | 将海拔数据来源核对、路线剖面和区域起伏采样工作流随 MCP 服务发布。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [cyanheads/nasa-power-mcp-server](https://github.com/cyanheads/nasa-power-mcp-server) | 2 | 随 MCP 服务发布的 NASA POWER 消费者技能，用于选择太阳能、气象和农业气候历史查询并核对出处、时效与单位。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [dungnotnull/urban-noise-tree-barrier-planning-agent-skill](https://github.com/dungnotnull/urban-noise-tree-barrier-planning-agent-skill) | 5 | 以 Python 注册表协调城市植被隔声方案评估、情景产物与证据检查的领域智能体框架。 | MIT | 0 | 仅索引 · 上游可访问 |
| [Fireblossom/s2-duckdb-server](https://github.com/Fireblossom/s2-duckdb-server) | 0 | 用 DuckDB 服务查询 Semantic Scholar 快照中的论文元数据、引文和引用语境。 | MIT | 1 | 仅索引 · 上游可访问 |
| [GetStream/Agents](https://github.com/GetStream/Agents) | 8,218 | Stream Agents Go 后端，支持加载技能并按需读取指定的智能体指令及随附资源。 | Apache-2.0 | 0 | 仅索引 · 上游可访问 |
| [idfkit/idfkit](https://github.com/idfkit/idfkit) | 22 | 内含开发者技能的 EnergyPlus 模型工具包，用于基于模式检查和编写 IDF/epJSON 并接入模拟。 | MIT | 1 | 仅索引 · 上游可访问 |
| [podo/design-agent-skills](https://github.com/podo/design-agent-skills) | 35 | 面向无障碍和设计任务的技能发现目录，将需求路由到精选上游包。 | MIT | 6 routing catalogs; 165 pointer paths | 仅索引 · 上游可访问 |
| [qawolf/agent-plugins](https://github.com/qawolf/agent-plugins) | 0 | QA Wolf 官方预览插件，将测试客户端连接到托管工作流路由和工作区工具。 | MIT | 0 | 仅索引 · 上游可访问 |
| [skywallkee/freecad-mcp](https://github.com/skywallkee/freecad-mcp) | 0 | 面向参数化模型、可打印性、装配检测及 CAD 导出的 FreeCAD MCP 工作流。 | MIT | 1 | 仅索引 · 上游可访问 |
| [usetheokit/theokit-sdk](https://github.com/usetheokit/theokit-sdk) | 3 | TheoKit TypeScript 智能体运行时，另有技能注册表模块，支持包校验、解析版本和本地安装。 | Apache-2.0 | 0 | 仅索引 · 上游可访问 |
| [ZackLoken/tcip-agent](https://github.com/ZackLoken/tcip-agent) | 1 | 结合 MCP 和浏览器的树作物图像标注、模型评估与物候测量交付平台。 | Apache-2.0 | 0 | 仅索引 · 上游可访问 |
| [Atmosphere/atmosphere](https://github.com/Atmosphere/atmosphere) | 3,839 | Atmosphere JVM 运行时支持导入技能定义，通过 Maven 技能模块分发类路径中的 Agent 角色定义。 | Apache-2.0 | 16 | 仅索引 · 上游可访问 |
| [avalonreset/cto-legends](https://github.com/avalonreset/cto-legends) | 11 | 单入口技能路由和 CLI，用于按任务选择范围明确的模块、预览设置并按需读取其工作流。 | MIT | 1 | 仅索引 · 上游可访问 |
| [btsouth/toolport](https://github.com/btsouth/toolport) | 246 | 通过 Toolport CLI 核对编程 Agent 的技能链接、MCP 配置漂移、上下文预算和待批准修复。 | MIT | 1 | 仅索引 · 上游可访问 |
| [cordova-strategy/workflow-gates](https://github.com/cordova-strategy/workflow-gates) | 5 | 通过 Stow 和 Claude 插件分发的工作流工具包，覆盖证据评审、提交关卡与包版本检查。 | MIT | 43 | 仅索引 · 上游可访问 |
| [dimitriskl/mydevfactory](https://github.com/dimitriskl/mydevfactory) | 1 | MyDevFactory 工作流技能，通过文件化任务切片、可配置专业 Agent 和开发者签核推进计划、实施与复核。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Elecash/skillunit](https://github.com/Elecash/skillunit) | 1 | 用示例检查、源码测试证明和可选模型决策测试编写并验证 TypeScript Agent 技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [JStuBran/promptcov](https://github.com/JStuBran/promptcov) | 0 | Promptcov 工作流，用于度量系统提示词规则覆盖、对比重构方案并记录回归门槛。 | MIT | 1 | 仅索引 · 上游可访问 |
| [nanobpm/nano-coder](https://github.com/nanobpm/nano-coder) | 3 | 终端编程 Agent 的技能基础设施，支持分层 SKILL.md 发现、可选的 ai.lock 固定输入和按需加载。 | Apache-2.0 | 0 | 仅索引 · 上游可访问 |
| [NDCCCCCC/skillforge](https://github.com/NDCCCCCC/skillforge) | 0 | 基于 Go 的知识 Agent 运行时，提供可配置技能注册表、受规则约束的检索及写操作授权机制。 | Apache-2.0 | 0 | 仅索引 · 上游可访问 |
| [raimondasl/isitdone](https://github.com/raimondasl/isitdone) | 1 | 编程验收技能和 CLI，运行仓库配置的检查并生成绑定 Git 当前状态的回执。 | MIT | 1 | 仅索引 · 上游可访问 |
| [rpamis/comet](https://github.com/rpamis/comet) | 3,314 | Comet 可恢复开发工作流技能，在可追踪的 SDK 运行中组织规划、构建、验收和归档。 | MIT | 13 | 仅索引 · 上游可访问 |
| [SiliconCoderJames/MiderHive](https://github.com/SiliconCoderJames/MiderHive) | 2 | 本地多 Agent 协作运行时，通过 MCP 提供以 SQLite 为存储的技能注册表与调用台账。 | MIT | 0 | 仅索引 · 上游可访问 |
| [avalanche-run/avalanche](https://github.com/avalanche-run/avalanche) | 24 | 带 Agent Skills 加载器的 Python 数据管道 SDK，并提供构建含 Agent 步骤的类型化工作流技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [boranb/ennyn](https://github.com/boranb/ennyn) | 4 | Claude Code 插件与 Node CLI，提供项目初始化及可量化的评审和校验循环。 | MIT | 2 | 仅索引 · 上游可访问 |
| [mojomanyana/skill-harness](https://github.com/mojomanyana/skill-harness) | 2 | Pi 技能开发与评估工具，支持编写工作流、校准评审对照与比较有固定证据的结果。 | MIT | 1 | 仅索引 · 上游可访问 |
| [popovych-co/witness](https://github.com/popovych-co/witness) | 1 | 基于证据门禁的工程插件与 CLI，用六项技能串联构想、规格、设计、计划、实现和交付。 | MIT | 6 | 仅索引 · 上游可访问 |
| [rudr19/okproof](https://github.com/rudr19/okproof) | 1 | 将带标记的测试与事项验收证据关联，并报告验收标准是否通过的技能和 CLI。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [supercorp-ai/supercov](https://github.com/supercorp-ai/supercov) | 173 | 测试覆盖率与变异测试插件，将覆盖缺口转成可复现的回归测试，并可报告防御性代码质量问题。 | MIT | 2 | 仅索引 · 上游可访问 |
| [wxhou/openspec-playwright](https://github.com/wxhou/openspec-playwright) | 10 | 为多种编程编辑器生成端到端验证技能的 OpenSpec 和 Playwright 集成 CLI。 | MIT | 1 | 仅索引 · 上游可访问 |
| [yeisonrestrepo/code-conductor](https://github.com/yeisonrestrepo/code-conductor) | 22 | 为编程 Agent 配置规划、执行与校验规则的 CLI，附项目工作流技能和门禁状态视图。 | MIT | 23 | 仅索引 · 上游可访问 |
| [action-state-group/evidencebook-skills](https://github.com/action-state-group/evidencebook-skills) | 2 | Evidencebook 公开技能用于编译基于证据的评估，并运行已文档化的复核及条款包流程。 | Apache-2.0 | 4 | 仅索引 · 上游可访问 |
| [AftabIbrahimKazi/ai-dev-kit](https://github.com/AftabIbrahimKazi/ai-dev-kit) | 14 | 开发工具包从 Markdown 源文档生成可移植技能目录，本次核验 Astro 页面脚手架。 | MIT | 1 | 仅索引 · 上游可访问 |
| [CorvidLabs/chough](https://github.com/CorvidLabs/chough) | 1 | 开发工作流工具包，以一项可在项目中复用的技能串联交接、证据核对与人工交付审批。 | MIT | 1 | 仅索引 · 上游可访问 |
| [hannsxpeter/scriveno](https://github.com/hannsxpeter/scriveno) | 14 | 将写作工作流源命令打包为兼容客户端原生技能的工具集。 | MIT | profile-dependent | 仅索引 · 上游可访问 |
| [kattakath/skills](https://github.com/kattakath/skills) | 0 | Kattakath 稳定市场中可独立安装的 CI Watch 插件，用于跟踪与报告失败或待完成的检查。 | MIT | 1 | 仅索引 · 上游可访问 |
| [lutzseverino/repo-canon](https://github.com/lutzseverino/repo-canon) | 1 | 仓库采用清单，组合规则与指定的 Agent 工作流，并提供经批准的计划工作台。 | MIT | 24 | 仅索引 · 上游可访问 |
| [wolvever/skill-cli](https://github.com/wolvever/skill-cli) | 0 | 与 Go 命令行工具配套，发现并检查已配置的 MCP 和 OpenAPI 操作后调用已授权的工具。 | MIT | 1 | 仅索引 · 上游可访问 |
| [xvirobotics/metaskill](https://github.com/xvirobotics/metaskill) | 74 | 用于 Claude Code 的单项元技能，可按项目需求生成代理团队、独立角色或自定义技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [zocomputer/skills](https://github.com/zocomputer/skills) | 46 | Zo Computer 技能注册表，可按项选装官方文件、文档和图像工作流。 | MIT | 8 | 仅索引 · 上游可访问 |
| [jianantian/orchest](https://github.com/jianantian/orchest) | 0 | 以技能为中心的 Rust 代理运行时，提供 Python 与 TypeScript SDK、技能包加载及包内工具执行。 | MIT OR Apache-2.0 | skill infrastructure; 0 bundled SKILL.md leaves | 仅索引 · 上游可访问 |
| [neosoda/agent-commons](https://github.com/neosoda/agent-commons) | 1 | 本地技能与 MCP 配置中心，附带有界产品改进和 UX 评审两项原创技能。 | MIT | 2 | 仅索引 · 上游可访问 |
| [RidTheWann/RCoder-Skills](https://github.com/RidTheWann/RCoder-Skills) | 1 | 跨模型工程技能，提供有界仓库勘察、专长路由、本地上下文辅助与证据交接。 | MIT | 1 | 仅索引 · 上游可访问 |
| [shino369/kyoten](https://github.com/shino369/kyoten) | 13 | 跨智能体工作区基础设施，提供技能安装、链接与检查，并结合任务延续和本地记忆。 | ISC | infrastructure; 3 workspace skills | 仅索引 · 上游可访问 |
| [TheBlueHouse75/hermes-action-bridge](https://github.com/TheBlueHouse75/hermes-action-bridge) | 7 | 可移植委派技能与本地 MCP/CLI 桥接，用于已配置的 Hermes 技能、服务和异步操作。 | MIT | 1 | 仅索引 · 上游可访问 |
| [UnderleveledBuilder/awesome-story-skills](https://github.com/UnderleveledBuilder/awesome-story-skills) | 19 | 按叙事类型和工作流问题筛选双语项目目录的故事创作方法检索技能。 | CC0-1.0 | 1 retrieval skill | 仅索引 · 上游可访问 |
| [vladbutacu/agentkit](https://github.com/vladbutacu/agentkit) | 0 | 跨代理分发套件，包含领域路由、共享工程参考以及可选知识库工作流。 | MIT AND LicenseRef-OSNL-0.2 | 7 core routers + 1 optional vault router | 仅索引 · 上游可访问 |
| [AksharP5/skillsync](https://github.com/AksharP5/skillsync) | 2 | 以 GitHub 为后端的技能同步 CLI，支持设备分配、本地映射及独立的指令和插件配置。 | MIT | infrastructure; 0 bundled skills | 仅索引 · 上游可访问 |
| [Chase-Yi/api-call-guardrail](https://github.com/Chase-Yi/api-call-guardrail) | 0 | API 调用规划与每日用量记录技能，提供 Python、JavaScript 扫描、计价、计数及本地看板模板。 | MIT | 1 | 仅索引 · 上游可访问 |
| [go-steer/core-agent](https://github.com/go-steer/core-agent) | 9 | Go 智能体运行时，提供分范围 SKILL.md 发现、延迟加载、依赖过滤与权限控制。 | Apache-2.0 | infrastructure; 3 bundled setup meta-skills | 仅索引 · 上游可访问 |
| [VectorSpaceLab/AREX-Skill](https://github.com/VectorSpaceLab/AREX-Skill) | 359 | DisCo 技能基础设施及仓库来源科研技能库，提供按角色加载与逐级检索。 | Apache-2.0 AND MIT | infrastructure; leaf count not certified | 仅索引 · 上游可访问 |
| [xiaolai/nlpm](https://github.com/xiaolai/nlpm) | 160 | 自然语言工件检查与编写插件，提供约定、评分、测试和安全参考技能。 | ISC | 17 knowledge skills / 34 client copies | 仅索引 · 上游可访问 |
| [yxdwind/agent-skill-manager](https://github.com/yxdwind/agent-skill-manager) | 2 | 面向国产智能体客户端的本地技能管理 CLI，支持安装、同步、审计、清单与更新。 | MIT | infrastructure; 0 bundled task skills | 仅索引 · 上游可访问 |
| [adham-2002/agent-hangar](https://github.com/adham-2002/agent-hangar) | 0 | 提供共享技能库、项目部署、预设与操作技能的桌面技能管理器。 | MIT | 1 | 仅索引 · 上游可访问 |
| [bug-ops/mcp-execution](https://github.com/bug-ops/mcp-execution) | 48 | 基于类型化 MCP SDK 与保存脚本生成 Claude 风格技能包的工具。 | MIT OR Apache-2.0 | infrastructure; 0 bundled public skills | 仅索引 · 上游可访问 |
| [bunpai/dsh-skillclaw](https://github.com/bunpai/dsh-skillclaw) | 0 | 支持共享技能仓、按需加载、召回及会话沉淀的 DSH 桥接插件。 | MIT | infrastructure; 0 bundled skills | 仅索引 · 上游可访问 |
| [checkfu/checkfu](https://github.com/checkfu/checkfu) | 1 | 在会话工作区中校验并挂载技能包的自托管智能体运行时。 | Apache-2.0 | infrastructure; 0 bundled skills | 仅索引 · 上游可访问 |
| [duyplus2022/agent-guardrails-lite](https://github.com/duyplus2022/agent-guardrails-lite) | 0 | 两个代理验证技能，配有 Python 辅助程序，用于 Markdown 风险模式检查及按清单核验状态证据。 | MIT | 2 | 仅索引 · 上游可访问 |
| [everruns/everruns](https://github.com/everruns/everruns) | 72 | 提供 Everruns 操作技能及可安装 Resend 插件的 Rust 智能体运行时。 | MIT | 2 | 仅索引 · 上游可访问 |
| [jigomit/nonprofit-ai-supervision](https://github.com/jigomit/nonprofit-ai-supervision) | 0 | 导入公益Agent Skills并记录任务复核级别与批准历史的应用基础设施。 | MIT | 0 | 仅索引 · 上游可访问 |
| [learningmatter-mit/AtomisticSkillsBenchmark](https://github.com/learningmatter-mit/AtomisticSkillsBenchmark) | 1 | 通过 Harbor 对比带技能和不带技能科研代理的评测基础设施。 | Apache-2.0 | 0 | 仅索引 · 上游可访问 |
| [letta-ai/letta-code](https://github.com/letta-ai/letta-code) | 3,935 | 内置技能并支持智能体级安装、跨注册表发现的有状态智能体 CLI。 | Apache-2.0 AND MIT | 26 | 仅索引 · 上游可访问 |
| [luochang212/skill-zoo](https://github.com/luochang212/skill-zoo) | 137 | 用于发现、安装、编辑与归档智能体技能的桌面及 CLI 基础设施。 | MIT | infrastructure; 0 bundled public skills | 仅索引 · 上游可访问 |
| [NoteNerdOfficial/ai-skills-manager](https://github.com/NoteNerdOfficial/ai-skills-manager) | 29 | 在 Obsidian 桌面端发现、整理并跨编程工具链接技能的管理库。 | MIT | infrastructure; 0 bundled skills | 仅索引 · 上游可访问 |
| [octos-org/octos](https://github.com/octos-org/octos) | 769 | 内含技能管理、应用技能包及文档资源的可嵌入 Rust 智能体运行时。 | Apache-2.0 | 19 | 仅索引 · 上游可访问 |
| [OpenPeach-ai/dgc](https://github.com/OpenPeach-ai/dgc) | 1 | 内置工作流技能并支持可移植技能安装的 Python 编程智能体框架。 | Apache-2.0 | 28 | 仅索引 · 上游可访问 |
| [Ztqing4Agents/dsh-skill-panel](https://github.com/Ztqing4Agents/dsh-skill-panel) | 3 | 统一管理本地、内置及市场技能的 DSH 面板。 | MIT | infrastructure; 0 bundled public skills | 仅索引 · 上游可访问 |

## 5. 其他值得索引的技能库

| 仓库 | Stars | README 摘要 | 许可 | 技能数 | 采编 |
|---|---:|---|---|---|---|
| [anthropics/claude-cookbooks](https://github.com/anthropics/claude-cookbooks) | 52,358 | Claude API cookbook（笔记本/教程），不是 SKILL.md 技能库；作为官方学习材料索引。 | README 未单列 SPDX | 教程而非技能 | 仅索引 · 上游可访问 |
| [UditAkhourii/neuroarxiv](https://github.com/UditAkhourii/neuroarxiv) | 417 | 写新架构前先检索 arXiv 先验的技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Socialpranker/deepdive](https://github.com/Socialpranker/deepdive) | 393 | Claude Code 十二阶段结构化深度研究技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [aigorahub/elves](https://github.com/aigorahub/elves) | 218 | 多批次自主开发/研究过夜技能（跨模型）。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Vuk97/forward-implementation-first](https://github.com/Vuk97/forward-implementation-first) | 163 | 先交付实现、再验证的反簿记拖延技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [SeanEllyJames/deep-research-skill](https://github.com/SeanEllyJames/deep-research-skill) | 201 | 强调判断而非堆砌信息的深度调研技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [MrZoyo/deslop-GPT](https://github.com/MrZoyo/deslop-GPT) | 97 | 删除优先：去测试膨胀与验证剧场的技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [nagisanzenin/engram](https://github.com/nagisanzenin/engram) | 1,422 | Engram：基于证据的学习引擎（课程/回忆验证/FSRS），可作 agent skill。 | MIT | 引擎 | 仅索引 · 上游可访问 |
| [snflkd/fluent-korean](https://github.com/snflkd/fluent-korean) | 1,291 | fluent-korean：让 Claude Code 输出清晰流利韩语的 output-style 插件。 | MIT | 1 | 仅索引 · 上游可访问 |
| [alexgreensh/attention-span](https://github.com/alexgreensh/attention-span) | 1,094 | Attention Span：ADHD 友好的 agent 输出风格包（Claude/Codex 等）。 | AGPL-3.0 | 风格 | 仅索引 · 上游可访问 |
| [fivetaku/fablize](https://github.com/fivetaku/fablize) | 896 | Fablize：让 Claude 像 Fable 一样强调完成/证据/验证的插件。 | MIT | 插件 | 仅索引 · 上游可访问 |
| [seyedehsanhadi/sloptrim](https://github.com/seyedehsanhadi/sloptrim) | 210 | sloptrim：本地 AI 写作腔调检测器（Claude Code 插件，零依赖）。 | Apache-2.0 | 插件 | 仅索引 · 上游可访问 |
| [codingSamss/all-my-ai-needs](https://github.com/codingSamss/all-my-ai-needs) | 12 | Claude Code + Codex 双平台 dotfiles：统一管理 skills/agents/hooks。 | NOASSERTION | dotfiles | 仅索引 · 上游可访问 |
| [aaddrick/attention-control](https://github.com/aaddrick/attention-control) | 111 | 面向 ADHD 读者的代理输出纪律技能/插件：空管式字段化回复（ACTION/EDIT/STATE/NEXT）。 | MIT | 插件 | 仅索引 · 上游可访问 |
| [MrMarudi/academy-coach](https://github.com/MrMarudi/academy-coach) | 22 | Claude Academy 实操教练插件：academy-learn + academy-review 两技能对照官方最佳实践。 | MIT | 2 | 仅索引 · 上游可访问 |
| [NiazMorshed2007/jev-review](https://github.com/NiazMorshed2007/jev-review) | 122 | 本地优先 MCP 插件 + jev-review 技能：用 TypeSafe Jev 做持续多维代码质量打分。 | MIT | 1 | 仅索引 · 上游可访问 |
| [dbreunig/building-with-jev-skill](https://github.com/dbreunig/building-with-jev-skill) | 104 | 教代理设计/调试 TypeSafe Jev Choice/Score/Noul 问题的单技能；npx skills add 与 Claude 插件。 | NOASSERTION | 1 | 仅索引 · 上游可访问 |
| [Da7-Tech/SureForge](https://github.com/Da7-Tech/SureForge) | 110 | 纯指令 Agent Skill：研究→提问→计划→验证→独立评审（light/standard/full）；npx skills add Da7-Tech/SureForge。 | MIT | 1 | 仅索引 · 上游可访问 |
| [kerpopule/hermes-jev-skills](https://github.com/kerpopule/hermes-jev-skills) | 44 | 八个 TypeSafe Jev Agent Skills（路由/记忆/压缩/技能选择/电脑操控），适配 Hermes/Claude/Codex；python install.py。 | MIT | 8 | 仅索引 · 上游可访问 |
| [Consensys/repo-security-review](https://github.com/Consensys/repo-security-review) | 20 | 防御性多阶段 Claude Code 仓库安全审计技能（密钥/OWASP/依赖/PR 模式）；克隆到 ~/.claude/skills。 | NOASSERTION | 1 | 仅索引 · 上游可访问 |
| [revfactory/harness](https://github.com/revfactory/harness) | 9,098 | 元技能：设计领域专属代理团队并生成技能；插件市场安装。 | Apache-2.0 | 1+ | 仅索引 · 上游可访问 |
| [0xNyk/council-of-high-intelligence](https://github.com/0xNyk/council-of-high-intelligence) | 4,532 | 多视角结构化决策审议技能（议会/三人组）；插件市场安装。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [undefined-ui/second-brain-os](https://github.com/undefined-ui/second-brain-os) | 820 | 自维护 AI 第二大脑：指南、起始库与代理技能；复制到 .claude/skills。 | MIT | 多 | 仅索引 · 上游可访问 |
| [Jiansen/clear-output-skill](https://github.com/Jiansen/clear-output-skill) | 0 | 在保留含义、不确定性和技术字面量的前提下选择文字或图解形式的中英混合表达技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [poferraz/systematic-innovation](https://github.com/poferraz/systematic-innovation) | 0 | 用于生成不同因果机制的创新选项，并保留系统约束的通用技能。 | MIT | 1 | 仅索引 · 上游可访问 |

## 6. 名称不含 skill / agent 的技能库（本轮追加）

仓库名往往是方法论、产品或梗。判定依据是 README：可安装的 SKILL.md / Claude 插件市场 / `npx skills add`。

| 仓库 | Stars | README 摘要 | 许可 | 技能数 | 采编 |
|---|---:|---|---|---|---|
| [Nanako0129/sepia](https://github.com/Nanako0129/sepia) | 1,875 | 去 AI 腔写作 Agent Skill（叙事结构优先）；`npx skills add Nanako0129/sepia`，Claude/Codex/Grok/Antigravity 原生插件。仓库名无 skill。 | MIT | 1 + 4 操作包装 | 仅索引 · 上游可访问 |
| [Vincentwei1021/video-talkcraft](https://github.com/Vincentwei1021/video-talkcraft) | 602 | 口播视频动效 Agent Skill：字级配音同步 + 79 动效卡 + Remotion；`npx skills add Vincentwei1021/video-talkcraft`。仓库名无 skill。 | PolyForm Noncommercial 1.0.0 | 1 | 仅索引 · 上游可访问 |
| [inkboard/system-atlas](https://github.com/inkboard/system-atlas) | 391 | 架构讨论→可交互等轴测 atlas 的 Agent Skill；`npx skills add inkboard/system-atlas`。仓库名无 skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [kunchenguid/vision](https://github.com/kunchenguid/vision) | 310 | 从仓库历史起草并压力测试 VISION.md 的 Agent Skill；`npx skills add kunchenguid/vision`。仓库名无 skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [hopechen067/MapStage](https://github.com/hopechen067/MapStage) | 279 | 地图投影/地形调参器+可安装mapstage Skill；仓库名无skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [bybit-exchange/svg-diagram](https://github.com/bybit-exchange/svg-diagram) | 218 | 手写SVG架构/流程/时序图Skill+svg-lint；npx skills add。V2EX。仓库名无skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [yschimke/compose-ai-tools](https://github.com/yschimke/compose-ai-tools) | 110 | Compose Preview→PNG CLI，附Claude skills供Agent看UI；仓库名无skill。 | Apache-2.0 | 3 | 仅索引 · 上游可访问 |
| [Kayforkind/reimagine-it](https://github.com/Kayforkind/reimagine-it) | 39 | HTML→更强独立页CLI+Agent Skill/插件；仓库名无skill。 | MIT | 7 | 仅索引 · 上游可访问 |
| [V-Songbird/foreman](https://github.com/V-Songbird/foreman) | 34 | Claude插件：跨会话项目计划保活；仓库名无skill。 | MIT | 5 | 仅索引 · 上游可访问 |
| [nidhinjs/prompt-master](https://github.com/nidhinjs/prompt-master) | 12,368 | 为任意AI工具写准提示词的Claude Skill；零额外token宣传。仓库名无skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [neilsonnn/image-blaster](https://github.com/neilsonnn/image-blaster) | 4,841 | 图像→世界Skillset for Claude。仓库名无skill。 | MIT | 多 | 仅索引 · 上游可访问 |
| [gotalab/cc-sdd](https://github.com/gotalab/cc-sdd) | 3,652 | Spec-driven长期自治实现框架；附可安装Skills。仓库名无skill。 | MIT | 多 | 仅索引 · 上游可访问 |
| [jangviktor-web/nihaixia](https://github.com/jangviktor-web/nihaixia) | 2,803 | 倪海厦视角中医Agent Skill（伤寒/金匮/针灸等）。`npx skills add`。仓库名无skill。 | None | 1+ | 仅索引 · 上游可访问 |
| [romainsimon/paperasse](https://github.com/romainsimon/paperasse) | 2,369 | 法国官僚流程专项Agent Skills（会计/公证等）。仓库名无skill。 | MIT | 多 | 仅索引 · 上游可访问 |
| [JuneYaooo/nihaisha-nishi-tcm](https://github.com/JuneYaooo/nihaisha-nishi-tcm) | 2,050 | 倪海厦中医课程Agent Skill：检索/方证穴位/笔记与板书证据。仓库名无skill。 | None | 1+ | 仅索引 · 上游可访问 |
| [nateherkai/scroll-craft](https://github.com/nateherkai/scroll-craft) | 1,804 | 高端沉浸式滚动驱动网站构建Agent Skill。仓库名无skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [lennney/stop-that-shit](https://github.com/lennney/stop-that-shit) | 1,568 | Stop That Shit：拦截无需求哈希/校验和乱造的Hook+Skill Guard。仓库名无skill。 | MIT | 多 | 仅索引 · 上游可访问 |
| [lyra81604/zhengxi-views](https://github.com/lyra81604/zhengxi-views) | 1,546 | 可溯源郑希投研Agent Skill（公开观点+基金数据打分）。仓库名无skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [MrGeDiao/shuorenhua](https://github.com/MrGeDiao/shuorenhua) | 1,428 | 说人话：中文优先去AI味改写Skill（Codex/Claude）。仓库名无skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [wuji-labs/nopua](https://github.com/wuji-labs/nopua) | 1,387 | 用尊重/关怀激发AI潜能的Skill（找Bug等）。仓库名无skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [noobnooc/agent](https://github.com/noobnooc/agent) | 1,378 | 个人主页式Agent Skills合集。仓库名无skill。 | MIT | 多 | 仅索引 · 上游可访问 |
| [pyang5166/gbro-collage-broll](https://github.com/pyang5166/gbro-collage-broll) | 1,250 | 半调纸拼贴B-roll生成Skill（三闸门审批）。仓库名无skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [huytieu/COG-second-brain](https://github.com/huytieu/COG-second-brain) | 1,170 | 自演进第二大脑：33 skills/10 agents/CRM闭环。仓库名无skill。 | MIT | 33 | 仅索引 · 上游可访问 |
| [Anionex/agent-vision-toolkit](https://github.com/Anionex/agent-vision-toolkit) | 1,162 | 纯文本模型看图工具箱与技能（多图/UI还原/GUI自动化）。仓库名无skill。 | MIT | 多 | 仅索引 · 上游可访问 |
| [SpaceZephyr/creator-buddy](https://github.com/SpaceZephyr/creator-buddy) | 1,109 | 跨平台内容搜索/创作者分析编排Agent Skills。仓库名无skill。 | MIT | 多 | 仅索引 · 上游可访问 |
| [shang-zhu/violin](https://github.com/shang-zhu/violin) | 1,055 | 开源视频翻译Skill。仓库名无skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [917Dhj/DeepPaperNote](https://github.com/917Dhj/DeepPaperNote) | 1,034 | 单篇论文深读与高质量笔记Agent Skill。仓库名无skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [agiwhitelist/auteur](https://github.com/agiwhitelist/auteur) | 1,019 | 像导电影一样导网站的Claude Skill。仓库名无skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [bitjaru/styleseed](https://github.com/bitjaru/styleseed) | 943 | 设计风格种子/品味Skill。仓库名无skill。 | MIT | 1+ | 仅索引 · 上游可访问 |
| [gitroomhq/postiz-agent](https://github.com/gitroomhq/postiz-agent) | 446 | Postiz 社媒排期 Agent（Claude/OpenClaw Skills）。 | Other | 1+ | 仅索引 · 上游可访问 |
| [frmoretto/stream-coding](https://github.com/frmoretto/stream-coding) | 96 | Stream Coding 方法论与官方 SKILL.md。 | Other | 1+ | 仅索引 · 上游可访问 |
| [mahmoudilyan/marmoui](https://github.com/mahmoudilyan/marmoui) | 41 | Marmo UI 组件库配套 Claude Skills/插件。 | Other | 1+ | 仅索引 · 上游可访问 |
| [swaylq/humanize-chinese](https://github.com/swaylq/humanize-chinese) | 14 | 中文 AI 文本去痕迹 Skill。 | MIT | 2 | 仅索引 · 上游可访问 |
| [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) | 120,526 | 「懒惰的高级工程师」技能/插件：YAGNI 梯子，少写代码；`/plugin marketplace add`，附带 6 条 slash 技能。 | MIT | 6 条命令技能 | 仅索引 · 上游可访问 |
| [JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman) | 102,351 | 压缩 agent 输出（及输入代理）的技能；`npx skills add JuliusBrussee/caveman`，宣称适配 30+ agent。 | MIT（技能）/ BSL-1.1（引擎） | 技能+命令套件 | 仅索引 · 上游可访问 |
| [garrytan/gstack](https://github.com/garrytan/gstack) | 131,059 | Garry Tan 的 Claude Code 虚拟工程团队：23 个角色 slash 命令 + 8 个工具，全 Markdown。 | MIT | 23 专家 + 8 工具 | 仅索引 · 上游可访问 |
| [OthmanAdi/planning-with-files](https://github.com/OthmanAdi/planning-with-files) | 26,575 | 文件化规划技能：task_plan/findings/progress 落盘，hooks 每轮注入；`npx skills add`，60+ agent。 | MIT | 规划技能 | 仅索引 · 上游可访问 |
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 124,042 | UI/UX 设计智能技能：192 条推理规则、可安装到 Claude/Cursor 等；marketplace + CLI。 | MIT | UI/UX 技能 | 仅索引 · 上游可访问 |
| [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify) | 113,737 | `/graphify` 技能：把代码/文档/PDF 建成可查询知识图谱（tree-sitter 本地解析）。 | 未在 README 首页单列 SPDX | `/graphify` 技能 | 仅索引 · 上游可访问 |
| [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | 83,508 | Anti-slop 前端审美技能：design-taste-frontend 等约 13 条。 | MIT | 约 13 | 仅索引 · 上游可访问 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | 64,828 | 前端设计技能：1 技能 + 23 命令 + 61 检测规则；impeccable install 与 Claude 插件市场。 | Apache-2.0 | 1 技能 + 23 命令 | 仅索引 · 上游可访问 |
| [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | 43,656 | HeyGen HTML→MP4 视频框架，附 20 条 Agent Skills（hyperframes 路由器）。 | Apache-2.0 | 20 | 仅索引 · 上游可访问 |
| [tt-a1i/archify](https://github.com/tt-a1i/archify) | 42,971 | 架构图 Agent Skill：把代码/系统描述编成可交互 HTML/SVG。 | MIT | 1 | 仅索引 · 上游可访问 |
| [blader/humanizer](https://github.com/blader/humanizer) | 39,789 | 去 AI 腔写作技能，35 条维基模式。 | MIT | 1 | 仅索引 · 上游可访问 |
| [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) | 29,375 | 39 种编辑向图示类型技能，输出独立 HTML+SVG，面向 Claude Code/Codex/Pi。 | README 未单列 SPDX | 39 图示类型 | 仅索引 · 上游可访问 |
| [mvanhorn/last30days-skill](https://github.com/mvanhorn/last30days-skill) | 60,945 | /last30days 跨 Reddit/X/YouTube/HN/Polymarket 的近期研究技能，marketplace + npx skills add；仓库名无 agent。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Nutlope/hallmark](https://github.com/Nutlope/hallmark) | 27,843 | Together AI 反 AI-slop 设计技能：21 主题 + 57 闸门；npx skills add nutlope/hallmark。仓库名无 skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [guillaumemeyer/watermarks-remover](https://github.com/guillaumemeyer/watermarks-remover) | 20,100 | Agent Skill + 纯标准库 Python 服务：剥离多厂商 AI 溯源水印（文本/文件），面向自有内容隐私。仓库名无 skill。 | 未在首页单列 SPDX | 1 + 服务 | 仅索引 · 上游可访问 |
| [shadcn/improve](https://github.com/shadcn/improve) | 9,059 | `/improve` 审计技能：用强模型出可执行计划、从不改源码；`npx skills add shadcn/improve`。仓库名无 skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [oso95/scroll-world](https://github.com/oso95/scroll-world) | 8,916 | 滚动飞越落地页技能：Claude 插件市场 + `npx skills add`；Monid/Higgsfield 生成连贯镜头。仓库名无 skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [petergyang/no-ai-slop](https://github.com/petergyang/no-ai-slop) | 6,810 | 写作去 AI 腔技能（20+ 模式），保留个人声线；`npx skills add` + Codex 插件。仓库名无 skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [diffusionstudio/lottie](https://github.com/diffusionstudio/lottie) | 5,387 | Text-to-Lottie 技能：`npx skills add diffusionstudio/lottie`，在 coding agent 中生成可交付 Lottie。仓库名无 skill。 | 未在首页单列 SPDX | 1 | 仅索引 · 上游可访问 |
| [AminBlg/SimpleEnglish](https://github.com/AminBlg/SimpleEnglish) | 3,121 | ASD-STE100 简化技术英语写作技能；`npx skills add` + Claude/Codex 插件，带基准评测。仓库名无 skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [kwakseongjae/oh-my-design](https://github.com/kwakseongjae/oh-my-design) | 478 | `oh-my-design-cli` 安装设计系统工作流：23 skills + 440+ 参考 DESIGN.md；适配 Claude/Codex/Cursor。仓库名无 skill。 | MIT | 23 | 仅索引 · 上游可访问 |
| [NanmiCoder/open-image-prompts](https://github.com/NanmiCoder/open-image-prompts) | 236 | 开源视觉提示词档案 + 2 个可安装 Agent Skills；`npx skills add NanmiCoder/open-image-prompts`。仓库名无 skill。 | MIT（数据另见 DATA_LICENSE） | 2 | 仅索引 · 上游可访问 |
| [plannotator/effective-html](https://github.com/plannotator/effective-html) | 2,892 | 自包含 HTML 制品技能 6 条：html/design-artifact/wireframe/prototype/plan/diagram；npx skills add plannotator/effective-html。仓库名无 skill。 | MIT | 6 | 仅索引 · 上游可访问 |
| [Forward-Future/loopy](https://github.com/Forward-Future/loopy) | 3,090 | Loop Library 可安装 loopy 技能：发现/审计/运行有界 agent loop；npx skills add Forward-Future/loopy --skill loopy。仓库名无 skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [feicaiclub/video-spec-builder](https://github.com/feicaiclub/video-spec-builder) | 948 | 视频分镜导演技能：问答直到写出 video-spec.md，再交给 HyperFrames；npx skills add feicaiclub/video-spec-builder。仓库名无 skill。 | MIT | 1 | 仅索引 · 上游可访问 |
| [miqdadbadjuber/anti-slop](https://github.com/miqdadbadjuber/anti-slop) | 707 | 反 AI-slop 过滤器 6 条（core/ui/copy/human/mobile/code）；npx skills add + Claude/Codex/Antigravity 插件。与 no-ai-slop/hallmark 独立。仓库名无 skill。 | MIT | 6 | 仅索引 · 上游可访问 |
| [Owl-Listener/designer-skills](https://github.com/Owl-Listener/designer-skills) | 2,478 | 设计师技能套件前门：241 skills + 91 commands / 33 plugins；`/plugin marketplace add Owl-Listener/designer-skills`。 | MIT | 241 | 仅索引 · 上游可访问 |
| [Owl-Listener/ai-design-skills](https://github.com/Owl-Listener/ai-design-skills) | 166 | AXD 套件 44 skills / 6 plugins（model-interaction 到 prompt-architecture）；Claude/Gemini 插件。 | MIT | 44 | 仅索引 · 上游可访问 |
| [Owl-Listener/inclusive-design-skills](https://github.com/Owl-Listener/inclusive-design-skills) | 98 | 包容性设计 40 skills / 6 plugins；`/plugin marketplace add Owl-Listener/inclusive-design-skills`。 | MIT | 40 | 仅索引 · 上游可访问 |
| [mcollina/skills](https://github.com/mcollina/skills) | 1,908 | Matteo Collina Node.js 技能库 11 条（fastify/node/oauth/typescript 等），SKILL.md 集合。 | MIT | 11 | 仅索引 · 上游可访问 |
| [MicrosoftDocs/Agent-Skills](https://github.com/MicrosoftDocs/Agent-Skills) | 731 | Microsoft Learn Azure Agent Skills：193 条 + VS Code/Claude/Codex 插件市场。 | CC BY 4.0 / MIT | 193 | 仅索引 · 上游可访问 |
| [microsoft/Dataverse-skills](https://github.com/microsoft/Dataverse-skills) | 216 | Microsoft Dataverse 官方 9 条技能插件（Copilot/Claude/Codex/Cursor）。 | MIT | 9 | 仅索引 · 上游可访问 |
| [microsoft/cat-agent-skills](https://github.com/microsoft/cat-agent-skills) | 62 | Microsoft CAT 技能画廊：Cowork/Copilot Studio/Scout 可下载 SKILL.md 市场。 | MIT | 市场 | 仅索引 · 上游可访问 |
| [vinayaklatthe/microsoft-security-skills](https://github.com/vinayaklatthe/microsoft-security-skills) | 170 | Microsoft Security 88 条技能；`npx skills add` / APM；Defender/Sentinel/Entra/Purview。 | MIT | 88 | 仅索引 · 上游可访问 |
| [K-Dense-AI/science-superpowers](https://github.com/K-Dense-AI/science-superpowers) | 316 | 科研 Superpowers 重实现：16 条预注册方法论技能；Claude/Cursor/Codex/Gemini/OpenCode/Antigravity。 | MIT | 16 | 仅索引 · 上游可访问 |
| [K-Dense-AI/mimeographs](https://github.com/K-Dense-AI/mimeographs) | 120 | 80 位专家 SKILL.md；`npx skills add K-Dense-AI/mimeographs`。 | MIT | 80 | 仅索引 · 上游可访问 |
| [ghostsecurity/skills](https://github.com/ghostsecurity/skills) | 405 | Ghost Security 官方 AppSec 插件市场 8 条（SCA/SAST/DAST/secrets）。 | Apache-2.0 | 8 | 仅索引 · 上游可访问 |
| [obra/superpowers-skills](https://github.com/obra/superpowers-skills) | 745 | Superpowers 社区可编辑技能库（已归档）；由 superpowers 插件自动 clone。 | 见仓库 | community | 仅索引 · 上游已归档 |
| [NeoLabHQ/context-engineering-kit](https://github.com/NeoLabHQ/context-engineering-kit) | 1,516 | Context Engineering Kit 插件市场：SDD/reflexion 等；Claude/Gemini/OpenCode/Cursor/Antigravity。 | GPL-3.0 | marketplace | 仅索引 · 上游可访问 |
| [mhattingpete/claude-skills-marketplace](https://github.com/mhattingpete/claude-skills-marketplace) | 668 | Claude Code 工程工作流插件市场 ~17 skills（git/test/review/docs）。 | Apache-2.0 | ~17 | 仅索引 · 上游可访问 |
| [haunchen/n8n-skills](https://github.com/haunchen/n8n-skills) | 392 | n8n 工作流技能包：1 条 SKILL.md 覆盖 545 nodes + 20 templates。 | MIT | 1 pack | 仅索引 · 上游可访问 |
| [zxkane/aws-skills](https://github.com/zxkane/aws-skills) | 359 | AWS Claude 插件市场：CDK/SST/cost/serverless/AgentCore；`npx skills add zxkane/aws-skills`。 | MIT | 6 | 仅索引 · 上游可访问 |
| [PostHog/skills](https://github.com/PostHog/skills) | 60 | PostHog 官方技能插件市场（integration/feature-flags/all）；`/plugin marketplace add PostHog/skills`。 | MIT | marketplace | 仅索引 · 上游可访问 |
| [antonbabenko/terraform-skill](https://github.com/antonbabenko/terraform-skill) | 2,322 | Terraform/OpenTofu 技能；`npx skills add antonbabenko/terraform-skill`；Claude/Cursor/Codex/Gemini/OpenCode。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [sunchaokun/PPT-Design-Skill](https://github.com/sunchaokun/PPT-Design-Skill) | 1,185 | 可编辑 PPTX 设计技能：Build/FreeStyle/VI 三模式 + installer（OpenCode/Claude/Codex）。 | 见仓库 | 1 pack | 仅索引 · 上游可访问 |
| [czlonkowski/n8n-skills](https://github.com/czlonkowski/n8n-skills) | 6,171 | n8n-mcp 配套 14 条 Claude 技能 + 路由/hooks；`/plugin install czlonkowski/n8n-skills`。 | MIT | 14 | 仅索引 · 上游可访问 |
| [n8n-io/skills](https://github.com/n8n-io/skills) | 474 | n8n 官方 13 条能力技能 + using-n8n-skills-official；Claude/Codex/OpenCode 插件 + npx skills add n8n-io/skills。 | Apache-2.0 | 13+meta | 仅索引 · 上游可访问 |
| [earthtojake/text-to-cad](https://github.com/earthtojake/text-to-cad) | 14,190 | CAD/CAE/CAM 技能库 12 条（cad/urdf/sdf/gcode 等）；`npx skills add earthtojake/text-to-cad`。 | MIT | 12 | 仅索引 · 上游可访问 |
| [xstongxue/best-skills](https://github.com/xstongxue/best-skills) | 2,751 | 中文高质量 SKILL.md 合集：论文/专利/drawio/公众号/前端/开发五步法。 | 见仓库 | ~14 | 仅索引 · 上游可访问 |
| [daymade/claude-code-skills](https://github.com/daymade/claude-code-skills) | 1,373 | Claude Code 生产技能市场（skill-creator 加固叉）；MIT。 | MIT | marketplace | 仅索引 · 上游可访问 |
| [alibaba/skill-up](https://github.com/alibaba/skill-up) | 816 | 阿里巴巴 Agent Skills 评测/演化 CLI + skill-upper；`npx skills add alibaba/skill-up`。 | Apache-2.0 | eval CLI | 仅索引 · 上游可访问 |
| [wpsnote/wpsnote-skills](https://github.com/wpsnote/wpsnote-skills) | 174 | WPS 笔记官方技能市场：笔记/创作/学习/长篇等 30+ 条；`/plugin marketplace add wpsnote/wpsnote-skills`。 | 见仓库 | 30+ | 仅索引 · 上游可访问 |
| [stripe/ai](https://github.com/stripe/ai) | 1,788 | Stripe 官方 Agent Skills/插件；`npx skills add https://docs.stripe.com`。 | MIT | 官方技能/插件 | 仅索引 · 上游可访问 |
| [payloadcms/skills](https://github.com/payloadcms/skills) | 151 | Payload 官方 2 条（开发规范 + cms-migration）。 | MIT | 2 | 仅索引 · 上游可访问 |
| [livekit/agent-skills](https://github.com/livekit/agent-skills) | 66 | LiveKit 官方语音技能 2 条（agents/simulations）。 | MIT | 2 | 仅索引 · 上游可访问 |
| [ant-design/antd-skill](https://github.com/ant-design/antd-skill) | 133 | Ant Design 官方 2 条（antd v6/Pro/X + CLI）。 | README 未单列 SPDX | 2 | 仅索引 · 上游可访问 |
| [longbridge/skills](https://github.com/longbridge/skills) | 52 | 长桥官方 13 条行情/持仓技能；npx skills + Claude/Codex 插件。 | MIT | 13 | 仅索引 · 上游可访问 |
| [smartcontractkit/chainlink-agent-skills](https://github.com/smartcontractkit/chainlink-agent-skills) | 125 | Chainlink 官方 6 条（CRE/CCIP/Feeds/Streams/ACE/VRF）。 | README 未单列 SPDX | 6 | 仅索引 · 上游可访问 |
| [video-db/skills](https://github.com/video-db/skills) | 120 | VideoDB 官方视频感知技能（ingest/search/edit/stream）。 | 见 LICENSE | 官方技能包 | 仅索引 · 上游可访问 |
| [marswaveai/skills](https://github.com/marswaveai/skills) | 78 | ListenHub/Cola 官方内容技能 13+（播客/TTS/图视频）。 | MIT | 13+ | 仅索引 · 上游可访问 |
| [labring/sealos-skills](https://github.com/labring/sealos-skills) | 78 | Sealos 官方 8 条部署/数据库/S3/canvas；npx skills + 插件。 | MIT | 8 | 仅索引 · 上游可访问 |
| [opensearch-project/opensearch-agent-skills](https://github.com/opensearch-project/opensearch-agent-skills) | 51 | OpenSearch 官方 6 条搜索/可观测/云部署技能。 | Apache-2.0 | 6 | 仅索引 · 上游可访问 |
| [op7418/guizang-ppt-skill](https://github.com/op7418/guizang-ppt-skill) | 25,525 | 歸藏 HTML PPT：杂志/瑞士双视觉 + 演讲者模式。 | AGPL-3.0 | 1 pack | 仅索引 · 上游可访问 |
| [tanweai/pua](https://github.com/tanweai/pua) | 19,571 | PUA/PIP 高能动技能（多宿主 SKILL.md + 插件）。仓库名无 skill。 | MIT | 多宿主 1 引擎 | 仅索引 · 上游可访问 |
| [muratcankoylan/Agent-Skills-for-Context-Engineering](https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering) | 17,916 | 上下文工程技能约 17 条 + 插件市场；Claude/Cursor/Codex。 | MIT | 约 17 | 仅索引 · 上游可访问 |
| [dontbesilent2025/dbskill](https://github.com/dontbesilent2025/dbskill) | 9,883 | dontbesilent 商业/内容 31 条中文技能。 | CC BY-NC 4.0 | 31 | 仅索引 · 上游可访问 |
| [kangarooking/cangjie-skill](https://github.com/kangarooking/cangjie-skill) | 9,405 | 仓颉：把书/长视频/播客蒸馏成可调用 Skill Pack 的元技能。 | MIT | 1 元技能 | 仅索引 · 上游可访问 |
| [open-gsd/gsd-core](https://github.com/open-gsd/gsd-core) | 9,054 | GSD Core：跨宿主 spec-driven / 上下文工程循环；`npx @opengsd/gsd-core`。仓库名无 skill。 | MIT | SDD 框架 | 仅索引 · 上游可访问 |
| [CloudAI-X/threejs-skills](https://github.com/CloudAI-X/threejs-skills) | 3,227 | Three.js 技能 10 条（fundamentals→interaction）；SKILL.md 集合。 | MIT | 10 | 仅索引 · 上游可访问 |
| [yetone/native-feel-skill](https://github.com/yetone/native-feel-skill) | 1,903 | 跨平台桌面原生感架构技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [superdesigndev/superdesign-skill](https://github.com/superdesigndev/superdesign-skill) | 500 | Superdesign UI/演示/图形技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [yan-labs/serenity-aleabitoreddit](https://github.com/yan-labs/serenity-aleabitoreddit) | 475 | Serenity AI/半导体供应链研究技能。仓库名无 skill。 | README 未单列 SPDX | 1 | 仅索引 · 上游可访问 |
| [existential-birds/beagle](https://github.com/existential-birds/beagle) | 80 | Beagle 技能市场：Python/Go/Rust/Elixir/React/iOS 审查。 | README 未单列 SPDX | marketplace | 仅索引 · 上游可访问 |
| [Leonxlnx/unlazy](https://github.com/Leonxlnx/unlazy) | 3,084 | Depth Tree 反懒惰完成纪律技能（验收闸门）。 | MIT | 1 | 仅索引 · 上游可访问 |
| [s0xDk/refactoring-ui-skill](https://github.com/s0xDk/refactoring-ui-skill) | 530 | Refactoring UI 书中机械设计规则技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [LunarXuan/image-prompt-reverse](https://github.com/LunarXuan/image-prompt-reverse) | 298 | 高保真图像提示词逆向工程技能。 | GPL-3.0 | 1 | 仅索引 · 上游可访问 |
| [aaronyi97/image-story-video-wizard](https://github.com/aaronyi97/image-story-video-wizard) | 267 | 确认门控的图文故事视频制作技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [camilleroux/genart-skill](https://github.com/camilleroux/genart-skill) | 137 | 确定性哈希种子生成艺术 Claude 插件技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [hi-nikola/hand-drawn-explainer-video-nikola](https://github.com/hi-nikola/hand-drawn-explainer-video-nikola) | 108 | 中文手绘知识讲解视频 Codex Skill。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [QuZhan51496/paper2anything](https://github.com/QuZhan51496/paper2anything) | 406 | 论文 PDF 转幻灯/海报等的技能包。 | Apache-2.0 | 5 | 仅索引 · 上游可访问 |
| [panggungunvibe/atutun-xhs-cover](https://github.com/panggungunvibe/atutun-xhs-cover) | 393 | 闃垮洡鍥ら鏍煎皬绾功灏侀潰鎻愮ず璇嶇敓鎴?skill | 其他 | 多 | 仅索引 · 上游可访问 |
| [i18next/i18next-cli](https://github.com/i18next/i18next-cli) | 235 | i18next 统一高性能 CLI（含 Agent Skills）。 | 其他 | 多 | 仅索引 · 上游可访问 |
| [bergside/design-md-figma](https://github.com/bergside/design-md-figma) | 149 | Figma plugin that extracts local style guidelines and generates DESIGN… | MIT | 5 | 仅索引 · 上游可访问 |
| [LcpMarvel/feishu-whiteboard-pro](https://github.com/LcpMarvel/feishu-whiteboard-pro) | 57 | A Claude Code / agent skill for building genuinely designed,… | 其他 | 多 | 仅索引 · 上游可访问 |
| [jinyh/nsfc-xai-review](https://github.com/jinyh/nsfc-xai-review) | 18 | NSFC AI+鑷劧绉戝浜ゅ弶鏂瑰悜鍩洪噾鐢宠涔﹀嚱璇勮嚜鏌?Skill | 其他 | 多 | 仅索引 · 上游可访问 |
| [avelikiy/great_cto](https://github.com/avelikiy/great_cto) | 89 | great_cto：把 Claude Code 跑成 70 专家流水线的治理/门禁 harness。 | MIT | 70 agents | 仅索引 · 上游可访问 |
| [feitangyuan/onetake](https://github.com/feitangyuan/onetake) | 1,056 | 一镜到底动态影片 Agent Skill（产品发布/演示），带连续性校验。 | PolyForm-Noncommercial-1.0.0 | 1 | 仅索引 · 上游可访问 |
| [moguzbulbul/blueprint-animation](https://github.com/moguzbulbul/blueprint-animation) | 350 | Claude Design 技能：用蓝图绘制方式讲解 before→after UX 重设计动画。 | CC-BY-NC-4.0 | 1 | 仅索引 · 上游可访问 |
| [YeJe-cpu/SeeCut](https://github.com/YeJe-cpu/SeeCut) | 178 | 口播/数字人自动精剪技能流水线，输出短视频（可选剪映草稿）。 | Unknown | 多 | 仅索引 · 上游可访问 |
| [oil-oil/oil-ui](https://github.com/oil-oil/oil-ui) | 49 | 把 Agent UI 设计能力推向极致的技能；npx skills add 安装。 | Unknown | 1 | 仅索引 · 上游可访问 |
| [oil-oil/video-editor](https://github.com/oil-oil/video-editor) | 36 | 智能口播粗剪技能：停顿/空白检测、LLM 剔口误与软导出；npx skills add。 | Unknown | 1 | 仅索引 · 上游可访问 |
| [Finderchangchang/brewreel](https://github.com/Finderchangchang/brewreel) | 113 | 精酿 BrewReel：从产品简报生成竖版宣传片的 DSH/Remotion 技能包（适配 DeepSeek）。 | Unknown | 多 | 仅索引 · 上游可访问 |
| [pengchujin/livecanvas](https://github.com/pengchujin/livecanvas) | 85 | 一句话生成带封面与动画的 iOS Live 图的 Agent Skill；npx skills add。 | Unknown | 1 | 仅索引 · 上游可访问 |
| [ferndesk/no-slop-motion](https://github.com/ferndesk/no-slop-motion) | 86 | 发布/品牌影片 Agent Skill：十道质检门，对抗 AI 烂大街动态。 | MIT | 1 | 仅索引 · 上游可访问 |
| [tomsen02/oss-audit](https://github.com/tomsen02/oss-audit) | 83 | 只读 OSS 审计 Agent Skill：从外部贡献者视角评估 GitHub 项目。 | MIT | 1 | 仅索引 · 上游可访问 |
| [alchaincyf/huashu-flash](https://github.com/alchaincyf/huashu-flash) | 81 | 闪电.skill 网站提速技能：先量再证后爬，棘轮只许变好；npx skills add。 | Unknown | 1 | 仅索引 · 上游可访问 |
| [ScrapeGraphAI/just-scrape](https://github.com/ScrapeGraphAI/just-scrape) | 64 | AI 网页抓取 CLI，附 agentskills.io 兼容 SKILL.md，可供编码代理经 skills.sh 安装。 | MIT | 1 | 仅索引 · 上游可访问 |
| [kostja94/bricks](https://github.com/kostja94/bricks) | 61 | 面向 Agent 的实现感知 UI 组件契约技能，便于按项目原生落地组件。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Lincoln504/pi-research](https://github.com/Lincoln504/pi-research) | 59 | 网页研究引擎：提供独立 Agent Skill（Claude Code/Codex）与 pi 扩展。 | MIT | 1 | 仅索引 · 上游可访问 |
| [nuyoah-ai-works/nuyoah-outfit-asset-generator](https://github.com/nuyoah-ai-works/nuyoah-outfit-asset-generator) | 56 | 从服装参考图生成整套与拆件资产板的 MIT Skill；npx skills add。 | MIT | 1 | 仅索引 · 上游可访问 |
| [natdexterra/source-synthesis](https://github.com/natdexterra/source-synthesis) | 0 | 基于证据分级的资料综合，含考古历史及医学科学预设，产出可追溯的主张清单。 | MIT | 1 | 仅索引 · 上游可访问 |
| [KreerC/ACCESSIBILITY.md](https://github.com/KreerC/ACCESSIBILITY.md) | 32 | 由无障碍实践者整理的开发与测试技能，包含残障使用者的实践经验。 | MIT | 2 | 仅索引 · 上游可访问 |
| [angri450/Nong.Dev.Net](https://github.com/angri450/Nong.Dev.Net) | 0 | 经 GitHub/GitCode 分发的开发工具包，含 Bash、PowerShell、.NET、Gitee 与 GitCode 技能；属于通用开发工具。 | Apache-2.0 | 10 | 仅索引 · 上游可访问 |
| [ZimoLiao/scholaraio](https://github.com/ZimoLiao/scholaraio) | 577 | 学术 Agent 工作环境，附论文流程及 OpenFOAM、GROMACS、LAMMPS、Quantum ESPRESSO 科学运行技能。 | MIT | 44 | 仅索引 · 上游可访问 |
| [toby/flashback](https://github.com/toby/flashback) | 7 | 设计史技能，从公开历史档案检索指定年份的字体、配色与视觉参考。 | MIT | 1 | 仅索引 · 上游可访问 |
| [fcon-tech/portolan](https://github.com/fcon-tech/portolan) | 1 | 代码库测绘产品，捆绑可安装 Portolan 技能、MCP 接入及可追溯架构图。 | MIT | 1 | 仅索引 · 上游可访问 |
| [leap-laboratories/discovery-engine](https://github.com/leap-laboratories/discovery-engine) | 7 | Leap Laboratories 表格模式发现服务，附 Agent Skill 与 MCP/SDK 指南；托管执行属于独立服务。 | MIT | 1 | 仅索引 · 上游可访问 |
| [nraford7/art-direct](https://github.com/nraford7/art-direct) | 9 | 艺术指导技能，将文档等内容整理为视觉方向、图像提示词与制作简报。 | MIT | 1 | 仅索引 · 上游可访问 |
| [D4Vinci/Scrapling](https://github.com/D4Vinci/Scrapling) | 88,162 | 使用 Scrapling 的自适应解析、浏览器渲染、隐身抓取与爬虫框架采集网页。 复审：0.4.15→0.5：浏览器CLI统一fetch和StealthySession，增加open Shadow DOM穿透与ai-targeted | BSD-3-Clause | 1 | 仅索引 · 上游可访问 |
| [casey/just](https://github.com/casey/just) | 36,313 | 按 just 命令运行器的语法与任务模式编写和维护 justfile。 | CC0-1.0 | 1 | 仅索引 · 上游可访问 |
| [t8y2/dbx](https://github.com/t8y2/dbx) | 27,019 | 查看 DBX 数据库连接与结构，运行有限只读查询，并生成 DBML 和数据库结构文档。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [datamodel-code-generator/datamodel-code-generator](https://github.com/datamodel-code-generator/datamodel-code-generator) | 4,042 | 使用 datamodel-codegen 将 API 模式与结构化数据生成 Python 数据模型，并提供按 Agent 安装技能的入口。 | MIT | 1 | 仅索引 · 上游可访问 |
| [hyperb1iss/unifly](https://github.com/hyperb1iss/unifly) | 272 | 通过 Unifly CLI 管理和诊断 UniFi 网络，使用与版本匹配的离线命令及工作流指南。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [MUKE-coder/grit](https://github.com/MUKE-coder/grit) | 144 | 使用 Grit 生成器、脚手架、插件及框架工作流构建 Go 与 React 应用。 | MIT | 1 | 仅索引 · 上游可访问 |
| [madeyoga/AuthEndpoints](https://github.com/madeyoga/AuthEndpoints) | 122 | 集成 ASP.NET Core Identity 认证 API，覆盖密码、Cookie、JWT 和通行密钥流程。 | MIT | 1 | 仅索引 · 上游可访问 |
| [avivsinai/jenkins-cli](https://github.com/avivsinai/jenkins-cli) | 94 | 通过 jk 命令行客户端管理 Jenkins 上下文、任务、构建、日志与管理操作。 复审： | MIT | 1 | 仅索引 · 上游可访问 |
| [NomaDamas/MinSync](https://github.com/NomaDamas/MinSync) | 58 | 通过 MinSync、本地或远程嵌入以及混合检索，为 Markdown 工作区添加增量语义索引。 复审：新增无模型/API key时用init --embedder none，以BM25-only索引和搜索的明确fallback | MIT | 1 | 仅索引 · 上游可访问 |
| [avivsinai/bitbucket-cli](https://github.com/avivsinai/bitbucket-cli) | 246 | 通过 bkt 管理 Bitbucket Cloud 或 Data Center 的仓库、拉取请求、流水线、权限与 Webhook。 | MIT | 1 | 仅索引 · 上游可访问 |
| [preetsuthar17/hextaui](https://github.com/preetsuthar17/hextaui) | 142 | 使用基于 Base UI 和 Tailwind CSS v4 的 HextaUI 组件构建 React 界面，兼容 shadcn/ui 项目。 | MIT | 1 | 仅索引 · 上游可访问 |
| [NotNull92/hera-agent-unity](https://github.com/NotNull92/hera-agent-unity) | 29 | 通过 Hera 操作运行中的 Unity Editor，执行 C#、检查实时对象、读取日志、控制播放模式并运行测试。 | Apache-2.0 | 1 | 仅索引 · 上游可访问 |
| [cychien/ezdesign](https://github.com/cychien/ezdesign) | 7 | 通过 Ezdesign 审查和标注实时 Web 界面，将设计决策与可执行反馈带入编码 Agent 会话。 | MIT | 1 | 仅索引 · 上游可访问 |
| [onimusya/media-gen](https://github.com/onimusya/media-gen) | 7 | 通过统一的多提供方媒体 CLI 生成和编辑图像、制作视频、合成语音并转录音频。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Aarekaz/transit-mcp](https://github.com/Aarekaz/transit-mcp) | 5 | 查询纽约、华盛顿和旧金山湾区的公共交通路线、到站信息、运营中断、无障碍设施故障与车辆位置。 | MIT | 1 | 仅索引 · 上游可访问 |
| [sya-ri/strata](https://github.com/sya-ri/strata) | 4 | 使用 Strata 组件、修饰器、可复用插槽与响应式状态归属编写和审查声明式 Minecraft 界面。 | MIT | 1 | 仅索引 · 上游可访问 |
| [ericjy/markside](https://github.com/ericjy/markside) | 1 | 让编码 Agent 在 Chrome 中用 Markside 打开 Markdown、收集审阅评论并进行交互式访谈。 | MIT | 1 | 仅索引 · 上游可访问 |
| [arpe-io/arpeio-skills](https://github.com/arpe-io/arpeio-skills) | 0 | 准入：Official skills for arpe.io products with portable integration guidance. 已读取 README、许可证和代表 SKILL/清单，固定对象证据完整；仅建议索引元数据。 | MIT | 5 | 仅索引 · 上游可访问 |
| [askdkc/kiokuko-dsh](https://github.com/askdkc/kiokuko-dsh) | 0 | 准入：Kiokuko plugin and skills package for DeepSeek Harness. 已读取 README、许可证和代表 SKILL/清单，固定对象证据完整；仅建议索引元数据。 | MIT | 18 | 仅索引 · 上游可访问 |
| [blazingagents/skills](https://github.com/blazingagents/skills) | 0 | 准入：Official Blazing Agents application-building skills. 已读取 README、许可证和代表 SKILL/清单，固定对象证据完整；仅建议索引元数据。 | MIT | 2 | 仅索引 · 上游可访问 |
| [cleatai/agent-skills](https://github.com/cleatai/agent-skills) | 1 | 固定快照含 README、许可证及带 name/description 的公开 SKILL.md，可进入元数据候选；未执行技能。 | MIT | 12 | 仅索引 · 上游可访问 |
| [coffeehc/xletter-skill](https://github.com/coffeehc/xletter-skill) | 0 | 准入：Official xLetter agent-mailbox skill. 已读取 README、许可证和代表 SKILL/清单，固定对象证据完整；仅建议索引元数据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Comet32/skills](https://github.com/Comet32/skills) | 0 | 准入：Portable personal skills collection installable into Claude Code, Codex, Cursor and other clients. 已读取 README、许可证和代表 SKILL/清单，固定对象证据完整；仅建议索引元数据。 | MIT | 3 | 仅索引 · 上游可访问 |
| [daniel-ospina/tortoise-skills-and-integrations](https://github.com/daniel-ospina/tortoise-skills-and-integrations) | 0 | 准入：Official Tortoise epistemic-graph skills for reading, writing and reasoning over graphs. 已读取 README、许可证和代表 SKILL/清单，固定对象证据完整；仅建议索引元数据。 | MIT | 3 | 仅索引 · 上游可访问 |
| [duvoai/skills](https://github.com/duvoai/skills) | 0 | 准入：Official Duvo operations skills for automating existing systems with AI agents. 已读取 README、许可证和代表 SKILL/清单，固定对象证据完整；仅建议索引元数据。 | MIT | 10 | 仅索引 · 上游可访问 |
| [elcoosp/skilldeck](https://github.com/elcoosp/skilldeck) | 0 | 固定快照含 README、许可证及带 name/description 的公开 SKILL.md，可进入元数据候选；未执行技能。 | MIT | 3 | 仅索引 · 上游可访问 |
| [flashdatadev/flashdata-skills](https://github.com/flashdatadev/flashdata-skills) | 0 | 准入：Official FlashData Google/YouTube research skills paired with FlashData MCP and CLI. 已读取 README、许可证和代表 SKILL/清单，固定对象证据完整；仅建议索引元数据。 | MIT | 16 | 仅索引 · 上游可访问 |
| [gaato/kbbi.mbt](https://github.com/gaato/kbbi.mbt) | 0 | 准入：KBBI lookup library/CLI with an accompanying MoonBit agent skill. 已读取 README、许可证和代表 SKILL/清单，固定对象证据完整；仅建议索引元数据。 | NOASSERTION | 1 | 仅索引 · 上游可访问 |
| [helpingio/skills](https://github.com/helpingio/skills) | 0 | 准入：Helping.io API integration skills installable into Claude Code, Cursor, Codex and compatible clients. 已读取 README、许可证和代表 SKILL/清单，固定对象证据完整；仅建议索引元数据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [huangy7/outline-skill](https://github.com/huangy7/outline-skill) | 0 | 准入：Outline knowledge-base management skill plus CLI tooling. 已读取 README、许可证和代表 SKILL/清单，固定对象证据完整；仅建议索引元数据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [lazybirdai/skills](https://github.com/lazybirdai/skills) | 0 | 准入：Official Lazybird voice, TTS and voice-design skill for agent clients. 已读取 README、许可证和代表 SKILL/清单，固定对象证据完整；仅建议索引元数据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [masheev/skills](https://github.com/masheev/skills) | 0 | 准入：Official Masheev integration skills for building applications. 已读取 README、许可证和代表 SKILL/清单，固定对象证据完整；仅建议索引元数据。 | NOASSERTION | 15 | 仅索引 · 上游可访问 |
| [nanocosmos/nanocosmos-skills](https://github.com/nanocosmos/nanocosmos-skills) | 0 | 准入：Official nanoStream/nanoStudio live-streaming integration, diagnostics and analytics skills. 已读取 README、许可证和代表 SKILL/清单，固定对象证据完整；仅建议索引元数据。 | NOASSERTION | 5 | 仅索引 · 上游可访问 |
| [NPGameDev/godot-mcp-toolkit](https://github.com/NPGameDev/godot-mcp-toolkit) | 0 | 准入：Godot editor plugin/MCP toolkit paired with a public agent skill. 已读取 README、许可证和代表 SKILL/清单，固定对象证据完整；仅建议索引元数据。 | MIT | 2 | 仅索引 · 上游可访问 |
| [protoLabsAI/langfuse-plugin](https://github.com/protoLabsAI/langfuse-plugin) | 0 | 准入：protoAgent Langfuse plugin exposing an official skill and native tools for traces, prompts, datasets and evals. 已读取 README、许可证和代表 SKILL/清单，固定对象证据完整；仅建议索引元数据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [pushmanhq/skills](https://github.com/pushmanhq/skills) | 0 | 准入：Official Pushman skill/plugin package for intentional iPhone notifications from agents. 已读取 README、许可证和代表 SKILL/清单，固定对象证据完整；仅建议索引元数据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [reviseio/skills](https://github.com/reviseio/skills) | 0 | 准入：Official Revise MCP collaboration skills for documents and agent workflows. 已读取 README、许可证和代表 SKILL/清单，固定对象证据完整；仅建议索引元数据。 | MIT | 6 | 仅索引 · 上游可访问 |
| [runtypelabs/skills](https://github.com/runtypelabs/skills) | 0 | 准入：Official Runtype platform skills. 已读取 README、许可证和代表 SKILL/清单，固定对象证据完整；仅建议索引元数据。 | MIT | 13 | 仅索引 · 上游可访问 |
| [suggestapi/skills](https://github.com/suggestapi/skills) | 0 | 准入：Official skills teaching agents to integrate SuggestAPI search, commerce and discovery workflows. 已读取 README、许可证和代表 SKILL/清单，固定对象证据完整；仅建议索引元数据。 | MIT | 8 | 仅索引 · 上游可访问 |
| [TeamDev-IP/DotNetBrowser-Skill](https://github.com/TeamDev-IP/DotNetBrowser-Skill) | 0 | 准入：Official DotNetBrowser .NET browser-component skill for WPF, WinForms, WinUI, Avalonia and console apps. 已读取 README、许可证和代表 SKILL/清单，固定对象证据完整；仅建议索引元数据。 | NOASSERTION | 1 | 仅索引 · 上游可访问 |
| [Tissue-for-charlie/exam-kit](https://github.com/Tissue-for-charlie/exam-kit) | 3 | 准入候选：README、代表 SKILL、LICENSE 已实读，科研/教育方向与固定对象证据充分。 | MIT | 1 | 仅索引 · 上游可访问 |
| [tmk241/hemx-skills](https://github.com/tmk241/hemx-skills) | 0 | 准入：Official Hemx application-building skill for compatible coding agents. 已读取 README、许可证和代表 SKILL/清单，固定对象证据完整；仅建议索引元数据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [TopCited/topcited-skills](https://github.com/TopCited/topcited-skills) | 0 | 准入：TopCited SEO/GEO and API skills with guided visibility workflows. 已读取 README、许可证和代表 SKILL/清单，固定对象证据完整；仅建议索引元数据。 | MIT | 3 | 仅索引 · 上游可访问 |
| [trysolti/skills](https://github.com/trysolti/skills) | 0 | 准入：产品原生/SDK/CLI/技能分发仓库 已读取 README、许可证和代表 SKILL/清单，固定对象证据完整；仅建议索引元数据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [verbatra/skills](https://github.com/verbatra/skills) | 1 | 固定快照含 README、许可证及带 name/description 的公开 SKILL.md，可进入元数据候选；未执行技能。 | MIT | 3 | 仅索引 · 上游可访问 |
| [Wariowaqo/cs-skill-creator](https://github.com/Wariowaqo/cs-skill-creator) | 5 | 固定快照含 README、许可证及带 name/description 的公开 SKILL.md，可进入元数据候选；未执行技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [wilgon456/Paseobility](https://github.com/wilgon456/Paseobility) | 0 | 准入：Reusable skills for projects, browsers, artifacts and connected computers. 已读取 README、许可证和代表 SKILL/清单，固定对象证据完整；仅建议索引元数据。 | MIT | 11 | 仅索引 · 上游可访问 |
| [yuanzheng10/business-analysis](https://github.com/yuanzheng10/business-analysis) | 5 | 固定快照含 README、许可证及带 name/description 的公开 SKILL.md，可进入元数据候选；未执行技能。 | MIT | 1 | 仅索引 · 上游可访问 |
| [arifszn/slide-wright](https://github.com/arifszn/slide-wright) | 63 | 公开产品、插件或工作流 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 2 | 仅索引 · 上游可访问 |
| [breakstageaxe61/genspark-claw](https://github.com/breakstageaxe61/genspark-claw) | 538 | 公开产品、插件或工作流 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 5 | 仅索引 · 上游可访问 |
| [chenf888/TMT-game-generator](https://github.com/chenf888/TMT-game-generator) | 4 | 公开产品、插件或工作流 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [jidekaixin2dian/fps-tune](https://github.com/jidekaixin2dian/fps-tune) | 10 | 公开产品、插件或工作流 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Marsjunwang/nblane](https://github.com/Marsjunwang/nblane) | 5 | 公开产品、插件或工作流 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 5 | 仅索引 · 上游可访问 |
| [nanaism/yomiyasu-mini](https://github.com/nanaism/yomiyasu-mini) | 7 | 公开产品、插件或工作流 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [nordsym/apiclaw](https://github.com/nordsym/apiclaw) | 8 | 公开产品、插件或工作流 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [Octonove/invokard-studio](https://github.com/Octonove/invokard-studio) | 3 | 公开产品、插件或工作流 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [open-deck-org/opendeck](https://github.com/open-deck-org/opendeck) | 3 | 公开产品、插件或工作流 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 1 | 仅索引 · 上游可访问 |
| [TNT-Likely/honeycomb](https://github.com/TNT-Likely/honeycomb) | 2 | 公开产品、插件或工作流 Agent Skill 集合；已固定 README、代表技能和许可证证据。 | MIT | 4 | 仅索引 · 上游可访问 |
