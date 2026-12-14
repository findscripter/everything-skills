# 2026-12-14 发布回执

新增 **82 个独立仓库身份**，外部目录 **6541 → 6623 条**。

- 共 38 个[检索窗口](../../skill-repos.part134.search-provenance.json)。选定集合中重复基线 0 个，跨来源重复身份 0 个，均按 GitHub ID 去重。
- 102 个选定候选全部处置，其中 82 准入、16 暂缓、4 排除。另有 2421 个未审储备不计新增。
- 准入仓库共列出 107 个公开指令入口（含路由）。其中 4 个工具仓库未随附技能，入口数计零。入口数不计入新增仓库数。
- 366 处固定引用完成公开身份、真实 tree、路径、Git blob、SHA-256、大小和不可变 URL 复核；129 份基线目录 Git 对象保持不变。
- 中英文数据一致，构建、来源/资源/分发、示例、站点、暂存字节与提交后只读生成检查通过。
- Windows 两版各 285 项，282 通过、3 项平台相关跳过。两个 PR 的 Linux CI 各 285/285 通过，零跳过。
- 仅扩充外部目录元数据。正式技能正文、排名及视频资产保持不变。未安装或执行候选，也未调用付费服务。

| 分支 | 已合并 PR | 数据提交 | 合并提交 |
|---|---|---|---|
| main | [#202](https://github.com/findscripter/everything-skills/pull/202) | `d386c38eb5bcc8cf89221fa810cc1a62ae4cfe37` | `b2b7f3b6873798a58e636f5500b6ae19c8397e16` |
| zh | [#203](https://github.com/findscripter/everything-skills/pull/203) | `aae8ae57ab64e1a04d3ef1e51e6b1f3f5ed8a6d9` | `4e6088d26385965e18fe7ed378ace810fc91c156` |

## 必要 CI 与对应提交
- main_pr / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/49190200600)，head `d386c38eb5bcc8cf89221fa810cc1a62ae4cfe37`。
- main_pr / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/49190200627)，head `d386c38eb5bcc8cf89221fa810cc1a62ae4cfe37`。
- main_merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/49190541484)，head `b2b7f3b6873798a58e636f5500b6ae19c8397e16`。
- main_merge / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/49190541455)，head `b2b7f3b6873798a58e636f5500b6ae19c8397e16`。
- zh_pr / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/49190209326)，head `aae8ae57ab64e1a04d3ef1e51e6b1f3f5ed8a6d9`。
- zh_pr / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/49190209436)，head `aae8ae57ab64e1a04d3ef1e51e6b1f3f5ed8a6d9`。
- zh_merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/49190541966)，head `4e6088d26385965e18fe7ed378ace810fc91c156`。

线上 catalog 已核对 6623 条记录及全部 82 个新增规范名。两个已合并 GitHub 工作分支已清理。本地分支、工作树与缓存保留。

详见[采编审阅](../../skill-repos.part134.audit.md)、[覆盖对账](coverage.json)、[固定对象](fixed-object-verification.json)和[交叉复核](quality-review.json)。

以上检查证明目录分发与元数据证据的一致性，不证明候选的运行效果。各条目的许可、外部服务、输入隐私、依赖与验证限制均保留。
