# 2026-12-15 发布回执

新增 **80 个独立仓库身份**，外部目录 **6623 → 6703 条**。

- 共 40 个[检索窗口](../../skill-repos.part135.search-provenance.json)。选定集合中重复基线 0 个，跨来源重复身份 0 个，均按 GitHub ID 去重。
- 102 个选定候选全部处置，其中 80 准入、15 暂缓、7 排除。另有 2114 个未审储备不计新增。
- 准入仓库共列出 114 个公开指令入口（含路由）。同一仓库的多个技能、客户端副本和旧名不会重复计入新增。
- 通过读取分发来源补查了两个仓库，核对两项改名前后的稳定 ID。对归档形式的论文校对技能分别核对容器与内部指令文件。
- 388 处固定引用完成公开身份、真实 tree、路径、Git blob、SHA-256、大小和不可变 URL 复核；130 份基线目录 Git 对象保持不变。
- 中英文数据一致，构建、来源/资源/分发、示例、站点、暂存字节与提交后只读生成检查通过。
- Windows 两版各 285 项，282 通过、3 项平台相关跳过。两个 PR 的 Linux CI 各 285/285 通过，零跳过。
- 仅扩充外部目录元数据。正式技能正文、排名及视频资产保持不变。未安装或执行候选，也未调用付费服务。

| 分支 | 已合并 PR | 数据提交 | 合并提交 |
|---|---|---|---|
| main | [#204](https://github.com/findscripter/everything-skills/pull/204) | `e0cd78b73fa389f5fb2d92e9504eb891a0b09044` | `e86868c7d555bd8c4be4cf64aca5ba5fe7ef1f0d` |
| zh | [#205](https://github.com/findscripter/everything-skills/pull/205) | `1598d98e01c8735858f390ebb3fd5fa2f1ec64d9` | `e13e3c56d6981bf9a08f0490906188a781eceabd` |

## 必要 CI 与对应提交
- main_pr / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/49437215404)，head `e0cd78b73fa389f5fb2d92e9504eb891a0b09044`。
- main_pr / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/49437215336)，head `e0cd78b73fa389f5fb2d92e9504eb891a0b09044`。
- main_merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/49437673514)，head `e86868c7d555bd8c4be4cf64aca5ba5fe7ef1f0d`。
- main_merge / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/49437673451)，head `e86868c7d555bd8c4be4cf64aca5ba5fe7ef1f0d`。
- zh_pr / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/49437223716)，head `1598d98e01c8735858f390ebb3fd5fa2f1ec64d9`。
- zh_pr / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/49437223734)，head `1598d98e01c8735858f390ebb3fd5fa2f1ec64d9`。
- zh_merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/49437670460)，head `e13e3c56d6981bf9a08f0490906188a781eceabd`。

线上 catalog 已核对 6703 条记录及全部 80 个新增规范名。两个已合并 GitHub 工作分支已清理。本地分支、工作树与缓存保留。

详见[采编审阅](../../skill-repos.part135.audit.md)、[覆盖对账](coverage.json)、[固定对象](fixed-object-verification.json)和[交叉复核](quality-review.json)。

以上检查证明目录分发与元数据证据的一致性，不证明候选的运行效果。各条目的许可、外部服务、输入隐私、依赖与验证限制均保留。
