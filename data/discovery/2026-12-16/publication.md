# 2026-12-16 发布回执

新增 **77 个独立仓库身份**，外部目录 **6703 → 6780 条**。

- 共 40 个[检索窗口](../../skill-repos.part136.search-provenance.json)。选定集合中重复基线 0 个，跨来源重复身份 0 个，均按 GitHub ID 去重。
- 114 个选定候选全部处置，其中 77 准入、32 暂缓、5 排除。另有 2587 个未审储备不计新增。
- 准入仓库共列出 84 个公开指令入口（含路由）。同一仓库的多个技能、客户端副本和旧名不会重复计入新增。
- 从插件市场和技能索引追踪 11 个安装源，逐项核验后准入 6 个、暂缓 5 个，均已计入上述集合。确认 3 个旧名与现名共用稳定 ID。
- 交叉复核将 3 个 GIS 项目和 1 个记忆服务暂缓。前者涉及输入处理或验证结果失真，后者涉及私有数据读取和持久写入权限。
- 暂缓与排除项另核对 187 处引用。检索阶段有 140 次命中已有条目，未计入新增。本轮多以 MIT 和仓库大小筛选，检索范围有限。
- 367 处准入引用完成公开身份、真实 tree、路径、Git blob、SHA-256、大小和不可变 URL 复核。131 份基线目录 Git 对象保持不变。
- 中英文数据一致，构建、来源/资源/分发、示例、站点、暂存字节与提交后只读生成检查通过。
- Windows 两版各 285 项，282 通过、3 项平台相关跳过。两个 PR 的 Linux CI 各 285/285 通过，零跳过。
- 仅扩充外部目录元数据。正式技能正文、排名及视频资产保持不变。未安装或执行候选，也未调用付费服务。

| 分支 | 已合并 PR | 数据提交 | 合并提交 |
|---|---|---|---|
| main | [#206](https://github.com/findscripter/everything-skills/pull/206) | `a5168d7231782a06f04ac890ddc01ed0c181caf6` | `58251a1da3cc786fb93079616831942eee7e2a47` |
| zh | [#207](https://github.com/findscripter/everything-skills/pull/207) | `9e950bb791f5277554e67b2527a38911321fd668` | `04ee4b24da165b3d5d1264ff869435f2c8fa9c16` |

## 必要 CI 与对应提交
- main_pr / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/49691174852)，head `a5168d7231782a06f04ac890ddc01ed0c181caf6`。
- main_pr / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/49691174868)，head `a5168d7231782a06f04ac890ddc01ed0c181caf6`。
- main_merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/49691602767)，head `58251a1da3cc786fb93079616831942eee7e2a47`。
- main_merge / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/49691602771)，head `58251a1da3cc786fb93079616831942eee7e2a47`。
- zh_pr / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/49691187827)，head `9e950bb791f5277554e67b2527a38911321fd668`。
- zh_pr / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/49691187831)，head `9e950bb791f5277554e67b2527a38911321fd668`。
- zh_merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/49691602639)，head `04ee4b24da165b3d5d1264ff869435f2c8fa9c16`。

线上 catalog 已核对 6780 条记录及全部 77 个新增规范名。两个已合并 GitHub 工作分支已清理。本地分支、工作树与缓存保留。

详见[采编审阅](../../skill-repos.part136.audit.md)、[覆盖对账](coverage.json)、[固定对象](fixed-object-verification.json)和[交叉复核](quality-review.json)。

以上检查证明目录分发与元数据证据的一致性，不证明候选的运行效果。各条目的许可、外部服务、输入隐私、依赖与验证限制均保留。
