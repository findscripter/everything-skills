# MDR 工作底稿的离线验收

本流程验证信息整理行为，不判断真实器械的分类、符合性、注册义务或上市资格。

## 没有产品资料时

复制 `templates/device-facts.json`，保留未知值及 `blocked-missing-product-facts`。每项未来填写的事实需带文件、版本、章节和资料提供者。先补预期用途与声称、技术特征、目标市场和责任人；不能从相似产品或这份模板推断结论。当前没有产品信息时，真实项目核对尚未开始。

## 验证证据整理程序

1. 将 SKILL.md 中的完整 Python 代码保存为任务目录的 `evidence_matrix.py`；不在技能目录寻找不存在的脚本。
2. 将 `examples/synthetic-requirements.json` 复制为任务目录的 `requirements.json`。其中四项都是虚构工作流输入，不是 MDR 条款，也不引用真实器械证据。
3. 在任务目录运行：

   ```bash
   python evidence_matrix.py requirements.json > evidence-matrix.csv
   ```

4. 用 CSV 解析器读取输出，四行依次应为 `needs-review`、`missing-evidence`、`needs-applicability-review`、`needs-applicability-review`。引用存在、不适用或未知均不能产生“符合”状态。
5. 分别加入重复 ID、空责任人和非法 applicability，要求非零退出且不留下部分 CSV 输出。使用包含逗号、引号和 CRLF 的合成引用验证字段往返；没有实际审阅文档内容时，不把引用记为已满足要求。
6. 保存输入与程序哈希、实际命令、退出码和输出。CSV 中的外部引用只作为文字数据；导入表格时按文本处理，不执行公式或外部链接。

## 从演示转入真实项目

由负责人员核对产品事实及实际适用的受控法规、修订、指南。记录来源的版本、语言、访问日期、不可变文件哈希和审阅范围。EUR-Lex 的历史整合页可显示更新版本导航，旧页可访问不代表已核对当前版本；缺受控文本就保留待核。MDCG 指南是解释性材料，不能替代法规和产品事实。

在资料齐备后，法规/质量/临床责任人逐项确认适用性和证据内容，再形成产品专属矩阵。示例程序不会核验引用文件、资料真实性或文档是否满足要求，也不会替人员签署结论。

参考：[EUR-Lex MDR](https://eur-lex.europa.eu/eli/reg/2017/745/oj/eng)、[MDCG 指南目录](https://health.ec.europa.eu/medical-devices-sector/new-regulations/guidance-mdcg-endorsed-documents-and-other-guidance_en)、[MDCG 2021-24 rev.1](https://health.ec.europa.eu/document/download/cbb19821-a517-4e13-bf87-fdc6ddd1782e_en?filename=mdcg_2021-24_en.pdf)。
