# 随包资源与验证范围

实际实现显式离线定价CLI、标准库公式与有限值校验；已去除硬编码演示和未使用联网函数。

固定资源参考与原正文采编版本分开；origin保持未知。本说明仅针对本技能目录。

## 来源与许可

资源参考：`tradermonty/claude-trading-skills@c5d3e5d6d10276bf149db8108a253de22e141252`；[固定技能目录](https://github.com/tradermonty/claude-trading-skills/blob/c5d3e5d6d10276bf149db8108a253de22e141252/skills/options-strategy-advisor/SKILL.md)。

| 文件 | 当前SHA-256 | 许可 |
|---|---|---|
| `scripts/black_scholes.py` | `762a11ad1972b272b005e4a03ce4b4dd664e6687e4d45c9b86e212473949bf4e` | MIT |
| `references/black_scholes_methodology.md` | `75d0054746ef9411be918af80df88df08b4aa6ecc38735bd82f10569e4fc02b9` | MIT |
| `UPSTREAM-LICENSE.txt` | `87c93cde8c3a000c19b0c790cd4f7a4e4cb8da5bc6b11e0939bf6df99e245d15` | MIT |

## 运行契约

Python 3.9+ standard library。这些依赖不随包安装。

已实测指定参数、已知欧式价格、put-call parity与非有限/到期负例；真实报价、美国式提前行权和多腿交易执行未验收。

命令中的资源路径相对本技能目录；从用户项目运行时使用绝对资源路径。输入/输出用明确路径，保留原始输入，结果与真实业务验收分开。
