# 2026-12-20 发布回执

新增 **74 个独立仓库身份**，外部目录 **7010 → 7084 条**。

- 共 124 个[检索窗口](../../skill-repos.part140.search-provenance.json)。选定集合中重复基线 0 个，跨来源重复身份 0 个，均按 GitHub ID 去重。
- 156 个选定候选全部处置，其中 74 准入、68 暂缓、14 排除。另有 4884 个未审储备不计新增。
- 新增仓库中，67 个提供 70 个公开指令入口（含路由），另 7 个提供目录或插件市场，本仓没有公开技能文件。同一仓库的多个技能、客户端副本和旧名不会重复计入新增。
- 核对 2 个已收录项目的旧名。别名、重复副本及仅供内部使用的入口不计入新增。
- 交叉复核将 10 个初审通过项目转为暂缓，相关证据及理由保存在交叉复核记录中。
- 另核查四个插件市场的 11 项安装目标。按锁定提交读取 13 份文件，独立复算气候目录中的 8 个文件夹摘要，均与锁文件一致。以上关联证据不另计新增，未测试插件安装或环境恢复。
- 音乐教育研究指南的根文件与客户端副本字节相同，只计一个入口。未纳入其他开放 PR 的改动或其候选。
- 六路检索去除基线后记录 5400 条渠道与仓库的关联，按仓库 ID 合并跨渠道的 360 条多余关联后，共有 5040 个不同候选。检索窗口与缓存一致。覆盖表与分片审阅表的暂缓、排除及未审列表逐项一致。
- 暂缓与排除项另核对 500 处引用。检索阶段有 389 次命中已有条目，未计入新增。本轮部分检索按许可证和仓库大小筛选，检索范围有限。
- 342 处准入引用完成公开身份、真实 tree、路径、Git blob、SHA-256、大小和不可变 URL 复核。135 份基线目录 Git 对象保持不变。
- 中英文数据一致，构建、来源/资源/分发、示例、站点、暂存字节与提交后只读生成检查通过。
- Windows 两版各 285 项，282 通过、3 项平台相关跳过。两个 PR 的 Linux CI 各 285/285 通过，零跳过。
- 仅扩充外部目录元数据。正式技能正文、排名及视频资产保持不变。未安装或执行候选，也未调用付费服务。

| 分支 | 已合并 PR | 数据提交 | 合并提交 |
|---|---|---|---|
| main | [#215](https://github.com/findscripter/everything-skills/pull/215) | `beb97e099ff420eeb5319a9f8130da761ac18551` | `5cb156d504de623aafa014ac4392f34387f0ff60` |
| zh | [#216](https://github.com/findscripter/everything-skills/pull/216) | `fb4b964a91f90848115f1993c6e397d5770422a8` | `6f607861d2126a9d6d5c71d531e307d7b60003da` |

## 必要 CI 与对应提交

- main PR / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/50564355019)，head `beb97e099ff420eeb5319a9f8130da761ac18551`。
- main PR / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/50564355056)，head `beb97e099ff420eeb5319a9f8130da761ac18551`。
- main merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/50564623805)，head `5cb156d504de623aafa014ac4392f34387f0ff60`。
- main merge / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/50564623769)，head `5cb156d504de623aafa014ac4392f34387f0ff60`。
- zh PR / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/50564365143)，head `fb4b964a91f90848115f1993c6e397d5770422a8`。
- zh PR / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/50564365083)，head `fb4b964a91f90848115f1993c6e397d5770422a8`。
- zh merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/50564623950)，head `6f607861d2126a9d6d5c71d531e307d7b60003da`。

线上目录与 API 共计 7084 条记录。已逐项核对 74 个新增仓库的规范名、中英文简介与分类，并检查 API 中的 ID 唯一性、链接与许可范围。两个已合并 GitHub 工作分支已清理。本地分支、工作树与缓存保留。

详见[采编审阅](../../skill-repos.part140.audit.md)、[覆盖对账](coverage.json)、[固定对象](fixed-object-verification.json)和[交叉复核](quality-review.json)。

以上检查证明目录分发与元数据证据的一致性，不证明候选的运行效果。各条目的许可、外部服务、输入隐私、依赖与验证限制均保留。
