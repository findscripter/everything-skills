---
name: cloud-misconfig-auditor
title: 云基础设施安全审计
description: 当需要在部署前/部署后系统性排查云配置错误（IAM 提权链、S3 公开暴露、安全组开放高危端口、IaC 安全缺口）时使用；做云安全态势评估（CSPM），产出按严重级别分类、附带 MITRE ATT&CK 映射与最小权限整改建议的发现清单；不适用于已发生的云入侵应急响应（见 incident-response）或应用层漏洞渗透（见 security-pen-testing）。触发词：云安全审计、IAM 提权、S3 公开桶、安全组、CSPM、配置错误
domain: 安全/ops
triggers: [云安全审计, 云配置错误, CSPM 云态势, IAM 提权链, iam:PassRole 提权, S3 公开暴露, S3 公开桶检查, 安全组开放端口, 0.0.0.0/0 入站, SSH/RDP 暴露, IaC 安全扫描, Terraform 安全检查, CloudFormation 安全, 最小权限审计, 云态势评估, AWS/Azure/GCP 安全基线]
tags: [安全, ops, 云安全, cspm, iam, s3, 安全组, iac, terraform, aws, azure, gcp, mitre-attack, 合规]
level: 进阶
status: stable
agents: [claude-code, codex, cursor, gemini-cli]
tools: [Read, Write, aws-cli, jq, terraform]
requires: []
related: [aws-penetration-testing, cloud-penetration-testing, k8s-security-policies, container-security-hardening]
combines_with: [aws-penetration-testing, k8s-security-policies, terraform-specialist]
license: MIT
source: alirezarezvani/claude-skills
source_license: MIT
---
名称：cloud-misconfig-auditor
领域：安全 / ops

云安全态势管理（CSPM）技能：系统性检查云配置错误，覆盖 IAM 提权路径、存储公开暴露、网络过度放行和基础设施即代码（IaC）安全。本条以用户提供的只读配置导出为输入，按 IAM、S3、网络三张核对表生成有证据的发现；不包含自动 CSPM 扫描器。

## 何时使用

适用：
- 新建资源或上线前的预部署安全评审。
- 对生产环境 IAM 策略、S3 桶、安全组做周期性态势体检。
- 在 CI/CD 中作为部署门禁，拦截配置错误进入生产。
- 多云（AWS 全量；Azure / GCP 部分）配置基线核查。

不该用（负边界）：
- 云环境已被确认入侵、需要止血与取证 —— 用 incident-response。
- 在日志中狩猎攻击者行为 / 行为异常检测 —— 用 threat-detection。
- 主动利用已发现弱点做渗透 —— 用 security-pen-testing / red-team。

前提：能以 JSON 读取 IAM 策略文档、S3 桶配置、安全组规则；持续监控需对接 AWS Config / Azure Policy / GCP Security Command Center。

## 步骤

1. 冻结范围：记录账户/区域、导出时间、目标资源 ID 与授权，只读取批准的配置，不修改云状态。优先使用用户已导出的 JSON。
2. 建证据表：`资源ID | 配置来源/时间 | JSON路径 | 观察值 | 关联策略/条件 | 风险线索 | 缺证 | 建议 | 验证状态`。缺少配置或导出失败应标“未审”，不能视为安全。
3. IAM：对同一主体关联的身份策略、资源策略、权限边界、会话策略、SCP 和信任策略一起评估。检查 Allow/显式 Deny、Action/NotAction、Resource/NotResource、Condition 和可传递角色的权限；下表组合仅是待验证线索，不是已确认可利用性。
4. S3：同时记录 ACL、桶策略、账户/桶级 Block Public Access、对象所有权及加密配置，核对实际适用的最严格公开访问限制；缺字段不等于 false，不能从一个 JSON 片段判断有效暴露。
5. 网络：逐条审阅 IPv4/IPv6、协议、端口区间与安全组引用；区间覆盖危险端口和全协议都需列出。还需核对路由、子网、公网地址、NACL/防火墙，安全组规则本身不证明互联网可达。
6. 分级：用下表作初筛，记录资产与数据上下文后由负责人确认。输出 findings.json 或 Markdown，并附修复差异与业务影响。对待证高影响项阻止“已安全”结论；修复动作另按授权执行。

## 指令

输入可分为 policy.json、bucket_config.json、sg.json；这些是目标项目的数据，不是随包样例。输出不得包含凭据值。每条发现至少有一处配置定位、影响主体、必要条件、最小权限建议和复验步骤。需要 CI 门禁时，将已审查规则实现为项目测试并加入允许/拒绝/缺配置负例；本人工流程没有可供 CI 消费的退出码。

关键 IAM 提权组合（需跨 Statement 和策略验证有效权限、角色信任、资源范围与条件）：

