# 2026-12-12 发布回执

新增 **60 个独立仓库身份**，外部目录 **6399 → 6459 条**。

- 75 个选定候选全部处置：60 准入、10 暂缓、5 排除；1731 个未审储备不计新增。
- 269 处固定引用完成公开身份、真实 tree、路径、Git blob、SHA-256、大小和不可变 URL 复核；127 份基线目录 Git 对象保持不变。
- 中英文数据一致，构建、来源/资源/分发、示例、站点、暂存字节与提交后只读生成检查通过。
- Windows 两版各 285 项：282 通过、3 项平台相关跳过；两个 PR 的 Linux CI 各 285/285 通过，零跳过。
- 中文版首次本地测试在清理临时日志时遇到 Windows 文件占用错误。未改源码，单项复测和整套复测均通过，未确定占用原因。
- 仅扩充外部目录元数据；正式技能正文、排名及视频资产保持不变。未安装或执行候选，也未调用付费服务。

| 分支 | 已合并 PR | 数据提交 | 合并提交 |
|---|---|---|---|
| main | [#198](https://github.com/findscripter/everything-skills/pull/198) | `5a619a32c793b2e35b81dcb3253e9930f2ace805` | `f09b76bfdbb8ab419826824bc363256e3eef977f` |
| zh | [#199](https://github.com/findscripter/everything-skills/pull/199) | `2fa954c2dd27ef278f979812c36452fc1135abd7` | `d05bf77633d4650630f4b8d7dbfeb89d00629d3d` |

必要 CI（绑定数据 head 或对应合并 head）：
- main_pr / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/48971056352)，head `5a619a32c793b2e35b81dcb3253e9930f2ace805`。
- main_pr / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/48971056358)，head `5a619a32c793b2e35b81dcb3253e9930f2ace805`。
- main_merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/48971385351)，head `f09b76bfdbb8ab419826824bc363256e3eef977f`。
- main_merge / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/48971385287)，head `f09b76bfdbb8ab419826824bc363256e3eef977f`。
- zh_pr / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/48971067597)，head `2fa954c2dd27ef278f979812c36452fc1135abd7`。
- zh_pr / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/48971067566)，head `2fa954c2dd27ef278f979812c36452fc1135abd7`。
- zh_merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/48971405698)，head `d05bf77633d4650630f4b8d7dbfeb89d00629d3d`。

线上 catalog 已核对 6459 条记录及全部 60 个新增规范名。两个已合并 GitHub 工作分支已清理；本地分支、工作树与缓存保留。

详见[采编审阅](../../skill-repos.part132.audit.md)、[覆盖对账](coverage.json)、[固定对象](fixed-object-verification.json)和[交叉复核](quality-review.json)。

以上检查证明目录分发与元数据证据的一致性，不证明候选的运行效果。各条目的许可、外部服务、输入隐私、依赖与验证限制均保留。
