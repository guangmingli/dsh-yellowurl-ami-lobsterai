# dsh-yellowurl-ami-lobsterai · 艾米AI找客户 · LobsterAI（有道龙虾）连接器

> 本项目授权 [DSH Plugin](https://dsh-plugin.org/) 收录本仓库，并在该站展示插件信息。

**一句话价值：** 装上它，在 LobsterAI（有道龙虾）的「设置 → 插件 → 添加插件」里填包名 `dsh-yellowurl-ami-lobsterai` 一键安装，点一次「连接艾米AI找客户」完成 OAuth 授权，就能在任务里直接说「艾米，查一下 XX 的联系方式 / 导出一份深圳做机器人带电话的企业名单」，让 Agent 查中国企业工商信息与公开联系方式、按地区 / 行业找客户、批量核验并导出带电话的 CSV 名单。

![连接流程：插件页点连接 → 浏览器授权 → 对话里自动调用 `mcp__ami__*` 工具](docs/preview.svg)

| 项目 | 内容 |
| --- | --- |
| 包名 | `dsh-yellowurl-ami-lobsterai` |
| 版本 | `1.0.0` |
| 适用客户端 | **LobsterAI（有道龙虾）** 桌面版（内置 DeepSeek Harness 0.3.0-rc.5）；DeepSeek Harness 同版本可直接用 |
| 能力分类 | 集成与连接（二级：办公与文档） |
| 兼容性 | `engines.dsh: >=0.3.0-rc.5 <0.4.0`，`dsh.compatibility.dsh: 0.3.0-rc.5` |
| 支持的 profile | `web`、`desktop`（需要 `mcpManager` 与 `systemPrompt` 服务） |
| 认证方式 | OAuth 2.0：动态客户端注册 + PKCE S256（由 DSH / LobsterAI 的 MCP 管理器完成） |
| 远程服务 | `https://api.yellowurl.cn/mcp`（Streamable HTTP）；授权服务 `https://agent.yellowurl.cn` |
| 中文搜索关键词 | 艾米、艾米AI找客户、LobsterAI、有道龙虾、龙虾、企业查询、工商信息、联系方式、找客户、企业名单、B2B获客、客户名单、查企业 |
| 许可证 | [MIT](LICENSE) |

> 本仓库是 **LobsterAI（有道龙虾）专用版**：包名、描述、关键词与安装说明按 LobsterAI 的插件入口（设置 → 插件 → 添加插件）整理，并声明 `dsh.compatibility.dsh: 0.3.0-rc.5`。通用 DSH 版为 [`guangmingli/dsh-yellowurl-ami`](https://github.com/guangmingli/dsh-yellowurl-ami)，两者功能与代码相同，任选其一安装即可（不要同时安装，`ami` 服务名会冲突）。

## 安装

### 在 LobsterAI（有道龙虾）里安装（推荐）

1. 打开 LobsterAI 桌面版（2026.12.22+）：**设置 → 插件 → 添加插件**。
2. 在「**包名或地址**」填 `dsh-yellowurl-ami-lobsterai`（也可填 GitHub 地址 `https://github.com/guangmingli/dsh-yellowurl-ami-lobsterai` 或本地插件目录）。
3. 核对包名、版本与来源后点「**安装**」；若提示需要允许安装脚本或重启运行引擎，按提示操作。
4. 在「**已安装插件**」中确认「艾米AI找客户」已启用，然后到插件页完成账号连接（见下）。

### 或命令行（DSH / LobsterAI 使用同一 DSH 运行时）

```sh
dsh plugin --profile web add dsh-yellowurl-ami-lobsterai
dsh plugin --profile desktop add dsh-yellowurl-ami-lobsterai
```

### 不装插件也能用（LobsterAI 自带连接器）

LobsterAI 左侧「**套件·技能·连接器 → 连接器 → 添加连接器**」→ 服务名称 `ami`，传输类型「HTTP 流式传输」，URL `https://api.yellowurl.cn/mcp`，认证方式选「**OAuth 登录**」→ 保存、启用后点「登录授权」即可；也可选「无 / 请求头」填 `Authorization: Bearer <AppKey>:<AppSecret>`（AppKey 获取：<https://agent.yellowurl.cn/oauth.php?action=login> → 会员中心「资金与 API」→「我的 API/MCP」）。

## 连接账号（OAuth）

1. 在 LobsterAI 的 **设置 → 插件** 中打开 **艾米AI找客户** 详情页。
2. 在 **艾米AI找客户账号** 区块点 **连接艾米AI找客户**。
3. 浏览器会打开艾米AI找客户授权页（`https://agent.yellowurl.cn/oauth.php?action=authorize`），顶部显示 `DeepSeek Harness → Y 艾米AI找客户`。用艾米账号登录（未注册手机号自动注册），核对权限 **查询企业信息（`ami.read`）** 与 **导出名单（`ami.export`）**，点 **同意授权**。
4. 授权页跳回 `http://127.0.0.1:<DSH 端口>/mcp/oauth/callback/…`，显示「已收到授权，可以关闭此页」；回到 LobsterAI，账号区块显示 **已连接**。

- 授权必须在**运行 LobsterAI / DSH 的这台电脑**上的浏览器里完成。
- 令牌由 DSH 凭据服务保存（本机 `$DSH_HOME/.credentials.yaml`），插件不接触明文令牌。
- 想换账号或重新授权：点 **重新授权**；想断开：点 **退出登录**（删除本地授权，艾米侧授权记录不会自动撤销）。
- 回调地址是 DSH 自带 Web 服务的回环地址（`http://localhost:<端口>` 或 `http://127.0.0.1:<端口>`），艾米 OAuth 服务已放行。

授权完成后，7 个工具以 `mcp__ami__*` 形式可用。默认 `toolLoading: on-demand`：系统提示词只列工具摘要，Agent 需要时用 `mcp__ami__load_tools` 加载，省 token；设为 `eager` 则每次请求都带上完整工具定义。

| 工具 | 用途 |
| --- | --- |
| `verify_company` | 企业工商信息：成立日期、注册资本、经营状态、参保人数、所属行业等 |
| `query_contact` | 企业公开联系方式：电话、邮箱 |
| `search_company` | 按名称 / 地区 / 行业模糊搜索候选企业 |
| `batch_verify` | 批量核验企业名单（最多 100 家 / 批，仅命中计费） |
| `create_export_task` | 按地区 + 行业 / 关键词创建 CSV 导出任务（可只保留有联系电话的企业） |
| `get_export_task` | 查询导出进度，获取限时下载链接 |
| `get_account_status` | 应用状态、配额与调用熟练度 |

## 在 LobsterAI 里试试这样问

- 「艾米，腾讯科技（深圳）有限公司的联系方式？」
- 「腾讯科技（深圳）有限公司 有多少注册资本？」
- 「艾米，导出一份深圳做机器人带电话的企业名单」
- 「贴企业名单或 XLS，艾米，核验这些公司」
- 「帮我查一下这三家供应商的成立时间、注册资本和经营状态，放在一张表里对比」

## 配置

在 `cordis.patch.yml` 里按行 id `yellowurl-ami` 覆盖配置：

```yaml
- id: yellowurl-ami
  config:
    url: https://api.yellowurl.cn/mcp
    toolLoading: on-demand
```

| 字段 | 默认值 | 含义 |
| --- | --- | --- |
| `url` | `https://api.yellowurl.cn/mcp` | 远程 MCP 端点（改 URL 后已保存的授权会因绑定不匹配而需要重新连接） |
| `toolLoading` | `on-demand` | `on-demand` 按需加载工具；`eager` 每次请求发送全部工具定义 |

## 备选：用 AppKey 接入（不使用插件 / 不支持 OAuth 的环境）

在 LobsterAI「套件·技能·连接器 → 连接器 → 添加连接器」或 DSH 的 **设置 → MCP** 添加一个远程服务器：

| 字段 | 值 |
| --- | --- |
| 名称 | `ami` |
| 传输 | Streamable HTTP（HTTP 流式传输） |
| URL | `https://api.yellowurl.cn/mcp` |
| 认证 | Bearer 令牌：`<AppKey>:<AppSecret>`（或请求头 `X-App-Key` / `X-App-Secret`） |

AppKey / AppSecret 获取：打开 <https://agent.yellowurl.cn/oauth.php?action=login> 登录 → 会员中心「资金与 API」→「我的 API/MCP」→ 创建 API 应用。密钥只保存在客户端凭据里，不要发到对话中。

> OAuth 与 `Authorization` 请求头不能同时配置。本插件只注册 OAuth 服务器；AppKey 方式请用自定义连接器 / MCP 服务器行，不要与插件同时启用（`ami` 名称冲突）。

## 权限、外部服务与数据

- **网络**：仅访问 `https://api.yellowurl.cn`（MCP 工具调用）与 `https://agent.yellowurl.cn`（OAuth 发现、注册、授权、换取令牌、刷新）。无遥测，无其他域名。
- **本地**：不启动任何本地子进程、不写文件；授权记录由 DSH / LobsterAI 凭据服务保存在本机。
- **账号权限**：`ami.read`（查询企业信息）、`ami.export`（导出名单），均可在授权页看到并随时退出登录。
- **费用**：按量计费，仅成功查到企业时计费（`verify_company` / `query_contact` 0.12 元/次，`search_company` 0.02 元/次，`batch_verify` 0.12 元/条命中，导出 0.0025 元/条，`get_account_status` 免费）；余额不足返回 `BALANCE_EMPTY`。批量找客户优先用 `create_export_task`。
- **合规**：数据仅限合法企业用途与客户自用，禁止转售、再分发或营销骚扰。工具输出为公开企业登记信息与公开联系方式，不保证实时性与完整性。

## 实机验证与截图

同一套插件代码已在 **DeepSeek Harness 0.3.0-rc.5（LobsterAI 内置的 DSH 版本）** 上实机跑通：插件加载 → 点「连接艾米AI找客户」→ DSH 动态注册 `client_id` 并打开艾米授权页 → 浏览器登录同意 → 回跳回环回调 → 账号区块「已连接」→ 对话中 `mcp__ami__load_tools` / `mcp__ami__get_account_status` / `mcp__ami__verify_company` / `mcp__ami__query_contact` 真实返回数据 → 退出登录与重新连接正常。

> 注：LobsterAI 桌面端内安装与授权尚未单独复测（LobsterAI 2026.12.22+ 内置 DSH 0.3.0-rc.5，安装入口为「设置 → 插件 → 添加插件」）；如遇插件安装/加载问题，可先用上面的「不装插件也能用」连接器方式。

| 插件页 · 等待浏览器确认 | 插件页 · 已连接 |
| --- | --- |
| ![等待你在浏览器中确认](docs/screenshots/plugin-waiting-browser.png) | ![已连接](docs/screenshots/plugin-connected.png) |

| 对话 · 注册资本查询 | 轨迹 · `mcp__ami__` 工具调用 |
| --- | --- |
| ![对话回答](docs/screenshots/chat-verify-company.png) | ![轨迹](docs/screenshots/chat-tools.png) |

| 退出登录确认 | 发现 · 安装确认框 |
| --- | --- |
| ![退出登录确认](docs/screenshots/plugin-signout-confirm.png) | ![发现安装确认](docs/screenshots/discover-install.png) |

## 已知限制

- 需要 DSH `0.3.0-rc.5` 及以上：更早的版本没有 MCP 管理器的 OAuth 授权与插件账号区块。
- 授权回调依赖 DSH 自带 Web 服务可用的回环地址；若以非回环域名暴露，需要服务端补充回调白名单。
- 只支持 Streamable HTTP（JSON 响应）；艾米网关不提供旧版 SSE 端点。
- 授权尝试 10 分钟过期（DSH 默认 `authorizationTimeoutMs`），过期后在插件页再点「连接艾米AI找客户」即可。
- 实机验证覆盖 `web` profile；`desktop` profile 使用同一套插件代码。
- `search_company`、`batch_verify`、`create_export_task` / `get_export_task` 未逐一在实机对话中触发（与已测工具走同一 MCP 通道）。

## 实现说明

- `cordis.patch.yml` 插入一行 `id: yellowurl-ami`、`name: dsh-yellowurl-ami-lobsterai`，包本身即 bundle。
- `lib/index.js`（源码 `src/index.ts`）零运行时依赖：导出 `name`、`inject: ['mcpManager', 'systemPrompt']`、`normalizeConfig(input)`、`apply(ctx, config)`；`ctx.mcpManager.register('ami', { transport: 'streamable-http', url, oauth: { credentialKey: 'mcp-client/ami' }, toolLoading })`；`ctx.systemPrompt.section(...)` 注入用法引导；`ctx.mcpAccounts.register(...)` 注册插件页账号区块。

## 相关链接

- 艾米AI找客户官网 / MCP 文档：<https://agent.yellowurl.cn/> · <https://agent.yellowurl.cn/api-docs.php>
- 通用 DSH 版插件：<https://github.com/guangmingli/dsh-yellowurl-ami>
- DSH Plugin 社区收录页：<https://dsh-plugin.org/>

## License

[MIT](LICENSE) © 艾米团队
