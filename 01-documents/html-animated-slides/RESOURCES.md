# 随包资源与验证范围

提取器补分组/表格、备注空值和未支持对象警告；拒绝已有输出目录。

固定资源参考与原正文采编版本分开；origin保持未知。本说明仅针对本技能目录。

## 来源与许可

资源参考：`sickn33/agentic-awesome-skills@df309ba1c51f7aefddfb0cdc3457c7345595e281`；[固定技能目录](https://github.com/sickn33/agentic-awesome-skills/blob/df309ba1c51f7aefddfb0cdc3457c7345595e281/skills/frontend-slides/SKILL.md)。

| 文件 | 当前SHA-256 | 许可 |
|---|---|---|
| `scripts/extract-pptx.py` | `0817d721e5c25354075b123b5e943a37368f90607c6e7e2b8bc027298236ca11` | MIT |
| `viewport-base.css` | `dab42c1a556a0fa51d3c39f7edfb93d8303e5c29625ade479a18ba97f2640734` | MIT |
| `UPSTREAM-LICENSE.txt` | `af98370a7edc0f00ec46979d049517833c9a7fa2ba74e3cf8cc42f7db557299d` | MIT |

## 运行契约

Python 3; python-pptx。这些依赖不随包安装。

已实测合成PPTX分组文字/表格/备注与覆盖拒绝；图表/媒体渲染、完整HTML视觉验收属于具体交付。

命令中的资源路径相对本技能目录；从用户项目运行时使用绝对资源路径。输入/输出用明确路径，保留原始输入，结果与真实业务验收分开。
