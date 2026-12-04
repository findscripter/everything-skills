# 随包资源与验证范围

本仓独立实现离线价格CSV筛选，Engle-Granger与BH校正、股数对冲比、显式探索范围。

固定资源参考与原正文采编版本分开；origin保持未知。本说明仅针对本技能目录。

## 来源与许可

本次资源实现位于本仓，发布清单须绑定实际发布的源文件commit；不伪造上游helper路径。

| 文件 | 当前SHA-256 | 许可 |
|---|---|---|
| `scripts/analyze_prices.py` | `6befe2eb14947218d19b24f5f6ced28d01f4300f066d2f8c026896eb836bf024` | CC-BY-4.0 |
| `RESOURCE-LICENSE.txt` | `94228f01b234ed4ccb86c118ac41ae379f3c3be28824bf650053ba38ccd4bcf5` | CC-BY-4.0 |

## 运行契约

Python 3; pandas, numpy, statsmodels, scipy。这些依赖不随包安装。

statsmodels 0.15.0实际合成协整价格、beta与异常数据测试；不请求FMP，不证明真实交易收益/借券权限。

命令中的资源路径相对本技能目录；从用户项目运行时使用绝对资源路径。输入/输出用明确路径，保留原始输入，结果与真实业务验收分开。
