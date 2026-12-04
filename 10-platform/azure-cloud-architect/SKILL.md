---
name: azure-cloud-architect
title: Azure 云架构设计
description: 当为初创/企业设计 Azure 基础设施、写 Bicep/ARM、做成本优化、配 Azure DevOps/GitHub Actions 流水线或迁移上云时使用；产出架构模式选型、Bicep IaC 模板、成本与安全评审清单；不适用于 AWS/GCP 选型、应用代码开发或具体业务建模；触发词：Azure、Bicep、AKS、App Service、Functions、Cosmos DB、成本优化
domain: 平台/cloud
triggers: [设计 Azure 架构, Azure 基础设施, Bicep 模板, ARM 模板, AKS 集群, App Service, Azure Functions, Cosmos DB, Azure 成本优化, 迁移到 Azure, Azure DevOps 流水线, Front Door, Key Vault, Managed Identity]
tags: [azure, cloud, 平台, iac, bicep, 架构设计, 成本优化, devops, 微服务, serverless]
level: 进阶
status: stable
agents: [claude-code, codex, cursor, gemini-cli]
tools: [az, bicep, Read, Write]
requires: []
related: [aws-serverless-architect, gcp-cloud-architect, multi-cloud-architecture, ms365-tenant-admin]
combines_with: [terraform-specialist, cloud-cost-optimization, github-actions-author]
license: MIT
source: alirezarezvani/claude-skills
source_license: MIT
---
## 何时使用

为 Azure 工作负载产出需求约束、架构决策、可评审的 Bicep/IaC、成本假设和安全验收清单。适合新工作负载、迁移或现有资源优化；不替代应用代码开发或其他云的设计。缺少订阅、区域、预算、授权或运行工具时，先产出方案与待补输入，不执行云端步骤。

## 步骤

1. 保存 `requirements.json`：应用类型、峰值请求/并发、数据量与保留期、区域/驻留约束、预算及币种、可用性/RPO/RTO、团队运维能力、已有资源、允许的读取/变更范围。未知项用 `null` 并列出问题，不能用用户数直接推导容量。
2. 写 `architecture.md`：比较至少两个适用模式（例如托管 Web 与容器/事件方案），逐项对照需求说明选择、淘汰理由、数据流、信任边界、单点故障和运维责任。输出服务名与参数依据，不能依赖未提供的架构推荐脚本。
3. 按已选方案在用户项目中写 `infra/main.bicep` 与对应参数文件。每个资源都列出 API 版本、名称/区域、身份、网络、诊断、标签和输入依赖；先查 [Azure 资源模板参考](https://learn.microsoft.com/en-us/azure/templates/)对应的类型/版本，不拼接未定义资源。
4. 先完成本地 Bicep 编译。再在用户已经授权的目标订阅/资源组执行 validate 和 what-if，区分语法、权限/配额以及实际资源变更；失败就停止部署路径并保存错误。
5. 成本表逐项记录区域、SKU、数量、计量单位、月用量假设、单价来源与观察日期。使用 [Azure 定价计算器](https://azure.microsoft.com/en-us/pricing/calculator/)和用户导出的账单核验；`月用量 × 对应单位价格` 只对可线性计价项使用，单列固定费、分层、出站流量、税费与折扣。没有这些输入时输出未知值，不编造美元区间或节省比例。
6. 准备交付/部署评审包：架构、完整 IaC、参数、编译结果、what-if、成本假设、安全检查、回滚/恢复方案。只有用户明确批准具体变更后才部署；执行后读回核对资源、访问路径、监控与预算。

## 指令

离线编译只需要经核验的独立 Bicep CLI。先在任务目录运行；`--no-restore` 禁止隐式恢复外部模块，缺缓存会失败：

```bash
bicep --version
bicep build infra/main.bicep --no-restore --stdout > compiled-template.json
```

随包的 [离线编译样例](examples/offline-storage/main.bicep) 和 [验收步骤](references/offline-validation.md) 可用于验证工具链；它们不是用户工作负载的部署方案。完整资源与许可见 [RESOURCES.md](RESOURCES.md)。

以下账号内步骤另需 Azure CLI、用户确认的订阅/资源组及读取或验证权限。命令使用 Bash/POSIX 变量写法；离线验收不执行这一段：

```bash
az version
az account show --query '{subscription:id,tenant:tenantId}' -o json
az resource list --subscription "$AZURE_SUBSCRIPTION_ID" --resource-group "$RESOURCE_GROUP" -o json > current-resources.json
az deployment group validate --subscription "$AZURE_SUBSCRIPTION_ID" --resource-group "$RESOURCE_GROUP" --template-file infra/main.bicep --parameters @infra/parameters.json
az deployment group what-if --subscription "$AZURE_SUBSCRIPTION_ID" --resource-group "$RESOURCE_GROUP" --template-file infra/main.bicep --parameters @infra/parameters.json
```

`az account show` 与资源读取使用当前已授权会话；不要静默改订阅或自动登录另一个租户。validate/what-if 也需要目标权限及服务能力；通过不代表部署、网络路径或应用健康已经验证。若使用 Azure CLI 管理的编译器，等价形状是 `az bicep build --file infra/main.bicep --no-restore`，不要混用独立 CLI 的位置参数与 Azure CLI 的 `--file`。工具缺失时按 [Azure CLI](https://learn.microsoft.com/en-us/cli/azure/install-azure-cli)与 [Bicep CLI](https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/bicep-cli)官方说明准备环境，并记录实际版本。

设计矩阵至少考虑：托管 Web 的运维负担、AKS 的集群运维责任、事件方案的重试/幂等、数据平台的吞吐/保留。身份默认按最小权限设计，密钥不进入模板；网络开放、服务注册、权限授予和费用承诺均须落到具体批准范围。不要把宽泛 Contributor、公共入口或所有区域可用当成默认事实。

## 示例

用户给出“单区域内部 Web、峰值 20 RPS、预算尚未确定、已有资源组、暂不允许创建资源”时：

- `requirements.json` 中预算为 `null`，允许范围为只读；`architecture.md` 比较托管 Web 与容器服务，说明选择仍取决于运行时、网络与运维要求。
- 在 `infra/` 编写完整提案并本地编译，记录预算/区域服务可用性待确认；当前没有已授权云环境时不跑云端 validate/what-if，也不声称通过。
- `costs.csv` 保留 `service,region,sku,monthly_units,unit,unit_price,currency,price_source,observed_at,estimated_cost,unknowns`；没有单价就保留空值与原因，不用示例价格填充。
- 交付验收表注明哪些是编译/静态结果，哪些等待订阅权限、网络、配额和部署后读回。

## 注意事项

本页用原生工具与完整的人工/Agent 设计步骤替代旧版缺失的设计器、Bicep 生成器和成本优化包装脚本。命令形状对照 [az bicep build](https://learn.microsoft.com/en-us/cli/azure/bicep#az-bicep-build)及 [az deployment group](https://learn.microsoft.com/en-us/cli/azure/deployment/group)说明；本仓没有使用真实 Azure 凭证或执行部署，云端验收由获授权的操作者完成。不得将文档/语法验证写成真实架构可用性认证。

## 互见

`terraform-specialist` 用于选定 Terraform 后的模块实现；`cloud-cost-optimization` 协助账单与假设复核；`github-actions-author` 处理受保护环境、OIDC 信任与部署流水线。其他云使用相应架构技能。

---

原始采编来自 alirezarezvani/claude-skills（MIT）；本版重写为无缺失包装脚本的原生工具流程。
