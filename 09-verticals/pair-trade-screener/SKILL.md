---
name: pair-trade-screener
title: 配对交易统计套利筛选
description: 当需要在板块内筛选配对交易/统计套利机会、构建市场中性策略或分析价差均值回归时使用；做出协整检验(ADF)、相关性与对冲比、价差z-score及进出场/仓位建议并产出可执行筛选脚本与报告；不适用于实盘下单执行、单边择时选股、期权/衍生品定价与行情数据采集清洗；触发词：配对交易、pair trading、统计套利、协整、cointegration、市场中性、均值回归、z-score、价差
domain: 领域/fintech
triggers: [配对交易, pair trading, 统计套利, 协整, cointegration, 市场中性, 均值回归, z-score, 价差, ADF检验]
tags: [fintech, pair-trading, statistical-arbitrage, cointegration, market-neutral, mean-reversion, quant, python, statsmodels]
level: 精通
status: stable
agents: [claude-code, codex, cursor, gemini-cli]
tools: [python, pandas, numpy, scipy, statsmodels]
requires: []
related: [strategy-backtest-expert, trading-strategy-backtester, backtesting-frameworks, portfolio-risk-metrics]
combines_with: [trade-position-sizer, trading-strategy-backtester]
license: MIT
source: tradermonty/claude-trading-skills
source_license: MIT
---
## 何时使用

适用：
- 在某板块（科技/金融/医疗等）或自定义标的列表内，筛选高相关且协整的配对，构建市场中性（无方向 beta）策略。
- 分析单个配对的价差行为：算相关性、对冲比 beta、协整 p 值、半衰期、当前 z-score，给进出场与仓位建议。
- 寻找均值回归交易机会、相对价值套利、对冲板块敞口。

不该用（负边界）：
- 实盘下单、订单路由、券商/交易所 API 对接（本技能只出信号与筛选，不做执行）。
- 单边择时/选股、趋势跟踪等带方向性的策略（配对交易刻意剥离市场方向）。
- 期权希腊值、利率/信用久期等衍生品定价（本技能面向两只股票价差的统计关系）。
- 行情/基本面数据的抓取与清洗（先用数据层技能拿到复权后的干净日收盘价再进入本技能）。

## 步骤

1. 定义配对全集：按板块筛选（推荐）、自定义 ticker 列表，或细分行业（如「Software」「Regional Banks」）。过滤条件：市值 ≥ $2B、日均量 ≥ 100 万股、活跃未退市、尽量同交易所。
2. 取历史价格：2 年（≥ 252 交易日）日收盘价，复权（拆股/分红），剔除缺失 >10% 的标的，小缺口前向填充，对齐各标的日期范围。
3. 算相关性与 beta：对每对算 Pearson 相关系数 ρ，保留 ρ ≥ 0.70；用 90 日滚动相关检查稳定性；对冲比 `beta = Cov(A,B) / Var(B)`。剔除近 6 个月相关性较历史下滑 >0.15 的对。
4. 协整检验：估计带截距OLS价差 `Spread = Price_A − alpha − beta×Price_B`；用Engle-Granger检验而不是直接读取普通残差ADF的p值，多对筛选同时控制多重检验。AR(1)系数0<phi<1时半衰期为 `−log(2)/log(phi)`，其他情况不报告有限半衰期。
5. 价差与 z-score：`Z = (当前价差 − 均值) / 标准差`（均值/标准差用 90 日滚动窗）。价差也可用价比 `Price_A / Price_B`（价位差异大时更直观）。
6. 进出场信号：保守阈值 |Z| ≥ 2.0、激进 |Z| ≥ 1.5。Z < −2.0 → 多 A 空 B（按对冲比 beta）；Z > +2.0 → 空 A 多 B。出场：Z 回到 0 平双腿（或 Z=±1.0 减半、Z=0 清剩余）。止损：|Z| > 3.0（疑似结构性破裂）或持有 90 天未回归则时间止损。
7. 仓位与风控：价格回归beta是股数比，B股数=beta×A股数，美元敞口再乘各自价格；它不保证美元中性或市场beta中性。单对/组合预算由用户风险约束和样本外证据确定，不把示例比例当固定建议。
8. 出报告：执行摘要（分析对数/协整对数/Top5）+ 协整对表（相关、p 值、z-score、信号、半衰期）+ Top10 明细 + 文本价差图 + 风险预警。文件名 `pair_trade_analysis_[板块]_[YYYY-MM-DD].md`。

## 指令

