# 随包资源与调用边界

固定资源恢复快照：`alirezarezvani/claude-skills@56d41613d1ca1e2b0614a19c3816ec97a6159ec2`，真实 tree `43c15e693f213a0115dc667b966723dc9a812d9b`。这不认证原采编版本。根许可证 MIT（本目录 [UPSTREAM-LICENSE.txt](UPSTREAM-LICENSE.txt)）；固定树未见这些目录的覆盖许可证。

所有脚本路径相对本技能目录；从目标项目调用时用技能脚本的绝对路径。输入输出路径相对调用者工作目录，建议显式使用绝对路径。Python 3.10+，标准库。先查看 `--help`，不要把不带输入的演示当作实际业务分析。

|资源|SHA-256|固定来源|
|---|---|---|
|profiles/enterprise-scale.json|`c3e0d1c552db34b3bad3f7c3dc59fd71935348403d9b5a828b2932d4f5fb74fb`|[源文件](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/engineering-team/skills/senior-fullstack/profiles/enterprise-scale.json)|
|profiles/internal-tool.json|`b42c82e3600e54085c3483087f8c06f1293dc7f717c01d37252526f59237d6d6`|[源文件](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/engineering-team/skills/senior-fullstack/profiles/internal-tool.json)|
|profiles/marketing-site.json|`d62fc0504be74a5236ec09a9e30bef3b1fe3f8a0aca1ee0021d7f0340c65858b`|[源文件](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/engineering-team/skills/senior-fullstack/profiles/marketing-site.json)|
|profiles/saas-startup.json|`8e737e187af3bb00b04d2c09c4453962281d05070c3ebb85e751532a382406be`|[源文件](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/engineering-team/skills/senior-fullstack/profiles/saas-startup.json)|
|scripts/code_quality_analyzer.py|`639f06b86f78192c3a03923762332ea868766d0309291ae73211faddd301be1d`|[源文件](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/engineering-team/skills/senior-fullstack/scripts/code_quality_analyzer.py)|
|scripts/fullstack_decision_engine.py|`674817fcfb9746c10e8832c35b9e25e4dad515da4068b04867faffb1010da712`|[源文件](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/engineering-team/skills/senior-fullstack/scripts/fullstack_decision_engine.py)|
|scripts/project_scaffolder.py|`fd58c86d4d10898840017651110c146a215f82442c48d25508bb7dc29bbeca22`|[源文件](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/engineering-team/skills/senior-fullstack/scripts/project_scaffolder.py)|
|UPSTREAM-LICENSE.txt|`a20126646f93d32a8989c3cf4772d59194f405034f7babe7daebeac22b8ab151`|[源文件](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/LICENSE)|

脚本只对提供的数据作规则计算或静态检查，不构成认证、法律判断或真实系统已恢复的证明。运行权限、资料许可和业务结论由实际使用者复核。

## 本地修改（2026-12-04）

恢复3脚本及4profiles；真实修复四模板str路径拼接异常、拒绝越界目录名及既有目录；修正cd后技能路径；只证明生成文件未证明四栈安装启动。

- `project_scaffolder.py`：固定上游 SHA-256 `fd58c86d4d10898840017651110c146a215f82442c48d25508bb7dc29bbeca22`；本地修复 SHA-256 `f3ce8d348e15b6043e953ce4e08ecefd69b5985d83539bb99a3b0a230c0f12f0`。

## 交叉复核补证（2026-12-04）

交叉复核修复：按template与完整相对路径生成依赖/入口/配置，拒绝引号等不安全项目名；修正Vite入口和样式、Django依赖/内置用户/配置、Python Dockerfile、MERN依赖及MongoDB服务示例。初次文件数验收不足已在TDD承认。真实Next/Vite/MERN编译、Django check/migrate和匿名负例、FastAPI ASGI、MERN有界HTTP补证通过。生产鉴权/数据库集成/容器与浏览器未验收。

当前 `project_scaffolder.py` SHA-256：`f3ce8d348e15b6043e953ce4e08ecefd69b5985d83539bb99a3b0a230c0f12f0`。
