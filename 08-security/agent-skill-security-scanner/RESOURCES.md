# 随包资源与调用边界

固定资源恢复快照：`alirezarezvani/claude-skills@56d41613d1ca1e2b0614a19c3816ec97a6159ec2`，真实 tree `43c15e693f213a0115dc667b966723dc9a812d9b`。这不认证原采编版本。根许可证 MIT（本目录 [UPSTREAM-LICENSE.txt](UPSTREAM-LICENSE.txt)）；固定树未见这些目录的覆盖许可证。

所有脚本路径相对本技能目录；从目标项目调用时用技能脚本的绝对路径。输入输出路径相对调用者工作目录，建议显式使用绝对路径。Python 3.10+，标准库。先查看 `--help`，不要把不带输入的演示当作实际业务分析。

|资源|SHA-256|固定来源|
|---|---|---|
|scripts/skill_security_auditor.py|`9b44aaaddac7b67ad2ea725f88ea3a44801467b68669f6477a1b058fad113d15`|[源文件](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/engineering/skills/skill-security-auditor/scripts/skill_security_auditor.py)|
|UPSTREAM-LICENSE.txt|`a20126646f93d32a8989c3cf4772d59194f405034f7babe7daebeac22b8ab151`|[源文件](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/LICENSE)|

脚本只对提供的数据作规则计算或静态检查，不构成认证、法律判断或真实系统已恢复的证明。运行权限、资料许可和业务结论由实际使用者复核。

## 本地修改（2026-12-04）

恢复扫描器；普通/危险fixture实际扫描。真实NTFS junction证明目录外内容进入报告，修复所有内容读取边界和路径前缀误判；PASS不再等同可安装或已证明安全。

- `skill_security_auditor.py`：固定上游 SHA-256 `9b44aaaddac7b67ad2ea725f88ea3a44801467b68669f6477a1b058fad113d15`；本地修复 SHA-256 `22e95d80deb9596af044fc8b731e9daab72e6ec44a8f75561ffa098b8bccde8f`。
