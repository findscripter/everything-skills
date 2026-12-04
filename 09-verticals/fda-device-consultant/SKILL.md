---
name: fda-device-consultant
title: FDA 医疗器械注册路径顾问
description: 当为医疗器械产品规划美国 FDA 上市路径、准备 510(k)/PMA/De Novo 申报、做 QSR(21 CFR 820) 质量体系、HIPAA 合规或器械网络安全评估时使用；产出路径决策建议、申报章节清单、设计控制/CAPA 与合规检查方案；不适用于非美国（如 NMPA/CE/MDR）法规、临床方案设计或具体法律意见。触发词：FDA、510(k)、PMA、De Novo、premarket、predicate device、substantial equivalence、QSR、21 CFR 820、设计控制、CAPA、HIPAA、医疗器械网络安全、SBOM、上市前申报、谓词器械、实质等同
domain: 领域/medical
triggers: [FDA, 510(k), PMA, De Novo, premarket, predicate device, substantial equivalence, QSR, 21 CFR 820, 设计控制, CAPA, HIPAA, 医疗器械网络安全, SBOM, 上市前申报, 谓词器械, 实质等同]
tags: [fda, medical-device, regulatory, 510k, pma, de-novo, qsr, 21-cfr-820, hipaa, cybersecurity, compliance, capa, sbom]
level: 进阶
status: stable
agents: [claude-code, codex, cursor, gemini-cli]
tools: [Python, eSTAR, FDA 510(k) Database, CycloneDX/SPDX (SBOM), STRIDE]
requires: []
related: [eu-mdr-745-specialist, fda-qsr-audit-prep, iso13485-qms-implementer, iso14971-risk-management]
combines_with: [iso14971-risk-management, fda-qsr-audit-prep, iso13485-qms-implementer]
license: MIT
source: alirezarezvani/claude-skills
source_license: MIT
---
面向 AI Agent 的 FDA 医疗器械法规顾问，覆盖上市路径选择、510(k) 申报流程、QSR（21 CFR 820）质量体系、HIPAA 合规与器械网络安全。

## 何时使用

适用场景：

- 为某器械判断走哪条 FDA 路径（510(k) / De Novo / PMA），评估实质等同（SE）可行性。
- 准备 510(k) 申报包，梳理 21 CFR 807.87 要求章节，规避 RTA（拒绝受理）问题。
- 搭建或自查 QSR 设计控制（820.30）、CAPA（820.100）等子系统。
- 评估联网器械的 HIPAA 适用性与安全保障措施，或编制器械网络安全（威胁建模、SBOM、漏洞披露）材料。

不该用边界：

- 非美国法规（中国 NMPA、欧盟 CE/MDR、IVDR）——本条只覆盖 FDA。
- 临床试验方案设计、生物统计、动物实验细节。
- 正式法律意见或合同条款——输出为合规工程建议，需由 RA/QA 与法务复核。

## 步骤

1. 路径选择：先定产品代码与分类，再按下方决策框架判断。有谓词器械且实质等同走 510(k)；新颖低-中风险走 De Novo；III 类高风险无谓词走 PMA。
2. 谓词检索：在 FDA 510(k) 数据库按产品代码检索谓词，确认 K 号，逐项比对预期用途（intended use）与技术特征。
3. 申报准备：完成性能测试（台架、生物相容性、电气安全）、器械描述、SE 比对、标签，按 807.87 章节装配。
4. 提交与审评：经 eSTAR 提交，跟踪受理确认，及时回应 AI（Additional Information）问询，直至取得 SE 决定函。
5. QSR 落地：按 820.30 走"输入→输出→评审→验证→确认→转移"，每步留可追溯的签字记录；不符合项进入 CAPA 闭环。
6. HIPAA / 网络安全：若器械创建/存储/传输 PHI，做 ePHI 资产盘点与风险评估并落实管理/物理/技术保障；联网器械按 Tier 分级，准备威胁模型、SBOM 与漏洞披露流程。

## 指令

路径初筛：先确定产品分类、预期用途和是否需要上市前提交，再确认合法谓词与实质等同；有谓词也不自动代表可走510(k)。新颖低中风险可评估De Novo，高风险评估PMA。Special/Abbreviated/Traditional的适用条件按当期FDA指南逐项核对，不能用“仅制造变更”或“无设计变更”简单替代。

