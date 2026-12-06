# 2026-12-06 发布回执

新增 **63 个独立仓库身份**，外部目录 **6281 → 6344 条**。

- 102 个选定候选全部处置：63 准入、39 暂缓、0 排除；1163 个未审储备不计新增。
- 194 处固定引用完成公开身份、真实 tree、路径、Git blob、SHA-256、大小和不可变 URL 复核；125 份基线目录 Git 对象保持不变。
- 中英文数据一致，构建、来源/资源/分发、示例、站点、暂存字节与提交后只读生成检查通过。
- Windows 两版各 285 项：282 通过、3 项平台相关跳过；两个 PR 的 Linux CI 各 285/285 通过，零跳过。
- 仅扩充外部目录元数据；正式技能正文、排名及视频资产保持不变。未安装或执行候选，也未调用付费服务。

| 分支 | 已合并 PR | 数据提交 | 合并提交 |
|---|---|---|---|
| main | [#192](https://github.com/findscripter/everything-skills/pull/192) | `248f2364aa8a1c104e5f7e6ee1c4b7d0df231d5b` | `0f6ab44093101b91847e9b52f6d3fd2bbf9a201b` |
| zh | [#193](https://github.com/findscripter/everything-skills/pull/193) | `56802b899f6ae63576706188df54e200470c6536` | `9a2e664dc43a44c86d6a563e36c018d3d605ae05` |

必要 CI（绑定数据 head 或对应合并 head）：
- main_pr / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/47624743639)，head `248f2364aa8a1c104e5f7e6ee1c4b7d0df231d5b`。
- main_pr / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/47624743578)，head `248f2364aa8a1c104e5f7e6ee1c4b7d0df231d5b`。
- main_merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/47626702181)，head `0f6ab44093101b91847e9b52f6d3fd2bbf9a201b`。
- main_merge / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/47626701795)，head `0f6ab44093101b91847e9b52f6d3fd2bbf9a201b`。
- zh_pr / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/47625937988)，head `56802b899f6ae63576706188df54e200470c6536`。
- zh_pr / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/47625937898)，head `56802b899f6ae63576706188df54e200470c6536`。
- zh_merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/47626721973)，head `9a2e664dc43a44c86d6a563e36c018d3d605ae05`。

线上 catalog 已核对 6344 条记录及全部 63 个新增规范名。两个已合并 GitHub 工作分支已清理；本地分支、工作树与缓存保留。

详见[采编审阅](../../skill-repos.part130.audit.md)、[覆盖对账](coverage.json)、[固定对象](fixed-object-verification.json)和[交叉复核](quality-review.json)。

以上检查证明目录分发与元数据证据的一致性，不证明候选的运行效果。各条目的许可、外部服务、输入隐私、依赖与验证限制均保留。
