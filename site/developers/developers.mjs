const chinese = {
  try: '在线试用', title: '让 Agent 按需获取技能。', intro: '在线搜索，再读取一个技能、多个已选技能或组合方案。无需克隆整个仓库。',
  scope: '库内现行技能返回正文、来源许可与单项资源链接；外部仓库返回检索元数据和上游链接。服务不执行技能。',
  openapi: 'OpenAPI 接口规范 ↗', health: '已发布数据版本 ↗', first: '发起第一个请求', public: '全部文件由 GitHub Pages 托管。HTTP 直接读取技能；任意搜索和组合由 SDK 或 CLI 在客户端完成。无需外部服务器或 API Key。',
  cli: '使用轻量 CLI', cache: '需要 Node.js 22+。npx 只缓存小型客户端，查询结果在内存中处理并输出到终端；不会安装技能或保存本地目录库。',
  existing: '已有仓库 CLI？添加 --remote 即可使用在线服务：', routes: '接口一览', purpose: '用途', discover: '能力、限制、数量和许可说明',
  search: '用于客户端排名检索和组合的元数据，不含技能正文', one: '技能正文、来源与资源元数据', content: '以纯文本读取原始 Markdown',
  file: '单独读取带哈希和许可的资源 JSON（base64 编码）', bundle: '已定义工作流的预生成技能包；任意多选用 SDK', compose: '已定义工作流的步骤交接与静态组合包链接', repos: '外部仓库元数据与来源链接',
  relative: '以上都是相对于 /api/v1/ 基址的静态文件。GitHub Pages 不运行搜索查询参数；任务检索和自选组合由 SDK 或 CLI 计算。',
  agent: '接入 Agent 或应用', plans: '已定义工作流包含步骤顺序、输入输出交接与验收条件。关系图组合是建议，ordered 为 false。应用技能前仍需读取各自的工具和输入要求。',
  limitsTitle: '版本、限制与错误', version: 'JSON 使用 {data, meta} 格式，随网站通过 Actions 发布。自选组合从同一索引的固定 Git 提交读取所选正文，并逐项校验 SHA-256。',
  limits: '客户端限制查询长度、结果页数、下载大小和超时。一次最多选 10 个 ID，只读取元数据与所选正文；资源逐项获取，不会自动运行。',
  errors: '未知静态文件由 GitHub 返回 404。SDK 会拒绝非法 ID、伪装成 JSON 的网页、过大载荷、哈希错误和混合版本，不会悄悄交付不完整组合。',
  license: '来源许可和署名要求继续适用。接口可访问不代表技能的依赖、质量或审阅限制已得到解决。服务不代理任意上游 URL，也不提供云端执行环境。',
  nodeSdk: '上面的例子用于浏览器 ES 模块。Node.js 项目可安装同一个小型 tarball，再从 @findscripter/everything-skills-remote 导入 createClient。', operations: 'GitHub 构建发布与来源说明 ↗', back: '返回技能目录',
};
const english = new Map([...document.querySelectorAll('[data-text]')].map(element => [element, element.textContent]));
let zh = new URLSearchParams(location.search).get('lang') === 'zh';
function render() {
  document.documentElement.lang = zh ? 'zh-CN' : 'en';
  for (const [element, original] of english) element.textContent = zh ? chinese[element.dataset.text] || original : original;
  const button = document.querySelector('#developer-language');
  button.textContent = zh ? 'EN' : '中文';
  button.setAttribute('aria-label', zh ? 'Switch to English' : '切换为中文');
  const catalog = zh ? '../?lang=zh' : '../';
  document.querySelector('.wordmark').href = catalog;
  document.querySelector('[data-text="back"]').href = catalog;
  document.querySelector('[data-text="try"]').href = catalog + '#online';
  const notes = document.querySelector('[data-text="operations"]');
  notes.href = notes.href.replace(/online-api(?:\.zh)?\.md$/, zh ? 'online-api.zh.md' : 'online-api.md');
}
document.querySelector('#developer-language').addEventListener('click', () => {
  zh = !zh;
  const url = new URL(location.href);
  if (zh) url.searchParams.set('lang', 'zh'); else url.searchParams.delete('lang');
  history.replaceState(null, '', url);
  render();
});
render();
