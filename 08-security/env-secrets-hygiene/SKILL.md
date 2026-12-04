---
name: env-secrets-hygiene
title: 环境变量与密钥卫生审计
description: 当审计 .env/源码是否误提交密钥、规划凭据轮换或排查生产缺变量故障时使用；做密钥泄露扫描、环境变量校验、轮换与应急遏制，产出按严重级排序的发现清单与预提交/CI 门禁；不适用于生产 Vault 基建/HA/灾备搭建（见 secrets-vault-manager）；触发词：密钥泄露、.env 审计、凭据轮换
domain: 安全/ops
triggers: [密钥泄露, secret 泄露, .env 审计, 凭据轮换, credential rotation, 缺少环境变量, missing env var, 硬编码密钥, gitleaks, pre-commit 密钥扫描, AWS access key 泄露, git 历史清密钥]
tags: [安全, ops, 密钥管理, secrets, 环境变量, 凭据轮换, ci/cd, 预提交检查, vault]
level: 进阶
status: stable
agents: [claude-code, codex, cursor, gemini-cli]
tools: [Bash, Grep, Glob, Read]
requires: []
related: [secrets-management, secrets-manager, insecure-defaults-detector, dependency-auditor]
combines_with: [secrets-management, secrets-manager, ci-cd-pipeline-builder]
license: MIT
source: alirezarezvani/claude-skills
source_license: MIT
---
## 随包资源与运行前提

本目录的脚本、参考文档和模板已随技能分发；固定来源、SHA-256 与许可见 [RESOURCES.md](RESOURCES.md) 及 [UPSTREAM-LICENSE.txt](UPSTREAM-LICENSE.txt)。新增资源取自核验时的固定上游快照，不表示这是原正文采编时的版本。

- 文档中的资源相对路径指**本技能目录**；执行时保持目标项目所需的工作目录，用资源的绝对路径调用。项目输入/输出也使用绝对路径，不能把技能库误当成被操作的项目。
- 环境依赖：Python 3 (standard library)。本技能不自动安装这些依赖；缺失时先报告具体缺项，使用正文可行的人工流程，不能声称已完成脚本验证。
- 本次对正文调用契约及本地合成输入做了隔离核对；具体已验证分支与未完成外部验收见资源说明。使用前仍须核对目标输入、依赖与写入路径，不能把本地fixture通过当真实项目成功。

## 何时使用

适用场景：

- 提交前自检改动过 `.env`/配置文件，确认没有把真实凭据写进版本库。
- 安全审计、事故分诊：怀疑密钥泄露，需要确认泄露范围并遏制。
- 排查"生产缺少环境变量"类故障，需要启动期/CI 期的必填变量校验。
- 新项目接入或新成员 onboarding，需要建立安全的 env 约定与扫描门禁。
- 规划凭据轮换（API key、数据库口令、证书），或泄露后的应急轮换。

不该用（负边界）：

- 不负责生产级 Vault 基础设施搭建、HA 部署、灾备流程——见互见的 `secrets-vault-manager`。
- 不替代专业 SIEM/事件响应平台；本技能只到"发现 + 遏制 + 轮换"。
- 模式匹配是启发式的，**会漏报也会误报**，不能作为唯一合规依据。

## 步骤

1. 在仓库根目录跑泄露扫描，优先处理 `critical`/`high` 级发现。
2. 对确认的真实凭据：先轮换、再从代码/历史中清除暴露值。
3. 同步更新 `.env.example`（仅占位符）与 `.gitignore`（忽略本地 env）。
4. 增加或收紧 pre-commit / CI 密钥扫描门禁，让检测在合并前生效。
5. 生产侧改用密钥管理器（Vault / 云原生 Secret Manager）作为唯一真源，应用启动时拉取而非读 `.env`。

## 指令

仓库扫描（随包脚本，路径相对本技能目录；实际用绝对路径调用）：

```bash
# 扫描仓库的疑似密钥泄露
python3 scripts/env_auditor.py /path/to/repo

# 给 CI 用的 JSON 输出
python3 scripts/env_auditor.py /path/to/repo --json
# 可选：--max-file-size-kb 512 跳过超大文件
# 退出码：0未检出，1有发现；报告只含位置/模式，匹配源码行整体脱敏
```

核心检测模式（按严重级，源技能内置）：

