# 资源依赖处理

缺失的FMP自动化改为有字段/修订处理/机构交集/股数变化/集中度公式的离线13F对账与报告；不使用真实凭证或收费API，期权与披露局限对照SEC官方说明。

本次为本仓新编的原生工作流程，没有随包脚本或模板；未改变原始来源声明，也未认证 origin commit。原冻结引用：`scripts/analyze_single_stock.py`, `scripts/track_institutional_flow.py`。

- 已有固定比较快照：[源文件](https://github.com/tradermonty/claude-trading-skills/blob/c5d3e5d6d10276bf149db8108a253de22e141252/skills/institutional-flow-tracker/SKILL.md)；角色是 reference snapshot，不是历史采编原版证明。

外部工具/用户数据、具体输入输出及停止条件见 SKILL.md。文档可执行性审查不等于外部系统实际运行验收。
