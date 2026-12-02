# 2026-12-02 发布回执

新增 **87 个独立仓库**，外部目录从 **5925** 增至 **6012 条**。

- 108  个候选均已处置。去重后覆盖 108 个仓库，其中 87 个准入、19 个暂缓、2 个排除。1202 个未审储备不算收录。
- 360 处 Git 固定引用完成公开身份、真实树路径、Git blob/SHA-256/大小及不可变 URL 独立复核；121 份基线目录 Git 对象保持不变。
- 两分支构建、标准 YAML 检查、示例与站点测试通过。Windows main/zh 分别通过 132 / 132 项。Linux CI 通过数见 publication.json。
- 产品/SDK内嵌消费者、技能基础设施、示例、路由、维护条目及生成视图分开计数。组件、变体及冲突许可声明均保留范围；未安装或执行候选，不把上游评测主张写成本轮效果。
- 本轮由每日自动化触发。

| 分支 | 已合并PR | 数据提交 | 合并提交 |
|---|---|---|---|
| main | [#148](https://github.com/findscripter/everything-skills/pull/148) | `907e12ee87d3762954b0599a27edac0efd2c476c` | `e6ca7eee3a0d60d67ffa1d54db136955fd5e23ad` |
| zh | [#149](https://github.com/findscripter/everything-skills/pull/149) | `3783b4ebce989362ecdbe68538eaf9f181cfbe77` | `c7d0449f399f9da34817e376b7c35487ba092047` |

采编批次为 2026-12-02，实际发布日期为 2026-12-02（北京时间）。本次定时维护保留本地分支和工作树。

必要 CI：
- main_pr / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/46788604655)，head `907e12ee87d3762954b0599a27edac0efd2c476c`。
- main_pr / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/46788604643)，head `907e12ee87d3762954b0599a27edac0efd2c476c`。
- main_merge / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/46788818092)，head `e6ca7eee3a0d60d67ffa1d54db136955fd5e23ad`。
- main_merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/46788818136)，head `e6ca7eee3a0d60d67ffa1d54db136955fd5e23ad`。
- zh_pr / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/46788616206)，head `3783b4ebce989362ecdbe68538eaf9f181cfbe77`。
- zh_pr / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/46788616400)，head `3783b4ebce989362ecdbe68538eaf9f181cfbe77`。
- zh_merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/46788840174)，head `c7d0449f399f9da34817e376b7c35487ba092047`。

另有 1 个归档技能成员完成内存只读核验：保留外层 Git blob 与成员路径、SHA-256、字节数；未解压或执行归档内容。

线上目录已核实 6012 条外部仓库记录，并核对本日全部新增仓库名称。两个已合并的工作分支均已从 GitHub 清理。
以上 CI 对应数据提交及其合并提交。

详见[采编审阅](../../skill-repos.part126.audit.md)、[覆盖对账](coverage.json)、[固定对象](fixed-object-verification.json)和[交叉复核](quality-review.json)。
