# 随包资源与验证范围

显式--elite；不读取FINVIZ_API_KEY，--url-only不打开浏览器。

固定资源参考与原正文采编版本分开；origin保持未知。本说明仅针对本技能目录。

## 来源与许可

资源参考：`tradermonty/claude-trading-skills@c5d3e5d6d10276bf149db8108a253de22e141252`；[固定技能目录](https://github.com/tradermonty/claude-trading-skills/blob/c5d3e5d6d10276bf149db8108a253de22e141252/skills/finviz-screener/SKILL.md)。

| 文件 | 当前SHA-256 | 许可 |
|---|---|---|
| `scripts/open_finviz_screener.py` | `151cb569f8cc1721dc25a80c5b2933e9746ed602bd467e500c43185bdf166d6c` | MIT |
| `references/finviz_screener_filters.md` | `cfd34fb113daa74b43a8a791e0cdac6bd5aaebc7c71bdc95432d573edd5f40fb` | MIT |
| `UPSTREAM-LICENSE.txt` | `87c93cde8c3a000c19b0c790cd4f7a4e4cb8da5bc6b11e0939bf6df99e245d15` | MIT |

## 运行契约

Python 3 standard library。这些依赖不随包安装。

已实测公共URL、主题编码、注入拒绝；真实FinViz过滤效果、Elite权限和浏览器打开未验收。

命令中的资源路径相对本技能目录；从用户项目运行时使用绝对资源路径。输入/输出用明确路径，保留原始输入，结果与真实业务验收分开。
