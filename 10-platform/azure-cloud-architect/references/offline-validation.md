# Azure 离线验证与账号验收交接

范围是模板编译，不是 Azure 账号、网络或应用验收。示例独立编写，包含一个关闭公共网络和共享密钥访问的 StorageV2 资源；没有私有终结点、授权分配或应用，不能直接当作生产方案。

## 无账号编译

1. 从 Microsoft 官方来源准备并核验 Bicep CLI，记录版本、下载来源和哈希。将 `examples/offline-storage/main.bicep` 复制到新的工作目录。
2. 在该目录运行：

   ```bash
   bicep --version
   bicep build main.bicep --no-restore --stdout > compiled-template.json
   ```

3. 要求非零退出时停止；成功时读取真实 ARM JSON，确认资源类型、API 版本及 `publicNetworkAccess`、`allowBlobPublicAccess`、`allowSharedKeyAccess`、`networkAcls.defaultAction` 等实际值。
4. 在独立文件中把整型参数默认值写成字符串，确认编译器报类型错误且非零退出。不要通过删除失败检查获得通过结果。
5. 报告输入文件哈希、工具版本、命令、退出码、诊断和输出哈希。依赖下载是准备步骤；`--no-restore` 不会证明整个操作系统已实施网络隔离。

## 后续账号验收所需输入

取得订阅与租户、已有资源组、区域、实际工作负载、参数文件、身份/网络设计、费用边界和批准的操作范围。由获授权的操作者执行 SKILL.md 中的资源读取、validate 与 what-if，并保存对应提交、目标范围、退出码和诊断。若需要部署，应先审查具体变更，再分别验证资源读回、允许访问、拒绝访问、日志、恢复和成本；编译结果不能替代这些证据。

参考：[Bicep 命令](https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/bicep-cli)、[Storage 2023-05-01 schema](https://learn.microsoft.com/en-us/azure/templates/microsoft.storage/2023-05-01/storageaccounts)。
