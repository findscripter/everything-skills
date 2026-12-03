# 2026-12-03 发布回执

新增 **96 个独立仓库身份**，外部目录 **6012 → 6108 条**。

- 115 个选定候选全部处置：96 准入、13 暂缓、6 排除；2029 个未审储备不计新增。
- 357 处固定引用完成公开身份、真实 tree、路径、Git blob、SHA-256、大小和不可变 URL 复核；122 份基线目录 Git 对象保持不变。
- 中英文数据一致，构建、来源/资源/分发、示例、站点、暂存字节与提交后只读生成检查通过。
- Windows 两版各 134 项：133 通过、1 项 Linux 专用 Arch 安装打包测试跳过；两个 PR 的 Linux CI 各 134/134 通过，零跳过。
- 仅扩充外部目录元数据；正式技能正文、排名及视频资产保持不变。未安装或执行候选，也未调用付费服务。

| 分支 | 已合并 PR | 数据提交 | 合并提交 |
|---|---|---|---|
| main | [#156](https://github.com/findscripter/everything-skills/pull/156) | `4e13ed938e93a9ac1668f97a055f49aef4d99d54` | `1f33c68b49cf644edf6a5167320b2d4187a1ce10` |
| zh | [#157](https://github.com/findscripter/everything-skills/pull/157) | `6f8d2f9d0a1e5111abb54c91558bf99320d35b39` | `8e48977c7601ab9ff94983dcb2a7543aaeb9a598` |

必要 CI（绑定数据 head 或对应合并 head）：
- main_pr / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/47068092709)，head `4e13ed938e93a9ac1668f97a055f49aef4d99d54`。
- main_pr / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/47068092717)，head `4e13ed938e93a9ac1668f97a055f49aef4d99d54`。
- main_merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/47068279718)，head `1f33c68b49cf644edf6a5167320b2d4187a1ce10`。
- main_merge / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/47068279566)，head `1f33c68b49cf644edf6a5167320b2d4187a1ce10`。
- zh_pr / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/47068107354)，head `6f8d2f9d0a1e5111abb54c91558bf99320d35b39`。
- zh_pr / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/47068107216)，head `6f8d2f9d0a1e5111abb54c91558bf99320d35b39`。
- zh_merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/47068303509)，head `8e48977c7601ab9ff94983dcb2a7543aaeb9a598`。

线上 catalog 已核对 6108 条记录及全部 96 个新增规范名。两个已合并 GitHub 工作分支已清理；本地分支、工作树与缓存保留。

详见[采编审阅](../../skill-repos.part127.audit.md)、[覆盖对账](coverage.json)、[固定对象](fixed-object-verification.json)和[交叉复核](quality-review.json)。

以上检查证明目录分发与元数据证据的一致性，不证明候选的运行效果。各条目的许可、外部服务、输入隐私、依赖与验证限制均保留。
