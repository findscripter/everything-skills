# 本地确定性资源

`scripts/claim_id.py` 和 `scripts/document_hash.py` 是本仓独立编写的 Python 3 标准库实现，按根LICENSE的原创代码/文档范围采用CC-BY-4.0，署名与许可见 [NATIVE-LICENSE.txt](NATIVE-LICENSE.txt)。不是对未知上游版本的恢复，也不声称与上游 CGD 2.1 哈希逐字节兼容。

- Claim profile `everything-skills-claim-id-v1`：将 text、location 分别做 NFC 归一，编码为无多余空格、非 ASCII 转义关闭的 JSON 二元素数组，计算 UTF-8 SHA-256，取前 12 位十六进制并加 `claim-`。空文本或位置拒绝；空格本身保留。使用同一 profile 对账，迁移旧 ID 时保存映射并检查碰撞。
- Document profile `everything-skills-cgd-sha256-v1`：严格 UTF-8，去开头 BOM，CRLF/CR→LF、NFC、每行去尾空白，只移除初始 YAML frontmatter 的顶层 document-sha256 行，3 个以上连续换行折叠为 2，末尾恰好一个 LF。摘要覆盖其余完整文档，包括结束标记和状态尾行。
- 边界要求：初始 frontmatter 有闭合 `---`；正文恰好一个独立行结束标记；其后只能是合法 `Clarity Gate: ... | ...` 尾行与空行。重复摘要字段、额外尾部内容、无效 UTF-8、缺边界均拒绝。`--verify` 在摘要不匹配时退出 1，格式/输入错误退出 2。
- 只读取显式文件并输出 hash/验证状态，不修改输入，不联网，不读取环境变量，不确认事实，也不计算 `rag-ingestable`。正文语义、YAML schema、HITL真实性和下游门禁由单独的审阅/校验流程负责。
- 在技能目录之外运行时使用 helper 绝对路径；输入和输出属于目标项目。`--test` 仅验证 claim ID 的确定性，不代表 CGD 门禁验收。
