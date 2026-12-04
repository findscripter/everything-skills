# Prose-referenced skill resources — 2026-12-04

Completed the original 96-skill review set and its 205 skill/script references. This is a fixed-scope resource and behavior audit, not a new whole-library audit or a claim that every external workflow was executed.

本轮准确接续原冻结清单：103 条正文命令候选减去此前已审的 7 条显式工具声明，得到 96 条技能、205 个技能—脚本引用。96 份正文在原基线 `0627c509` 与本轮起点 `824d5366` 间字节一致。逐篇全文阅读后，93 条活动技能完成处置，3 条归档正文保持原字节；89 份技能正文发生修订，其余通过资源及调用核对保留。

没有把所有引用都当成缺件：随包依赖、完整内联程序、用户项目文件、外部工具、示意代码和归档内容分别记录。真正缺失的资源按固定来源和许可恢复，或改成有输入、计算/审阅步骤、输出与缺证处理的完整原生流程。全库资源清单现为 107 条记录、289 份登记文件，本轮新增 97 份，原有资源路径未删除。

修复还覆盖真实调用错误：期权参数未使用、密钥审计输出原文、CSV/计数输入错误、JSON-LD 数组/畸形结构、跨项目语言文件覆盖、脚手架模板混用、错误退出码、文件提前截断、PID 标记归属、超时评估子进程及多服务启动状态。每项具体的修前/修后范围见 [A](../tests/prose-resources-a.tdd.md)、[B](../tests/prose-resources-b.tdd.md)、[C](../tests/prose-resources-c.tdd.md) 的回归记录与测试。

交叉复核发现首轮测试不足：仅检查脚手架生成文件数无法证明框架合同，单服务测试无法证明多服务等待行为，主评估器修复也未自动覆盖 setup 调用者。相应用例、真实模板构建/有界运行和调用者检查已补上；入口 `--help`、退出码观察、合成语义测试及真实外部验收分别记录，不能互相代替。

受影响的 23 组同任务排名逐组重新全文比较，8 组调整首选顺序；清除已过时的缺脚本理由，保留实际运行依赖和验证边界。没有因为恢复更多文件就认定技能更优，也没有重写全库历史审阅时间。

可复核的最终代码/资源提交：A `81fb3132a6f94dc8f9658980f7ac3ec66dcaa3bb`，B `498656bca4f18aabc6d92b732fc53eb16ea90d51`，C `7bf7b57e187c29c0595365cdb72da516ca7003f9`。开发阶段 RED 提交保留在本地证据中；发布采用核对字节后的最终补丁，不发布已被纠正的临时 RAG 许可快照。原创材料采用 CC BY 4.0；上游派生材料分别保留其 MIT/BSD 等许可与署名，原始采编版本仍未知。

完整逐项结果、当前正文哈希、引用分类、固定来源和运行限制见[结构化台账](skill-prose-resources-2026-12-04.audit.json)。原文缓存、用户路径、凭证和私人会话没有进入公开台账。

真实 Pipecat 设备/云往返、VideoDB 账号/捕获、完整 CGD/HITL 接入、授权 Burp 项目、生产数据/部署/合规判断等仍须目标环境的操作者验收。相应技能已明确前提和可执行交接步骤。离线 Azure/GCP 与 MDR 整理材料另见[专项回执](cloud-mdr-offline-2026-12-04.audit.md)。
