# B 批资源审查：执行证据

基线：`824d53661e7e645e35c41f68e5673000eb523ddf`。范围仅为冻结 B 批的 32 条技能。

## 真实 RED → GREEN

统一命令：`node --test tests/prose-resources-b.test.mjs`。测试通过 Python 子进程运行真实 helper，清除业务凭证，仅使用临时合成文件。

|场景|修前实际观察|修后断言|
|---|---|---|
|JSON-LD 顶层数组|HTML 中两个 Organization 被计为 0 个 schema|实际计为 2；非法 @graph 有结构错误结果|
|四种全栈脚手架|nextjs 在 `str / str` 拼路径处抛 TypeError|四种模板均生成文件；已有目标、越界名称拒绝|
|Operator JSON 报告|CRD 有 FAIL 但退出 0|文字/JSON 保留非零 FAIL；无 CRD 不能视为通过；reconcile FAIL 同样保留|
|i18n 平铺语言文件|messages/en.json 与 fr.json 被当作同一语言，缺键通过|缺键退出 1；坏 JSON 明确失败|
|VideoDB 日志硬链接|检测到多硬链接前已 O_TRUNC，原文件被清空|拒绝写入且原字节保留；普通写入/追加正常|
|交易台折后毛利|标价100、成本20、折扣30%，输出毛利56%|按折后收入70与利润50，毛利71.43%，相应评分88.1；100%折扣拒绝|
|技能安全扫描目录链接|真实 NTFS junction 导致目录外文件内容进入报告|报告目录越界风险且不读取外部文件；路径前缀不再作为目录包含关系|

首次 3 项失败检查点为 `4c9aae8`；locale/硬链接失败检查点 `0ec1c21`；毛利失败检查点 `57a8d98`。目录链接另在隔离 fixture 中对固定上游原文件及本地修复执行，确认原报告含 OUTSIDE_SENTINEL、本地报告不含；回归使用真实目录链接。

VideoDB 测试只提取同一源文件的实际本地文件函数运行，避免导入 SDK/连接云端；它不是 SDK、WebSocket、录屏或云权限验收。脚手架测试验证生成器与路径边界，没有安装生成项目依赖或声称四种应用均可启动。

## 资源恢复与入口检查

20 条恢复技能的必要资源来自固定 Git 对象：alirezarezvani/claude-skills `56d41613d1ca1e2b0614a19c3816ec97a6159ec2` 与 sickn33/agentic-awesome-skills `df309ba1c51f7aefddfb0cdc3457c7345595e281`。每个源资源先校验 Git blob，根 MIT 许可证随技能分发；本地修改在各 RESOURCES.md 说明。没有补造 origin commit。

恢复前对 39 个缺失脚本执行入口检查，均实际报找不到文件。18 条 Alireza 技能恢复后另跑 82 项检查，其中 37 项仅 `--help`，45 项是合成文件或内置样例的实际运行与预期退出码观察。这些入口结果不证明全部算法正确。既有资源另跑 12 个内置样例与 1 个真实交互输入检查。

技术栈评估的五个上游库文件执行 `--help` 时退出0且无输出；因此没有将无 CLI 的文件补包并声称命令可用，而采用可复算的加权分/TCO/生态/安全/迁移工作表。其他原生流程替代是低风险文档修复，没有添加镜像文字断言。

## 实际限制

- 未调用真实凭证、FMP/FINVIZ、付费 AI 或 VideoDB 云服务，未录制桌面、发送消息、执行生产迁移或安装集群资源。
- 法规/审计规则、财务模型与启发式评分不是合格审计意见；未替用户验证真实组织数据或现行完整标准。
- NIH 的真实检索和九节 DOCX 渲染、Web artifact 的依赖安装与浏览器离线验收，须在用户实际任务环境执行。本文不把这些外部工作报告为已完成。
- 主代理统一刷新资源/provenance/ranking 哈希及生成物；本批不修改共享清单、不运行全库生成。

## 交叉复核后的补证与修复

初次只断言脚手架生成文件和路径边界，没有核对框架依赖/入口，不能证明工程可运行；该验收不足已被独立复核发现。保留前述历史范围，本轮补充如下：

- RED 检查点 `a260158`：11 组中 7 通过、4 失败。实际失败为 Next 类型文件被 Express 入口覆盖、不同应用 locale 根数据被覆盖、畸形 JSON-LD 抛异常不输出 JSON、NTFS junction 可将日志写到输出目录外。独立复核另证明 PID 清理误删新监听者标记。
- 修复生成器按模板与完整相对路径选择配置；Vite 前端具有入口、样式和对应依赖，Python 后端依赖/Dockerfile与框架匹配；Next 类型与 Express routes 分开。项目名拒绝引号等不安全字符。Django 使用内置 auth.User 和只读管理员接口，未实现的写入不伪装成功。
- locale 按每个应用的资源根分别对比，同根重复语言/namespace明确失败。JSON-LD 对畸形类型、FAQ/面包屑嵌套值输出结构诊断。监听器拒绝输出目录/父目录 reparse path，清理 PID 前核对当前进程归属；各会话仍应使用独立私有目录，不声称构成恶意并发文件系统沙箱。
- GREEN：`node --test tests/prose-resources-b.test.mjs` 共 11 组通过；不再以文件数验收脚手架内容。

真实工程补证在临时目录与隔离 Python venv 完成，依赖准备允许访问公开包仓库；Node 安装使用 `--ignore-scripts --no-audit --no-fund`，未修改全局依赖。Node 24.19.0、Next.js 14.2.35、Vite 6.4.6、Django 5.2.20、FastAPI 0.165.1 是本次实际解析版本，不是当前安全支持认证。

1. Next `next build` 完成编译、类型检查、静态页面与 `/api/health` 产物；三个 React/Vite 前端 `tsc --noEmit && vite build` 均成功；MERN server `tsc` 成功。
2. Django `manage.py check` 无问题，`migrate --noinput` 在临时 SQLite 成功；未认证请求 `/api/users/` 返回 403。
3. FastAPI 实际 ASGI TestClient：`/health` 返回 healthy、`/api/users` GET 为 200、POST 为 405，Pydantic schema 导入并接受合成邮箱。TestClient 打印了建议迁移 httpx2 的弃用提醒，未掩盖。
4. MERN 编译产物由有界 loopback Node 进程实际运行，`/health` 返回 healthy，未实现用户写入返回 501；结束后确认自有进程退出。

仍未验证浏览器交互、PostgreSQL/MongoDB集成、生产认证/授权、容器构建与部署、依赖安全支持状态。所有开发模板均需在真实项目锁定依赖、补齐业务与生产加固；此次通过只覆盖以上实际对象。
