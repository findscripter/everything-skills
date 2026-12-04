# 资源来源与本地修复

固定资源恢复快照 `sickn33/agentic-awesome-skills@df309ba1c51f7aefddfb0cdc3457c7345595e281`；这不是原采编版本认证。根 MIT 许可随包，固定树未发现本技能专属覆盖许可。

| scripts/i18n_checker.py | `a90946f9ffee5fc83b1dbdbd001616eceb299101bf255efaec4601cecf210379` | [固定源](https://github.com/sickn33/agentic-awesome-skills/blob/df309ba1c51f7aefddfb0cdc3457c7345595e281/skills/i18n-localization/scripts/i18n_checker.py) |
| UPSTREAM-LICENSE.txt | `af98370a7edc0f00ec46979d049517833c9a7fa2ba74e3cf8cc42f7db557299d` | [固定源](https://github.com/sickn33/agentic-awesome-skills/blob/df309ba1c51f7aefddfb0cdc3457c7345595e281/LICENSE) |

运行与边界修复见 SKILL.md；本地修改后 hash 由资源清单更新，不声称修改文件与上游字节相同。

## 本地修改（2026-12-04）

恢复检查器；真实修复平铺JSON语言误分组、无效JSON静默跳过、无locale/50文件截断假通过；注明PO未实现和正则英文覆盖局限。

- `i18n_checker.py`：固定上游 SHA-256 `a90946f9ffee5fc83b1dbdbd001616eceb299101bf255efaec4601cecf210379`；本地修复 SHA-256 `2f43ed789364e9594a1d182eef1630f691630d42226f3ef4304cee505d4c8e70`。

## 交叉复核补证（2026-12-04）

交叉复核修复：按每个应用locale资源根分别对比，避免同语言/namespace在不同应用间覆盖；同根重复namespace报错。a/locales缺键与z/locales完整的负例实际从0改为1。

当前 `i18n_checker.py` SHA-256：`2f43ed789364e9594a1d182eef1630f691630d42226f3ef4304cee505d4c8e70`。
