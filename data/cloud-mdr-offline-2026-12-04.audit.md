# Cloud / MDR offline acceptance — 2026-12-04

Three skills now ship reproducible offline material. These checks cover a Bicep template, a Terraform/provider configuration and the MDR evidence organizer; they do not certify a cloud deployment or a real medical device.

三条技能的新增材料已在独立目录验证，并按本仓原创材料的 CC BY 4.0 许可随包登记。适配技能正文保留原来的 MIT 来源署名。原始采编版本仍未知，未倒填为本次提交。

| 对象 | 实际验证 | 结果与边界 |
|---|---|---|
| Azure | Bicep CLI 0.49.2，Storage 2023-05-01 配置，`--no-restore` | 有效模板退出 0，真实 ARM 输出包含所声明的受限配置；类型错误样例退出 1。未登录账号、执行 validate/what-if 或部署。 |
| GCP | Terraform 1.17.3 + Google provider 8.12.0，Cloud Run v2 | 格式、真实 provider schema、锁文件改名后 readonly init 通过；不存在的字段退出 1、`valid:false`。依赖准备会下载 provider，验证阶段不运行 plan/apply。 |
| MDR | 运行 SKILL.md 中实际 Python 程序 | 四种待审状态、重复 ID、非法状态、空责任人和 CSV 引用往返通过；不存在“合规通过”输出。没有真实产品资料，产品分类/符合性核对未开始。 |

源材料检查点：[`bde5e69`](https://github.com/findscripter/everything-skills/commit/bde5e69c181463f67900de1846ce385feb111830)。工具下载哈希、输入/输出哈希、实际诊断及复核范围见[结构化记录](cloud-mdr-offline-2026-12-04.audit.json)。

可复跑步骤分别位于 [Azure](../10-platform/azure-cloud-architect/references/offline-validation.md)、[GCP](../10-platform/gcp-cloud-architect/references/offline-validation.md) 和 [MDR](../09-verticals/eu-mdr-745-specialist/references/offline-validation.md)。网站/SDK 可单独读取它们及样例，无需下载整个仓库。

EUR-Lex 可访问的 2025-01-10 历史整合页显示当前版本为 2026-11-09；本次工具未取得该当前版本正文，因此没有把旧页当成当前受控法律依据。MDCG 方法性指南的实读范围已记录。真实项目仍需产品事实、当前适用依据和负责人员的实质审阅。

以上局部离线验证不替代 IAM、配额、网络、实际资源状态、费用、临床证据或申报验收。后续所需输入与执行步骤已写入相应技能。
