# 2026-11-29 发布回执

新增 **69 个独立仓库**，外部目录从 **5689** 增至 **5758 条**。

- 105  个候选均已处置。去重后覆盖 105 个仓库，其中 69 个准入、30 个暂缓、6 个排除。2131 个未审储备不算收录。
- 330 处 Git 固定引用完成公开身份、真实树路径、Git blob/SHA-256/大小及不可变 URL 独立复核；118 份基线目录 Git 对象保持不变。
- 两分支构建、标准 YAML 检查、示例与站点测试通过。Windows main/zh 分别通过 132 / 132 项。Linux CI 通过数见 publication.json。
- 产品/SDK内嵌消费者、技能基础设施、示例、路由、维护条目及生成视图分开计数。组件、变体及冲突许可声明均保留范围；未安装或执行候选，不把上游评测主张写成本轮效果。
- 本轮由每日自动化触发。

| 分支 | 已合并PR | 数据提交 | 合并提交 |
|---|---|---|---|
| main | [#142](https://github.com/findscripter/everything-skills/pull/142) | `bcd0c21e457a93e5732831598dd650bddad131ed` | `7c2967aacf83d32973a8e72e7897d8280b86b038` |
| zh | [#143](https://github.com/findscripter/everything-skills/pull/143) | `0649ca7ebddc6fe0cf3caa337c53a7fd65bf03f5` | `225665555288a3ea6dc27f7a1e0862b55d180c2d` |

采编批次为 2026-11-29，实际发布日期为 2026-11-29（北京时间）。本次定时维护保留本地分支和工作树。

必要 CI：
- main_pr / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/46211342547)，head `bcd0c21e457a93e5732831598dd650bddad131ed`。
- main_pr / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/46211342592)，head `bcd0c21e457a93e5732831598dd650bddad131ed`。
- main_merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/46211480158)，head `7c2967aacf83d32973a8e72e7897d8280b86b038`。
- main_merge / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/46211480177)，head `7c2967aacf83d32973a8e72e7897d8280b86b038`。
- zh_pr / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/46211346667)，head `0649ca7ebddc6fe0cf3caa337c53a7fd65bf03f5`。
- zh_pr / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/46211346722)，head `0649ca7ebddc6fe0cf3caa337c53a7fd65bf03f5`。
- zh_merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/46211492318)，head `225665555288a3ea6dc27f7a1e0862b55d180c2d`。

线上目录已核实 5758 条外部仓库记录，并核对本日全部新增仓库名称。两个已合并的工作分支均已从 GitHub 清理。
以上 CI 对应数据提交及其合并提交。

详见[采编审阅](../../skill-repos.part123.audit.md)、[覆盖对账](coverage.json)、[固定对象](fixed-object-verification.json)和[交叉复核](quality-review.json)。
