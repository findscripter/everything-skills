# 随包资源来源

资源取自 `anthropics/skills` 的固定提交 `da20c92503b2e8ff1cf28ca81a0df4673debdbf7`。这是 2026-10-23 补齐资源时核对的版本，不能据此推定原正文的采编提交。

- 原技能：[固定源文件](https://github.com/anthropics/skills/blob/da20c92503b2e8ff1cf28ca81a0df4673debdbf7/skills/webapp-testing/SKILL.md)
- 资源许可证：`Apache-2.0`；全文见 [UPSTREAM-LICENSE.txt](UPSTREAM-LICENSE.txt)。
- 首次打包的原始资源字节未改；2026-12-04的本仓修改见下方记录。
- 完整路径、SHA-256 和每文件固定源链接见仓库 `data/skill-resources.json`。

## 文件

- [examples/console_logging.py](https://github.com/anthropics/skills/blob/da20c92503b2e8ff1cf28ca81a0df4673debdbf7/skills/webapp-testing/examples/console_logging.py)
- [examples/element_discovery.py](https://github.com/anthropics/skills/blob/da20c92503b2e8ff1cf28ca81a0df4673debdbf7/skills/webapp-testing/examples/element_discovery.py)
- [examples/static_html_automation.py](https://github.com/anthropics/skills/blob/da20c92503b2e8ff1cf28ca81a0df4673debdbf7/skills/webapp-testing/examples/static_html_automation.py)
- [scripts/with_server.py](https://github.com/anthropics/skills/blob/da20c92503b2e8ff1cf28ca81a0df4673debdbf7/skills/webapp-testing/scripts/with_server.py)
- [UPSTREAM-LICENSE.txt](https://github.com/anthropics/skills/blob/da20c92503b2e8ff1cf28ca81a0df4673debdbf7/skills/webapp-testing/LICENSE.txt)

## 环境依赖

- Python 3
- Playwright Python package and browser installed in the user environment; versions recorded at execution time

## 说明

- Resources copied byte-for-byte from tracked Git blobs; not executed during packaging.
- This snapshot restores missing resources and does not establish the revision used for the original SKILL.md adaptation.

## 当前本地修改与验证

本仓2026-12-04修改 with_server.py：拒绝预占端口/提前退出，日志继承父输出流；Windows使用启动握手与kill-on-close Job Object管理子树，POSIX使用独立进程组及TERM/KILL收尾。保留上列Apache-2.0来源与许可证，修改由本仓Git提交追踪。

Windows实际运行了有界的父/子服务、大输出、端口冲突与提前退出fixture，结束时核对记录PID和端口均释放。POSIX实现尚需Linux CI验证；没有运行真实浏览器或应用。证据见 tests/prose-resources-c.tdd.md。

实现依据：[Windows Job Objects](https://learn.microsoft.com/en-us/windows/win32/procthread/job-objects)、[AssignProcessToJobObject](https://learn.microsoft.com/en-us/windows/win32/api/jobapi2/nf-jobapi2-assignprocesstojobobject)、[Python subprocess](https://docs.python.org/3/library/subprocess.html)。

交叉复核补充：多服务启动期间持续复查已就绪服务，测试启动前再次检查；已通过“首服务提前退出、后服务延迟就绪”的真实有界负例，避免陈旧就绪状态放行测试。
