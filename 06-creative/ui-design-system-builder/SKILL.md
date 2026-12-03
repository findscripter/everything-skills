---
name: ui-design-system-builder
title: UI 设计系统与设计令牌
description: 当需要从品牌色生成完整设计令牌、构建组件体系或做研发交接时使用；产出 design token（CSS/SCSS/JSON）、色阶/字阶/8pt 栅格与交接清单；不适用于单页视觉稿、品牌 logo 设计或前端业务逻辑实现；触发词：设计令牌、设计系统、design token
domain: 创意/design
triggers: [生成设计令牌, design token, 设计系统, 色板/色阶生成, 字号阶梯/字阶, 8pt 栅格/间距系统, 导出 CSS 变量, 导出 SCSS 令牌, 组件体系/原子设计, 响应式断点, 流体字号 clamp, WCAG 对比度, 研发交接 handoff, Tailwind/styled-components 接入]
tags: [创意, design, 设计系统, design-token, 组件库, 响应式, 无障碍, wcag, 研发交接]
level: 进阶
status: stable
agents: [claude-code, codex, cursor, gemini-cli]
tools: [python3, scripts/design_token_generator.py, Read, Write]
requires: []
related: [theme-factory, brand-guidelines, apple-hig-advisor, web-component-design]
combines_with: [theme-factory, tailwind-css-patterns, frontend-design]
license: MIT
source: alirezarezvani/claude-skills
source_license: MIT
---
## 何时使用

从六位 hex 品牌色生成可检查的设计令牌提案，导出 JSON、CSS 或 SCSS，再完成组件状态、响应式和研发交接。适合已有品牌输入的产品界面；不代替品牌设计、应用业务代码或整页无障碍审计。

## 步骤

1. 确认品牌主色与 `modern` / `classic` / `playful` 风格。随包脚本只用 Python 3 标准库，在本技能目录运行；输出到标准输出，不联网、不安装字体、不改项目。
2. 生成并保存下游需要的格式：

```bash
python scripts/design_token_generator.py "#0066CC" --style modern --format json > design-tokens.json
python scripts/design_token_generator.py "#0066CC" --style modern --format css > design-tokens.css
python scripts/design_token_generator.py "#0066CC" --style modern --format scss > _design-tokens.scss
```

3. 检查 `colors.primary.500` 与规范化品牌色相同；确认风格、字体回退和令牌类别。脚本提供 colors、typography、spacing、sizing、borders、shadows、animation、breakpoints、z-index。JSON 是本工具的普通数据结构，接入其他令牌插件前按该插件 schema 转换，不能直接宣称兼容任何 Figma 插件。
4. 建立组件契约：至少列出 Button/Input/Card 的尺寸、状态、键盘行为和对应令牌路径。背景取 `colors.primary.500` 时，文字取 `colors.primary_text.contrast`；不要固定白字。交互状态、透明叠加、实际字体与页面背景必须重新验证。
5. 根据内容而不是设备名称检查断点。默认 `xs=480 / sm=640 / md=768 / lg=1024 / xl=1280 / 2xl=1536`，仅为起点；允许根据项目内容调整。
6. 交付令牌文件、组件映射表、应用片段和验证记录；未达要求的组合不标记为完成。

## 指令

- 输入格式为 `#RRGGBB`；不合法颜色、风格或导出格式会非零退出。`500` 保留品牌色，其余色阶以白/黑混色生成提案，不能当作感知均匀或品牌认可的色板。
- spacing 的数字键是 8px 的倍数，含 `0.5=4px` 半步；例如 `spacing.2=16px`、`spacing.4=32px`。字体以 16px 为基准按 1.25 比例生成，实际字号仍需与产品内容一起评审。
- `contrast_ratio` 是对列出的不透明纯色前景/背景计算的相对亮度比值。脚本选择黑/白中较高的一方；这不证明 hover、disabled、图像背景、焦点、布局或整页满足 WCAG。按 [W3C 对比度说明](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)核对实际使用情境。
- CSS 导出用 `--colors-primary-500` 等完整路径；SCSS 导出用 `$colors-primary-500`。数字键的小数点在变量名中替换成 `-`，如 `--spacing-0-5`。
- 字体只给出字体族名称和系统回退；获取字体文件及其许可属于项目接入步骤。

## 示例

```bash
python scripts/design_token_generator.py "#8B4513" --style classic --format summary
```

输出包含 `Brand: #8b4513` 与 `Style: classic`。导出 CSS 后，可在项目样式中引用：

```css
.button-primary {
  color: var(--colors-primary_text-contrast);
  background: var(--colors-primary-500);
  padding: var(--spacing-1) var(--spacing-2);
  border-radius: var(--borders-radius-DEFAULT);
  min-height: var(--sizing-control-minTarget);
}
```

该片段仍需项目提供 HTML 语义、焦点和交互状态；不能把令牌生成通过等同组件验收通过。

## 注意事项

随包资源和完整 MIT 署名见 [RESOURCES.md](RESOURCES.md)。使用前确认 Python 3 可用。旧正文所称未提供的 `references/` 不是执行前提；所需令牌规则、命令、结构和验证步骤已在本页给出。程序回归覆盖三种风格、四种导出、非法输入、品牌色与对比度计算，未验证实际 Figma 接入或完整页面效果。

## 互见

本技能提供令牌与样式契约；与 `frontend-design`、`web-component-design` 和 `accessibility-wcag-audit` 协作完成实际组件与页面。

---

采编自 alirezarezvani/claude-skills（MIT）。本版恢复并缩减派生工具，修正输入、SCSS、品牌色与对比度行为；固定来源与修改范围见 RESOURCES.md。
