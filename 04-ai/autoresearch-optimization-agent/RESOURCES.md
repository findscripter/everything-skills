# 随包资源与验证范围

setup阻止路径/配置注入并生成预算停止要求；runner首轮失败不reset，后续仅回退干净target-only候选，拒绝无关提交与评估器改动。

固定资源参考与原正文采编版本分开；origin保持未知。本说明仅针对本技能目录。

## 来源与许可

资源参考：`alirezarezvani/claude-skills@56d41613d1ca1e2b0614a19c3816ec97a6159ec2`；[固定技能目录](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/engineering/autoresearch-agent/skills/autoresearch-agent/SKILL.md)。

| 文件 | 当前SHA-256 | 许可 |
|---|---|---|
| `references/experiment-domains.md` | `e73c3fbdb9ac2ac4d0d8fcd519d08886e2f63aae07eb7b87ae38b49182c87f01` | MIT |
| `references/program-template.md` | `51e16ed872e171e2d265e13b6d5e41b6e93b62766d2ba2c5ba754e8ed6966793` | MIT |
| `scripts/log_results.py` | `7a0ec09ab42a239941c097ee1e58175daa2071385d0acf41df9870199916ab9f` | MIT |
| `scripts/run_experiment.py` | `3c7d654c1a6761c4ee10ef7cce9923b6fe19694855891aa9d30098114792ef16` | MIT |
| `scripts/setup_experiment.py` | `89d7984ebd7d1835567187bd517fd40143d3af9b240f09a7950c9c9fb61f842b` | MIT |
| `UPSTREAM-LICENSE.txt` | `a20126646f93d32a8989c3cf4772d59194f405034f7babe7daebeac22b8ab151` | MIT |
| `evaluators/benchmark_size.py` | `70647eaa5825a7a8cc3d4f8311b8c4b4a7660a341030264eced4c7664c442c03` | MIT |
| `evaluators/benchmark_speed.py` | `09a72786ab65d870cce9cd854378d08bf47d6fe97b45978190ad60d5ca900788` | MIT |
| `evaluators/build_speed.py` | `d52397edbf95286d1ef31c2d2e1bb25354cd36a81f309a2ba5aa387b05c01c68` | MIT |
| `evaluators/llm_judge_content.py` | `e821b84fc1d726d6c58e76277c09f221064ed85d0e872e7f369a26bde5a5d9c3` | MIT |
| `evaluators/llm_judge_copy.py` | `7a18c088f87567f6d6c9f01b3b7303c04415b0f22d6df4663728fcfaad315feb` | MIT |
| `evaluators/llm_judge_prompt.py` | `62a27f00ad926d2b818340c684704e847ccdd35ccd19519f0b00afe3e3f21fa6` | MIT |
| `evaluators/memory_usage.py` | `775d49d3b33bab5fd906bd393100afe5202c59819aff5dc1993dcc67b07cf51a` | MIT |
| `evaluators/test_pass_rate.py` | `7dbcb9f66ad36787f8b34fd3c76f011cb4a1b52dec77fef6d3bf86498df4fc4c` | MIT |

## 运行契约

Python 3; Git; explicitly reviewed evaluator command。这些依赖不随包安装。

已实测真实临时Git基线失败保留、改进保留、变差回退和无关提交拒绝；setup/log/evaluator额外入口另记录；未调用LLM或真实项目评估。

命令中的资源路径相对本技能目录；从用户项目运行时使用绝对资源路径。输入/输出用明确路径，保留原始输入，结果与真实业务验收分开。

## 交叉复核补修（2026-12-04）

交叉复核修复：Windows gated launcher先纳入Job Object，超时/正常退出均终止全Job并等待零活动进程；清理失败不回退。POSIX进程组分支未在Windows主机执行。

对应真实RED检查点 `e06f156`：3失败；修复后受影响8项执行全部通过，无跳过。

二次交叉复核修复：setup的run_cmd也复用固定兄弟run_evaluation，正常成功/超时均收尾自有Job/进程组，再返回合并日志；不从用户项目解析模块。 RED `627ee9b`两项失败；setup与runner生命周期定向4项全通过，真实setup CLI基线10通过。
