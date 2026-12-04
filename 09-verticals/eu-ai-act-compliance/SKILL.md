---
name: eu-ai-act-compliance
title: 欧盟 AI 法案合规分级
description: 当对一套 AI 系统做欧盟《AI 法案》（Regulation (EU) 2024/1689）合规分级、规划符合性评估或梳理各角色义务时使用；做用途风险与独立透明度义务核对、Art.43 评估路线选型与 Annex IV 技术文档清单、按 提供者/部署者/进口商/分销商/授权代表 输出带条款引用的义务矩阵；不适用于是否上线 AI 的高管战略决策，也不替代法律意见；触发词：EU AI Act、欧盟 AI 法案、AI 法案、2024/1689、high-risk AI、高风险 AI、Annex III、conformity assessment、符合性评估、CE marking、GPAI、Article 5、FRIA
domain: 领域/legal
triggers: [EU AI Act, 欧盟 AI 法案, AI 法案, Regulation 2024/1689, high-risk AI, 高风险 AI, 禁止类 AI, Annex III, Annex IV, conformity assessment, 符合性评估, CE marking, CE 标识, notified body, 公告机构, GPAI, 通用目的 AI, Article 5, Article 6, Article 50, Article 43, FRIA, 基本权利影响评估, provider deployer 义务, AI 合规分级]
tags: [legal, compliance, eu-ai-act, regulation, risk-classification, conformity-assessment, gpai, governance]
level: 进阶
status: stable
agents: [claude-code, codex, cursor, gemini-cli]
tools: [Read, Write]
requires: []
related: [iso42001-aims-specialist, ai-system-security-audit, regulatory-policy-diff, gdpr-data-handler]
combines_with: [iso42001-aims-specialist, ai-system-security-audit]
license: MIT
source: alirezarezvani/claude-skills
source_license: MIT
---

## 何时使用

为一套明确的 AI 系统建立欧盟 AI 法案适用性备忘录、符合性评估计划和角色义务矩阵。适用于准入或定期复审；不替代法律顾问决定，也不自动批准上线。

## 输入与依据

先记录系统 ID/版本、预期用途及禁用用途、市场和使用地区、受影响人群、产品/安全部件关系、部署场景、自动决策和人工复核方式、是否画像/生物识别、基础模型来源、组织角色、首次投放和重大变更日期。未知项记为 unknown，不能按“否”处理。

本条不依赖未随包的风险分类、计划或义务脚本。使用 [Regulation (EU) 2024/1689 官方文本](https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng) 及其现行修订/实施文件作为项目输入。保存版本、获取日期、Article/段号/Annex 和原文定位。无法读取适用条款时，只交付证据缺口和待核实草案，不给确定合规结论。

## 风险分级工作表

每一行填写“触发事实、条款、适用/不适用/未知、证据、复核人”：

1. 适用范围与角色：核对 Art. 2/3；区分系统提供者、部署者、进口商、分销商、授权代表及模型提供者。同一组织可有多个角色。
2. 禁止用途：逐项对照 Art. 5，记录完整条件及例外；有疑似触发项即暂停准入，交法律顾问判定。
3. 高风险产品路径：核对 Art. 6(1) 与 Annex I 的产品/安全部件及相关第三方评估条件，不能只查 Annex III。
4. 高风险用途路径：核对 Art. 6(2) 与 Annex III 的具体用途；拟用 Art. 6(3) 例外时逐条件留证，不能仅凭“准备性任务”字样自动豁免。画像规则要放在该条款适用范围内判断。
5. 透明度义务：独立核对 Art. 50；它可与高风险义务同时适用，不强制把系统分入互斥四档。
6. 通用目的模型：另建 Art. 51–55 评估行，不把模型义务与下游系统分级混为一项。

输出 `classification.md`：系统与版本、适用范围、逐项判断表、结论置信度、未解决事实、复核签字。任何未知关键事实都保留为待判定。

## 符合性评估计划

对高风险系统按 Art. 43 的对应子条款、产品法规以及实际标准适用情况选路线；不得以“所有生物识别都强制同一路线”或“全部 Annex III 都自评”代替核对。记录是否需要公告机构、选择依据和负责方。

以现行 Annex IV 的每个编号建立清单，逐项填写：系统描述/设计与数据/验证记录/风险管理/性能与限制/变更记录/适用标准或替代方案/声明/投放后监测等实际对应文件、版本、负责人、缺口及截止日。具体编号和完整范围必须从官方 Annex 逐项核对，不能用本条概括代替法规原文。

交付 `conformity-plan.md`：路线及依据 → 文件清单 → 验证活动 → 评审门禁 → 声明/登记/标识的适用性。签署和对外登记由获授权负责人完成。

## 角色义务矩阵

建立一行一项的表：`角色 | Article/段号 | 触发条件 | 义务 | 交付证据 | 责任人 | 适用日期 | 状态`。覆盖提供者、部署者、进口商、分销商和授权代表的相关义务，核对 Art. 25 的角色变化，按需要评估 FRIA、监测、记录和事件报告。

日期从现行 Art. 111/113、过渡规则及相关修订逐项提取；不从年份标签推算。重大用途、模型、投放地区或责任主体改变时重新复审。每次输出至少列三项下一步及具名负责人；不存在的证据不能用模板勾选代替。

## 验收

三个交付物对齐同一系统版本；每项结论能回到事实和现行条款；未知项有负责人与处理日期；合规官复核评估路线与例外。此流程不调用云模型、不传送系统数据、不承诺自动认证。

原条目采编自 alirezarezvani/claude-skills（MIT）；本地依赖修复将缺失脚本流程改写为上述逐条证据工作表，未补造原采编提交。
