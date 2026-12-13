# 2026-12-13 发布回执

新增 **81 个独立仓库身份**，外部目录 **6460 → 6541 条**。

- 共 37 个[检索窗口](../../skill-repos.part133.search-provenance.json)。选定集合中重复基线 0 个，跨来源重复身份 1 个，均按 GitHub ID 去重。
- 95 个选定候选全部处置，其中 81 准入、11 暂缓、3 排除。另有 2336 个未审储备不计新增。
- 389 处固定引用完成公开身份、真实 tree、路径、Git blob、SHA-256、大小和不可变 URL 复核；128 份基线目录 Git 对象保持不变。
- 中英文数据一致，构建、来源/资源/分发、示例、站点、暂存字节与提交后只读生成检查通过。
- 新分片尚未暂存时，两版各有 5 项检查因分发文件未被 Git 跟踪而失败。按清单暂存并核验后重新运行两套完整测试，保留了原有分发检查。
- Windows 并行测试期间，中文分支清理临时 evaluation.log 时遇到一次文件占用错误。单项复测和单独运行的完整中文测试通过，未修改相关代码，文件占用的根因仍未确定。
- Windows 两版各 285 项，282 通过、3 项平台相关跳过。两个 PR 的 Linux CI 各 285/285 通过，零跳过。
- 仅扩充外部目录元数据。正式技能正文、排名及视频资产保持不变。未安装或执行候选，也未调用付费服务。

| 分支 | 已合并 PR | 数据提交 | 合并提交 |
|---|---|---|---|
| main | [#200](https://github.com/findscripter/everything-skills/pull/200) | `d52a69c9fa0da7ff6d0dcbfdd0b417e99b9da6e2` | `200172e1332e84a96c043c1e25df9662fd04a6b9` |
| zh | [#201](https://github.com/findscripter/everything-skills/pull/201) | `3d2f540eca2468cb9513972cac74ae1357ee6e53` | `662b662b3a0ad10ddab62dc35957124f8e54220f` |

## 必要 CI 与对应提交
- main_pr / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/49050131477)，head `d52a69c9fa0da7ff6d0dcbfdd0b417e99b9da6e2`。
- main_pr / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/49050131479)，head `d52a69c9fa0da7ff6d0dcbfdd0b417e99b9da6e2`。
- main_merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/49050407736)，head `200172e1332e84a96c043c1e25df9662fd04a6b9`。
- main_merge / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/49050407773)，head `200172e1332e84a96c043c1e25df9662fd04a6b9`。
- zh_pr / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/49050137516)，head `3d2f540eca2468cb9513972cac74ae1357ee6e53`。
- zh_pr / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/49050137596)，head `3d2f540eca2468cb9513972cac74ae1357ee6e53`。
- zh_merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/49050408626)，head `662b662b3a0ad10ddab62dc35957124f8e54220f`。

线上 catalog 已核对 6541 条记录及全部 81 个新增规范名。两个已合并 GitHub 工作分支已清理。本地分支、工作树与缓存保留。

详见[采编审阅](../../skill-repos.part133.audit.md)、[覆盖对账](coverage.json)、[固定对象](fixed-object-verification.json)和[交叉复核](quality-review.json)。

以上检查证明目录分发与元数据证据的一致性，不证明候选的运行效果。各条目的许可、外部服务、输入隐私、依赖与验证限制均保留。
