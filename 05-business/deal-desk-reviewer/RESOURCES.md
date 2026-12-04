# 随包资源来源

资源取自 `alirezarezvani/claude-skills` 的固定提交 `56d41613d1ca1e2b0614a19c3816ec97a6159ec2`。这是 2026-10-23 补齐资源时核对的版本，不能据此推定原正文的采编提交。

- 原技能：[固定源文件](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/commercial/skills/deal-desk/SKILL.md)
- 资源许可证：`MIT`；全文见 [UPSTREAM-LICENSE.txt](UPSTREAM-LICENSE.txt)。
- 2026-10-23 资源恢复时未修改/执行；2026-12-04 已按下节说明修复并运行本地隔离回归。
- 完整路径、SHA-256 和每文件固定源链接见仓库 `data/skill-resources.json`。

## 文件

- [assets/deal_intake_template.md](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/commercial/skills/deal-desk/assets/deal_intake_template.md)
- [references/contract_landmines.md](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/commercial/skills/deal-desk/references/contract_landmines.md)
- [references/deal_desk_canon.md](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/commercial/skills/deal-desk/references/deal_desk_canon.md)
- [references/discount_economics.md](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/commercial/skills/deal-desk/references/discount_economics.md)
- [scripts/deal_scorer.py](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/commercial/skills/deal-desk/scripts/deal_scorer.py)
- [scripts/discount_approval_router.py](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/commercial/skills/deal-desk/scripts/discount_approval_router.py)
- [scripts/terms_redliner.py](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/commercial/skills/deal-desk/scripts/terms_redliner.py)
- [UPSTREAM-LICENSE.txt](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/LICENSE)

## 环境依赖

- Python 3 (standard library)

## 说明

- Resources copied byte-for-byte from tracked Git blobs; not executed during packaging.
- This snapshot restores missing resources and does not establish the revision used for the original SKILL.md adaptation.

## 2026-12-04 本地修复

3工具及模板已随包；真实修复折后毛利公式，更新样例68.7并澄清关键项路由、默认审批链为角色而非真人、policy_thresholds仅路由器读取。

固定源链接继续表示恢复基准，当前资源哈希见统一清单；修改后的字节不等同固定上游。无凭证/无外部写回的回归见 `tests/prose-resources-b.test.mjs`。
