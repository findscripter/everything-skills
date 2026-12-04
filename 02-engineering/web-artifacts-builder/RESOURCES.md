# 资源依赖处理

原依赖2 shell及shadcn压缩包不随包且隐式全局安装/动态依赖；改为项目本地Vite+singlefile原生链，明确版本/组件来源/离线浏览器验收；未安装或构建真实项目。

本次为本仓新编的原生工作流程，没有随包脚本或模板；未改变原始来源声明，也未认证 origin commit。原冻结引用：`scripts/bundle-artifact.sh`, `scripts/init-artifact.sh`。

- 已有固定比较快照：[源文件](https://github.com/anthropics/skills/blob/da20c92503b2e8ff1cf28ca81a0df4673debdbf7/skills/web-artifacts-builder/SKILL.md)；角色是 reference snapshot，不是历史采编原版证明。

外部工具/用户数据、具体输入输出及停止条件见 SKILL.md。文档可执行性审查不等于外部系统实际运行验收。
