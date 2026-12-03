# 随包资源与验证范围

资源来源：[alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills)（GitHub repository ID `1079084637`），固定提交 `40b19f35dbeb989f87fae219f700cbc7af635a61`、tree `836d15670508d6a4cfaac865f9ecdcde4abdfa4a`。

- [原始技能](https://github.com/alirezarezvani/claude-skills/blob/40b19f35dbeb989f87fae219f700cbc7af635a61/engineering-team/google-workspace-cli/skills/google-workspace-cli/SKILL.md)
- [原始脚本](https://github.com/alirezarezvani/claude-skills/blob/40b19f35dbeb989f87fae219f700cbc7af635a61/engineering-team/google-workspace-cli/skills/google-workspace-cli/scripts/output_analyzer.py)，Git blob `9796c64bc3b6d8d63b9560264e06ade22e2c2643`，SHA-256 `cc96c9b1346f7e9fbcc28e00bbc055681425a85a6c56b1dd8e8e637f0cdb8e66`。
- [MIT 许可](https://github.com/alirezarezvani/claude-skills/blob/40b19f35dbeb989f87fae219f700cbc7af635a61/LICENSE)，本地保留完整 `UPSTREAM-LICENSE.txt`。Copyright (c) 2025 Alireza Rezvani。

## 本地修订

CLI 本体、认证、只读盘点与变更准备改用官方 gws 原生命令，仅随包保留本地 JSON/NDJSON 处理工具。处理器要求显式输入或 --demo，空结果保持为空，损坏输入失败。混合数值/文本排序明确分组并把缺失值放在末尾；表格/CSV 保留所有记录的字段并拒绝无效过滤表达式。

分页 NDJSON 的每个已知结果包裹单独展开，再按输入顺序合并真实记录；空页不增加记录数。没有 kind 的对象只有在集合字段及受控分页元数据组成时才作为页处理，带其他数据字段时保留整个记录。带 kind 时，已识别的 Drive、Calendar、Tasks、Directory 页类型须与集合匹配，未知 kind 保留为普通记录；Calendar 特有元数据只在 calendar#events 中识别。明确页包裹中的集合必须是对象数组，多集合歧义或仅含 API 错误的响应会拒绝整份输入；复杂或未识别的结构应先提取所需记录数组。普通记录仍可与页混合读取。分组 CSV 使用标准转义并保留字段内的逗号、引号及换行。

已识别的页 kind 优先按页语义校验：含错误、缺少集合或带未支持的载荷字段时拒绝整份输入，不将不完整页当实体记录，也不猜为零条。明确提供 `files: []` 等空集合才计为零；同一 NDJSON 流中的其他有效页不会在错误发生后被部分输出。

脚本是基于该固定版本的修改版，不宣称与上游原始字节相同；实际发布字节 SHA-256 由 `data/skill-resources.json` 记录。技能正文的原采编版本证据保持原有状态，此资源恢复快照不倒填历史来源。

## 使用与验证

本地 Python 脚本只依赖标准库。源码已静态阅读；回归使用临时目录、空凭证环境和真实输入验证结果，资源哈希/许可/声明由资产检查核对。在线调用方应单独获取所需脚本和许可证；仅取得 SKILL.md 不会自动安装或执行资源。

原生命令形状另核对 [googleworkspace/cli README](https://github.com/googleworkspace/cli/blob/8e945eed02a8230af122ec6247cc218d28c1f1ce/README.md)（repository ID `1171026502`）。本轮未进行真实 Google 登录、域管理员权限验证或写回；本地输出工具通过不代表这些外部操作已验收。
