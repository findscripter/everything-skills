# 随包资源与调用边界

固定资源恢复快照：`alirezarezvani/claude-skills@56d41613d1ca1e2b0614a19c3816ec97a6159ec2`，真实 tree `43c15e693f213a0115dc667b966723dc9a812d9b`。这不认证原采编版本。根许可证 MIT（本目录 [UPSTREAM-LICENSE.txt](UPSTREAM-LICENSE.txt)）；固定树未见这些目录的覆盖许可证。

所有脚本路径相对本技能目录；从目标项目调用时用技能脚本的绝对路径。输入输出路径相对调用者工作目录，建议显式使用绝对路径。Python 3.10+，标准库。先查看 `--help`，不要把不带输入的演示当作实际业务分析。

|资源|SHA-256|固定来源|
|---|---|---|
|scripts/crd_validator.py|`e9151a593c13602108d79ca629099e0865849a49c9c5f5cbad09bfd65466d8b9`|[源文件](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/engineering/skills/kubernetes-operator/scripts/crd_validator.py)|
|scripts/operator_capability_audit.py|`7ce49cb8d0347f5a8c121c9370361007019a71787141316900136a145b092221`|[源文件](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/engineering/skills/kubernetes-operator/scripts/operator_capability_audit.py)|
|scripts/reconcile_lint.py|`8f599a530d471080d160d82f48e828e27936319728e255192d19b075af761b3e`|[源文件](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/engineering/skills/kubernetes-operator/scripts/reconcile_lint.py)|
|UPSTREAM-LICENSE.txt|`a20126646f93d32a8989c3cf4772d59194f405034f7babe7daebeac22b8ab151`|[源文件](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/LICENSE)|

脚本只对提供的数据作规则计算或静态检查，不构成认证、法律判断或真实系统已恢复的证明。运行权限、资料许可和业务结论由实际使用者复核。

## 本地修改（2026-12-04）

恢复3检查器；修复JSON模式吞FAIL退出码及空CRD通过；正文移除||true吞错、修正技能路径及不存在的strict，限定静态启发式，未安装CRD或运行集群。

- `crd_validator.py`：固定上游 SHA-256 `e9151a593c13602108d79ca629099e0865849a49c9c5f5cbad09bfd65466d8b9`；本地修复 SHA-256 `b70d3e64f7c2a15ecf34313d35a1b6ab2d5f149446d00994d9db53d92d5143c2`。
- `reconcile_lint.py`：固定上游 SHA-256 `8f599a530d471080d160d82f48e828e27936319728e255192d19b075af761b3e`；本地修复 SHA-256 `e90c3c1d5317bbacb4d82b22b46cc2ec1fc7f7fcf1fc4c97383d92e1ef61523f`。
