# 2026-12-05 发布回执

新增 **86 个独立仓库身份**，外部目录 **6195 → 6281 条**。

- 93 个选定候选全部处置：86 准入、6 暂缓、1 排除；1654 个未审储备不计新增。
- 416 处固定引用完成公开身份、真实 tree、路径、Git blob、SHA-256、大小和不可变 URL 复核；124 份基线目录 Git 对象保持不变。
- 中英文数据一致，构建、来源/资源/分发、示例、站点、暂存字节与提交后只读生成检查通过。
- Windows 两版各 285 项：282 通过、3 项平台相关跳过；两个 PR 的 Linux CI 各 285/285 通过，零跳过。
- 仅扩充外部目录元数据；正式技能正文、排名及视频资产保持不变。未安装或执行候选，也未调用付费服务。

| 分支 | 已合并 PR | 数据提交 | 合并提交 |
|---|---|---|---|
| main | [#190](https://github.com/findscripter/everything-skills/pull/190) | `da748fea54a99e7e3141e83255d442d578a411b9` | `4de0dfedcaeaeefea69df9229f302e5845b6538c` |
| zh | [#191](https://github.com/findscripter/everything-skills/pull/191) | `261884b12a1b3584b7e8c6af6aae7c77db46b0b2` | `c6c39d81a44f9bebb948492c25c4d9924a02e2c2` |

必要 CI（绑定数据 head 或对应合并 head）：
- main_pr / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/47462058120)，head `da748fea54a99e7e3141e83255d442d578a411b9`。
- main_pr / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/47462058121)，head `da748fea54a99e7e3141e83255d442d578a411b9`。
- main_merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/47462463650)，head `4de0dfedcaeaeefea69df9229f302e5845b6538c`。
- main_merge / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/47462463658)，head `4de0dfedcaeaeefea69df9229f302e5845b6538c`。
- zh_pr / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/47462067656)，head `261884b12a1b3584b7e8c6af6aae7c77db46b0b2`。
- zh_pr / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/47462067699)，head `261884b12a1b3584b7e8c6af6aae7c77db46b0b2`。
- zh_merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/47462480995)，head `c6c39d81a44f9bebb948492c25c4d9924a02e2c2`。

线上 catalog 已核对 6281 条记录及全部 86 个新增规范名。两个已合并 GitHub 工作分支已清理；本地分支、工作树与缓存保留。

详见[采编审阅](../../skill-repos.part129.audit.md)、[覆盖对账](coverage.json)、[固定对象](fixed-object-verification.json)和[交叉复核](quality-review.json)。

以上检查证明目录分发与元数据证据的一致性，不证明候选的运行效果。各条目的许可、外部服务、输入隐私、依赖与验证限制均保留。
