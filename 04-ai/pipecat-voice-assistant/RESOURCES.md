# 随包资源与验证范围

基于官方固定示例适配通用context/worker API；检查模式与live开关分离，不加载.env或猜设备。

固定资源参考与原正文采编版本分开；origin保持未知。本说明仅针对本技能目录。

## 来源与许可

本次资源实现位于本仓，发布清单须绑定实际发布的源文件commit；不伪造上游helper路径。
适配来源：[本地音频示例](https://github.com/pipecat-ai/pipecat/blob/4563eb5054da49e6b51a60fcc3e70d490216551b/examples/getting-started/06a-voice-agent-local.py)、[Google示例](https://github.com/pipecat-ai/pipecat/blob/4563eb5054da49e6b51a60fcc3e70d490216551b/examples/voice/voice-google.py)，Copyright 2024–2026 Daily，BSD-2-Clause；许可证原文随包。

| 文件 | 当前SHA-256 | 许可 |
|---|---|---|
| `scripts/friday_agent.py` | `ee7082c9e680304bfb08ec9c6bd9e399e120811d1ab7029f1f8f26a125fe5815` | BSD-2-Clause |
| `UPSTREAM-LICENSE.txt` | `e31a733ecb79cbffafd5474e964e5eca15e0a0876a42b1d7253b51b198eb61aa` | BSD-2-Clause |

## 运行契约

Python >=3.11; pinned Pipecat revision with openai/google/silero/local extras; PortAudio/PyAudio; authorized provider access。这些依赖不随包安装。

仅实测CLI、缺依赖报告及无模型参数拒绝；Pipecat完整安装、真实设备和云模型往返尚未验收。

命令中的资源路径相对本技能目录；从用户项目运行时使用绝对资源路径。输入/输出用明确路径，保留原始输入，结果与真实业务验收分开。
