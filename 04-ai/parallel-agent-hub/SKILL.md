---
name: parallel-agent-hub
title: 并行多智能体竞赛协作中枢
description: 当需要让多个智能体在同一任务上并行尝试不同方案并择优时使用；用 git worktree 隔离派生 N 个子智能体竞赛、按指标或 LLM 评审排名并合并最优分支；不适用于非 git 仓库、单方案确定性任务或需智能体间通信协作的场景；触发词：并行竞赛、多方案对比、spawn N 智能体
domain: 智能/agents
triggers: [尝试多种方案, 让多个智能体竞赛, 并行优化, spawn N 个智能体, 对比不同解法, fan-out/锦标赛, 生成内容变体, 对比不同草稿, A/B 测试文案, 探索多种策略]
tags: [多智能体, 并行竞赛, git-worktree, 子智能体编排, 方案择优, dag, llm评审, 智能体协作]
level: 精通
status: stable
agents: [claude-code, codex, cursor, gemini-cli]
tools: [Bash, EnterWorktree, ExitWorktree, Task/Agent, Read, Edit, Write]
requires: []
related: [autoresearch-optimization-agent, multi-agent-system-designer, autonomous-coding-agent-patterns, crewai-multi-agent]
combines_with: [git-worktrees-workflow, llm-judge-evaluation, langgraph-agent-framework]
license: MIT
source: alirezarezvani/claude-skills
source_license: MIT
---
## 何时使用

当一个任务存在多条可行路径、且并行尝试比单线迭代更划算时使用本技能。典型场景：

- 性能/延迟/体积优化，想让多个智能体各自探索不同优化路线后取最优。
- 代码重构、补测试、修 Bug 的多方案对比。
- 内容创作：生成多个文案/草稿变体，A/B 对比择优。
- 研究探索：并行尝试多种策略或假设。

核心模型：主 Claude Code 会话作为**协调者（coordinator）**，派生 N 个子智能体，每个在独立的 git worktree 中按任务约定**不读取其他方案、不互相通信**地完成同一任务，协调者按指标或 LLM 评审排名并合并赢家分支。

**不该用的边界：**
- 非 git 仓库（本技能强依赖 git worktree 与分支隔离）。
- 单一确定性方案、无需对比的任务（直接做即可，并行只增成本）。
- 需要智能体之间实时协作/通信的任务——本技能刻意让智能体彼此隔离，只通过留言板与协调者单向沟通。
- 改动会相互冲突、难以在独立分支并行的全局重构。

## 步骤

协调者遵循生命周期：`INIT → DISPATCH → MONITOR → EVALUATE → MERGE`。

1. **Init**：确认仓库根、干净基线 commit、现有分支/worktree、预算与停止条件。由宿主工具创建隔离 worktree；工具不可用时使用已安装 Git 的 worktree 能力。分支前缀遵守用户/仓库规则，不写死名字。
2. **Dispatch**：每个分支写任务书，固定输入 commit、可写范围、验收命令、超时/预算和结果格式。用宿主实际提供的 Agent/Task 工具派发；没有子智能体工具时停止并报告缺项，不假装 `/hub:*` 已安装。
3. **Monitor**：维护一张 `agent | worktree | branch | parent_commit | current_commit | state | result_path` 表。用 `git worktree list --porcelain`、`git branch --list`、`git log --graph --oneline --all` 核对真实状态；每个分支尖端若未作为另一个尝试的 parent_commit，就是本会话前沿。不要仅凭分支名推断依赖。
4. **Evaluate**：对各候选在相同输入/环境下执行预先审过的验收命令，记录 commit、退出码、指标值、单位、重复次数和原始输出路径；失败、超时、缺指标或非有限值排除。数值按预定方向排序，同分按正确性、简洁性、质量复核；无改进则不选赢家。
5. **Merge**：先审赢家 diff 并复跑门禁，确认基线仍匹配，再按用户授权合并。给要保留的尝试打唯一 tag；仅清理本会话拥有、无运行进程、无未保存改动的 worktree，不能因名为 orphan 就删除。

## 指令

