# 随包资源与验证范围

扫描器整行脱敏、排除文件符号链接、有发现退出1；参考流程移除明文日志/公共秘密搜索/笼统force-push。

固定资源参考与原正文采编版本分开；origin保持未知。本说明仅针对本技能目录。

## 来源与许可

资源参考：`alirezarezvani/claude-skills@56d41613d1ca1e2b0614a19c3816ec97a6159ec2`；[固定技能目录](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/engineering/skills/env-secrets-manager/SKILL.md)。

| 文件 | 当前SHA-256 | 许可 |
|---|---|---|
| `references/secret-patterns.md` | `9472390042a7f9bdb9e723b01592e9d2ac5241974281f4249a19c68efce69254` | MIT |
| `references/validation-detection-rotation.md` | `0cdbbeb9bf64b546f929c588090ec9c7673c7adc86c9803e5bd16266be6955f1` | MIT |
| `scripts/env_auditor.py` | `40d8884c5b7790783ff35157ab3073fbeac4adcce6d18668ec893cb77fdcda5a` | MIT |
| `UPSTREAM-LICENSE.txt` | `a20126646f93d32a8989c3cf4772d59194f405034f7babe7daebeac22b8ab151` | MIT |

## 运行契约

Python 3 standard library; optional Bash startup validation。这些依赖不随包安装。

已实测合成token发现、输出不含原值与干净负例；未读取真实秘密或执行轮换/历史重写。扫描模式和跳过文件存在覆盖限制。

命令中的资源路径相对本技能目录；从用户项目运行时使用绝对资源路径。输入/输出用明确路径，保留原始输入，结果与真实业务验收分开。
