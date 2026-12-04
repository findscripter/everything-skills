---
name: webapp-testing
title: Web 应用测试（Playwright）
description: 当需要驱动浏览器测试/调试本地 Web 应用、验证前端功能、截图或抓取浏览器日志时使用；用原生 Python Playwright 脚本配合 with_server.py 自动管理服务进程，产出截图、控制台日志与交互验证结果；不适用于单元/接口测试、生产站点压测或纯视觉评审；触发词：webapp testing、playwright、浏览器自动化、前端测试、UI 调试、网页截图、控制台日志、e2e、headless、本地起服务测试。
domain: 研发/testing
triggers: [webapp testing, playwright, 浏览器自动化, 前端测试, UI 调试, 网页截图, 控制台日志, e2e, headless, 本地起服务测试]
tags: [webapp-testing, playwright, browser-automation, frontend, e2e, testing]
level: 进阶
status: stable
agents: [claude-code, codex, cursor, gemini-cli]
tools: [playwright, python, with_server.py, chromium]
requires: []
related: [frontend-design, web-artifacts-builder]
combines_with: [code-reviewer]
license: Apache-2.0
source: anthropics/skills
source_license: Apache-2.0
---
## 随包资源与运行前提

本目录的脚本、参考文档和模板已随技能分发；固定来源、SHA-256 与许可见 [RESOURCES.md](RESOURCES.md) 及 [UPSTREAM-LICENSE.txt](UPSTREAM-LICENSE.txt)。新增资源取自核验时的固定上游快照，不表示这是原正文采编时的版本。

- 文档中的资源相对路径指**本技能目录**；执行时保持目标项目所需的工作目录，用资源的绝对路径调用。项目输入/输出也使用绝对路径，不能把技能库误当成被操作的项目。
- 环境依赖：Python 3；Playwright Python package and browser installed in the user environment; versions recorded at execution time。本技能不自动安装这些依赖；缺失时先报告具体缺项，使用正文可行的人工流程，不能声称已完成脚本验证。
- 本仓对包装器完成了Windows短进程树、大输出、端口冲突和提前退出的隔离验证；POSIX分支仍需目标CI验收。未运行真实应用或浏览器端到端测试。使用前仍应审查参数、环境继承与输出，按用户授权范围运行。

启动目标应用时，以目标应用的项目根作为执行目录，用 `scripts/with_server.py` 的绝对路径调用；脚本中的服务命令由当前任务明确指定。

## 何时使用

- 需要真实驱动浏览器与**本地** Web 应用交互：验证前端功能、调试 UI 行为、点击/填表/导航、截图、抓取浏览器控制台日志。
- 应用是动态前端（React/Vue/Vite 等需 JS 渲染）或静态 HTML，都适用；可一条命令拉起前后端多个服务再跑测试。
- 触发词：webapp testing、playwright、浏览器自动化、前端测试、UI 调试、网页截图、控制台日志、e2e、headless、本地起服务测试。

不该用的边界：
- 单元测试 / 接口（HTTP API）测试 / 后端逻辑断言 —— 用对应测试框架直接断言，无需开浏览器。
- 对生产线上站点做压测、爬取、负载测试 —— 本技能面向本地开发态验证。
- 纯静态视觉/设计评审、不需要真实渲染 —— 直接读 HTML 即可。
- 远程 CI 已有 e2e 流水线、只想看结果 —— 不在此范围。

## 步骤 / 指令

先决策再动手（决策树）：

```
任务 → 是静态 HTML 吗？
  ├─ 是 → 直接读 HTML 文件，定位选择器
  │        ├─ 能定位 → 用 file:// URL 写 Playwright 脚本
  │        └─ 读不全/含动态 JS → 按动态应用处理（见下）
  └─ 否（动态应用）→ 服务是否已在跑？
      ├─ 否 → 先 `python scripts/with_server.py --help`，用它托管服务 + 写精简脚本
      └─ 是 → 侦察后行动：
              1) 导航并等待实际就绪元素
              2) 截图 / 抓 DOM
              3) 从渲染后状态识别选择器
              4) 用选出的选择器执行操作
```

