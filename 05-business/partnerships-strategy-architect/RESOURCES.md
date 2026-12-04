# 随包资源来源

资源取自 `alirezarezvani/claude-skills` 的固定提交 `56d41613d1ca1e2b0614a19c3816ec97a6159ec2`。这是 2026-10-23 补齐资源时核对的版本，不能据此推定原正文的采编提交。

- 原技能：[固定源文件](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/commercial/skills/partnerships-architect/SKILL.md)
- 资源许可证：`MIT`；全文见 [UPSTREAM-LICENSE.txt](UPSTREAM-LICENSE.txt)。
- 首次打包时资源字节未改；该历史状态不代表后续本仓修复。见下方当前修改记录。
- 完整路径、SHA-256 和每文件固定源链接见仓库 `data/skill-resources.json`。

## 文件

- [assets/partnership_intake_template.md](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/commercial/skills/partnerships-architect/assets/partnership_intake_template.md)
- [references/channel_partner_canon.md](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/commercial/skills/partnerships-architect/references/channel_partner_canon.md)
- [references/joint_gtm_canon.md](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/commercial/skills/partnerships-architect/references/joint_gtm_canon.md)
- [references/partnership_anti_patterns.md](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/commercial/skills/partnerships-architect/references/partnership_anti_patterns.md)
- [scripts/joint_gtm_planner.py](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/commercial/skills/partnerships-architect/scripts/joint_gtm_planner.py)
- [scripts/partner_tier_classifier.py](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/commercial/skills/partnerships-architect/scripts/partner_tier_classifier.py)
- [scripts/revshare_modeler.py](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/commercial/skills/partnerships-architect/scripts/revshare_modeler.py)
- [UPSTREAM-LICENSE.txt](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/LICENSE)

## 环境依赖

- Python 3 (standard library)

## 说明

- Resources copied byte-for-byte from tracked Git blobs; not executed during packaging.
- This snapshot restores missing resources and does not establish the revision used for the original SKILL.md adaptation.

## 当前本地修改与验证

本仓2026-12-04修复：GTM与分润CLI在validation_errors非空时退出1；保留JSON诊断。原始资源来自上列固定MIT快照，本地修改另由Git提交追踪。

实际RED/GREEN与隔离fixture见仓库 tests/prose-resources-c.tdd.md；没有真实业务数据、云权限或模型调用验证。
