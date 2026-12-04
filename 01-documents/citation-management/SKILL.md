---
name: citation-management
title: 研究写作引文系统化管理
description: 当撰写论文/学位论文需要系统管理参考文献时使用；做学术检索、元数据提取、引文校验并产出规范 BibTeX 与校验报告；不适用于正文叙事写作或非学术文档排版。触发词：BibTeX、DOI、引文管理、参考文献、PubMed
domain: 文书/writing
triggers: [BibTeX, DOI, 引文管理, 参考文献, 文献检索, PubMed, Google Scholar, arXiv, PMID, 引文校验, 去重, 元数据提取, bibliography]
tags: [文书, misc, 学术写作, 引文管理, bibtex, 文献检索, 元数据, 校验]
level: 进阶
status: stable
agents: [claude-code, codex, cursor, gemini-cli]
tools: [browser, Zotero, curl, LaTeX]
requires: []
related: [scientific-database-lookup, academic-paper-writer, scientific-manuscript-writing, fact-checking]
combines_with: [academic-paper-writer, scientific-manuscript-writing]
license: MIT
source: sickn33/agentic-awesome-skills
source_license: MIT
source_license_scope: "Fixed comparison scope: Sickn33: original code MIT; original writing CC-BY-4.0; specific third-party notices take precedence; file metadata MIT License. Original adaptation revision unrecorded; this scope note is not an SPDX expression."
---
## 何时使用

在研究与写作全过程中系统化管理引文时使用，典型场景：

- 在 Google Scholar / PubMed 检索特定主题或高被引论文
- 把 DOI、PMID、arXiv ID 或 URL 转换为规范 BibTeX
- 提取完整元数据（作者、标题、期刊、年份、卷期页码、DOI 等）
- 校验既有引文的准确性与完整性、检测重复条目
- 清洗、排序、统一格式化 .bib 文件
- 为论文、学位论文构建可复现的参考文献库

不该用的边界：

- 仅做正文叙事写作、文章结构编排（属写作类技能，本技能只管引文层）
- 非学术文档的普通参考链接整理、网页书签管理
- 需要绕过出版商付费墙获取全文（本技能只处理元数据，不抓全文）
- 输入标识符（DOI/PMID 等）、API 权限或成功标准缺失时，应先停下确认而非臆造

## 步骤

引文管理遵循五阶段流程：

1. 检索发现：用 Google Scholar（跨学科覆盖最广）或 PubMed（生物医学，3500 万+ 条目）按主题、作者、年份、刊物检索，导出 JSON/BibTeX。
2. 元数据提取：把论文标识符转为完整准确元数据。优先用 DOI（最可靠），经 CrossRef / PubMed E-utilities / arXiv / DataCite 等 API 拉取。
3. BibTeX 格式化：生成干净、字段顺序统一、标题大小写用 `{}` 保护、页码用 `--` 的条目。
4. 引文校验：核验 DOI 可解析、必填字段齐全、数据一致（年份 4 位、卷期为数字、页码格式正确）、无重复、语法合规。
5. 写作集成：合并、去重、排序、校验后导出最终 .bib，在 LaTeX 中 `\bibliography{final_references}` 引用。

## 指令

### 原生检索、导出与核验

六个源项目脚本未在固定参考版本中分发，本条改用数据库原生导出、DOI协商及文献管理器；不会承诺不存在的批量自动修复器。

