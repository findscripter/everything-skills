# 随包资源与验证范围

脚本原字节保留；正文明确它只产JSON，需另接实际编排运行时。

固定资源参考与原正文采编版本分开；origin保持未知。本说明仅针对本技能目录。

## 来源与许可

资源参考：`alirezarezvani/claude-skills@56d41613d1ca1e2b0614a19c3816ec97a6159ec2`；[固定技能目录](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/engineering/skills/agent-workflow-designer/SKILL.md)。

| 文件 | 当前SHA-256 | 许可 |
|---|---|---|
| `references/workflow-patterns.md` | `22a047a3dd5385b0409278c75427a3e7c01c577201c3b37d52289804343bfa78` | MIT |
| `scripts/workflow_scaffolder.py` | `081985aef78ba0eebe3f03b7e70ee50dfbbd57e2113a4d90736f887593816bbf` | MIT |
| `UPSTREAM-LICENSE.txt` | `a20126646f93d32a8989c3cf4772d59194f405034f7babe7daebeac22b8ab151` | MIT |

## 运行契约

Python 3 standard library。这些依赖不随包安装。

已实测五模式和非法模式；没有启动真实智能体，未证明外部框架恢复/权限行为。

命令中的资源路径相对本技能目录；从用户项目运行时使用绝对资源路径。输入/输出用明确路径，保留原始输入，结果与真实业务验收分开。
