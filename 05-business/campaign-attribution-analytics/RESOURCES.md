# 随包资源与调用边界

固定资源恢复快照：`alirezarezvani/claude-skills@56d41613d1ca1e2b0614a19c3816ec97a6159ec2`，真实 tree `43c15e693f213a0115dc667b966723dc9a812d9b`。这不认证原采编版本。根许可证 MIT（本目录 [UPSTREAM-LICENSE.txt](UPSTREAM-LICENSE.txt)）；固定树未见这些目录的覆盖许可证。

所有脚本路径相对本技能目录；从目标项目调用时用技能脚本的绝对路径。输入输出路径相对调用者工作目录，建议显式使用绝对路径。Python 3.10+，标准库。先查看 `--help`，不要把不带输入的演示当作实际业务分析。

|资源|SHA-256|固定来源|
|---|---|---|
|scripts/attribution_analyzer.py|`cc01b84dcd0d2d0659dbb4603ea8499a129d43c38ea5bcf727d12399af74f3e5`|[源文件](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/marketing-skill/skills/campaign-analytics/scripts/attribution_analyzer.py)|
|scripts/campaign_roi_calculator.py|`503809b68fc7754cc903e633dbcc8da87d147e8b61160f1b399c445cb94f5782`|[源文件](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/marketing-skill/skills/campaign-analytics/scripts/campaign_roi_calculator.py)|
|scripts/funnel_analyzer.py|`c9d31b4142512aa31e5965ebe7d6222893e78b19f653fbcc3f404e4122fe0463`|[源文件](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/marketing-skill/skills/campaign-analytics/scripts/funnel_analyzer.py)|
|UPSTREAM-LICENSE.txt|`a20126646f93d32a8989c3cf4772d59194f405034f7babe7daebeac22b8ab151`|[源文件](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/LICENSE)|

脚本只对提供的数据作规则计算或静态检查，不构成认证、法律判断或真实系统已恢复的证明。运行权限、资料许可和业务结论由实际使用者复核。
