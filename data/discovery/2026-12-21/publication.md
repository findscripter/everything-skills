# 2026-12-21 发布回执

新增 **84 个独立仓库身份**，外部目录 **7084 → 7168 条**。

- 共 130 个[检索窗口](../../skill-repos.part141.search-provenance.json)。选定集合中重复基线 0 个，跨来源重复身份 0 个，均按 GitHub ID 去重。
- 204 个选定候选全部处置，其中 84 准入、94 暂缓、26 排除。另有 4382 个未审储备不计新增。
- 准入中有 5 个纯目录，其余仓库共列出 90 个公开指令入口（含路由）。同一仓库的多个技能、客户端副本和旧名不会重复计入新增。
- 核对 2 个旧名并同步别名表。别名、重复副本及仅供内部使用的入口不计入新增。
- 交叉复核将 4 个初审通过项目转为暂缓，另应用了 23 组修订。交叉复核记录保留相关证据和理由。
- 核对 8 个外部插件的固定清单，仅用于确认来源。11 个独立发布的技能与已有合集内的对应文件字节相同，归入排除。
- 日初分片登记 7066 个 ID，另有 3 个经单独可用性核验的 ID 一并排重。按完整口径由 7069 个增至 7153 个。未计入历史别名、下游安装目标及未合并外部 PR。
- 以已部署的目录与 API 数据回放 86 个新增规范名和别名。网站和客户端的检索函数均把对应仓库排在首位。另核对 14 个同作者已收仓库的技能路径，未发现与对应准入代表文件相同的 Git blob。
- 五路检索共返回 6415 条结果。扣除 375 次基线命中、735 次同渠道重复及 719 次跨渠道重复，得到 4586 个不同候选。覆盖表与分片审阅表的暂缓、排除及未审列表逐项一致。
- 暂缓与排除项另核对 544 处引用。本轮部分检索按许可证和仓库大小筛选，检索范围有限。
- 386 处准入引用完成公开身份、真实 tree、路径、Git blob、SHA-256、大小和不可变 URL 复核。136 份基线目录 Git 对象保持不变。
- 中英文数据一致，构建、来源/资源/分发、示例、站点、暂存字节与提交后只读生成检查通过。
- Windows 两版各 295 项，292 通过、3 项平台相关跳过。两个 PR 的 Linux CI 各 295/295 通过，零跳过。
- 仅扩充外部目录元数据。正式技能正文、排名及视频资产保持不变。未安装或执行候选，也未调用付费服务。

| 分支 | 已合并 PR | 数据提交 | 合并提交 |
|---|---|---|---|
| main | [#219](https://github.com/findscripter/everything-skills/pull/219) | `94fe1125b4da5f558ab5d2a8d32efb45a77edf53` | `85ca8863a187feb089a9cb8cd5680ca503ac23a6` |
| zh | [#220](https://github.com/findscripter/everything-skills/pull/220) | `e60a5fbe5d1f660c78cd6b0d3449b8b55cdceb35` | `f86261b8aaac463784517b80b2ebd6aa57eda95e` |

## 必要 CI 与对应提交

- main PR / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/50707386415)，head `94fe1125b4da5f558ab5d2a8d32efb45a77edf53`。
- main PR / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/50707386412)，head `94fe1125b4da5f558ab5d2a8d32efb45a77edf53`。
- main merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/50707721126)，head `85ca8863a187feb089a9cb8cd5680ca503ac23a6`。
- main merge / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/50707721119)，head `85ca8863a187feb089a9cb8cd5680ca503ac23a6`。
- zh PR / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/50707395654)，head `e60a5fbe5d1f660c78cd6b0d3449b8b55cdceb35`。
- zh PR / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/50707395673)，head `e60a5fbe5d1f660c78cd6b0d3449b8b55cdceb35`。
- zh merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/50707722808)，head `f86261b8aaac463784517b80b2ebd6aa57eda95e`。

线上目录与 API 已核对 7168 条记录及全部 84 个新增仓库的唯一 ID、双语简介和许可范围。两个已合并 GitHub 工作分支已清理。本地分支、工作树与缓存保留。

详见[采编审阅](../../skill-repos.part141.audit.md)、[覆盖对账](coverage.json)、[固定对象](fixed-object-verification.json)和[交叉复核](quality-review.json)。

以上检查证明目录分发与元数据证据的一致性，不证明候选的运行效果。各条目的许可、外部服务、输入隐私、依赖与验证限制均保留。
