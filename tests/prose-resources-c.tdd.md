# C 批资源引用验证

## RAG 哈希入口

- 基线：`824d53661e7e645e35c41f68e5673000eb523ddf`。
- 修前实际调用：`python -I <skill>/scripts/claim_id.py claim section/1`，以及 `python -I <skill>/scripts/document_hash.py <temporary-cgd>`，均退出 2，原因是必需入口文件不存在。这是资源缺失的运行证据，不是算法行为回归或上游兼容性证明。
- 修后：`node --test tests/prose-resources-c.test.mjs`，2 项通过。
- 验证使用无凭据子进程环境与临时合成文件：稳定 ID、NFC 等价、文本/位置分隔不混淆、空输入拒绝；文档标准 SHA-256、BOM/CRLF/NFC/尾空白归一、只读校验、正文篡改、重复摘要、缺失边界、附加尾文、无效 UTF-8 和缺摘要负例。
- 两个 helper 为本仓独立实现，算法 profile 明示；没有声称与未找回的上游 CGD 2.1 helper 兼容。
- 未验证：完整 CGD schema、人工确认身份、事实真值和下游知识库入库。hash 校验不承担这些职责；缺完整外部门禁时正文要求保持 `rag-ingestable: false`。

## 文档原生流程

缺失分析器/模板的条目采用输入、计算/审阅步骤、输出与缺证规则完整的原生流程。文档变更不新增仅镜像措辞的断言；逐篇检查其剩余资源路径、代码围栏、输入/输出与许可说明。

安全、云、财务、质量体系等流程的人工审阅不能替代真实服务权限、客户端、法律适用或运行环境验收。归档技能保持历史，不重新启用。

## 伙伴规划校验门禁 RED

- 在同一基线随包实现上实际运行：REFERRAL + channel_led 的GTM输入返回非空 validation_errors，却退出0；REFERRAL + delivered 的分润输入同样返回错误但退出0。两者会使shell链继续处理无效结果。
- `node --test tests/prose-resources-c.test.mjs`：2通过、1失败，失败断言为GTM退出码0应为1；另对分润CLI直接调用确认相同缺陷。测试只用临时合成JSON、标准库和无凭据环境，无网络/合同/消息副作用。

## 伙伴规划 GREEN

- 两个CLI保持JSON诊断输出，validation_errors非空时改为退出1。
- 同一测试变为3通过、0失败；有效内置样例仍退出0，两个非法输入均退出1。

## 市场数据入口 RED

- 标准Python隔离环境缺requests；在任务临时venv安装 requests 2.34.2 后运行，未改变全局Python或仓库依赖。
- 增加真实loopback HTTP服务器提供80行合成CSV、summary、空CSV和非法列CSV，实际调用主流程生成JSON/Markdown/历史；网络guard仅阻断非loopback调用，不替代本地HTTP处理。
- `PYTHON=<temporary-venv-python> node --test tests/prose-resources-c.test.mjs`：3通过、1失败。真实缺陷为：空/全非法CSV触发IndexError；自定义detail URL未传到freshness，试图向默认外部源发HEAD（被测试guard在发送前拦截）。
- 本测试不下载实际市场数据、不证明投资模型或公开源质量。

## 市场数据入口 GREEN

- 空/全非法明细返回空列表，主入口按既有契约停止；freshness显式接收args.detail_url。
- 相同隔离venv与同一测试：4通过、0失败、0跳过。80行合成数据实际完成读取、6维计算、JSON/Markdown及历史输出；全部请求留在loopback。

## 服务包装器 RED（Windows实际进程）

- 真实短进程fixture（最长8秒）启动父服务和子服务，并写自己的PID；分别测试正常输出、256KiB输出、预占端口、子命令提前退出。
- 同一测试文件：4通过、1失败。实际复现正常/大输出场景进程树存活、大输出阻塞导致服务无法就绪、预占端口被误报为新服务就绪。
- RED测试finally仅终止fixture已记录的PID，并确认全部退出；未启动浏览器或长期预览服务。

## 服务包装器 GREEN（Windows实际进程）

- Windows在受控worker启动shell前关联kill-on-close Job Object；POSIX使用新session进程组；服务stdout/stderr直接继承，避免未消费PIPE。
- 预占端口拒绝启动，启动子进程早退时立即失败。TCP可连仍只代表基础就绪，不作为应用健康证明。
- 同一测试变为5通过、0失败、0跳过；fixture最终确认自己记录的父/子PID退出、端口释放。当前实际执行平台为Windows，POSIX分支交Linux CI验收；没有浏览器或真实应用验收。

## 交叉复核补充：多服务就绪 RED

- 绑定f4a3f5c：第一个本地服务立即就绪但0.6秒后退出，第二个1.3秒后就绪。真实fixture显示包装器仍打印All2ready、运行测试命令并退出0，此时第一端口已关闭。
- 加入同一有界双服务回归后，`node --test --test-name-pattern "multi-server readiness" tests/prose-resources-c.test.mjs`为0通过/1失败。最终两个端口均释放；不涉及真实应用或浏览器。

## 多服务就绪 GREEN

- 等待后续服务期间与执行测试前复查所有已就绪进程及端口；异常沿现有finally清理全部本次服务。
- 受影响测试定向重跑：`node --test --test-name-pattern "server wrapper|multi-server readiness" tests/prose-resources-c.test.mjs`为2通过/0失败/0跳过；既有树清理/大输出/预占/早退仍过，新多服务负例不运行测试且退出1。
