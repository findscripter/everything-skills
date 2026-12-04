---
name: notebooklm-source-grounded-qa
title: NotebookLM 源锚定问答
description: 当需要从你已上传到 Google NotebookLM 的文档中拿「只基于这些源、不靠模型常识」的可溯源答案时使用；做的是驱动浏览器自动化登录并按笔记本提问、解析答案并按需追问直至信息齐全；不适用于开放网络检索、未上传到 NotebookLM 的资料、或拒绝可见浏览器手动登录的场景。触发词：NotebookLM、问我的笔记本、查我的文档、source-grounded、notebooklm.google.com
domain: 通用/research
triggers: [NotebookLM, 问我的笔记本, 查我的文档, ask my NotebookLM, 查询笔记本, source-grounded 问答, notebooklm.google.com/notebook, 把文档加进 NotebookLM]
tags: [notebooklm, 源锚定, rag, 文档问答, 浏览器自动化, gemini, 研究, 可溯源]
level: 进阶
status: stable
agents: [claude-code, codex, cursor, gemini-cli]
tools: [browser, NotebookLM]
requires: []
related: [fact-checking, citation-management, entity-research-dossier]
combines_with: [fact-checking, citation-management]
license: MIT
source: sickn33/agentic-awesome-skills
source_license: MIT
source_license_scope: "Fixed comparison scope: Sickn33: original code MIT; original writing CC-BY-4.0; specific third-party notices take precedence. Original adaptation revision unrecorded; this scope note is not an SPDX expression."
---
## 原生浏览器流程

本条通过 NotebookLM 的可见界面完成源锚定问答，不依赖未随包的 run/auth/notebook/ask/cleanup Python 脚本。运行环境需要可访问 NotebookLM 的浏览器、已获授权的 Google 账号及用户指定笔记本。现有浏览器工具不可用时，由用户在界面执行以下步骤；不要自行安装浏览器、导出 cookie 或从磁盘读取凭据。

1. 打开用户给出的 `https://notebooklm.google.com/notebook/...`，确认域名、笔记本标题与源列表。需要登录时交给用户完成密码/MFA，返回后再确认所选账号和笔记本。不要创建笔记本、上传资料或切换账号来绕过限额。
2. 在源列表勾选本次需要的资料，记录标题、可见日期/版本和选取范围。上传是单独动作，仅在用户要求且确认目标时执行；先检查资料的分享权限。
3. 输入自包含问题：目标、范围、比较对象、输出格式，并要求每项结论给源引用；源内无证据时明确写未找到。提交后等页面显示答案，不凭等待时间猜成功。
4. 逐个点击引用，核对源标题和所指原文；将每条结论记录为 `claim,source_title,locator,excerpt_or_paraphrase,verified`。引用错位、缺失、资料过期须标待核验。NotebookLM回答本身仍可能有误，不能保证“模型不掺常识”。
5. 对照原始诉求列已覆盖/缺证据/矛盾；有明确缺口才追问，带上前次问题及必要上下文。停在覆盖完成、无新证据或达到用户预算，不依赖某句固定英文提示自动无限追问。
6. 输出答案、逐条来源、冲突与限制；如果需要登记笔记本，只在用户项目保存 `notebooks.csv`（URL、真实标题、内容简介、主题、核对日期）。这是普通项目文件，不存在隐含激活状态；不要保存会话令牌。
7. 使用完保留用户已有会话与页面，不清理认证数据或删除笔记本。触及界面显示的额度时停止并报告；额度随账号和计划变化，不能把历史“50次/天”当永久事实。

## 最小示例

问题：“只依据所选架构文档，订单服务使用什么数据库、分库分表策略是什么？每项给源引用，没有写明的部分标未找到。”

核对结果应分两行：数据库结论及实际引用；分片策略及实际引用或缺口。若第二项未覆盖，针对它单独追问，不编造策略。引用核验完成后才交付最终答案。

## 数据与权限边界

NotebookLM 是外部服务；只读取用户授权的笔记本。浏览器认证由服务和用户管理，本包不提供 `.venv`、requirements、library.json、auth_info.json、browser_state 或账户清理器。原项目资料仅作为历史来源，不能把其路径当已分发资源。

## 互见

`fact-checking` 用于核验原文与推断，`citation-management` 用于整理引用；开放网络研究另用相应研究技能。

---
采编自 sickn33/agentic-awesome-skills 的 notebooklm；本次将缺失脚本链改为原生界面工作流。原采编版本仍未知，来源许可范围按 frontmatter 保留。
