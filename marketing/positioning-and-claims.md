# 定位与宣传主张核对

本轮编辑日期：2026-12-02。功能与数字基线为 [`0277429`](https://github.com/findscripter/everything-skills/commit/0277429526ba9177e888966a673f8f180276a58c)。新增任务指南的发布状态由本轮交付另行确认。

## 定位

面向 Claude Code / Codex 用户：**从任务出发选技能，比较交付物与依赖，再检查结果。** 本轮内容围绕可编辑 PPT、陌生代码库接手和 REST API 契约审阅，让读者从一个任务开始。

可见价值与证据：

| 主张 | 可核验对象 | 可使用的表述 | 边界 |
| --- | --- | --- | --- |
| 任务检索 | [CLI](https://github.com/findscripter/everything-skills/blob/main/scripts/everything-skills.mjs)、[search.json](https://github.com/findscripter/everything-skills/blob/main/INDEX/search.json) | 输入任务关键词，得到候选技能 | 当前为字段匹配与排序；不要称为语义向量检索或声称一定找到最优项 |
| 同任务比较 | [排名依据](../data/skill-rankings.json)、[比较范围](../docs/skill-ranking.md) | 查看同一任务的首选、备选、理由及审阅日期 | 静态适用范围推荐，不是速度、模型成功率或真实用户效果排名 |
| 技能关系与组合 | [关系图说明](../INDEX/graph.md)、[组合配方](../data/workflows.json) | 查看 requires / related / combines_with 声明；`compose` 输出已有配方或组合建议 | 不执行任务；声明关系与有界案例都不证明所有组合可运行 |
| Claude Code 安装 | [marketplace](../.claude-plugin/marketplace.json)、[安装说明](https://github.com/findscripter/everything-skills#2-install-and-try-a-task) | 通过 marketplace 按卷安装 | 11 个卷插件，不能把命令当作所有客户端通用入口 |
| Codex 单项安装 | [当前 README](../README.md)、[2026-11-02 安装回执](submissions-2026-11-02.json) | 使用 `skills@1.7.4` 为 Codex 安装指定技能，或读取工作区内技能文件 | 该命令要求 Node.js 22.20+；旧回执仅验证当时一个技能文件的项目级安装，不是本轮或全库效果认证 |
| 可跟随的案例 | [examples](https://github.com/findscripter/everything-skills/blob/main/examples/README.md) | 按写明的输入、环境和验收步骤重跑 | 发布前必须确认文件已公开、命令和产物可复现；待建页不能当作已运行证据 |
| 网页入口 | [检索站](https://findscripter.github.io/everything-skills/)、[站点说明](../site/README.md) | 在线搜索、同任务比较、分享搜索链接、复制安装说明 | 技能正文保留原始语言；当前指南和运行依赖以实际页面为准 |
| 安装量与 Stars | [榜单规则](../site/README.md)、[安装快照](../site/skill-installs.json) | 展示有采集日期与覆盖范围的安装样本及外部仓库 Stars | 未观测不等于零；累计快照不能包装成“本周增长”或实时趋势 |
| 来源与质量信息 | [来源](https://github.com/findscripter/everything-skills/blob/main/INDEX/sources.md)、[quality.json](https://github.com/findscripter/everything-skills/blob/main/INDEX/quality.json) | 查看来源、许可声明、依赖及审阅状态 | unknown / unreviewed 保留其含义；结构校验、许可声明、运行测试、安全审计不能混称 |
| 本库与外部目录 | [README](https://github.com/findscripter/everything-skills#what-is-included)、[外部目录](../INDEX/skill-repos.md) | 库内技能与外部仓库目录分开展示 | 外部目录记录不等于已打包技能，不与本库数相加 |

## 数字规则

2026-12-02 基线：**1,115 个内置技能目录，其中 1,094 个活动项、21 个归档项；11 个分卷；6,012 条外部仓库目录记录。** 数字来自 [README 固定版本](https://github.com/findscripter/everything-skills/blob/0277429526ba9177e888966a673f8f180276a58c/README.md) 与[当日发布回执](../data/discovery/2026-12-02/publication.json)。默认短稿围绕任务，不依赖会很快变化的数量。

[2026-11-02 快照](snapshot-2026-11-02.json) 保留原历史数字：1,114 个本库技能索引条目，其中 21 个 deprecated；11 个卷插件；3,273 条外部仓库目录记录。其 6,787 条原始关系边包含方向与声明重复，不能改写为独立知识关联。历史快照及投稿回执不改写成今天的观察。

文案有数字时同时带日期或链接快照。发布日期晚于快照且数据有变化时，重新生成数字和来源；不把固定快照称为实时。

## 禁止与替换

| 不使用 | 原因 / 替换方向 |
| --- | --- |
| 千条全部已验证、全部运行通过 | 当前存在未审阅、未知与弃用条目。按实际验证范围描述 |
| 安全认证、零风险、放心一键运行 | 没有这类认证与保证。展示来源、依赖、已知风险及实际检查 |
| 官方合作、官方指定、官方背书 | 收录上游或提交贡献不能证明合作，不使用平台 logo 制造暗示 |
| 效率提升 X 倍、节省 X 小时 | 没有对照实验就不写。展示具体步骤与实际产物 |
| 全网最大、最全、最强 | 没有可复核的全集比较。描述已覆盖的卷和任务 |
| 自动执行组合、所有工具通用 | `compose` 只输出计划；各客户端的安装和运行要求分别说明 |
| 本周热榜、实时增长 | 有日期的安装样本或 Stars 快照；趋势须有一致口径的多期观测 |

## 写作基准

以公开 README、AGENTS、CLI 及实际示例为来源，写“做什么、如何试、怎样检查”。句子简短，命令可复制，先展示一个任务；每条 X 单帖只说一件事。平台差异体现在内容长度与操作细节，不添加虚构使用经历、用户证言或数据。平台文案不含私人邮箱、流量报表、设备目录或会话记录。

## 发布证据记录

本轮教程、英文稿和邀请文本见 [launch-2026-12-02.md](launch-2026-12-02.md)。它们是可审阅材料；公开视频、社区帖子和试用反馈应各自记录实际链接、时间、版本及取得的引用同意。历史投稿不重复发送，维护者未指定的外部账号不代为发帖。

- 站点：基础检索已发布；新任务指南的部署与链接由本轮发布验证另行记录。
- 案例：已有公开输入、输出与复跑脚本；本次文稿不冒称重新调用模型生成报告。
- 安装：[2026-11-02 回执](submissions-2026-11-02.json)仅作为当时的发现与代表文件安装证据，不能用于声称本轮完整技能执行通过。
- 视频：[109.32 秒中文配音操作演示](../assets/demos/task-guides-narrated-20261202.mp4)已在 2026-12-02 重新录制；配音为系统合成，含同步字幕与鼠标重点提示，不包含 Agent 执行、安装、PPT 生成或检查器复跑。原 70 秒静默版保留为历史材料；另备的 80 秒 API 分镜尚未录制。
- 外部发布：以真实公开链接或发送记录为准；稿件与空白反馈表不算已发布或已招募。
