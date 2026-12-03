# GitHub 托管的技能 API、SDK 与 CLI

[English](online-api.md) · **简体中文**

Everything Skills 通过 GitHub Actions 构建，由 GitHub Pages 和本仓库固定提交下的原始文件提供内容。其他项目可以在线检索、读取所选技能和组合方案，无需克隆整库，也无需部署外部服务器、数据库或申请 API key。技能的实际执行由调用方 Agent 负责。

[网页按需使用](https://findscripter.github.io/everything-skills/?lang=zh#online) · [网页接入指南](https://findscripter.github.io/everything-skills/developers/?lang=zh) · [OpenAPI 文件](https://findscripter.github.io/everything-skills/api/v1/openapi.json)

## 选择接入方式

| 需求 | 入口 |
| --- | --- |
| 在网页选取技能、复制调用命令 | 在线目录的“按需使用”区域 |
| 按任务搜索，或在终端获取多项正文 | 轻量 CLI |
| 在自己的网页或 Node.js 项目中接入 | JavaScript SDK |
| 已知技能 ID，直接获取正文或固定组合 | 静态 HTTP API |

HTTP API 提供静态文件。搜索、筛选和任意技能组合在网页、CLI 或 SDK 的客户端运行；Pages 不处理 `/search?q=...` 或 `/bundles?ids=...` 这类动态路由。

## 轻量 CLI：搜索、读取、组合

需要 Node.js 22+。以下命令可以从任意目录运行：

```sh
# 按任务搜索，只返回元数据
npx --yes --package=https://findscripter.github.io/everything-skills/everything-skills-remote-0.1.5.tgz everything-skills search "做PPT" --limit 3 --json

# 读取一个技能的 Markdown 正文；添加 --json 可同时取得来源与资源元数据
npx --yes --package=https://findscripter.github.io/everything-skills/everything-skills-remote-0.1.5.tgz everything-skills show api-design-reviewer

# 按 ID 获取所选正文，返回 JSON
npx --yes --package=https://findscripter.github.io/everything-skills/everything-skills-remote-0.1.5.tgz everything-skills bundle api-design-reviewer api-security-best-practices

# 获取已有工作流的步骤、输入输出和检查点
npx --yes --package=https://findscripter.github.io/everything-skills/everything-skills-remote-0.1.5.tgz everything-skills compose api-review --json
```

`npx` 只缓存轻量客户端程序。客户端把索引读入内存，再按需请求正文，结果写到标准输出；不会安装技能、克隆仓库或执行技能内的脚本。`bundle` 接受 1–10 个不重复的技能 ID，资源文件需另行按需读取。

`search` 支持 `--vol`、`--tag`、`--limit` 和 `--offset`；每页最多 50 项。`repo <关键词> --json` 检索外部仓库目录，只返回元数据和来源链接，不提供这些外部仓库的技能正文。

组合输出的后续命令会保留实际使用的 `--api-base`（包括来自 `EVERYTHING_SKILLS_API_URL` 的地址）；网页复制命令也使用当前页面正在读取的接口。生成命令在 Windows 上使用 PowerShell 引用规则，其他平台使用 POSIX shell 规则，不针对 Windows 的 `cmd.exe`；PowerShell 的复制命令使用 `curl.exe`，避免旧版同名别名。

从仓库／系统入口调用时，后续命令也保留 `--remote`。请继续使用原启动前缀：例如将显示的 `everything-skills` 换为原来的 `node bin/everything-skills.mjs`，或完整的 `npx --yes --package=… everything-skills`。轻量独立客户端不接受仓库入口专用的 `--remote` 开关。

已使用仓库内 CLI 的用户可添加 `--remote`：

```sh
node bin/everything-skills.mjs show api-design-reviewer --remote
node bin/everything-skills.mjs compose api-review --remote --json
```

## 静态 HTTP API

基础地址：`https://findscripter.github.io/everything-skills/api/v1/`。

| 相对于基础地址的 GET 路径 | 内容 |
| --- | --- |
| `manifest.json` | 当前版本、源码提交、数量和资源入口 |
| `index.json` | 技能元数据、任务排名、关系图与工作流，不含正文 |
| `skills/{id}.json` | 单项正文、SHA-256、来源许可与资源清单 |
| `skills/{id}.md` | 单项 Markdown 正文 |
| `skills/{id}/files/{resource-path}.json` | 单个资源的 base64 内容、哈希与许可 |
| `workflows/{workflow-id}.json` | 已定义工作流的有序步骤与检查点 |
| `bundles/{workflow-id}.json` | 该已定义工作流涉及的技能正文 |
| `repositories.json` | 外部仓库元数据与稳定仓库 ID |
| `notices.json` | 技能库许可与声明 |
| `client.mjs` | 浏览器可导入的 SDK |
| `openapi.json` | 静态接口描述 |

```sh
curl --fail "https://findscripter.github.io/everything-skills/api/v1/skills/api-design-reviewer.json"
curl --fail "https://findscripter.github.io/everything-skills/api/v1/bundles/api-review.json"
```

Windows PowerShell 中可使用 `curl.exe`，避免旧版 PowerShell 的同名别名。业务 JSON 使用 `{data, meta}`，`meta.revision` 和 `meta.source_commit` 标识内容版本；OpenAPI 文件使用其标准结构。不存在的路径返回 GitHub 的 404。资源以 JSON 包装，打开资源 URL 不会直接执行其中的 HTML、SVG 或脚本。

## JavaScript SDK

在 HTTPS 网页的 ES module 中导入；SDK 依赖 Fetch 和 Web Crypto：

```js
import { createClient } from 'https://findscripter.github.io/everything-skills/api/v1/client.mjs';

const client = createClient();
const found = await client.search('做PPT', { limit: 3 });
const skill = await client.getSkill('api-design-reviewer');
const selected = await client.bundle(['api-design-reviewer', 'api-security-best-practices']);
const plan = await client.compose('api-review');
console.log(found.data, skill.data.content, selected.data, plan.data);
```

Node.js 项目可安装同一个小型 tarball，再从包导入 SDK：

```sh
npm install https://findscripter.github.io/everything-skills/everything-skills-remote-0.1.5.tgz
```

```js
import { createClient } from '@findscripter/everything-skills-remote';
const client = createClient();
const result = await client.getSkill('api-design-reviewer');
console.log(result.data.content);
```

SDK 提供 `search`、`getSkill`、`bundle`、`compose`、`repositories` 和 `getResource`，均返回 `{data, meta}`。读取资源时先检查技能返回的 `resources`，再选择其中声明的相对路径。例如，读取一份参考文档：

```js
const detail = await client.getSkill('entity-research-dossier');
const path = 'references/conversation_hook_quality.md';
if (detail.data.resources.some(resource => resource.path === path)) {
  const resource = await client.getResource(detail.data.name, path);
  const bytes = Uint8Array.from(atob(resource.data.content), char => char.charCodeAt(0));
  console.log(new TextDecoder().decode(bytes));
}
```

`getResource` 会校验声明的路径、大小、SHA-256 和版本，返回的 `content` 仍为 base64。脚本与二进制资源应按各自用途处理，此接口仅获取内容。

## 组合、版本与使用边界

检索沿用本地 CLI 的精确 ID 优先与任务内排名。`compose` 命中预定义工作流时返回有序步骤、交接输入输出和检查点；其他关系组合返回无序搭配建议。获取方案与正文后，调用方仍需核对技能前置条件、工具、权限和输入输出是否适用。

组合方案用 `bundle_ids` 保留全部所选技能，并以 `bundle_batches` 返回每批最多十项的读取列表。CLI 为每批输出一条可执行的 `bundle` 命令；独立 CLI 调用各自返回 `meta`，合并结果前需比较版本，不一致时重新读取全部批次。网页提供逐批读取按钮和返回方案入口。SDK 应用同一个客户端顺序读取各批，以保持版本固定；任一批失败时不能把已取得的部分当作完整方案：

```js
const plan = await client.compose('docs-architect', { limit: 50 });
const instructions = [];
for (const ids of plan.data.bundle_batches) {
  instructions.push(...(await client.bundle(ids)).data);
}
```

同一个 SDK 实例固定首次读取的 `revision` 和 `source_commit`。任意 `bundle` 从该索引的固定 Git 提交读取正文并校验 SHA-256，避免部署时把旧元数据与新正文混在一起。其他读取若遇到版本不一致会报 `revision_mismatch`，应创建新客户端并重新发起整组读取。开发构建缺少干净源码提交时，使用静态正文并同样拒绝混用版本。

固定提交的原始正文请求遇到网络错误或超时时，客户端会尝试一次该技能的 Pages JSON。恢复响应必须与原索引的版本、源码提交和正文哈希一致；部署已切换时仍然拒绝。哈希错误、HTTP 错误或用户取消不会触发恢复读取。

索引、正文与资源只在客户端实例的内存中缓存。需要刷新目录时创建新实例。SDK 与轻量 CLI 默认每次请求超时为 60 秒；SDK 可用 `timeoutMs` 设更短预算，上限仍为 60 秒。恢复请求拥有单独预算，因此整个技能包的读取时间可能超过一次请求的上限。各方法可传 `{ signal }` 取消请求。可用性和访问速度取决于 GitHub 网络、缓存与平台限制，超时不代表没有匹配项。

线上正文只包括本库现行技能；归档、内部条目不进入公开正文接口。外部仓库目录保持元数据检索范围，SDK 不自动跟随其中链接下载第三方正文。每项技能和资源保留各自的来源、许可及署名要求；能获取内容不等于已验证其运行环境或任务效果。

## 开发构建与发布

仅维护者在源码仓库内构建时需要以下步骤；调用方不需要执行：

```sh
npm ci --ignore-scripts
npm run build:api
npm run build:site
```

静态接口生成在 `_site/api/v1/`，完整站点构建还包含 SDK、CLI 包和接入页面。构建会核对技能来源哈希、YAML 声明和资源清单。`main` 更新后，现有 Pages 工作流构建并发布，日常目录扩充沿同一流程上线。旧 CLI 包地址保留经校验的原始字节，便于固定版本调用。

本地静态预览可使用 `createClient({ baseUrl: 'http://127.0.0.1:8765/api/v1/' })`，CLI 对应 `--api-base` 或环境变量 `EVERYTHING_SKILLS_API_URL`。HTTP 仅允许本机开发地址；正式访问使用 HTTPS。生产服务不需要 SSH、独立守护进程或外部主机。