本条提供原生编排协议，不分发 `/hub:*` 命令、会话管理或排名脚本。状态由协调者保存在经授权的 `.agenthub/sessions/{id}/state.json`，字段为 `session_id,base_commit,budget,agents,metric,direction,state`；合法状态为 `init → running → evaluating → merged`，无赢家或取消为 `archived`。状态变化追加事件记录，不能把 failed/unknown 写成 completed。

模板直接按任务选择：optimizer 每轮只改一件事并用固定基准决定保留；refactorer 保持行为、每轮跑相关测试；test-writer 以缺失行为覆盖为目标；bug-fixer 先真实复现再修到同一用例通过。每个模板都需要任务边界、允许调用和停止条件。

**留言板** `.agenthub/board/` 三通道：`dispatch/`（协调者→智能体，派任务）、`progress/`（智能体→协调者，进度）、`results/`（智能体+协调者→全体，结果+合并摘要）。规则：append-only 永不改删；文件名唯一 `{seq:03d}-{author}-{timestamp}.md`；所有帖子必须带 YAML frontmatter。

**子智能体 prompt 模板：**
```
You are agent-{i} in hub session {session-id}.
Your task: {task description}

Instructions:
1. Read your assignment at .agenthub/board/dispatch/{seq}-agent-{i}.md
2. Work in your worktree — make changes, run tests, iterate
3. Commit all changes with descriptive messages
4. Write your result summary to .agenthub/board/results/agent-{i}-result.md
5. Exit when done
```

**评估模式**：指标模式用上方同环境结果表排序；LLM 评审模式由协调者读绑定 commit 的 diff，按正确性→简洁性→质量给有依据的结论，不调用未授权付费模型；混合模式先过机械门禁，差距在预定阈值内再做语义复核。

## 示例

**场景：把一段 O(n²) 排序优化到更快。**
1. 初始化：任务=“优化 sort 性能”，agent-count=3，eval 指标=p50_ms（方向 lower）。
2. 按 optimizer 模板派发：3 个智能体在独立 worktree 各自尝试（哈希表 / 改算法 / SIMD 等）。
3. 每个智能体把结果写回留言板，格式示例：
```markdown
---
author: agent-1
timestamp: 2026-03-17T14:30:22Z
channel: results
parent: null
---

## Result Summary

- **Approach**: Replaced O(n²) sort with hash map
- **Files changed**: 3
- **Metric**: 142ms (baseline: 180ms, delta: -38ms)
- **Confidence**: High — all tests pass
```
4. 评估：协调者 在各 worktree 跑基准，排名取最优（142ms）。
5. 合并：`git merge --no-ff` 赢家入基线，落败者 `git tag hub/archive/{session}/agent-{i}` 归档，清理 worktree。

## 注意事项

- **强依赖 git 仓库**；非 git 环境无法使用。
- **worktree 只隔离文件改动，不是权限或秘密沙箱**；需要保密隔离时使用独立执行环境。
- **方案独立性**：不看彼此的工作、不互相通信，只通过留言板单向写给协调者。
- DAG **append-only 不可变**：不要 rebase / force-push 智能体分支，不要删 commit。
- 派生时务必**一条消息一次性并行启动**全部智能体，否则退化为串行。
- 协调者应对异常的主动触发：
  | 信号 | 动作 |
  |------|------|
  | 全部智能体崩溃 | 发失败摘要，建议换约束重试 |
  | 相对基线无改进 | 归档会话，建议换思路 |
  | 检测到孤儿 worktree | 先核对拥有者、运行状态、未提交差异与保留 tag，再按授权清理 |
  | 会话卡在 `running` | 查留言板进度，考虑超时 |
- 留言板帖子必须带 YAML frontmatter、文件名唯一、永不编辑或删除。

## 互见

- **autoresearch-agent**——单智能体优化循环（要 N 个智能体竞赛时改用本技能）。
- **self-improving-agent**——自我改写智能体（要外部竞赛时改用本技能）。
- **git-worktree-manager**——git worktree 工具（本技能内部即用 worktree 隔离）。

---
采编自 alirezarezvani/claude-skills（MIT 许可）。