1. 在 PubMed Advanced Search 输入明确查询与日期/文献类型过滤，记录查询、检索日、结果数；用界面的引用导出/Send to Citation manager导出所选条目。Scholar使用界面检索与Cite导出BibTeX；受限时停止，不绕过反爬，不假定能按引用量自动排序。
2. DOI优先通过出版商页面核对，再用[DOI内容协商](https://www.crossref.org/documentation/retrieve-metadata/content-negotiation/)取BibTeX。例如：

```bash
curl --fail --location --max-time 30 --header 'Accept: application/x-bibtex'   'https://doi.org/10.1038/s41586-021-03819-2' --output citation.bib
```

先写独立新文件，确认响应是BibTeX而非HTML/错误页后再导入；DOI解析成功只证明标识符存在，不证明它支持正文论断。批量时保留每个标识符的成功/失败状态，勿把失败响应拼入.bib。
3. 在 Zotero 新建本次集合，将 DOI/PMID/arXiv ID 用“Add Item by Identifier”导入，或导入数据库导出的引用文件；逐条核对题名、作者顺序、年份、期刊、卷期页码/文章号、DOI、版本。预印本与正式版关联但不要无条件合并。
4. 在[Duplicate Items](https://www.zotero.org/support/duplicate_detection)逐组比较题名、作者与DOI，选择正确字段后合并；不同文献不得只因标题相近合并。缺DOI的记录用题名/作者/年份人工判重。
5. 导出所选集合为BibTeX，保存新文件 `final_references.bib`；如需阅读顺序，在管理器按年份排序输出清单。BibTeX最终引用排序由文档样式决定，不能承诺文件顺序决定排版顺序。
6. 建 `citation-validation.csv`：`key,identifier,metadata_source,checked_at,issue,action,status`，区分字段错误、疑似重复、无法解析和引文不支持论断。卷期可含补刊字母，页码也可为文章号，不能强制纯数字。
7. 在目标LaTeX最小稿件中引用所有key，运行其实际BibTeX/Biber构建链，检查未定义引用、重复key、转义与编码错误；编译成功仍不证明论断正确。缺工具时记录未完成的编译验收。

Google Scholar 高级算符：`"exact phrase"`、`author:lastname`、`intitle:keyword`、`source:Nature`、`-exclude`、`OR`、`2020..2024`。
PubMed 字段标签：`[Title]`、`[Title/Abstract]`、`[Author]`、`[Journal]`、`[Publication Date]`、`[Publication Type]`、`[MeSH]`。

BibTeX 常见条目类型：`@article`（期刊）、`@book`、`@inproceedings`（会议）、`@incollection`（书章）、`@phdthesis`、`@misc`（预印本/软件/数据集）。期刊条目必填示例：

```bibtex
@article{Author2024keyword,
  author  = {Last1, First1 and Last2, First2},
  title   = {Article Title},
  journal = {Journal Name},
  year    = {2024},
  volume  = {10}, number = {3}, pages = {123--145},
  doi     = {10.1234/example}
}
```

## 示例

为CRISPR综述建库：在PubMed保存查询与日期 → 导出所选记录并导入本次Zotero集合 → 用已核实DOI补入关键论文 → 逐组核对重复并合并 → 导出 `final_references.bib` → 生成逐条校验表 → 在目标文稿实际编译并核对引用内容。未获取的记录单列，不填示例DOI冒充真实论文。

## 注意事项

- 高被引判断参考阈值：0-3 年 20+ 引用值得关注、100+ 高影响；7+ 年 500+ 为奠基、1000+ 为基础性工作。优先 Tier-1 刊物（Nature、Science、Cell、NEJM、Lancet、JAMA、PNAS）与顶会（NeurIPS、ICML、ICLR）。
- 不要盲信提取的元数据：关键论文需抽查作者名、刊名、年份、卷期页码是否与原文一致。
- 优先用 DOI 作为标识符；预印本已正式发表时改引期刊版本，避免引用过期预印本。
- 提交前务必跑一次完整校验；手动改过 .bib 后需重新校验。
- 优先用数据库/文献管理器导出条目；必要的手工更正必须有出版商或原文证据并记录变更。
- 标题大小写用 `{}` 保护，页码用 `--`，特殊字符正确转义以免 LaTeX 编译失败。
- 多库交叉检索（Scholar + PubMed + arXiv）避免单一来源偏倚。
- 本技能输出不能替代环境内的实际验证、测试或专家评审；仅在任务明确落在上述范围内时使用。

## 互见

- 文献综述类技能：负责多库系统检索与主题化综合，本技能为其提供元数据提取与校验的技术底座（先检索综合，再用本技能校验最终文献库）。
- 科学写作类技能：导出经校验的 BibTeX 供 LaTeX 稿件使用，按期刊要求格式化参考文献。
- 投稿模板类技能：不同会议/期刊要求不同引文样式，配合本技能生成符合投稿要求的参考文献。
- 科学示意图类技能：可为引文工作流、检索方法学等生成出版级示意图。

---

采编自 sickn33/antigravity-awesome-skills（MIT License），原作者 K-Dense Inc.。
