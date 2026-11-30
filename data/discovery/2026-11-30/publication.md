# 2026-11-30 发布回执

新增 **78 个独立仓库**，外部目录从 **5758** 增至 **5836 条**。

- 109  个候选均已处置。去重后覆盖 109 个仓库，其中 78 个准入、23 个暂缓、8 个排除。2011 个未审储备不算收录。
- 376 处 Git 固定引用完成公开身份、真实树路径、Git blob/SHA-256/大小及不可变 URL 独立复核；119 份基线目录 Git 对象保持不变。
- 两分支构建、标准 YAML 检查、示例与站点测试通过。Windows main/zh 分别通过 132 / 132 项。Linux CI 通过数见 publication.json。
- 产品/SDK内嵌消费者、技能基础设施、示例、路由、维护条目及生成视图分开计数。组件、变体及冲突许可声明均保留范围；未安装或执行候选，不把上游评测主张写成本轮效果。
- 本轮由每日自动化触发。

| 分支 | 已合并PR | 数据提交 | 合并提交 |
|---|---|---|---|
| main | [#144](https://github.com/findscripter/everything-skills/pull/144) | `3564a0afb255377e660368940abfc63b2ba82f0f` | `4b96df1f4c039d305f7cfcb63e5ff59de09d50a1` |
| zh | [#145](https://github.com/findscripter/everything-skills/pull/145) | `f192746c6b35e4f7a0db3cabdfed5d5508875fd7` | `5515802d3d2c7e2f59553348ac6489b67370085c` |

采编批次为 2026-11-30，实际发布日期为 2026-11-30（北京时间）。本次定时维护保留本地分支和工作树。

必要 CI：
- main_pr / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/46335211388)，head `3564a0afb255377e660368940abfc63b2ba82f0f`。
- main_pr / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/46335211390)，head `3564a0afb255377e660368940abfc63b2ba82f0f`。
- main_merge / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/46335392416)，head `4b96df1f4c039d305f7cfcb63e5ff59de09d50a1`。
- main_merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/46335392494)，head `4b96df1f4c039d305f7cfcb63e5ff59de09d50a1`。
- zh_pr / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/46335220049)，head `f192746c6b35e4f7a0db3cabdfed5d5508875fd7`。
- zh_pr / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/46335220071)，head `f192746c6b35e4f7a0db3cabdfed5d5508875fd7`。
- zh_merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/46335405652)，head `5515802d3d2c7e2f59553348ac6489b67370085c`。

线上目录已核实 5836 条外部仓库记录，并核对本日全部新增仓库名称。两个已合并的工作分支均已从 GitHub 清理。
以上 CI 对应数据提交及其合并提交。

详见[采编审阅](../../skill-repos.part124.audit.md)、[覆盖对账](coverage.json)、[固定对象](fixed-object-verification.json)和[交叉复核](quality-review.json)。
