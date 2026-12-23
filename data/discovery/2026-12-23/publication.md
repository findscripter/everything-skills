# 2026-12-23 发布回执

两个分支均已发布 **109 个新仓库 ID**。外部目录从 7,254 条增至 7,363 条。按仓库 ID 去重，已解析身份从 7,239 个增至 7,348 个。

## 选定候选与准入

| 核查方向 | 选定 | 准入 | 暂缓 | 排除 | 重复 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 科研、教育、GIS 和制造 | 47 | 28 | 15 | 4 | 0 |
| 产品与开发工具 | 61 | 28 | 27 | 6 | 0 |
| 多语言与行业工作流 | 60 | 26 | 22 | 12 | 0 |
| 工程与技能基础设施 | 30 | 17 | 11 | 2 | 0 |
| 安装来源、政务和绿色软件 | 27 | 10 | 13 | 4 | 0 |
| **合计** | **225** | **109** | **88** | **28** | **0** |

- 五路共记录 148 个仓库检索窗口和 6 次定向查找。[检索记录](../../skill-repos.part143.search-provenance.json)保留每次命中和分页范围。
- 共返回 5,632 次命中。扣除日初基线 417 次、同渠道重复 820 次和跨渠道重复 775 次，剩余 3,620 个不同候选。其中 3,395 个未审储备不计入新增。
- 选定集合已按 ID 合并，跨渠道重复身份 0 个。日初分片记录 7,236 个不同 ID，另补入 3 个由可用性证据确认的 ID。对 18 个分片内缺 ID 的历史名称逐一核对，3 个公开可解析，15 个返回 404。404 不等于项目已删除。
- 准入项目提供 126 个公开指令入口，包含路由和一份单独核验的归档成员。另有 4 个外部插件市场和 1 个指令检查工具不含本地技能。兼容副本与占位示例不重复计入。
- 复核将 9 项初始准入转为暂缓，并落实 44 组修订。两份单独发布的技能与本批同作者合集的正文一致，合计只收录合集一个身份。另排除 3 个与已收合集 Git blob 相同的独立导出。
- 审阅 18 个外部目录，其中一个为空。其余共 17 条来源，14 条取得目标清单，13 条名称吻合。另有 1 条 404、1 条缺对应清单和 1 条非 GitHub 包来源。安装目标没有另算新增。
- 核对了 22 组初审候选与同作者历史仓库的路径比对。3 个历史名称经 API 确认指向本批 3 个规范 ID，均已更新别名表，不另计新增。

## 验证和发布

- 591 处准入引用及 514 处暂缓和排除引用复核了公开身份、固定提交、真实目录树、文件路径、Git blob、SHA-256、字节数和不可变链接。138 份旧目录分片 Git 对象保持不变。
- 中英文来源、打包资源、分发清单、生成目录、工作流示例、站点、暂存字节和提交后只读检查通过。合并后两分支的 data 树相同。正式技能正文及任务排名未改。
- Windows 每版 295 项，292 项通过，3 项因符号链接权限或 Linux 环境要求跳过。两个 PR 的 Linux 测试各通过 295 项，零跳过。
- 已核验线上目录和静态 API 的 7,363 条记录及所有新增身份的双语简介、规范地址和许可范围。使用两套检索函数对线上文件回放 112 个新名称及旧名，首项均对应正确身份。
- 两个工作分支均在合并后 CI 通过后清理。删除前复核了已合并提交、远端指针、目标包含关系、非保护状态及开放 PR 依赖。删除后复查远端。保留本地工作树和分支。
- 合并后额外复建时，独立 Node 环境缺少 npm-cli.js。改用本次标准 Node 与 npm 工具链，在相同合并提交上重建成功，线上五个对象与复建结果的 SHA-256 一致。

| 目标分支 | 已合并 PR | 数据提交 | 合并提交 |
| --- | --- | --- | --- |
| main | [#223](https://github.com/findscripter/everything-skills/pull/223) | `7d521929a6a894b2604b12dc642a66d89aeb429c` | `b86a6992a1ffbe19a9909da2b7a157429096a489` |
| zh | [#224](https://github.com/findscripter/everything-skills/pull/224) | `07898f284fa478385da999912afa6aa411d3501b` | `5e3c6bdc37ee56190e0c9ed1e519c5f50a9b2257` |

## 对应提交的 CI

- [main pr / generated-index](https://github.com/findscripter/everything-skills/actions/runs/51219543751) 已通过，提交 `7d521929a6a894b2604b12dc642a66d89aeb429c`。
- [main pr / publish-site](https://github.com/findscripter/everything-skills/actions/runs/51219543734) 已通过，提交 `7d521929a6a894b2604b12dc642a66d89aeb429c`。
- [main merge / generated-index](https://github.com/findscripter/everything-skills/actions/runs/51220058308) 已通过，提交 `b86a6992a1ffbe19a9909da2b7a157429096a489`。
- [main merge / publish-site](https://github.com/findscripter/everything-skills/actions/runs/51220058359) 已通过，提交 `b86a6992a1ffbe19a9909da2b7a157429096a489`。
- [zh pr / generated-index](https://github.com/findscripter/everything-skills/actions/runs/51219554579) 已通过，提交 `07898f284fa478385da999912afa6aa411d3501b`。
- [zh pr / publish-site](https://github.com/findscripter/everything-skills/actions/runs/51219554964) 已通过，提交 `07898f284fa478385da999912afa6aa411d3501b`。
- [zh merge / generated-index](https://github.com/findscripter/everything-skills/actions/runs/51220060016) 已通过，提交 `5e3c6bdc37ee56190e0c9ed1e519c5f50a9b2257`。

[收录审阅](../../skill-repos.part143.audit.md) · [选定与储备](coverage.json) · [固定对象](fixed-object-verification.json) · [独立复核](quality-review.json) · [发布明细](publication.json)

只索引外部仓库元数据。未安装、执行候选项目或将上游正文加入本库，也未调用付费服务。检索受关键词、页码、许可及仓库大小等条件限制。每个项目核读代表文件，未验证所有客户端、服务、合规判断或运行效果。
