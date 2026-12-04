---
name: institutional-flow-tracker
title: 13F 机构持仓流向追踪
description: 当需要用 SEC 13F 季报追踪机构（对冲基金/共同基金）持仓增减、识别「聪明钱」吸筹或派发的个股时使用；用获授权的离线 13F 数据对账、筛选与单股深挖，产出含持仓占比/季度变动/持有机构数/集中度/可靠性评级的中文研报；不适用于日内实时信号、微盘股(<1亿美元)及 3 个月内短线择时；触发词：13F、机构持仓、机构流向、聪明钱、对冲基金持仓、institutional ownership、smart money、持仓变动
domain: 领域/fintech
triggers: [13F, 机构持仓, 机构流向, 聪明钱, 对冲基金持仓, institutional ownership, smart money, 持仓变动]
tags: [fintech, 13f, institutional, equity, screening, python, fmp]
level: 进阶
status: stable
agents: [claude-code, codex, cursor, gemini-cli]
tools: [Read, Write]
requires: []
related: [octagon-equity-research-analyst, octagon-sec-filing-analyst, canslim-growth-screener, market-breadth-analyzer]
combines_with: [octagon-equity-research-analyst, portfolio-rebalancer]
license: MIT
source: tradermonty/claude-trading-skills
source_license: MIT
---

## 何时使用

用 13F 季末持仓数据分析机构持股变化，支持候选筛选、单股多季趋势和集中度报告；它是滞后持仓观察，不是实时资金流或交易指令。

## 输入与运行边界

本条采用离线数据表流程，不依赖缺失的 `track_institutional_flow.py` 或 `analyze_single_stock.py`。请用户提供已获授权的 FMP 导出或 SEC 申报数据；不索取 Key、不预设免费额度、不自动联网或订阅。若要求自动抓取，先核实当前 API 端点、权限、计费与数据许可后另行配置连接器。

原始表至少含 `manager_id, security_id(CUSIP/FIGI), ticker, report_quarter, filing_date, accession_id, amendment_type, shares, value, share_class, put_call`；市值和流通股数据另表注明时点、单位、拆并股调整和来源。聚合导出必须提供分母、可比季及覆盖机构集合说明；无法证明口径一致时不计算百分比变化。

13F 的申报范围、门槛、期权及修订规则以 [SEC Form 13F FAQ](https://www.sec.gov/rules-regulations/staff-guidance/frequently-asked-questions-about-form-13f) 为准。13F 包括部分可报告期权，不能笼统说“不含期权”；多头股票与 put/call 行分开统计，空头不从此表反推。

## 清洗与对账

1. 锁定截止季和“截至何日已披露”。保留原始文件，只在工作副本计算。
2. 以申报主体、季度、证券标识、share class、put/call 对账。依 amendment 类型处理重述与新增项，保留 accession 溯源；不能对所有修订机械保留最后一条。
3. 统一股数与价值单位，识别拆并股；不得用美元持仓价值变化冒充股数增减。
4. 分别列两季共有、仅本季、仅上季机构。未申报/延迟披露不等于持股归零；确认机构当季申报完整后，缺该证券才可记退出。

## 筛选与单股计算

在同一可比机构集合内，逐证券计算：

|指标|计算与边界|
|---|---|
|机构股数变化|本季合计股数 − 上季合计股数|
|变化百分比|差值 / 上季股数 × 100；上季为 0 时显示“新建”，不除零|
|持有机构数|股数 >0 的独立 manager_id 数；拆分新建、退出、增持、减持、持平|
|机构持股占比|可比机构股数 / 同时点同股类流通股数；分母未知则不报百分比|
|前十集中度|按本季股数排序，前十股数 / 可比机构合计；分母 0 显示 N/A|

全市场筛选先确定覆盖范围，再按用户选择的市值、最少机构数、变化幅度过滤；报告过滤前后数量和缺失原因。单股深挖按同一规则逐季整理至多 8 季，列前 20 持有人，解释覆盖变化与公司行动。

例如：同一机构集合上季 100 万股、本季 120 万股，增幅 20%；本季前十合计 72 万股，集中度 60%。若本季另少了一个尚未提交申报的机构，该 20% 不能作为全市场可比增幅。

## 报告与验收

输出项目内 `reports/institutional_flow_<theme>_<date>.md` 及明细 CSV：截止季/披露截止日/来源 → 清洗与覆盖对账 → 趋势 → 头部变动 → 集中度 → 数据可靠性与未决项。完整对账、部分覆盖、不可比三类可靠性分别标注；不可比样本不参加增长排名。

信号使用“持续增持/混合/持续减持”等描述，说明观察窗口，不直接下买卖结论。核对合计股数、独立机构数、前十分母与零值/缺失边界；至少抽查一笔回到原始申报。筛选结果由用户决定如何使用，本条不下单或自动调仓。

原条目采编自 tradermonty/claude-trading-skills（MIT）；本地改为可复核的离线计算流程。固定来源历史保留，未调用 FMP/FINVIZ。
