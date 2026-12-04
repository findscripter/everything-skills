---
name: customer-health-scorer
title: 客户健康度评分与扩展机会
description: 当分析 SaaS 客户账号的健康度、流失风险或扩展机会时使用；用明确字段、权重与阈值的表格规则读取客户快照，输出健康分、流失风险分层与按优先级排序的扩展建议；不适用于实时数据流、CRM 直连或需要预测式 ML 的场景。触发词：客户健康度、health score、流失风险、churn、续约、扩展机会、upsell、NRR、客户成功
domain: 商业/growth
triggers: [客户健康度, health score, 流失风险, churn, 续约, 扩展机会, upsell, NRR, 客户成功]
tags: [customer-success, saas-metrics, health-scoring, churn, expansion, growth, python, cli]
level: 进阶
status: stable
agents: [claude-code, codex, cursor, gemini-cli]
tools: [Read, Write, spreadsheet]
requires: []
related: [churn-prevention, customer-research-synthesizer, cro-revenue-advisor, ai-customer-support]
combines_with: [churn-prevention, lifecycle-email-sequence, cro-revenue-advisor]
license: MIT
source: alirezarezvani/claude-skills
source_license: MIT
---
## 何时使用

当你需要对一批 SaaS 客户做**确定性、可复现**的客户成功分析时使用，典型场景：

- 给账号组合打**健康分**（绿/黄/红）并看趋势是否下滑。
- 识别**流失风险**账号并分层（Critical/High/Medium/Low），决定干预优先级。
- 在健康账号里挖**扩展机会**（升级、加模块、加席位/部门），并估算增量收入与排优先级。
- 为 QBR、续约会、高管复盘准备数据底稿。

**不该用的边界：**

- 需要**实时数据**或**CRM 直连**：本技能只吃静态 JSON 快照，数据需手动从 CRM/CS 平台导出。
- 期望**预测式 ML / 概率模型**：这里是基于加权信号的算法打分，结果确定但非预测。
- 单客户主观判断、定性访谈分析：工具只消费结构化字段。

## 输入与原生计算契约

原项目三脚本和样例JSON未随包。本条提供可直接在电子表格执行的独立规则，不声称与原脚本分数逐位相同。

1. 输入每客户唯一 `customer_id,name,segment,arr,as_of`，保留来源与期间。财务金额非负，比例0–1；缺项标NA，不用演示数据补齐。固定本次as_of，才能跨运行比较。
2. **健康分**：四维先归一为0–100，分别是usage、engagement、support、relationship。usage用活跃/许可席位和已采用/可用核心功能比例的均值；engagement用已出席/应出席会议比例与 `(NPS+100)/200` 均值；support用 `100×max(0,1−逾期未解决工单/本期工单)`（本期确实无工单可记100，同时注明）；relationship由已核验的高管赞助、至少两位有效联系人、正面续约意向三个布尔事实的均值×100。分母缺失/零且非上述明示情况填NA。
3. 总健康分=`0.30×usage+0.25×engagement+0.20×support+0.25×relationship`；任一维NA则总分未知。green≥75、yellow≥50、red<50。与同口径previous_period比较差值；没有历史不造趋势。
4. **流失风险**：建立0–100的usage_decline、engagement_drop、support_issues、relationship_signals、commercial_factors五维。前两维=`100×max(0,(前期−本期)/前期)`；前期为0则未知。support_issues=100−support，relationship_signals=100−relationship。commercial_factors按“已书面取消=100；续约≤90天且书面异议未解决=75；其他明确异议=50；确认无异议=0”，事实不足为未知。加权0.30/0.25/0.20/0.15/0.10；Critical≥80、High≥60、Medium≥40、Low<40。它是优先级，不能解释成流失概率。
5. **扩展机会**：仅对已验证健康且无未解决关键风险的客户检查席位使用率≥80%、用户要求的未购买模块、已证实的新部门需求。每机会记录type、证据、需求单位数、单价、增量ARR、负责人；单位为月价则×12。没有报价/需求时金额NA，不编造收入。
6. 机会优先级按健康分高、明确需求强、到期近排序，并保留排序键；空列表是有效结果。生成 `health.csv`、`churn-risk.csv`、`expansion.csv`，核对客户全集与unknown清单；不得自动联系客户或改CRM。

## 示例

某合成客户四维80/60/100/100，健康分=`24+15+20+25=84`（green）；上一期90则下降6，应调查下降原因。风险五维20/40/0/0/50得21（Low），仍须保留依据。缺会议数据时engagement与总健康分为未知，不应凭其余三维重新加权成绿。

规则权重、等级、窗口及输入快照一并存档；按产品类型校准需先冻结新版本再重算全部客户，不能比较不同规则的分数趋势。


## 注意事项

- **看趋势不看快照**：下滑的绿账号优先级高于稳定的黄账号。
- **阈值需校准**：默认阈值是行业通用值，应按你的产品与行业调整 segment 基准。
- **三张表合用**才有完整画像；QBR/高管会前固定快照和规则版本再计算。
- **收入估算是近似值**，基于使用模式推算，不可当作承诺数字。
- 相同输入、as_of与规则版本应得到相同输出；人工事实判定保留证据以便复核。

## 互见

- prompt-template-designer：将这三份 JSON 结果喂给 LLM 生成 QBR/续约话术时，用其设计稳定提示词。
- csv-data-cleaner：从 CRM 导出的原始表先清洗规整，再转成本技能要求的 JSON。

---

本条采编自 alirezarezvani/claude-skills（MIT）。
