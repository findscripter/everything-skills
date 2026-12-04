---
name: nih-grant-finder
title: NIH 科研基金匹配与申报
description: 当临床/科研人员要为一个明确的研究想法匹配 NIH 资助、定位科研立项策略并产出可编辑申报概览时使用；做 6 问拷问式收集→5 维文献定位→RePORTER 检索研究所/study section/NOSI→按职业阶段×范围×预实验数据匹配机制→生成 9 节 .docx；不适用于非 NIH 资助方（PCORI、DOD CDMRP、VA、基金会）。触发词：nih grant、find grants for my research、为研究找基金、NIH 资助匹配、科研基金申报、grant finder、研究所匹配
domain: 领域/science
triggers: [nih grant, find grants for my research, 为研究找基金, NIH 资助匹配, 科研基金申报, grant finder, 研究所匹配, what grants match my research, NOSI 检索, 机制匹配 R01 K F]
tags: [nih, grants, research-funding, reporter, consensus, docx, science]
level: 进阶
status: stable
agents: [claude-code, codex, cursor, gemini-cli]
tools: [Read, Write, Bash]
requires: []
related: [advisor-fit-analyzer, research-experiment-designer, scientific-database-lookup, academic-paper-writer]
combines_with: [research-experiment-designer, scientific-database-lookup]
license: MIT
source: alirezarezvani/claude-skills
source_license: MIT
---

## 何时使用

为具体研究问题匹配 NIH 研究所、资助机制与当前机会，生成可编辑申报概览。不处理非 NIH 基金，也不代替机构授权代表提交申请。

## 输入与工具边界

收集研究问题/方法/创新性、职业阶段、预实验数据、机构资格与资源、项目范围、首次或重申、拟投研究所。已有信息直接复用。检索依赖可用的文献检索工具、NIH RePORTER POST 客户端及官方资助公告；没有 Consensus 时可用实际可用文献数据库，但必须注明来源和覆盖差异。

本条没有财政年度、机制匹配、引用追踪或 Office 校验脚本依赖；下面提供完整人工/原生流程。所有输出写入用户指定项目目录，不写全局会话目录。

## 研究与资助检索

1. 财年：按明确的查询日期计算，美国联邦财年 10 月开始；若月份 ≥10，current_fy=公历年+1，否则等于公历年。窗口为 current_fy−3 至 current_fy。例：2026-09-30→FY2026，2026-10-01→FY2027。记录使用的日期，不能沿用例子年份。
2. 文献定位：分别检索已知成果、疾病/社会负担、现有方法、邻接方法和未解问题。逐条保存真实题名、作者、年份、DOI/URL、支持的论断及局限；无结果就记录无结果。
3. 用支持 POST 的 HTTP 客户端向 `https://api.reporter.nih.gov/v2/projects/search` 提交 JSON。请求体包含 criteria.fiscal_years、advanced_text_search 的 operator/search_field/search_text、offset 和 limit。先 AND 窄检索，再 OR 宽检索。按响应 meta 的总量/偏移分页，达到既定上限时明确截断；不把第一页当全集。
4. 对 project_num/项目 ID 去重，按 agency_ic_admin 和 study_section 汇总频次并逐项看研究内容。历史资助频次只是匹配线索，不保证当前公告接受该课题。
5. 到 NIH Guide 和研究所官网核实当前 NOFO/NOSI：编号、状态、有效期、参加机构、资格、允许机制、研究范围、临床试验政策、预算/期限及提交日期。RePORTER 中出现的 NOT 编号只是线索，不能据此认定仍可申报。

## 机制匹配矩阵

每个候选机制一行：`机制/公告编号 | 职业/机构资格 | 项目范围 | 预实验要求 | 预算/期限 | 临床试验限制 | 匹配理由 | 缺口 | 官方链接`。逐项与公告核对，任何硬条件不符即排除。未确认条件记待核实；职业阶段不能单独决定 R/K/F 机制。

时间线取该 NOFO 的 Key Dates；只有公告说明使用标准日期时才查 [NIH Standard Due Dates](https://grants.nih.gov/grants-process/submit/submission-policies/standard-due-dates)。必须区分新申请、重申/续期、机制和特殊截止日；R21/R03 不沿用 R01 的日期。写明申请机构当地时间、内部审核提前量和官方核验日期。

## 九节文档

用可用的 Word/LibreOffice 或已安装的 DOCX 生成库制作 `grants_<topic>_<date>.docx`，按下列结构填入真实结果：

1. 研究问题与申请人背景；2. Significance；3. Innovation 与证据缺口；4. 已资助项目/重叠分析；5. 研究所与 study section 候选；6. NOFO/NOSI 与机制比较；7. 申报计划、时间线与项目官联系建议；8. 风险/未确认项/下一步；9. Audit Log 与完整引用。

第 7 节包括：拟联系的项目官及公告内官方联系方式、1 页 specific aims、CV、三项具体问题和邮件主题草稿。只生成建议/草稿，未经明确发送授权不联系任何人。

Audit Log 分开记录文献返回数、展示数、真正引用数、RePORTER 去重项目数及引用项目数。每条最终引用能回溯本次检索记录；没有工具返回的数据不得补造。

## 交付验收

保存可编辑 DOCX 和研究数据/引用表；在实际 Word/LibreOffice 或可用文档渲染工具中打开并逐页检查九节、表格跨页、链接及引用。仅 ZIP/XML 解析通过不能证明版面正确。缺少文档运行时或渲染器时保留 Markdown/数据草稿并明确 DOCX 未完成，不声称脚本已校验。

原条目采编自 alirezarezvani/claude-skills（MIT）；本地将缺失的四种 helper 职责落实为上述明确流程，不复用未附带的专有 Office 校验程序。
