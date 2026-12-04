---
name: web-artifacts-builder
title: Web 制品构建器（React/Tailwind/shadcn 单文件产物）
description: 当需要为 claude.ai 构建含状态管理/路由/shadcn 组件的复杂多组件 HTML 制品（artifact）时使用；用脚手架初始化 React+TS+Vite 工程并打包为单文件 bundle.html 产物；不适用于简单的单文件 HTML/JSX 制品；触发词：web artifact、artifacts、复杂制品、shadcn、单文件HTML、bundle.html、React制品
domain: 研发/frontend
triggers: [web artifact, artifacts, 复杂制品, shadcn, 单文件HTML, bundle.html, React制品]
tags: [frontend, react, typescript, vite, tailwind, shadcn-ui, parcel, artifact, bundle]
level: 进阶
status: stable
agents: [claude-code, codex, cursor, gemini-cli]
tools: [Read, Write, Bash]
requires: []
related: [frontend-design, canvas-design, webapp-testing]
combines_with: [frontend-design, webapp-testing]
license: Apache-2.0
source: anthropics/skills
source_license: Apache-2.0
---

## 何时使用

构建带状态、路由和多个组件的 React/TypeScript HTML 制品，并产出可直接分享的单个 HTML。简单静态页面直接手写即可；本条不负责发布网站。

## 工具与资源边界

本条使用项目本地 Vite 工具链和 `vite-plugin-singlefile`，替代未随包的 init/bundle shell 脚本及 shadcn 组件压缩包；没有预置 40+ 组件。所需运行时、React、TypeScript、Vite 和插件版本必须按官方兼容性选择并写入项目锁文件。使用项目已有包管理器，不自动全局安装 pnpm，不在技能目录建项目。

先检查目标目录不存在或为空，记录 Node/包管理器版本及现有锁文件。缺少依赖时先按当前任务已获授权范围安装；不要把未安装、未打包的状态报告为完成。

## 原生工作流

1. 已有 React+Vite 项目直接使用。新项目用已核实兼容版本的 `create-vite` 初始化 `react-ts` 模板（命令形态 `npm exec --package=create-vite@<已核实版本> -- create-vite <项目名> --template react-ts`；先替换版本和项目名）。检查生成文件再安装锁定依赖。
2. 在项目中安装并锁定兼容的 `vite-plugin-singlefile`。按其[官方说明](https://github.com/richardtallent/vite-plugin-singlefile)配置；现有 Vite 插件与别名保留。例如在 `vite.config.ts` 中导入 `viteSingleFile`，将 `viteSingleFile()` 加到 `plugins` 数组，原有 `react()` 不删除。
3. 编辑 `src/App.tsx` 和样式；需要 shadcn 时按项目批准的组件来源逐个加入，检查组件自身依赖和许可。没有组件文件时不能直接引用 `@/components/ui/...`。不强制引入整套组件或改写已有视觉设计。
4. 单文件制品使用内联 SVG、data URL 或已确认会内联的导入资产；`public/` 资源、远程字体/API、动态路径和额外 JS chunk 都需单独检查。浏览器历史路由不适合直接 file 打开，使用内存路由或 hash 路由。
5. 从项目根目录运行其类型检查与构建命令（通常为 `npm run build`）。成功后检查 `dist/index.html`：JS/CSS 应内联，必须的图像/字体也不能留下未携带的本地引用。将已验证的文件复制为输出目录 `bundle.html`，保留原源码与锁文件。

## 验收与交付

通过真实浏览器直接打开最终 `bundle.html`，断网验证首屏与关键按钮/表单/对话框/路由；检查控制台、资源加载错误、键盘操作和移动布局。需要联网数据的功能明确标注其外部依赖，不能称为完全离线自包含。

至少测试一次状态切换及路由刷新/返回；确认打包后的代码行为与开发预览一致。构建成功仅证明编译，不代替浏览器验收。缺少运行时或浏览器时交付可审阅源码并列出未完成检查，不能先声称成品可用。

交付 `bundle.html`、运行说明、依赖/许可记录和验证结果；分享不等于发布，未经授权不上传用户资料。风格遵循用户产品背景，避免无意义的组件堆砌。

原条目源自 anthropics/skills（Apache-2.0）；本地资源修复采用上述独立编写的原生工具流程，不分发上游组件压缩包。
