---
name: pipecat-voice-assistant
title: Pipecat 低延迟语音助手
description: 当需要用 Pipecat 搭建实时对话式语音 Agent、把多家服务商（OpenAI STT/TTS、Google Gemini LLM）串成一条低延迟语音流水线时使用；做基于 Mic→VAD→STT→LLM→TTS→Speaker 的本地语音助手并产出可运行 Python 脚本与配置；不适用于端到端 speech-to-speech 一体模型、电话/WebRTC 远程接入或非 Pipecat 框架。触发词：Pipecat、语音助手、低延迟语音流水线
domain: 智能/agents
triggers: [Pipecat, 语音助手, 低延迟语音, voice agent, STT TTS LLM 流水线, 实时对话语音, Gemini 语音, 本地麦克风助手]
tags: [pipecat, voice, 语音助手, gemini, openai, python, 智能体]
level: 进阶
status: stable
agents: [claude-code, codex, cursor, gemini-cli]
tools: [pipecat, python, pip]
requires: []
related: [azure-realtime-voice-ai, agentphone-voice-sms-agents, local-llm-inference, claude-api]
combines_with: [twilio-communications, cost-aware-llm-pipeline, langgraph-agent-framework]
license: MIT
source: sickn33/agentic-awesome-skills
source_license: MIT
source_license_scope: "Fixed comparison scope: Sickn33: original code MIT; original writing CC-BY-4.0; specific third-party notices take precedence. Original adaptation revision unrecorded; this scope note is not an SPDX expression."
---
## 何时使用

搭建本地麦克风→VAD→OpenAI STT→Google LLM→OpenAI TTS→扬声器的分级语音助手时使用。不用于电话/WebRTC或端到端语音模型。本条不会替用户建立付费账户、调用凭据或获取硬件权限。

## 随包资源与版本

`scripts/friday_agent.py` 已随包，改用Pipecat官方通用上下文聚合器；不再要求未验证的GoogleSafeContext/GoogleSafeMessage兼容垫片。实现依据官方固定提交 `4563eb5054da49e6b51a60fcc3e70d490216551b` 的local/Google示例；BSD-2-Clause许可证与修改说明见[RESOURCES.md](RESOURCES.md)及[UPSTREAM-LICENSE.txt](UPSTREAM-LICENSE.txt)。这是新资源参考，不代表旧正文原始采编版本。

## 准备与执行

1. 使用专用虚拟环境和Python≥3.11。当前实现依赖固定版本的PipelineWorker/WorkerRunner/LLMContextAggregatorPair API；不能拿任意旧版pipecat来运行。需要安装时先审阅固定项目的依赖/构建配置，再在专用环境按所需扩展安装，例如：

```bash
python -m pip install 'pipecat-ai[openai,google,silero,local] @ git+https://github.com/pipecat-ai/pipecat.git@4563eb5054da49e6b51a60fcc3e70d490216551b'
```

本地音频还依赖PyAudio/系统PortAudio及设备驱动；安装命令不是成功证明，平台构建失败时报告具体缺项，不自动改系统音频配置。

2. 使用技能目录内脚本的绝对路径运行依赖检查（不读.env、不读API key、不实例化服务、不打开麦克风）：

```bash
python scripts/friday_agent.py --check
```

输出JSON列每个缺少的module/symbol；缺依赖退出2。即使imports_available=true，也只表示导入成功，`live_audio_and_provider_acceptance`仍是not_tested。

3. 用户授权真实语音会话和费用后，按服务商当前可用模型选择STT/TTS/LLM型号；用秘密管理或进程环境提供 `OPENAI_API_KEY`、`GOOGLE_API_KEY`，不要打印值或写入版本库。脚本不隐式加载任何.env。

```bash
python scripts/friday_agent.py --run-live   --stt-model <authorized-stt-model>   --tts-model <authorized-tts-model>   --llm-model <authorized-gemini-model> --voice nova
```

模型占位符必须替换为账号实际可用值。默认使用系统音频设备，只有用户提供经核验的索引时加 `--output-device N`；没有随包的test_audio_output.py，不猜固定设备编号。

4. 实际验收按顺序进行：操作系统确认麦克风/扬声器可用 → 短句被准确转录 → LLM回答 → TTS以24kHz正常播放 → 第二轮上下文正确 → 打断/退出正常。记录依赖版本、设备、延迟分段、实际模型ID和错误，日志脱敏。只有完成这些才可报告本机语音链可用；导入/语法/配置检查不替代此验收。

## 参数与边界

- VAD采用Silero；输入音频16kHz、输出24kHz，与TTS输出一致。设备不支持时在真实环境修正并复验。
- 采用官方LLMContext及用户/助手聚合器管理上下文，Google格式转换由服务适配层承担。
- 提示尽量短且可朗读；不要求角色化、称谓或无意义开场白。不会在启动后自动发送问候产生额外模型调用。
- `--run-live`是明确的执行开关，不能代替任务授权、费用预算或服务条款。未提供全部模型参数、缺依赖或缺凭据时先失败；不安装、不重试账户、不绕过额度。
- 本次资源修复验证了无凭据下的CLI与缺依赖分支；真实设备、Pipecat完整安装和提供商往返仍需在用户授权环境验收。

## 互见

`cost-aware-llm-pipeline`用于费用与时延控制；`agent-tool-builder`用于以后增加受限工具。远程音频接入另选对应transport技能。

---
原条目采编自sickn33/agentic-awesome-skills；本次实现参考Pipecat官方固定示例，资源许可分开记录。
