# 2026-12-22 发布回执

新增 **86 个独立仓库身份**，外部目录 **7168 → 7254 条**。

- 共 132 个[检索窗口](../../skill-repos.part142.search-provenance.json)。选定集合中重复基线 0 个，跨来源重复身份 0 个，均按 GitHub ID 去重。
- 215 个选定候选全部处置，其中 86 准入、110 暂缓、19 排除。另有 3096 个未审储备不计新增。
- 准入中有 12 个不含本地公开技能的目录，其余仓库共列出 77 个公开指令入口（含路由）。同一仓库的多个技能、客户端副本和旧名不会重复计入新增。
- 核对 2 个旧名并同步别名表。别名、重复副本及仅供内部使用的入口不计入新增。
- 交叉复核将 2 个初审通过项目转为暂缓，另应用了 29 组修订。交叉复核记录保留相关证据和理由。
- 插件目录专项检查了 34 条安装来源，30 条取得目标清单，4 条返回 404。外部目标未另计新增。1 个独立发布的技能与已有合集内的对应文件字节相同，归入排除。
- 日初分片登记 7150 个 ID，另有 3 个经单独可用性核验的 ID 一并排重。按完整口径由 7153 个增至 7239 个。未计入历史别名、下游安装目标及未合并外部 PR。
- 两项暂缓分别涉及 YAML 描述解析失败，以及只请求审阅时也会触发写入。目录中的占位模板不计为技能。
- 以已部署的目录与 API 数据回放 88 个新增规范名和别名。网站和客户端的检索函数均把对应仓库排在首位。另核对 6 个同作者已收仓库的技能路径，未发现与对应准入代表文件相同的 Git blob。
- Windows 双版并行初测时，英文版的本地服务器启动断言失败一次。同一暂存树、原超时设置下，单测和英文全套分别重跑通过，未确定最初失败原因。
- 五路检索共返回 5411 条结果，扣除 411 次基线命中、1003 次同渠道重复和 686 次跨渠道重复，得到 3311 个不同候选。覆盖表和分片审阅表中的暂缓、排除及未审列表逐项一致。
- 暂缓与排除项另核对 565 处引用。非 UTF-8 文件以原始字节核对，相关仓库暂缓。本次查询有关键词、页码、许可和仓库大小限制。
- 388 处准入引用完成公开身份、真实 tree、路径、Git blob、SHA-256、大小和不可变 URL 复核。137 份基线目录 Git 对象保持不变。
- 中英文数据一致，构建、来源/资源/分发、示例、站点、暂存字节与提交后只读生成检查通过。
- Windows 两版各 295 项，292 通过、3 项平台相关跳过。两个 PR 的 Linux CI 各 295/295 通过，零跳过。
- 仅扩充外部目录元数据。正式技能正文、排名及视频资产保持不变。未安装或执行候选，也未调用付费服务。

| 分支 | 已合并 PR | 数据提交 | 合并提交 |
|---|---|---|---|
| main | [#221](https://github.com/findscripter/everything-skills/pull/221) | `20bc85788a0958678cf1036e38009878752a7e99` | `17e50e54f96f00f4278ca438c78f5cd0ddfef64f` |
| zh | [#222](https://github.com/findscripter/everything-skills/pull/222) | `54a486cfa94763710db33a026b45b9a6b88f0435` | `182bb60cce2479bdd840d61167129830588aaae9` |

## 必要 CI 与对应提交

- main PR / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/50944369674)，head `20bc85788a0958678cf1036e38009878752a7e99`。
- main PR / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/50944369689)，head `20bc85788a0958678cf1036e38009878752a7e99`。
- main merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/50944814652)，head `17e50e54f96f00f4278ca438c78f5cd0ddfef64f`。
- main merge / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/50944814718)，head `17e50e54f96f00f4278ca438c78f5cd0ddfef64f`。
- zh PR / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/50944380378)，head `54a486cfa94763710db33a026b45b9a6b88f0435`。
- zh PR / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/50944380374)，head `54a486cfa94763710db33a026b45b9a6b88f0435`。
- zh merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/50944816361)，head `182bb60cce2479bdd840d61167129830588aaae9`。

线上目录与 API 已核对 7254 条记录及全部 86 个新增仓库的唯一 ID、双语简介和许可范围。两个已合并 GitHub 工作分支已清理。本地分支、工作树与缓存保留。

详见[采编审阅](../../skill-repos.part142.audit.md)、[覆盖对账](coverage.json)、[固定对象](fixed-object-verification.json)和[交叉复核](quality-review.json)。

以上检查证明目录分发与元数据证据的一致性，不证明候选的运行效果。各条目的许可、外部服务、输入隐私、依赖与验证限制均保留。
