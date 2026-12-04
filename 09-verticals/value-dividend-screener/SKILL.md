---
name: value-dividend-screener
title: 价值红利股筛选
description: 当用户要筛选高质量分红股、构建收息组合、寻找估值合理又持续增长的红利标的时使用；做两段式量化筛选（离线宽条件预筛 + 财务报表细分析），按价值/成长/质量复合评分排名并产出 JSON 结果与 Markdown 报告；不适用于实盘下单、行情tick采集或非美股市场；触发词：红利股筛选、股息率、分红增长、价值股、收息组合、dividend screener
domain: 领域/fintech
triggers: [红利股筛选, 股息率 3%, 分红增长 CAGR, 价值股 低PE PB, 收息组合 income portfolio, dividend screener, FINVIZ FMP, 派息可持续性 payout ratio]
tags: [fintech, 选股, 分红, 价值投资, 股息率, 基本面筛选, fmp, finviz, python]
level: 进阶
status: stable
agents: [claude-code, codex, cursor, gemini-cli]
tools: [Read, Write]
requires: []
related: [canslim-growth-screener, finviz-screener-builder, vcp-screener, dcf-valuation-model]
combines_with: [portfolio-rebalancer, portfolio-risk-metrics]
license: MIT
source: tradermonty/claude-trading-skills
source_license: MIT
---

## 何时使用

对美股候选做价值、分红成长与现金覆盖筛选，交付排名明细和 Markdown 报告。不做实盘下单，也不把历史分红增长当作未来承诺。

## 输入与依赖

本条采用离线表格计算，替代未随包的 `screen_dividend_stocks.py`。接受用户获授权的 FINVIZ/FMP/财报导出，保留两段式方法：宽条件预筛 → 逐候选财务复核。数据源套餐、费用、访问权限必须另行确认，本条不自动调用收费 API，不索取密钥。

每家公司记录：ticker、行业、报告期、价格时点、币种、股价、每股净资产、TTM EPS、TTM 普通分红/每股或股息率、近 4 个年度普通分红/营收/EPS、TTM 净利润/FCF/普通股现金分红、债务/权益、流动资产/流动负债、ROE、净利率，以及每字段来源。特殊股息单列，拆并股需复权。缺值为 null，绝不补 0；负盈利、负权益和跨币种数据不能按正常倍数比较。

## 两段式筛选

1. 预筛：用户指定美国市场、规模/行业范围，入口股息率可用 ≥3%；不据此直接入选。
2. 精筛：股息率 ≥3.5%，P/E >0 且 ≤20，P/B >0 且 ≤2；REITs/金融股单独方法处理，默认排除。
3. 对齐同长度年度数据：3Y 分红 CAGR = `(D最新 / D三年前)^(1/3) − 1`，起点须 >0，且逐年无削减；CAGR ≥5%。营收/EPS 三年趋势为正，最多允许一年回落；非正 EPS 起点单列，不能套 CAGR。
4. 可持续：普通股现金分红 / 净利润 <80%，普通股现金分红 / FCF <100%；分母须 >0，否则记“不满足/不可比”，不能得满分。
5. 健康：D/E <2，流动比率 >1；分母非正或缺失时排除评分并列原因。

## 可复算评分

所有增长率采用小数；`clip(x)=max(0,min(1,x))`。记录这是本条筛选规则，不是行业公认估值模型。

|分项|分数|
|---|---|
|分红成长|20 × clip(分红 CAGR / 0.10)|
|营收成长|15 × clip(营收 CAGR / 0.10)|
|EPS 成长|15 × clip(EPS CAGR / 0.15)|
|派息覆盖|两项可持续条件同时通过得 10，否则 0|
|财务健康|两项健康条件同时通过得 10，否则 0|
|质量|15 × clip(ROE / 0.20) + 15 × clip(净利率 / 0.15)|

只有必要输入齐全且满足精筛条件者参加总分排序；并列按 ticker 排序，不把缺数据公司的部分分数与完整分数混排。例如 CAGR 分别 10%/10%/15%、覆盖与健康通过、ROE20%/净利率15%，总分为 100；分红 CAGR5% 其余不变时为 90。

## 交付与验证

保存 `dividend_results.json`：`metadata` 含日期/来源/阈值/币种/候选数/排除数，`stocks` 含原始字段、计算值、各分项和总分，`excluded` 含逐只原因。Markdown 报告包含筛选条件、Top N、逐只质量/覆盖风险、行业集中度与季度复核项。

核对两段人数、零/负分母、特殊股息、缺值与公式；抽取两只公司回算原始报表。无结果先报告原因，只有用户明确改变阈值后才重跑，保留前后参数。结果供研究比较，不构成自动买入或调仓指令。

原条目采编自 tradermonty/claude-trading-skills（MIT）；本地依赖修复采用离线可复算流程，不声称完成真实 API 验证。