| 提权模式 | 严重级 | 关键动作组合 | MITRE |
|---|---|---|---|
| Lambda PassRole 提权 | 严重 | iam:PassRole + lambda:CreateFunction | T1078.004 |
| EC2 实例 Profile 滥用 | 严重 | iam:PassRole + ec2:RunInstances | T1078.004 |
| CloudFormation PassRole | 严重 | iam:PassRole + cloudformation:CreateStack | T1078.004 |
| 自附加策略提权 | 严重 | iam:AttachUserPolicy + sts:GetCallerIdentity | T1484.001 |
| 内联策略自提权 | 严重 | iam:PutUserPolicy + sts:GetCallerIdentity | T1484.001 |
| 策略版本后门 | 严重 | iam:CreatePolicyVersion + iam:ListPolicies | T1484.001 |
| 凭证窃取 | 高 | iam:CreateAccessKey + iam:ListUsers | T1098.001 |
| 服务级通配符 | 高 | iam:* / s3:* / ec2:* | T1078.004 |

IAM初筛：广泛Allow、公开主体、敏感读取与可修改权限的动作应优先复核；表中严重级只表达潜在影响，最终结论须核对显式Deny、资源范围、条件、权限边界和完整调用链。

S3初筛：公开ACL、公开Allow策略、未启用公开访问阻断或加密配置异常均需复核；先检查配置完整性、有效BPA/条件和对象所有权，再判断实际公开读写与数据敏感程度。缺字段记未知，不能直接当false；公开策略也可能被更严格的阻断设置限制。

安全组：入站对互联网 CIDR（`0.0.0.0/0`、`::/0`）开放 —— 22(SSH)/3389(RDP)/全端口 = 严重；1433/3306/5432/27017/6379/9200 等数据库端口 = 高，应仅允许应用层 SG 并下沉私有子网。

## 示例

S3 推荐基线配置（账户级与桶级公开访问阻断配置需同时核对；有效限制取适用层级中更严格的组合）：

```json
{
  "PublicAccessBlockConfiguration": {
    "BlockPublicAcls": true,
    "BlockPublicPolicy": true,
    "IgnorePublicAcls": true,
    "RestrictPublicBuckets": true
  },
  "ServerSideEncryptionConfiguration": {
    "Rules": [{
      "ApplyServerSideEncryptionByDefault": {
        "SSEAlgorithm": "aws:kms",
        "KMSMasterKeyID": "arn:aws:kms:region:account:key/key-id"
      },
      "BucketKeyEnabled": true
    }]
  },
  "ACL": "private"
}
```

Terraform IAM 策略 —— 触发严重发现 vs 合规：

```hcl
# BAD：会触发严重发现
resource "aws_iam_policy" "bad_policy" {
  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{ Effect = "Allow", Action = "*", Resource = "*" }]
  })
}

# GOOD：最小权限
resource "aws_iam_policy" "good_policy" {
  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect   = "Allow"
      Action   = ["s3:GetObject", "s3:PutObject"]
      Resource = "arn:aws:s3:::my-specific-bucket/*"
    }]
  })
}
```

IaC 评审：把 plan 中每个资源的类型、地址、before/after 和 unknown 标志保留下来再按上表审阅，不把所有 `change.after` 混成匿名数组。未知值保持待验证；静态 IaC 通过仍需在部署后核对实际配置与可达性。

## 注意事项

- IAM 动作组合只能提出提权假设；必须核对整条有效权限链，不能仅凭两个动作就声称已确证。
- 公开访问阻断同时核对账户级与桶级；桶级较宽设置不会覆盖更严格的账户级限制。
- 公开/互联网直连资源（DMZ、负载均衡、API 网关）在证据表标记互联网暴露上下文，并由负责人复核优先级。
- 不要只查管理员策略：提权链常源自看似无害的非管理员策略组合，生产身份上挂的所有策略都要查。
- 整改先做根因分析：不理解为何授权就删，会被重新加回；先记录业务理由再删。
- 服务账号易在开发期过度授权且上线未收敛，需用 AWS Access Analyzer 等核对实际使用权限并裁剪。
- 受监管数据工作负载（PHI、持卡人数据）在证据表标记数据类型与适用义务，交合规负责人确认。
- 本条三张核对表只覆盖所列范围；云组织、密钥管理、日志、容器和备份等控制须在范围清单另列，不将局部审阅称为完整 CSPM 通过。

官方规则依据：[AWS IAM策略评估](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html)、[S3公开访问阻断](https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html)；按实际评审日期重新核对。

## 互见

- incident-response：严重发现（公开 S3、确认正在被利用的提权）可触发安全事件分级。
- threat-detection：态势发现可作为狩猎目标，过度授权角色常是横向移动落点。
- red-team：红队针对性验证态势评估中云配置错误的可利用性。
- security-pen-testing：态势发现汇入渗透评估的基础设施安全章节。

---
采编自 alirezarezvani/claude-skills（MIT 许可），原技能名 cloud-security。已适配重写为中文技能大典条目。
