# 2026-12-18 发布回执

新增 **83 个独立仓库身份**，外部目录 **6850 → 6933 条**。

- 共 92 个[检索窗口](../../skill-repos.part138.search-provenance.json)。选定集合中重复基线 0 个，跨来源重复身份 0 个，均按 GitHub ID 去重。
- 148 个选定候选全部处置，其中 83 准入、57 暂缓、8 排除。另有 4080 个未审储备不计新增。
- 准入仓库共列出 93 个公开指令入口（含路由）。同一仓库的多个技能、客户端副本和旧名不会重复计入新增。
- 核对 1 个已收录项目的旧名。别名、重复副本及仅供内部使用的入口不计入新增。
- 交叉复核将 9 个初审通过项目转为暂缓，主要涉及凭证处理、向外部服务发送数据和自动写入。
- 追踪 7 个关联仓库，收录 3 个，暂缓 3 个，排除 1 个地区版本，均包含在本次统计内。Needhave 客户端说明与服务端的首条回复公开范围不一致，客户端套件已暂缓。
- 六路检索去除基线后记录 4362 条渠道与仓库的关联，其中跨渠道多出的 134 条关联不重复计数。检索窗口与缓存一致。覆盖表与分片审阅表的暂缓、排除及未审列表逐项一致。
- 暂缓与排除项另核对 354 处引用。检索阶段有 254 次命中已有条目，未计入新增。本轮部分检索按许可证和仓库大小筛选，检索范围有限。
- 449 处准入引用完成公开身份、真实 tree、路径、Git blob、SHA-256、大小和不可变 URL 复核。133 份基线目录 Git 对象保持不变。
- 中英文数据一致，构建、来源/资源/分发、示例、站点、暂存字节与提交后只读生成检查通过。
- Windows 两版各 285 项，282 通过、3 项平台相关跳过。两个 PR 的 Linux CI 各 285/285 通过，零跳过。
- 仅扩充外部目录元数据。正式技能正文、排名及视频资产保持不变。未安装或执行候选，也未调用付费服务。

| 分支 | 已合并 PR | 数据提交 | 合并提交 |
|---|---|---|---|
| main | [#210](https://github.com/findscripter/everything-skills/pull/210) | `0a61d9685ae47df4b86ca447c5731deb48a4de83` | `b9ff6b85a326c9e922b40aee7a34b60d70e67f33` |
| zh | [#211](https://github.com/findscripter/everything-skills/pull/211) | `67c83b6ae7d15587e3d3df255577739644eda957` | `1cf29a70f1605c639f156997328c496f5b4353a2` |

## 必要 CI 与对应提交
- main_pr / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/50200482220)，head `0a61d9685ae47df4b86ca447c5731deb48a4de83`。
- main_pr / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/50200482335)，head `0a61d9685ae47df4b86ca447c5731deb48a4de83`。
- main_merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/50200874658)，head `b9ff6b85a326c9e922b40aee7a34b60d70e67f33`。
- main_merge / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/50200874689)，head `b9ff6b85a326c9e922b40aee7a34b60d70e67f33`。
- zh_pr / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/50200493459)，head `67c83b6ae7d15587e3d3df255577739644eda957`。
- zh_pr / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/50200493542)，head `67c83b6ae7d15587e3d3df255577739644eda957`。
- zh_merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/50200873931)，head `1cf29a70f1605c639f156997328c496f5b4353a2`。

线上 catalog 已核对 6933 条记录及全部 83 个新增规范名。两个已合并 GitHub 工作分支已清理。本地分支、工作树与缓存保留。

详见[采编审阅](../../skill-repos.part138.audit.md)、[覆盖对账](coverage.json)、[固定对象](fixed-object-verification.json)和[交叉复核](quality-review.json)。

以上检查证明目录分发与元数据证据的一致性，不证明候选的运行效果。各条目的许可、外部服务、输入隐私、依赖与验证限制均保留。
