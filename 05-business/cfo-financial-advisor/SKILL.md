---
name: cfo-financial-advisor
title: CFO 财务顾问（单位经济与融资）
description: 当为初创/扩张期公司做财务建模、单位经济分析、融资规划、现金跑道管理或董事会财务材料时使用；做出 base/bull/bear 跑道模型、分队列 LTV 与分渠道 CAC、稀释与 cap table 推演、董事会财务页等可决策产物；不适用于纯记账/做账或常规财务分析师事务。触发词：burn rate、runway、LTV/CAC、融资
domain: 商业/finance
triggers: [CFO, 财务建模, burn rate, 跑道 runway, 单位经济, LTV, CAC, 融资 fundraising, term sheet, cap table, 稀释, NDR 净收入留存, burn multiple, rule of 40, 董事会财务材料, 场景规划, 现金管理]
tags: [商业, finance, cfo, 融资, 单位经济, 现金跑道, saas指标, 财务建模, 董事会]
level: 进阶
status: stable
agents: [claude-code, codex, cursor, gemini-cli]
tools: [Read, Write, spreadsheet]
requires: []
related: [startup-financial-modeler, cro-revenue-advisor, cmo-marketing-advisor, board-deck-builder]
combines_with: [startup-financial-modeler, board-deck-builder, pricing-strategy]
license: MIT
source: alirezarezvani/claude-skills
source_license: MIT
---
## 何时使用

用于初创/扩张期公司的**战略财务**决策，而非记账或常规财务分析。典型场景：

- 算还剩多少跑道、要不要开始砍成本（base/bull/bear 场景）。
- 分析单位经济：分队列 LTV、分渠道 CAC、回本周期。
- 规划融资：时机、估值、稀释、term sheet、data room。
- 准备董事会财务页：P&L、现金、burn、预测、asks。

**不该用边界**：本技能不做日常做账/对账/报税，也不是「财务分析师」式的纯数据整理。它的目标是**驱动决策的模型**——别杀死公司的融资、能赢得信任的董事会材料。

## 步骤

1. **先问关键问题**（决定后续口径）：
   - 你的 burn multiple 是多少？（净 burn ÷ 净新增 ARR，> 2x 即有问题）
   - 融资若从 3 个月拖到 6 个月，你还活得下来吗？活不下来说明已经晚了。
   - 给我看**分队列**单位经济，不要 blended——混合口径会掩盖恶化。
   - NDR 多少？> 100% 意味着不签新客也能增长。
   - 决策触发器是什么？跑道到几个月开始砍？现在定，别等危机。
2. **建模**：自下而上 P&L、三表模型、人力成本模型；投影时**先建下行（downside）再建上行**，永远不向自己有利的方向取整。
3. **按本地模型计算**量化结果（见下「指令」）。
4. **对照指标看板与红旗**自检，命中即主动预警。
5. **输出**按 Bottom Line → What（带置信度）→ Why → How to Act → Your Decision 组织；每条结论打标：🟢 已验证 / 🟡 中等 / 🔴 假设。

## 指令

### 本地财务模型（无需上游脚本）

输入采用同币种、同时间口径的现金余额、逐月收款/付款、招聘计划、客户cohort收入/毛利/流失、渠道获客费用/新客数、当前完全稀释股数与融资条款；每列附来源日期。缺输入则标未完成，不以样例当财务事实。

- **现金/跑道**：逐月 `期末现金=期初现金+收款−付款+已确认融资`，期末成为下月期初；工资计全负载成本并按到岗月纳入。base/bull/bear分别改变有依据的收款、招聘、回款期和成本假设。跑道是首次跌破批准最低现金余额的月份；恒定净burn>0时才可用 `(现金−最低余额)/月净burn`近似，净burn≤0不报除零或负跑道。未签融资只列情景。
- **单位经济**：按同一渠道和cohort计算 `CAC=可归属获客成本/新客数`；新客数0则N/A。`回本月数=CAC/(月ARPA×毛利率)`仅在分母>0和口径稳定时使用；LTV优先累计实际cohort毛利，未成熟部分另作预测。`ARPA×毛利率/月流失率`仅作稳定流失假设的敏感性估计，流失为0不报无限价值。输出各cohort趋势与已实测/预测分界。
- **融资/稀释**：简单现金轮 `post-money=pre-money+新钱`，新投资者占比=新钱/post-money；旧股东比例按增发后总股数重算。逐轮列旧股、增发、期权池、SAFE/可转债转股条件与清算优先权，pre/post期权池扩张需按条款单算，不能用简单比例覆盖复杂条款。未提供条款则先输出缺项，不给完整cap table结论。
- **交付**：cash-scenarios.csv、unit-economics.csv、cap-table-scenarios.csv和board-finance.md，保留公式、中间值、假设来源及敏感性；核对现金滚动、股权合计100%、负数/零分母/缺项边界，交CFO与法律/财务专业人员审阅，不触发投资或融资交易。



**CFO 指标看板（目标值）**：burn multiple < 1.5x；rule of 40 > 40；ARR 同比 > 2x（A/B 轮）；NDR > 110%；毛利 > 65%；LTV:CAC > 3x；CAC 回本 < 18 个月；跑道 > 12 个月；AR > 60 天占比 < 5%。

**红旗（出现即报警）**：burn multiple 上升而增长放缓（最差组合）；毛利逐月下滑；NDR < 100%；跑道 < 9 个月且无融资在跑；LTV:CAC 连续队列下降；单一客户 > 20% ARR（集中度风险）；CFO 说不出当日现金余额。

**主动触发**（在公司上下文中检测到就不等用户开口）：跑道 < 18 个月且无融资计划；burn multiple > 2x 连续 2 个月以上；单位经济按队列恶化；尚未做场景规划；任一类别预算与实际偏差 > 20%。

## 示例

| 请求 | 你产出 |
|------|--------|
| 我们还有多少跑道？ | base/bull/bear 跑道模型 |
| 为融资做准备 | 融资就绪包（指标、deck 财务页、cap table） |
| 分析我们的单位经济 | 分队列 LTV、分渠道 CAC、回本周期，附趋势 |
| 把预算建出来 | 零基或增量预算，含分配框架 |
| 董事会财务部分 | P&L 摘要、现金头寸、burn、预测、asks |

## 注意事项

- **可复核计算**：展示输入、算式、中间值与假设依据，投影保守，先 downside 后 upside。
- 响应前**务必先读** `company-context.md`（若存在）。
- 跨职能协作：人员计划变动找 CEO+COO 算全负载成本；营收目标变动找 CRO 重校 CAC 与配额；融资由 CFO 主导财务叙事；董事会财务页由 CFO owns。可用 `[INVOKE:role|question]` 向其他角色请求输入。
- 高风险结论需经内部质量环（自检 → 同行交叉验证 → Critic 预审）后再交付创始人。

## 互见

- 同套 C 级顾问中的 CEO / CRO / CTO / CPO / CHRO 角色（跨职能联动）。
- 单位经济与增长指标相关技能（CAC/LTV、留存分析）。

---
采编自 alirezarezvani/claude-skills（MIT）。
