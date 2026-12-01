# 2026-12-01 发布回执

新增 **89 个独立仓库**，外部目录从 **5836** 增至 **5925 条**。

- 108  个候选均已处置。去重后覆盖 108 个仓库，其中 89 个准入、16 个暂缓、3 个排除。1962 个未审储备不算收录。
- 375 处 Git 固定引用完成公开身份、真实树路径、Git blob/SHA-256/大小及不可变 URL 独立复核；120 份基线目录 Git 对象保持不变。
- 两分支构建、标准 YAML 检查、示例与站点测试通过。Windows main/zh 分别通过 132 / 132 项。Linux CI 通过数见 publication.json。
- 产品/SDK内嵌消费者、技能基础设施、示例、路由、维护条目及生成视图分开计数。组件、变体及冲突许可声明均保留范围；未安装或执行候选，不把上游评测主张写成本轮效果。
- 本轮由每日自动化触发。

| 分支 | 已合并PR | 数据提交 | 合并提交 |
|---|---|---|---|
| main | [#146](https://github.com/findscripter/everything-skills/pull/146) | `2fa864355fd19e9954f972df26c9dc2009c8cbd4` | `59222d17ec821cd8476439130a6872a454001268` |
| zh | [#147](https://github.com/findscripter/everything-skills/pull/147) | `a3849e4ecabdc1e32f376904d192ca51aca5f80e` | `7514a75969d730e84ec1cd4db28c9335a763fb02` |

采编批次为 2026-12-01，实际发布日期为 2026-12-01（北京时间）。本次定时维护保留本地分支和工作树。

必要 CI：
- main_pr / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/46552966356)，head `2fa864355fd19e9954f972df26c9dc2009c8cbd4`。
- main_pr / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/46552966281)，head `2fa864355fd19e9954f972df26c9dc2009c8cbd4`。
- main_merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/46553248809)，head `59222d17ec821cd8476439130a6872a454001268`。
- main_merge / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/46553248988)，head `59222d17ec821cd8476439130a6872a454001268`。
- zh_pr / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/46552978143)，head `a3849e4ecabdc1e32f376904d192ca51aca5f80e`。
- zh_pr / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/46552978109)，head `a3849e4ecabdc1e32f376904d192ca51aca5f80e`。
- zh_merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/46553269501)，head `7514a75969d730e84ec1cd4db28c9335a763fb02`。

线上目录已核实 5925 条外部仓库记录，并核对本日全部新增仓库名称。两个已合并的工作分支均已从 GitHub 清理。
以上 CI 对应数据提交及其合并提交。

详见[采编审阅](../../skill-repos.part125.audit.md)、[覆盖对账](coverage.json)、[固定对象](fixed-object-verification.json)和[交叉复核](quality-review.json)。
