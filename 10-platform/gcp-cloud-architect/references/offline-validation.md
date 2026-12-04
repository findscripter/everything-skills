# GCP 配置验证与账号验收交接

样例只验证一个 Cloud Run v2 配置的字段与类型。项目、区域、服务名、服务账号和容器镜像均由调用者提供；没有 IAM 授权、服务启用或实际容器执行。内部 ingress、删除保护和单实例上限不能证明真实网络、安全或费用已验收。

## 无账号 schema 验证

1. 准备已核验的 Terraform 1.17.3 和 Google provider 8.12.0；这是该示例的固定验证组合，不是对所有项目的版本要求。
2. 将 `examples/offline-cloud-run/main.tf` 和 `provider-lock.hcl` 复制到新的工作目录，把后者改名为 `.terraform.lock.hcl`。网站资源保留非隐藏文件名，供按需读取。
3. 确认目录只含这份已审阅配置，然后执行依赖准备与验证：

   ```bash
   terraform fmt -check
   terraform init -backend=false -input=false -lockfile=readonly
   terraform validate -json
   ```

   `init` 可能下载 provider，需要网络；配置不使用远程模块或后端。依赖准备后，validate 检查本地配置与已安装 provider schema，不调用 plan/apply。运行时使用不含云账号凭证的独立用户配置目录。
4. JSON 必须可解析、`valid:true` 且 `error_count:0`；非零退出或非 JSON 输出都是失败。在独立副本中加入不存在的资源参数，再次 validate，要求非零退出、`valid:false` 和实际字段诊断。
5. 保存工具版本、锁文件与输入哈希、两次真实输出。成功只表示配置在所选 schema 下有效；不能据此宣称 IAM、配额、远端对象或部署可用。

## 后续账号验收所需输入

需要真实项目 ID、区域、现有资源、服务账号权限、镜像与数据来源、网络边界、provider/后端配置及允许操作。先按 SKILL.md 读取资源/IAM，再由授权操作者生成并审查真实 plan。启用 API、创建资源、修改 IAM、开放入口和费用承诺分别绑定批准范围。部署后验证允许/拒绝调用、容器健康、日志、配额、恢复和账单；未执行项保留为待验收。

参考：[Terraform validate](https://developer.hashicorp.com/terraform/cli/commands/validate)、[所核对的 Google provider 文档快照](https://github.com/hashicorp/terraform-provider-google/blob/5d2ae61997230ec12262ca575657308dbcbfa70b/website/docs/r/cloud_run_v2_service.html.markdown)。
