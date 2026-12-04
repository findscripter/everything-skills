# 2026-12-04 发布回执

新增 **87 个独立仓库身份**，外部目录 **6108 → 6195 条**。

- 117 个选定候选全部处置：87 准入、18 暂缓、12 排除；1512 个未审储备不计新增。
- 441 处固定引用完成公开身份、真实 tree、路径、Git blob、SHA-256、大小和不可变 URL 复核；123 份基线目录 Git 对象保持不变。
- 中英文数据一致，构建、来源/资源/分发、示例、站点、暂存字节与提交后只读生成检查通过。
- Windows 两版各 249 项：246 通过、3 项平台相关跳过；两个 PR 的 Linux CI 各 249/249 通过，零跳过。
- 仅扩充外部目录元数据；正式技能正文、排名及视频资产保持不变。未安装或执行候选，也未调用付费服务。

| 分支 | 已合并 PR | 数据提交 | 合并提交 |
|---|---|---|---|
| main | [#184](https://github.com/findscripter/everything-skills/pull/184) | `a2d442c9478991cf36545da42d43b1e5897d871a` | `faaa05d3e938a821c249ba7feaa5ef6d16221da1` |
| zh | [#185](https://github.com/findscripter/everything-skills/pull/185) | `938dca2fec1d94715cca3310df696dd8fe8bac65` | `1b3da6d19547cd713763514209531fcacbdb7217` |

必要 CI（绑定数据 head 或对应合并 head）：
- main_pr / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/47247404559)，head `a2d442c9478991cf36545da42d43b1e5897d871a`。
- main_pr / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/47247404647)，head `a2d442c9478991cf36545da42d43b1e5897d871a`。
- main_merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/47247742714)，head `faaa05d3e938a821c249ba7feaa5ef6d16221da1`。
- main_merge / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/47247742692)，head `faaa05d3e938a821c249ba7feaa5ef6d16221da1`。
- zh_pr / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/47247415779)，head `938dca2fec1d94715cca3310df696dd8fe8bac65`。
- zh_pr / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/47247415669)，head `938dca2fec1d94715cca3310df696dd8fe8bac65`。
- zh_merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/47247763037)，head `1b3da6d19547cd713763514209531fcacbdb7217`。

线上 catalog 已核对 6195 条记录及全部 87 个新增规范名。两个已合并 GitHub 工作分支已清理；本地分支、工作树与缓存保留。

详见[采编审阅](../../skill-repos.part128.audit.md)、[覆盖对账](coverage.json)、[固定对象](fixed-object-verification.json)和[交叉复核](quality-review.json)。

以上检查证明目录分发与元数据证据的一致性，不证明候选的运行效果。各条目的许可、外部服务、输入隐私、依赖与验证限制均保留。
