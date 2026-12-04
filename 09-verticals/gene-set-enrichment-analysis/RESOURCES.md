# 随包资源与验证范围

默认本地GMT、显式联网开关、完整背景、有效排序与不覆盖输出约束。

固定资源参考与原正文采编版本分开；origin保持未知。本说明仅针对本技能目录。

## 来源与许可

资源参考：`K-Dense-AI/scientific-agent-skills@93124850ef08487e423165554c54f0b333d5631d`；[固定技能目录](https://github.com/K-Dense-AI/scientific-agent-skills/blob/93124850ef08487e423165554c54f0b333d5631d/skills/pathway-enrichment/SKILL.md)。

| 文件 | 当前SHA-256 | 许可 |
|---|---|---|
| `scripts/run_enrichment.py` | `db44cda7902f8a07d3c36f308a8321857a0f6f6a6923b43fa16810b17c7790de` | MIT |
| `UPSTREAM-LICENSE.txt` | `09b02a3c9df3053c55531d503357a9c7cde275970e6c3ceaa1ddf5f0e90b40c1` | MIT |

## 运行契约

Python; gseapy, pandas, numpy, matplotlib。这些依赖不随包安装。

实际本地GMT ORA/GSEA合成运行与非法路径负例；在线库、真实样本生物学解释和物种ID映射未验收。

命令中的资源路径相对本技能目录；从用户项目运行时使用绝对资源路径。输入/输出用明确路径，保留原始输入，结果与真实业务验收分开。