费用、时限、表单及电子递交要求随类型和财年变化；从FDA当期官方要求记录日期、来源、标准/小企业费率与暂停计时条件。本条不保留未绑定财年的固定费用，不把审评目标当承诺。

510(k) 必备章节（21 CFR 807.87）：Cover Letter、Form 3514（CDRH 上市前审查封面）、器械描述、Indications for Use（Form 3881）、SE 并排比对、性能测试、软件文档（IEC 62304 关注度与危害分析）、标签、510(k) Summary。

CAPA 流程（820.100）：识别 → 调查（5 Whys / 鱼骨图根因分析）→ 计划 → 实施 → 验证 → 有效性确认（监测复发 30-90 天）→ 管理评审关闭。

器械网络安全分级：Tier 1（高风险）= 联网且安全事件可致患者伤害；Tier 2 = 其他联网器械。上市前需威胁模型（STRIDE/攻击树/信任边界）、安全控制、SBOM（CycloneDX 或 SPDX）、安全测试、漏洞管理计划。

### 原生台账替代未随包辅助

原项目 submission tracker / QSR checker / HIPAA assessor 未分发，不存在可直接运行的三条Python命令。按以下流程产出可复核文件：

- **申报跟踪表** `submission_id,pathway,product_code,section,required_evidence,owner,due_date,status,submission_version,FDA_correspondence`。依据选定路径的当前eSTAR/官方清单逐项填入；status为missing/draft/reviewed/submitted/accepted，只有实际回执能证明submitted/accepted。按到期日排序并列缺失附件、依赖测试与AI回复截止；不自动提交。
- **质量体系差距表** `applicable_requirement,version,evidence,process_owner,sample,design_status,operating_status,gap,action,due_date`。针对设计开发、供应商、生产、投诉、CAPA抽样运行记录，逐项核对签字和可追溯性；缺证据不算符合，不从目录存在推断控制有效。
- **HIPAA风险表**先确定组织是否为covered entity/business associate及PHI角色，再列ePHI资产/数据流、威胁、漏洞、可能性1–5、影响1–5、现有控制证据、措施、残余风险、接受人/复查日。风险积仅作内部排序；不得从联网或含健康数据直接断定法律适用。
- 交付三张CSV、输入版本和缺口清单，由RA/QA及对应专业人员复核；工具报告不等于监管批准。

**当前法规边界：** FDA说明QMSR自2026-02-02生效，21 CFR Part820引用ISO13485:2016；旧QSR 820.30/820.100编号仅作历史对照，不作为当前完整审计清单。见[FDA QMSR](https://www.fda.gov/medical-devices/postmarket-requirements-devices/quality-management-system-regulation-qmsr)。每次运行以当时适用文本核验。

## 示例

输入：一款联网血糖监测仪，市面已有同类产品，仅做了软件算法改进。

输出建议：

1. 存在谓词且预期用途一致 → 走 510(k)；因含设计/性能变更，选 Traditional 510(k)（约 90 天）。
2. 在 510(k) 数据库锁定谓词 K 号，做 SE 并排比对，重点覆盖软件算法这一技术特征差异。
3. 核对软件文档与风险要求；联网传输健康数据需先判断主体/业务关系及PHI适用范围，再确定隐私、安全和合同义务。
4. 网络安全归 Tier 1，准备 STRIDE 威胁模型与 SBOM（CycloneDX），附漏洞披露流程。
5. 经 eSTAR 提交前核对官费已缴、Form 3514 字段与签名完整，避免常见 RTA 问题。

## 注意事项

- 官费与审评时限会逐年调整，引用前务必核对当年 FDA 用户费用表，不要把表中数字当作承诺。
- 提交前先排查常见 RTA 问题：漏缴用户费、Form 3514 不全、谓词 K 号未确认、SE 比对未覆盖全部技术特征。
- QSR 强调"可追溯 + 签字记录"：设计输出须可追溯到输入，评审/验证/确认均留签字记录，否则审计易出不符合项。
- HIPAA适用性需同时核对主体、业务关系、数据角色与活动；联网或处理健康数据本身不足以单独确认适用。
- 所有输出为合规工程建议，最终需 RA/QA 与法务复核，不构成法律意见。

## 互见

- fact-checking：核实谓词器械 K 号、官费时限、法规条款引用的准确性。
- pdf-form-filler：填写 FDA 表单（Form 3514 / 3881 等）。
- first-principles-thinking：CAPA 根因分析与威胁建模时的结构化推演。

---

本条采编自 alirezarezvani/claude-skills（MIT）。
