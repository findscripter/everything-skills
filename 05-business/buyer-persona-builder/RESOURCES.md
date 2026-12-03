# 买家画像随包资源与验证范围

资源来源：[alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills)（GitHub repository ID `1079084637`），固定提交 `40b19f35dbeb989f87fae219f700cbc7af635a61`、tree `836d15670508d6a4cfaac865f9ecdcde4abdfa4a`。

- [原始技能](https://github.com/alirezarezvani/claude-skills/blob/40b19f35dbeb989f87fae219f700cbc7af635a61/product-team/skills/ux-researcher-designer/SKILL.md)
- [原始脚本](https://github.com/alirezarezvani/claude-skills/blob/40b19f35dbeb989f87fae219f700cbc7af635a61/product-team/skills/ux-researcher-designer/scripts/persona_generator.py)，Git blob `5da461f16288f384a4427e3b84aa685d9e72e622`，SHA-256 `1bf61ff38178e605e5d553262b02e4942a52a18292c88eddb6326f82b57d2b70`。
- [MIT 许可](https://github.com/alirezarezvani/claude-skills/blob/40b19f35dbeb989f87fae219f700cbc7af635a61/LICENSE)，本地保留完整 `UPSTREAM-LICENSE.txt`。Copyright (c) 2025 Alireza Rezvani。

## 本地修订

画像生成器增加 --input（文件或标准输入）和输入校验；缺少使用频率、使用功能、设备或使用场景的记录明确拒绝，演示须显式 --sample；不捏造缺失访谈引用或补齐模板痛点，并标注启发式字段。痛点频次按不同输入用户去重统计，示例取自明确的合成输入实际运行结果，样本量标签不代表统计认证。

交互风格使用展示截断前的不同功能集合判断；前五项偏好只用于展示，不再限制分类所见的功能数。10/11 个不同功能的边界以及重复功能输入已用真实脚本验证，分类仍属于启发式描述。

脚本是基于该固定版本的修改版，不宣称与上游原始字节相同；实际发布字节 SHA-256 由 `data/skill-resources.json` 记录。技能正文的原采编版本证据保持原有状态，此资源恢复快照不倒填历史来源。

## 使用与验证

本地 Python 脚本只依赖标准库。源码已静态阅读；回归使用临时目录、空凭证环境和真实输入验证结果，资源哈希/许可/声明由资产检查核对。在线调用方应单独获取所需脚本和许可证；仅取得 SKILL.md 不会自动安装或执行资源。

验证覆盖调用方 JSON 的样本数、年龄分档、设备原型、观察痛点以及错误输入拒绝；不证明任何画像或设计建议已经获得真实用户验证。

本技能独立打包同一已审阅修订程序，不导入邻近 UX 目录。程序只整理共用观察数据，营销和销售交付由本技能正文规定；自动原型不能证明采购权、预算、市场比例或广告主张。
