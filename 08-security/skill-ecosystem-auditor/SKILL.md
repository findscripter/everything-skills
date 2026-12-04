---
name: skill-ecosystem-auditor
title: 技能生态审计：质量、安全、成本与重复检测
description: 当要对整个技能/插件生态（多条技能）做体检、跑趋势对比或补缺口时使用；做代码质量/安全/性能/治理/文档/依赖/跨技能 7 维加权评分 + 成本优化 + 重复检测 + 缺口分析，产出分级 findings、健康报告与新技能建议；不适用于单条技能安装前安全扫描（用 agent-skill-security-scanner）、单条发布闸门（用 agent-plugin-audit）、运行时沙箱与 CVE 实时联网核验；触发词：审计技能生态、技能健康度、技能质量评分、重复技能检测、技能缺口分析、优化技能成本、audit skills ecosystem、skill health report
domain: 安全/audit
triggers: [审计技能生态, 技能健康度, 技能质量评分, 重复技能检测, 技能缺口分析, 优化技能成本, audit skills ecosystem, skill health report]
tags: [security, misc, governance, audit, skill-health, quality-scoring, cost-optimization, duplication-detection, gap-analysis]
level: 进阶
status: stable
agents: [claude-code, codex, cursor, gemini-cli]
tools: [Read, Write, file-search, spreadsheet]
requires: []
related: [agent-skill-security-scanner-v2, agent-plugin-audit, skill-optimizer, agent-readiness-aeo-check]
combines_with: [skill-optimizer, skill-creator, agent-skill-security-scanner-v2]
license: MIT
source: sickn33/agentic-awesome-skills
source_license: MIT
source_license_scope: "Fixed comparison scope: Sickn33: original code MIT; original writing CC-BY-4.0; specific third-party notices take precedence; file metadata MIT. Original adaptation revision unrecorded; this scope note is not an SPDX expression."
---
# 技能生态审计：质量、安全、成本与重复检测

## 何时使用

- 你有**一整片技能/插件生态**（一个目录下几十上百条 SKILL.md + 脚本），想做一次**端到端体检**：按 7 个维度打加权分、列出按严重级分组的问题、给出健康报告与可执行整改清单。
- 想**追踪生态随时间的演进**：把本次评分与上次对比，看哪些技能在变好/变差（趋势）。
- 想做**跨技能全局分析**：找出重复模块、不一致的治理水位、可抽取的公共能力。
- 想做**缺口分析**：对照能力分类法找出生态缺什么，并直接生成新技能的 SKILL.md 模板。
- 想做**成本优化**：定位吃 token 的大 SKILL.md、无索引的大参考文件、啰嗦的脚本输出。

不该用的边界：

- 只想审**单条**第三方技能**安装前是否安全** → 用 `agent-skill-security-scanner`（纯安全静态扫描）。
- 只想对**单条**技能跑**发布准入闸门**（结构/质量/脚本/安全/市场合规 8 阶段，出 PASS/FAIL）→ 用 `agent-plugin-audit`。
- 不做运行时沙箱 / 动态执行，也**不联网实时核验 CVE**；安全维度采用上方静态审阅判据。
- 本条是**生态级元审计**，强调横向铺开（多技能 + 趋势 + 重复 + 缺口），不是逐条深挖。

## 步骤

把生态当作被审对象，跑「发现 → 7 维评分 → 成本 → 缺口 → 报告」的流水线，结果保存为结构化文件以支持趋势对比。

1. **发现（Discovery）**：扫描根目录，自动发现所有技能（定位每个 `SKILL.md` 及其 `scripts/`、`references/`）。先打印发现清单（技能数、各自路径与类型）再继续。
2. **逐技能 7 维评分**：对每条技能按 7 个维度审阅，按下方权重汇总成单技能总分。
3. **跨技能全局分析（Cross-Skill）**：比较所有技能，找重复模块、共享的 DB 写法、治理水位不一致、可抽取的公共能力。
4. **成本优化（Cost）**：评估每条技能的激活成本（SKILL.md token 量、无索引的大参考、脚本啰嗦输出、缺结构化 JSON 输出）。
5. **缺口分析与推荐（Recommend）**：对照本次确认的能力分类法找缺失项，为建议的新技能生成现成 SKILL.md 模板。
6. **报告与落库（Report）**：生成结构化 Markdown 报告存入 `data/reports/`；评分保存到日期版 audit.json、操作写入 action-log.jsonl，供下次对账趋势 delta。

### 7 维评分权重与判据

