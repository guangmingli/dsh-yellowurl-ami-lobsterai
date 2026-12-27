# Changelog

## [1.0.0] - 2026-12-27

- 首个版本：**LobsterAI（有道龙虾）专用** DSH 连接器插件「艾米AI找客户」（包名 `dsh-yellowurl-ami-lobsterai`，与通用 DSH 版 `dsh-yellowurl-ami` 同源）。
- 适配 LobsterAI 桌面版 2026.12.22+（内置 DeepSeek Harness 0.3.0-rc.5）：`engines.dsh >=0.3.0-rc.5 <0.4.0`，`dsh.compatibility.dsh: 0.3.0-rc.5`；在 LobsterAI「设置 → 插件 → 添加插件」填包名或 GitHub 地址即可安装。
- 以 OAuth 2.0（动态客户端注册 + PKCE S256，回环回调）接入远程 MCP `https://api.yellowurl.cn/mcp`，授权与令牌由 DSH/LobsterAI 凭据服务保存，无需手工填写 AppKey。
- 通过 `ctx.mcpManager.register('ami', …)` 注册服务器，工具以 `mcp__ami__*` 出现在对话中，默认 `toolLoading: on-demand`；`ctx.mcpAccounts` 在插件页显示「艾米AI找客户账号」区块。
- 中文搜索关键词：艾米、艾米AI找客户、LobsterAI、有道龙虾、龙虾、企业查询、工商信息、联系方式、找客户、企业名单、B2B获客。
- 零运行时依赖；不启动本地子进程、不写本地文件。
