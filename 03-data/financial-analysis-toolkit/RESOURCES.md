# 随包资源与调用边界

固定资源恢复快照：`alirezarezvani/claude-skills@56d41613d1ca1e2b0614a19c3816ec97a6159ec2`，真实 tree `43c15e693f213a0115dc667b966723dc9a812d9b`。这不认证原采编版本。根许可证 MIT（本目录 [UPSTREAM-LICENSE.txt](UPSTREAM-LICENSE.txt)）；固定树未见这些目录的覆盖许可证。

所有脚本路径相对本技能目录；从目标项目调用时用技能脚本的绝对路径。输入输出路径相对调用者工作目录，建议显式使用绝对路径。Python 3.10+，标准库。先查看 `--help`，不要把不带输入的演示当作实际业务分析。

|资源|SHA-256|固定来源|
|---|---|---|
|assets/dcf_analysis_template.md|`07593113bc953a5c3d6010daeb2a0cfa9e427d02ca5a0f1b453a5ce25bd47500`|[源文件](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/finance/skills/financial-analyst/assets/dcf_analysis_template.md)|
|assets/forecast_report_template.md|`8683aef2844e510075cd1c0fc08d85c8656480d7fd494b3b4dd9e396e3b4a227`|[源文件](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/finance/skills/financial-analyst/assets/forecast_report_template.md)|
|assets/sample_financial_data.json|`1e7f486e62e9de2b585a10a6b0ace771cfed26bd02575e305234c3e3a54a902c`|[源文件](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/finance/skills/financial-analyst/assets/sample_financial_data.json)|
|assets/variance_report_template.md|`428aa3e407b8f15b08b460e0523d97d90a9bb82cb151600aea3f14b3d8847c33`|[源文件](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/finance/skills/financial-analyst/assets/variance_report_template.md)|
|scripts/budget_variance_analyzer.py|`4f8b9f566b36685bdbcb28889886397eb7d4c7a94324df49f0a5027d688c47ee`|[源文件](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/finance/skills/financial-analyst/scripts/budget_variance_analyzer.py)|
|scripts/dcf_valuation.py|`54b471ccff7a38d750009905fc507b74592b2af97875a31da8a6f63c4db24958`|[源文件](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/finance/skills/financial-analyst/scripts/dcf_valuation.py)|
|scripts/forecast_builder.py|`ed3cfecdf2f70cc288b0d6452626baee0bb3cada02f77720221ec3d0fcbc102d`|[源文件](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/finance/skills/financial-analyst/scripts/forecast_builder.py)|
|scripts/ratio_calculator.py|`c217dbfae287e74aee376fb4efe785fb34df954e0899cbe8b927ddac854120da`|[源文件](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/finance/skills/financial-analyst/scripts/ratio_calculator.py)|
|UPSTREAM-LICENSE.txt|`a20126646f93d32a8989c3cf4772d59194f405034f7babe7daebeac22b8ab151`|[源文件](https://github.com/alirezarezvani/claude-skills/blob/56d41613d1ca1e2b0614a19c3816ec97a6159ec2/LICENSE)|

脚本只对提供的数据作规则计算或静态检查，不构成认证、法律判断或真实系统已恢复的证明。运行权限、资料许可和业务结论由实际使用者复核。
