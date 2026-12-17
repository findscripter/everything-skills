# 2026-12-17 发布回执

新增 **70 个独立仓库身份**，外部目录 **6780 → 6850 条**。

- 共 66 个[检索窗口](../../skill-repos.part137.search-provenance.json)。选定集合中重复基线 0 个，跨来源重复身份 0 个，均按 GitHub ID 去重。
- 141 个选定候选全部处置，其中 70 准入、60 暂缓、11 排除。另有 3143 个未审储备不计新增。
- 准入仓库共列出 77 个公开指令入口（含路由）。同一仓库的多个技能、客户端副本和旧名不会重复计入新增。
- 核对 1 个已收录项目的旧名。核对来源合集后，排除内容相同的独立副本及已废弃的分发入口。
- 五路检索去除基线后记录 3455 条渠道与仓库的关联，其中跨渠道多出的 171 条关联不重复计数。检索窗口与缓存一致。覆盖表与分片审阅表的暂缓、排除及未审列表逐项一致。
- 暂缓与排除项另核对 418 处引用。检索阶段有 227 次命中已有条目，未计入新增。本轮部分检索按许可证和仓库大小筛选，检索范围有限。
- 核验了波斯语写作技能的归档容器与内部指令文件。目录不分发上游正文。
- 345 处准入引用完成公开身份、真实 tree、路径、Git blob、SHA-256、大小和不可变 URL 复核。132 份基线目录 Git 对象保持不变。
- 中英文数据一致，构建、来源/资源/分发、示例、站点、暂存字节与提交后只读生成检查通过。
- Windows 两版各 285 项，282 通过、3 项平台相关跳过。两个 PR 的 Linux CI 各 285/285 通过，零跳过。
- 仅扩充外部目录元数据。正式技能正文、排名及视频资产保持不变。未安装或执行候选，也未调用付费服务。

| 分支 | 已合并 PR | 数据提交 | 合并提交 |
|---|---|---|---|
| main | [#208](https://github.com/findscripter/everything-skills/pull/208) | `d98e83bc0133f458644fa52ef350d0a77255ba42` | `0f3dbf5703c70a714ec1dd80df2bb849994ab2aa` |
| zh | [#209](https://github.com/findscripter/everything-skills/pull/209) | `c039dcc3a7554f35b8f6d678d7afabdcdde91c21` | `bc725cbbaa82543585842864a5ccb566530fdaf9` |

## 必要 CI 与对应提交
- main_pr / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/49949928620)，head `d98e83bc0133f458644fa52ef350d0a77255ba42`。
- main_pr / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/49949928600)，head `d98e83bc0133f458644fa52ef350d0a77255ba42`。
- main_merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/49950379538)，head `0f3dbf5703c70a714ec1dd80df2bb849994ab2aa`。
- main_merge / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/49950379482)，head `0f3dbf5703c70a714ec1dd80df2bb849994ab2aa`。
- zh_pr / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/49949936707)，head `c039dcc3a7554f35b8f6d678d7afabdcdde91c21`。
- zh_pr / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/49949936730)，head `c039dcc3a7554f35b8f6d678d7afabdcdde91c21`。
- zh_merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/49950378802)，head `bc725cbbaa82543585842864a5ccb566530fdaf9`。

线上 catalog 已核对 6850 条记录及全部 70 个新增规范名。两个已合并 GitHub 工作分支已清理。本地分支、工作树与缓存保留。

详见[采编审阅](../../skill-repos.part137.audit.md)、[覆盖对账](coverage.json)、[固定对象](fixed-object-verification.json)和[交叉复核](quality-review.json)。

以上检查证明目录分发与元数据证据的一致性，不证明候选的运行效果。各条目的许可、外部服务、输入隐私、依赖与验证限制均保留。
