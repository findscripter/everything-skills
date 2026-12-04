---
name: gcp-cloud-architect
title: GCP 云架构设计
description: 当需要为创业公司或企业设计 Google Cloud 架构、上线 Cloud Run/GKE、搭建 BigQuery 数据管道或优化 GCP 成本时使用；按需求选型架构模式并产出 Terraform/gcloud/Cloud Build 的 IaC 与成本优化清单；不适用于 AWS/Azure 或非云端本地部署。触发词：GCP、Cloud Run、GKE、BigQuery、成本优化
domain: 平台/cloud
triggers: [设计 GCP 架构, 部署到 Cloud Run 或 GKE, 搭建 BigQuery 数据管道, 优化 GCP 成本, 迁移到 Google Cloud, Google Cloud 基础设施选型, GCP Terraform/IaC 模板]
tags: [gcp, google cloud, 云架构, cloud run, gke, bigquery, 成本优化, terraform, iac, cloud build, 平台]
level: 进阶
status: stable
agents: [claude-code, codex, cursor, gemini-cli]
tools: [gcloud, terraform, Read, Write]
requires: []
related: [aws-serverless-architect, azure-cloud-architect, gcp-cloud-run, multi-cloud-architecture]
combines_with: [terraform-specialist, cloud-cost-optimization, github-actions-author]
license: MIT
source: alirezarezvani/claude-skills
source_license: MIT
---
## 何时使用

为 Google Cloud 工作负载交付需求约束、架构模式比较、Terraform/gcloud 变更提案、成本假设和验收清单。适合 Cloud Run/GKE、数据管道、迁移及现有资源优化；不用于其他云或应用业务代码。没有实际项目、权限或输入时，只产出明确标注待验证的方案。

## 步骤

1. 保存 `requirements.json`：应用/数据类型、峰值请求与并发、数据量及保留期、区域与驻留约束、预算/币种、可用性和恢复目标、团队能力、当前资源、允许的读取/变更范围。未知项保留为未知，不用通用默认值冒充事实。
2. 写 `architecture.md`：比较两个适用候选，例如 Cloud Run 托管服务与 GKE 集群，或 Pub/Sub + 数据处理 + BigQuery。逐项说明容量、状态、网络、身份、故障恢复、运维与成本依据，画出信任边界与数据流；不能仅按“创业/企业”标签给固定服务栈。
3. 读取已授权的实际资源与 IAM，或使用用户提供的脱敏导出；保存读取时的项目/范围/日期，不能把资源清单当作完整账单。
4. 在用户项目中编写 `infra/versions.tf`、变量、完整资源与输出。记录经过项目批准的 Terraform/provider 版本并提交 lock 文件；根据对应 [Google provider 文档](https://registry.terraform.io/providers/hashicorp/google/latest/docs)验证字段。先格式与语法/schema 验证，再在明确授权的环境中生成并审查真实 plan。
5. 成本表按服务、区域、SKU、计量单位、用量、单价来源/日期与币种记录，通过 [Google Cloud 定价计算器](https://cloud.google.com/products/calculator)及用户账单核对。固定费、分层价格、网络出站与承诺折扣单列；缺价格/用量就留未知，不输出固定月费、默认优惠或自动节省比例。
6. 交付 IaC、架构理由、plan/静态验证记录、成本假设、权限与网络负例、回滚和部署后验证计划。部署、开放公网、启用服务和权限授予必须绑定具体授权；实施后由有权限的操作者核对真实状态。

## 指令

离线配置验证仅需要 Terraform 和已经准备好的受控 provider/module；不需要先登录 gcloud。下列 init 是依赖准备步骤，可能联网下载，不应被描述成离线或无副作用：

```bash
terraform -chdir=infra fmt -check
terraform -chdir=infra init -backend=false -input=false
terraform -chdir=infra validate -json
```

随包的 [Cloud Run 配置样例](examples/offline-cloud-run/main.tf)、[provider 锁文件](examples/offline-cloud-run/provider-lock.hcl) 和 [验收步骤](references/offline-validation.md) 给出可复跑的局部 schema 验证；它们不代表整个用户架构已验证。资源与许可见 [RESOURCES.md](RESOURCES.md)。

`init -backend=false` 仅对来源已审阅且获准使用的项目运行；`validate` 检查配置内部一致性，不能证明远端服务、权限、配额或部署成功。对于未信任的 IaC 先只读检查，不能把 init 当成无副作用的安全扫描。[Terraform validate 说明](https://developer.hashicorp.com/terraform/cli/commands/validate)。

以下账号内步骤使用 Bash/POSIX 变量写法，须先确认真实项目及读取权限；离线验收不执行：

```bash
gcloud version
gcloud config get-value project
gcloud asset search-all-resources --scope="projects/$PROJECT_ID" --format=json > current-resources.json
gcloud projects get-iam-policy "$PROJECT_ID" --format=json > current-iam.json
```

资源搜索需要目标 scope 上的权限；[官方命令说明](https://cloud.google.com/sdk/gcloud/reference/asset/search-all-resources)明确其权限要求。

需要真实 plan 时，先核对项目/provider/后端/凭证范围，再在已有授权环境执行 `terraform -chdir=infra plan`；plan 可能读取远端状态及调用 provider。不要为获得绿色结果自动扩大 IAM、启用 API 或关闭网络限制。输出中的 provider、模块、镜像和脚本来源也须审阅。

排错先读取实际服务及日志，不把重新部署当作诊断：

```bash
gcloud run services describe "$SERVICE_NAME" --project="$PROJECT_ID" --region="$REGION" --format=json
gcloud logging read 'resource.type="cloud_run_revision"' --project="$PROJECT_ID" --limit=20 --format=json
```

## 示例

输入“内部 HTTP 服务、峰值 20 RPS、无状态、只允许设计、预算尚未确认”时，先对比 Cloud Run 与 GKE 的管理责任与约束，在 `architecture.md` 解释为何需要或不需要集群。`requirements.json` 的预算保持 `null`，不得复制某个演示月费。IaC 中不默认添加 `allUsers`、不默认 `--allow-unauthenticated`，访问策略来自用户确认的需求。

`costs.csv` 使用 `service,region,sku,monthly_units,unit,unit_price,currency,price_source,observed_at,estimated_cost,unknowns`；读取清单没有提供的使用量与账单信息必须列为缺口。交付报告列出本地已验证项，以及仍需云端 IAM、网络、实际部署和费用验收的责任人。

## 注意事项

本页提供原生 CLI 与 Agent 设计流程，替代旧版缺失的架构设计、成本分析和部署包装脚本。工具/参考内容已在正文给出，不依赖未分发的 `references/`。本仓未登录 Google Cloud、执行 plan/apply、变更 IAM 或创建收费资源；不能把命令/文档核对写成云端部署验收通过。

## 互见

`terraform-specialist` 负责具体模块；`cloud-cost-optimization` 复核账单与假设；`gcp-cloud-run` 深入 Cloud Run；`github-actions-author` 处理受保护的交付流水线。

---

原始采编来自 alirezarezvani/claude-skills（MIT）；本版重写为无缺失包装脚本的原生工具流程。
