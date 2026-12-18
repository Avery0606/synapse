# opencode-plugin Guidelines

## 目录简介
**目录简介**: 公共功能模块，OpenCode V2 插件的主目录，负责注册和管理 Agents、Commands

## 开发约束
- [MUST] 入口必须 `export default Plugin.define(...)`。V1 的 `config` 钩子在 V2 不会运行
- [MUST] Agent 用 `ctx.agent.transform` 注册，指令用 `ctx.command.transform` 注册。权限 action：`bash` → `shell`，`task` → `subagent`