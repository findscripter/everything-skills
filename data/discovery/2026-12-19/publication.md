# 2026-12-19 发布回执

新增 **77 个独立仓库身份**，外部目录 **6933 → 7010 条**。

- 共 110 个[检索窗口](../../skill-repos.part139.search-provenance.json)。选定集合中重复基线 0 个，跨来源重复身份 0 个，均按 GitHub ID 去重。
- 158 个选定候选全部处置，其中 77 准入、64 暂缓、17 排除。另有 4743 个未审储备不计新增。
- 准入仓库共列出 94 个公开指令入口（含路由）。同一仓库的多个技能、客户端副本和旧名不会重复计入新增。
- 核对 1 个已收录项目的旧名。别名、重复副本及仅供内部使用的入口不计入新增。
- 交叉复核将 12 个初审通过项目转为暂缓，相关证据及理由保存在交叉复核记录中。
- 对照原作者合集，确认 3 个独立导出与合集中的相应文件字节一致，仅计合集。另核验 Purdue 入口的兼容软链接与一个空的站点标志文件，证据单列。
- 追踪 3 个插件市场的 21 个安装目标。待审外部 PR #212 及其候选未纳入本次发布。
- 六路检索去除基线后记录 5251 条渠道与仓库的关联，其中跨渠道多出的 350 条关联不重复计数。检索窗口与缓存一致。覆盖表与分片审阅表的暂缓、排除及未审列表逐项一致。
- 暂缓与排除项另核对 451 处引用。检索阶段有 360 次命中已有条目，未计入新增。本轮部分检索按许可证和仓库大小筛选，检索范围有限。
- 437 处准入引用完成公开身份、真实 tree、路径、Git blob、SHA-256、大小和不可变 URL 复核。134 份基线目录 Git 对象保持不变。
- 中英文数据一致，构建、来源/资源/分发、示例、站点、暂存字节与提交后只读生成检查通过。
- Windows 两版各 285 项，282 通过、3 项平台相关跳过。两个 PR 的 Linux CI 各 285/285 通过，零跳过。
- 仅扩充外部目录元数据。正式技能正文、排名及视频资产保持不变。未安装或执行候选，也未调用付费服务。

| 分支 | 已合并 PR | 数据提交 | 合并提交 |
|---|---|---|---|
| main | [#213](https://github.com/findscripter/everything-skills/pull/213) | `0f6e0619ddde3d45ce8ef82e8e8ae136bfb1f0c1` | `fbc2740d38716fb04850ff483ea73626e7f61859` |
| zh | [#214](https://github.com/findscripter/everything-skills/pull/214) | `8ac69d30e311aeb6d0cc8ec778a49bdc85fda02a` | `eeb4b584daf044df859f27e55e4e7f0dbb11ac90` |

## 必要 CI 与对应提交
- main_pr / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/50424741058)，head `0f6e0619ddde3d45ce8ef82e8e8ae136bfb1f0c1`。
- main_pr / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/50424740960)，head `0f6e0619ddde3d45ce8ef82e8e8ae136bfb1f0c1`。
- main_merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/50425069099)，head `fbc2740d38716fb04850ff483ea73626e7f61859`。
- main_merge / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/50425069011)，head `fbc2740d38716fb04850ff483ea73626e7f61859`。
- zh_pr / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/50424752458)，head `8ac69d30e311aeb6d0cc8ec778a49bdc85fda02a`。
- zh_pr / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/50424752217)，head `8ac69d30e311aeb6d0cc8ec778a49bdc85fda02a`。
- zh_merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/50425069526)，head `eeb4b584daf044df859f27e55e4e7f0dbb11ac90`。

线上 catalog 已核对 7010 条记录及全部 77 个新增规范名。两个已合并 GitHub 工作分支已清理。本地分支、工作树与缓存保留。

详见[采编审阅](../../skill-repos.part139.audit.md)、[覆盖对账](coverage.json)、[固定对象](fixed-object-verification.json)和[交叉复核](quality-review.json)。

以上检查证明目录分发与元数据证据的一致性，不证明候选的运行效果。各条目的许可、外部服务、输入隐私、依赖与验证限制均保留。
