# 随包资源与验证范围

计数桥拒绝小数截断、负值、重复标识与不一致STAR基因集；不覆盖输出。

固定资源参考与原正文采编版本分开；origin保持未知。本说明仅针对本技能目录。

## 来源与许可

资源参考：`K-Dense-AI/scientific-agent-skills@93124850ef08487e423165554c54f0b333d5631d`；[固定技能目录](https://github.com/K-Dense-AI/scientific-agent-skills/blob/93124850ef08487e423165554c54f0b333d5631d/skills/bulk-rnaseq/SKILL.md)。

| 文件 | 当前SHA-256 | 许可 |
|---|---|---|
| `references/counts-and-handoff.md` | `e0b8d04978ec24e325f353a10ff4de472bcaa47d5c9ff9b66943165cffc571bb` | MIT |
| `references/design-and-qc.md` | `cf28bd0ff327b3a271074c14390a6642d4f59604bff961f16fb5e875b0f244f1` | MIT |
| `references/upstream-manual.md` | `b263488271a74cf683470ee85f0839fd8d7dee07a16bb56ac4304c4e1850097c` | MIT |
| `references/upstream-nfcore.md` | `97e7ed810710abaebee0d098a704556b914f18eeefa27f25b7d3e2483f6944c7` | MIT |
| `scripts/build_counts_matrix.py` | `88922a1d0e3a5e903845cdfdc60458c6568200c511928323e8bf4bed0254aa6a` | MIT |
| `scripts/validate_samplesheet.py` | `a14ccabbea68b34741facf133d5fba3055f0bb86978918f61a7571c297de1ab6` | MIT |
| `UPSTREAM-LICENSE.txt` | `09b02a3c9df3053c55531d503357a9c7cde275970e6c3ceaa1ddf5f0e90b40c1` | MIT |

## 运行契约

Python 3; pandas; Salmon branch additionally pytximport。这些依赖不随包安装。

已实测featureCounts有效计数、全零行移除与小数拒绝；Salmon/Nextflow/真实FASTQ、参考和DE设计未验收。

命令中的资源路径相对本技能目录；从用户项目运行时使用绝对资源路径。输入/输出用明确路径，保留原始输入，结果与真实业务验收分开。

## 交叉复核补修（2026-12-04）

交叉复核修复：先读取原始featureCounts表头，拒绝重复列，防止pandas自动后缀改名掩盖样本身份冲突。

对应真实RED检查点 `e06f156`：3失败；修复后受影响8项执行全部通过，无跳过。
