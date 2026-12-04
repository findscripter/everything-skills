# 随包资源来源

资源取自 `alirezarezvani/claude-skills` 的固定提交 `56d41613d1ca1e2b0614a19c3816ec97a6159ec2`。这是 2026-10-23 补齐资源时核对的版本，不能据此推定原正文的采编提交。

- 原技能：[固定源文件](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/marketing-skill/skills/schema-markup/SKILL.md)
- 资源许可证：`MIT`；全文见 [UPSTREAM-LICENSE.txt](UPSTREAM-LICENSE.txt)。
- 2026-10-23 资源恢复时未修改/执行；2026-12-04 已按下节说明修复并运行本地隔离回归。
- 完整路径、SHA-256 和每文件固定源链接见仓库 `data/skill-resources.json`。

## 文件

- [references/implementation-patterns.md](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/marketing-skill/skills/schema-markup/references/implementation-patterns.md)
- [references/schema-types-guide.md](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/marketing-skill/skills/schema-markup/references/schema-types-guide.md)
- [scripts/schema_validator.py](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/marketing-skill/skills/schema-markup/scripts/schema_validator.py)
- [UPSTREAM-LICENSE.txt](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/LICENSE)

## 环境依赖

- Python 3 (standard library)

## 说明

- Resources copied byte-for-byte from tracked Git blobs; not executed during packaging.
- This snapshot restores missing resources and does not establish the revision used for the original SKILL.md adaptation.

## 2026-12-04 本地修复

既有资源存在；修复JSON-LD顶层数组被跳过及非法@graph结构崩溃；区分本地规则评分与Google资格，修正FAQ/Article过度断言。

固定源链接继续表示恢复基准，当前资源哈希见统一清单；修改后的字节不等同固定上游。无凭证/无外部写回的回归见 `tests/prose-resources-b.test.mjs`。

## 交叉复核补证（2026-12-04）

交叉复核修复：畸形@type、FAQ null/answer null、Breadcrumb缺position及Article image.url非字符串均产生invalid_structure和JSON摘要，不再抛出未捕获异常。

当前 `schema_validator.py` SHA-256：`6ecb1b378263e4710fb59fa57579e5da9af9230b010bd8adb17909e807249c5b`。