- critical：`sk-…`（OpenAI）、`ghp_…`（GitHub PAT）、`AKIA[0-9A-Z]{16}`（AWS Access Key）
- high：`xox[baprs]-…`（Slack）、`-----BEGIN … PRIVATE KEY-----`、`(secret|token|password|api_key) = '…'` 通用赋值
- medium：`eyJ….….…`（JWT 样式）

启动期/CI 必填变量校验（独立Bash示例；参考文档作背景，以下是可运行入口）：

```bash
set -euo pipefail
MISSING=()
WARNINGS=()
ALWAYS_REQUIRED=(APP_SECRET APP_URL DATABASE_URL AUTH_JWT_SECRET AUTH_REFRESH_SECRET)
for var in "${ALWAYS_REQUIRED[@]}"; do
  if [ -z "${!var:-}" ]; then MISSING+=("$var"); fi
done
# 长度/格式约束示例：AUTH_JWT_SECRET 必须 ≥32 字符
[ -n "${AUTH_JWT_SECRET:-}" ] && [ ${#AUTH_JWT_SECRET} -lt 32 ] && \
  WARNINGS+=("AUTH_JWT_SECRET 短于 32 字符——不安全")
if [ ${#MISSING[@]} -gt 0 ]; then
  printf 'Missing required variables: %s\n' "${MISSING[*]}" >&2
  exit 1
fi
exit 0
```

预提交门禁（团队推荐 gitleaks）：

```yaml
# .pre-commit-config.yaml
repos:
  - repo: https://github.com/gitleaks/gitleaks
    rev: v8.18.0
    hooks:
      - id: gitleaks
```

```bash
gitleaks git --pre-commit --staged          # 提交前钩子
gitleaks detect --source . --report-path gitleaks-report.json   # 基线扫描
# 误报维护：.gitleaksignore（每行一个 fingerprint）；detect-secrets 用 .secrets.baseline
```

## 示例

应急轮换（确认泄露后）：

1. 活跃泄露/疑似滥用时，立即在服务商侧吊销或禁用旧凭据并处理可用性影响；无泄露的计划轮换才采用“新凭据部署验证后吊销旧值”。两种时序不得混写。
2. 记录凭据ID/版本、消费方全集和暴露窗口，使用服务商控制台或受控秘密管理器更新，避免命令参数/日志出现值。
3. 逐消费方验证新凭据权限与健康、旧凭据拒绝；检查暴露窗口审计日志。仅在授权范围运行，不向公共搜索服务查询秘密值。
4. 用脱敏扫描器检查Git历史、CI日志和制品。需要重写历史时先备份并在隔离副本演练，明确受影响refs与协作计划；不能笼统force-push所有分支。
5. 归档脱敏事故报告并补门禁；即使历史清理通过，已下载副本仍可能存在，不能代替凭据吊销。

生产密钥源选型：单云用云原生 Secret Manager（AWS Secrets Manager / Azure Key Vault / GCP Secret Manager，IAM 集成、可自动轮换）；多云/混合用 HashiCorp Vault（统一 API + 动态短期凭据）；K8s 重度用 External Secrets Operator 或 CSI Driver 注入。

## 注意事项

- **永不在日志/流水线输出里 echo 或打印密钥值**，调试与事故响应时也不行；CI 的掩码不是万无一失。
- `.env.example` 只放占位符，**绝不放真实值**；本地 `.env` 必须 gitignore。
- 轮换"只换一处会漏掉下游消费方"——务必枚举全部消费方再吊销旧值。
- 优先用短期令牌（OIDC、STS AssumeRole）替代长期静态凭据；CI 密钥与应用密钥同周期轮换。
- 不要把疑似泄露当低优先级；先按"已泄露"处理再验证。
- 误报清单（`.gitleaksignore` / `.secrets.baseline`）入库共享，但定期复审，避免规则把真实泄露一起掩盖；宁可收紧正则也别整文件忽略。
- 关键操作（`GetSecretValue`、轮换）应有审计日志（CloudTrail / Key Vault 诊断日志 / Cloud Audit Logs / Vault Audit Backend），并对未知 IP、批量读取、部署窗口外访问告警。

## 互见

- `secrets-vault-manager`：生产 Vault 基建、HA 部署、灾备（DR）。
- `senior-secops`：安全运营视角与事件响应。
- `ci-cd-pipeline-builder`：流水线架构与密钥注入模式。
- `infrastructure-as-code`：Terraform/Pulumi 的密钥后端配置。
- `container-orchestration`：K8s 密钥挂载、sealed secrets。

---

采编自 alirezarezvani/claude-skills（MIT 许可）。
