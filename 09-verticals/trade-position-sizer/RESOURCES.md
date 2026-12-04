# 随包资源与验证范围

拒绝stop+ATR冲突、非有限值、无效ATR倍数/止损和组合百分比；零止损分支一致。

固定资源参考与原正文采编版本分开；origin保持未知。本说明仅针对本技能目录。

## 来源与许可

资源参考：`tradermonty/claude-trading-skills@c5d3e5d6d10276bf149db8108a253de22e141252`；[固定技能目录](https://github.com/tradermonty/claude-trading-skills/blob/c5d3e5d6d10276bf149db8108a253de22e141252/skills/position-sizer/SKILL.md)。

| 文件 | 当前SHA-256 | 许可 |
|---|---|---|
| `references/sizing_methodologies.md` | `be3c610737b07dffcf515ef798bf7b249136e0e184364647efd23f29bd15d75d` | MIT |
| `scripts/position_sizer.py` | `5589d66dee6b138843baaaee3e54235cfb9551f556b9c472107f16e50a13e061` | MIT |
| `UPSTREAM-LICENSE.txt` | `87c93cde8c3a000c19b0c790cd4f7a4e4cb8da5bc6b11e0939bf6df99e245d15` | MIT |

## 运行契约

Python 3 standard library。这些依赖不随包安装。

已实测51股集中度约束、331.50风险与冲突参数拒绝；不取行情、不交易。

命令中的资源路径相对本技能目录；从用户项目运行时使用绝对资源路径。输入/输出用明确路径，保留原始输入，结果与真实业务验收分开。