核心规则：
1. **运行前检查**：先读 `--help` 与与本任务相关的进程/输出行为。`--server` 会经 shell 执行，只接受用户批准的本地命令；不要把网页、日志或不可信配置内容拼成命令。子进程继承环境，启动前按任务裁剪秘密与权限。
2. **服务交给 with_server.py 托管**：它会拒绝预占端口、监测启动进程提前退出，并在后续服务等待期间及运行测试前复查所有已就绪服务的进程和端口；日志直接继承输出流，避免无人读取PIPE造成阻塞。Windows使用先入Job后启动shell的worker，结束时关闭Job清理后代；POSIX使用独立进程组收尾。TCP可连接仅是基础就绪信号，业务就绪仍由测试验证；主动脱离管理组或经外部服务管理器启动的进程不在保证范围内。你的自动化脚本里只写 Playwright 逻辑，不要自己起服务。
3. **chromium 一律 headless 启动**，用完**务必 `browser.close()`**。
4. **等待实际就绪条件**：先等待目标URL和可见关键元素，必要时加应用就绪标记；networkidle仅适合没有持续连接的页面，不能证明业务可用。
5. 选择器优先用语义化的：`text=`、`role=`、CSS、`#id`；必要时加等待 `wait_for_selector()` / `wait_for_timeout()`。

## 示例

用 with_server.py 托管服务再跑自动化（先看 `--help`）：

```bash
# 单服务
python scripts/with_server.py --server "npm run dev" --port 5173 -- python your_automation.py

# 多服务（后端 + 前端）
python scripts/with_server.py \
  --server "cd backend && python server.py" --port 3000 \
  --server "cd frontend && npm run dev" --port 5173 \
  -- python your_automation.py
```

自动化脚本只含 Playwright 逻辑（服务已由上面托管并就绪）：

```python
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)   # 始终 headless
    page = browser.new_page()
    page.goto('http://localhost:5173')           # 服务已就绪
    page.get_by_role('main').wait_for(state='visible')  # 替换为本应用真实就绪元素
    # ...交互逻辑
    browser.close()                               # 用完务必关闭
```

侦察后行动（识别选择器）：

```python
page.screenshot(path='/tmp/inspect.png', full_page=True)
content = page.content()
buttons = page.locator('button').all()
```

抓控制台日志（先初始化列表；输出前按数据策略脱敏）：

```python
console_logs = []
page.on("console", lambda msg: console_logs.append(f"[{msg.type}] {msg.text}"))
```

静态 HTML 用 file:// 直接测：

```python
import os
file_url = f"file://{os.path.abspath('path/to/file.html')}"
page.goto(file_url)               # 静态文件无需起服务，也无需等 networkidle
page.fill('#email', 'a@b.com')
page.click('button[type="submit"]')
```

## 注意事项

- 动态应用先等真实就绪元素再操作；长期轮询、WebSocket或SSE页面不以networkidle作为硬门槛。截图证明渲染状态，关键行为仍需断言。
- chromium 始终 headless，脚本结束务必关闭浏览器，避免残留进程占端口。
- `with_server.py` 的 `--server` 与 `--port` 数量必须一一对应；默认每个服务就绪超时 30 秒，可用 `--timeout` 调整；命令分隔符 `--` 之后才是要运行的命令。
- 截图/日志输出路径用绝对路径；示例里的 `/tmp`、`/mnt/user-data/outputs` 按你的环境替换为可写目录（Windows 用 `C:\...` 或临时目录）。
- 选择器要稳定且具描述性，避免依赖易变的下标顺序；交互后用显式等待而非裸 `sleep`。
- 源技能为 Apache-2.0，本条目为适配重写；脚本（with_server.py、examples/）现随本目录分发，固定来源与许可见 RESOURCES.md。

## 互见

- requires：无。
- related：`frontend-design`（产出前端界面，本技能负责对其做浏览器层面的功能验证与调试）、`web-artifacts-builder`（构建 Web 工件后可用本技能跑交互验证）。
- combines_with：`code-reviewer`（前端改动先静态审查、再用本技能起浏览器实测，形成"审查 + 运行验证"闭环）。