合格配对的最低门槛（全部满足才有效）：
- ✓ 2 年期相关性 ρ ≥ 0.70
- ✓ ADF 协整 p < 0.05，价差平稳性确认
- ✓ 半衰期 < 90 天
- ✓ 近 6 个月无结构性破裂

红旗（直接剔除）：近 6 个月相关性下滑 >0.20、p > 0.05、半衰期随时间变长（回归力减弱）、重大公司事件（并购/分拆/破产风险）、流动性不足（日均量 < 50 万股）。

交易成本约束：单腿往返按 0.1% 估，单对总成本 ≈ 0.4%（双腿进出），z-score 入场阈值产生的预期收益须覆盖成本。做空前确认可借券（非难借券）、计入借券费、防轧空。双腿务必同步进出（避免单腿暴露），用限价单控滑点。

## 示例

### 随包离线筛选入口

原FMP联网脚本未随包；本仓独立实现 `scripts/analyze_prices.py`，从用户已准备的CSV计算所有配对或指定两列，不读取凭据、不取行情、不下单。资源路径相对本技能目录，执行用绝对路径，许可见[RESOURCES.md](RESOURCES.md)。

输入首列名 `date`，其余列为ticker的复权收盘价；日期升序且唯一，至少252行，价格必须有限、正数、无缺失。不得把缺失/不同交易日填成未来价格；先完成可追溯清洗。

```bash
python scripts/analyze_prices.py adjusted_prices.csv --symbols AAPL,MSFT --output pair.json
python scripts/analyze_prices.py sector_prices.csv --min-correlation 0.75 --window 90 --output screen.json
```

依赖：pandas、numpy、statsmodels（及其scipy依赖）。输出JSON含每对相关、OLS截距、股数对冲比、Engle-Granger p值、全体配对BH校正p值、AR(1)半衰期、当前z-score及观察信号；无法定义的半衰期/z记null。输出文件必须不存在。

先核对单序列的整合阶数与参考区间；Engle-Granger假设输入为I(1)，脚本未自动证明该前提。实现使用[statsmodels coint](https://www.statsmodels.org/stable/generated/statsmodels.tsa.stattools.coint.html)的协整检验临界值，不能将拟合残差的普通ADF p值直接冒充协整p值。z使用当前点之前的90个价差建立基线；全期估计beta仍属于样本内探索，必须另做样本外/滚动验证后才讨论交易可用性。

默认信号需校正p<0.05、相关≥门槛、正beta、半衰期<90天且|z|≥2；其他为WAIT。这并不证明无市场风险。报告同时列样本区间、价格调整来源、参数、检验数、成本/借券假设和未做的结构破裂测试。

股数对冲例：A=$100、B=$50、beta=1.2，100股A对应120股B，美元敞口分别$10,000/$6,000；不能把$10,000直接乘beta当B美元头寸。

## 注意事项

- 协整 ≠ 相关：相关只测短期同涨跌，协整证明长期均衡关系；只有协整对才可预期均值回归，非协整对可能永久背离。
- 避免极端波动期：VIX > 30 时相关性常崩塌，配对交易更适合震荡/区间市；危机期相关性失稳。
- 数据质量决定一切：必须复权、对齐、点对点真实可得；垃圾进垃圾出。
- 多指标交叉确认：相关、协整 p 值、半衰期、z-score 须同时满足门槛，单一指标不足为据。
- 排障：找不到协整对 → 降市值门槛 / 放宽 p 至 0.10 / 换板块（公用事业常协整好）/ 回看期延至 3 年；z-score 普遍接近 0 → 市场处均衡，降阈值至 ±1.5 或换池子；相关性突然破裂 → 查公司事件/并购，确认结构破裂则移出观察名单，观察 30 天再议。
- 随包CLI不依赖FMP或任何API key；行情取得与授权另行处理，不能把数据计划额度当固定事实。
- 注意常见偏差：幸存者偏差、前视偏差、过拟合（参考协整理论 Engle & Granger 1987）。

## 互见

- related：`alpha-vantage-market-data` —— 上游取价格序列作为筛选输入。
- related：`portfolio-risk-metrics` —— 对配对组合做 VaR/回撤/夏普等风险度量。
- combines_with：`trading-strategy-backtester` —— 把筛出的配对与 z-score 进出场规则交回测引擎验证、做步进式参数优化。
- combines_with：`backtesting-frameworks` —— 验证价差进出场阈值的历史稳健性。
- related：`portfolio-rebalancer` —— 管理多个配对持仓与对冲比的周期再平衡。

---
本条采编自 tradermonty/claude-trading-skills（MIT 许可证）。