| 维度 | 权重 | 关键判据 |
|---|---|---|
| 1. 代码质量 | 20% | 圈复杂度（阈值 10）、函数行数（阈值 50）、文件行数（阈值 500）、docstring 覆盖、错误处理反模式（bare/broad except） |
| 2. 安全 | 20% | 硬编码 secrets（token/密码/API key）、SQL 注入（query 用 f-string）、HTTP 明文 URL、token 进日志、输入校验缺失 |
| 3. 性能 | 15% | API 重试 + 退避、超时配置、HTTP 连接复用、N+1 查询、异步/并发 |
| 4. 治理 | 15% | 分级 L0~L4：L0 无 → L1 操作日志 → L2 +限流 → L3 +两步确认 → L4 +告警与趋势 |
| 5. 文档 | 15% | frontmatter（name/description/version）、触发词（中英双语）、必备/推荐小节、参考文件 |
| 6. 依赖 | 15% | `requirements.txt` 存在、版本钉死、导入↔列出 双向一致 |
| 7. 跨技能 | 全局 | 重复模块、共享 DB 模式、治理不一致、抽取机会 |

## 指令

本条采用原生审阅流程，不分发 scanner、分析器、数据库或推荐引擎。先冻结用户指定根目录下的 SKILL.md 清单，逐项记录相对路径与 SHA-256；不自动扩展至全局安装目录、不执行被审技能。

- 按上表为每个适用维度列具体控制项，逐项记 `pass/fail/unknown/not-applicable` 与文件:行号。维度分=100×pass数/适用项数，unknown 不算通过；零适用项为 N/A。按适用维度权重归一汇总，同时单列未知项和覆盖率；安全阻断不能被均分抵消。
- 重复检测先按任务触发、输入和交付物分组，再全文比较；记录共用片段、关键差异与是否可替代，不因字面相似直接合并。缺口分析对照用户确认的能力清单；没有清单时先列需求场景，不宣称覆盖固定“20类”。
- 成本表记录正文/资源字节与读取策略、实际 tokenizer/模型（若有）、调用次数和日志输出量。没有 tokenizer 时仅报字节，不把估算当实际 token 账单。
- 在指定输出目录写 audit.json 和 report.md；audit.json 每项包含 `name,path,sha256,dimensions,findings,cost,overlap,recommendations`，顶层含 `reviewed_at,scope,rubric_version`。另写 append-only 的 action-log.jsonl，记录时间、操作者、对象、动作和结果；不修改源技能。
- 比较两次 audit.json 时按技能 ID 对齐，先确认量规与证据范围一致；列新增、移除、hash 变化和各维度 delta，量规变化另列，不混成质量升降。历史文件使用日期名保留，避免覆盖前次结果。
- 新技能建议输出 `name、触发场景、输入、步骤、交付物、依赖、验收、来源/许可` 的草稿字段，交给 skill-creator 完善；不能把空模板标为已可运行。

发现、评分、趋势、缺口四种模式按上述对应步骤执行；单技能模式将冻结清单限定为一个条目，报告中明确缺少跨技能比较。

## 示例

报告结构（落在 `data/reports/`）：

```
1. 执行摘要（各技能评分表）
2. 趋势（若有上次审计，逐项 score delta）
3. 按严重级分组的 findings（critical / high / medium / low / info）
4. 逐技能详细分析
5. 新技能推荐（含现成 SKILL.md 模板）
6. 按优先级排序的行动计划
```

常用工作流：首次体检保留冻结清单与 audit.json；复审读取上次结果并核对 hash 后审变化项；规划只读取需求能力清单与已审库存，输出缺口和草稿，不运行生成器。

## 注意事项

- 7 维是**加权**汇总（质量 20% / 安全 20% / 性能 15% / 治理 15% / 文档 15% / 依赖 15%），不要只看单维。
- 安全维度是**静态规则**：能抓硬编码 secrets、f-string SQL、HTTP 明文、token 进日志，但**不联网核验 CVE、不做动态执行**；判定为提示而非终审，关键发现需人工复核与环境验证。
- 本条**自身实践它所倡导的治理**：所有审计动作、评分和报告按上方文件契约保存，作为趋势对比的数据底座。
- 缺口分析对照的是本次经用户确认的能力分类法；推荐结果是**起点模板**而非成品，落地前需补具体内容并复核。
- 成本维度关注**激活开销**：过大的 SKILL.md、无索引的大参考、啰嗦/无 JSON 的脚本输出都会推高每次激活的 token，应优先瘦身高频技能。
- 输出仅供参考，**不替代**针对具体环境的验证、测试与专家评审；缺输入/权限/成功标准时先停下问清。

## 互见

- related：`agent-skill-security-scanner` —— 单条技能安装前的纯安全静态扫描，本条第 2 维安全分的聚焦深化版。
- related：`agent-plugin-audit` —— 单条技能/插件发布前的 8 阶段准入闸门，与本条「生态级元审计」分工互补。
- related：`dependency-auditor` —— 依赖供应链与已知漏洞深度核验，承接本条第 6 维依赖发现。
- combines_with：`skill-creator` —— 把本条缺口分析产出的新技能模板落地成完整 SKILL.md。
- combines_with：`supply-chain-risk-auditor` —— 对生态中各技能的第三方依赖做供应链风险深扫，补强依赖维度。

本条采编自 sickn33/antigravity-awesome-skills（MIT）。
