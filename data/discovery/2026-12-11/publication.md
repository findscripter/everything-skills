# 2026-12-11 发布回执

新增 **55 个独立仓库身份**，外部目录 **6344 → 6399 条**。

- 95 个选定候选全部处置：55 准入、27 暂缓、13 排除；1139 个未审储备不计新增。
- 256 处固定引用完成公开身份、真实 tree、路径、Git blob、SHA-256、大小和不可变 URL 复核；126 份基线目录 Git 对象保持不变。
- 中英文数据一致，构建、来源/资源/分发、示例、站点、暂存字节与提交后只读生成检查通过。
- Windows 两版各 285 项：282 通过、3 项平台相关跳过；两个 PR 的 Linux CI 各 285/285 通过，零跳过。
- 仅扩充外部目录元数据；正式技能正文、排名及视频资产保持不变。未安装或执行候选，也未调用付费服务。

| 分支 | 已合并 PR | 数据提交 | 合并提交 |
|---|---|---|---|
| main | [#196](https://github.com/findscripter/everything-skills/pull/196) | `e48dc93a0f6afffd83d4232d237aee443169bdd1` | `3f09608282911f1641fc24f1fafd333e66030eeb` |
| zh | [#197](https://github.com/findscripter/everything-skills/pull/197) | `928daa33dbd4e301ae50149caf6d12703a1f55eb` | `08013718ca0fbfed0fc3c6a25eb84d6670a42392` |

必要 CI（绑定数据 head 或对应合并 head）：
- main_pr / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/48688949777)，head `e48dc93a0f6afffd83d4232d237aee443169bdd1`。
- main_pr / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/48688949833)，head `e48dc93a0f6afffd83d4232d237aee443169bdd1`。
- main_merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/48689347447)，head `3f09608282911f1641fc24f1fafd333e66030eeb`。
- main_merge / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/48689347713)，head `3f09608282911f1641fc24f1fafd333e66030eeb`。
- zh_pr / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/48688958870)，head `928daa33dbd4e301ae50149caf6d12703a1f55eb`。
- zh_pr / publish-site：[成功](https://github.com/findscripter/everything-skills/actions/runs/48688958797)，head `928daa33dbd4e301ae50149caf6d12703a1f55eb`。
- zh_merge / generated-index：[成功](https://github.com/findscripter/everything-skills/actions/runs/48689370648)，head `08013718ca0fbfed0fc3c6a25eb84d6670a42392`。

线上 catalog 已核对 6399 条记录及全部 55 个新增规范名。两个已合并 GitHub 工作分支已清理；本地分支、工作树与缓存保留。

详见[采编审阅](../../skill-repos.part131.audit.md)、[覆盖对账](coverage.json)、[固定对象](fixed-object-verification.json)和[交叉复核](quality-review.json)。

以上检查证明目录分发与元数据证据的一致性，不证明候选的运行效果。各条目的许可、外部服务、输入隐私、依赖与验证限制均保留。

检索来源为12月8日保留的真实查询；内容实审于12月9日至11日完成，12月11日重新核对公开身份与固定对象后发布。此前仅抓取即标为准入的草稿已在发布前撤回。本批仅计入12月11日，不回填12月7日至10日每日目标。
