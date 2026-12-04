# 资源来源与本地修复

固定资源恢复快照 `sickn33/agentic-awesome-skills@df309ba1c51f7aefddfb0cdc3457c7345595e281`；这不是原采编版本认证。根 MIT 许可随包，固定树未发现本技能专属覆盖许可。

| scripts/ws_listener.py | `286ac1f25f731156d9d8fd586986623e3a61230d190f7b6c58a8d66169b16e6e` | [固定源](https://github.com/sickn33/agentic-awesome-skills/blob/df309ba1c51f7aefddfb0cdc3457c7345595e281/skills/videodb/scripts/ws_listener.py) |
| UPSTREAM-LICENSE.txt | `af98370a7edc0f00ec46979d049517833c9a7fa2ba74e3cf8cc42f7db557299d` | [固定源](https://github.com/sickn33/agentic-awesome-skills/blob/df309ba1c51f7aefddfb0cdc3457c7345595e281/LICENSE) |

运行与边界修复见 SKILL.md；本地修改后 hash 由资源清单更新，不声称修改文件与上游字节相同。

## 本地修改（2026-12-04）

恢复监听器；真实硬链接fixture证实先截断后拒绝的数据损坏并修复。增加无SDK的--help，修正/tmp输出误述为显式目录；实际SDK/录屏仍待授权环境验证。

- `ws_listener.py`：固定上游 SHA-256 `286ac1f25f731156d9d8fd586986623e3a61230d190f7b6c58a8d66169b16e6e`；本地修复 SHA-256 `a28596fd1690e91d24915fab1d17d168e3c2e5f03eed12bca8e8dcb3d58b0d23`。

## 交叉复核补证（2026-12-04）

交叉复核修复：输出目录及父路径拒绝符号链接/NTFS reparse point；清理PID前检查文件仍属于当前进程，保留后来监听者标记。真实NTFS junction与PID替换负例通过；私有独立会话目录仍为前提，不声称抵抗恶意并发路径替换的完整沙箱。

当前 `ws_listener.py` SHA-256：`a28596fd1690e91d24915fab1d17d168e3c2e5f03eed12bca8e8dcb3d58b0d23`。
