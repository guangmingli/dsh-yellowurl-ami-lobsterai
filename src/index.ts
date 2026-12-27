/**
 * 艾米AI找客户 (Ami AI Lead Finder) connector plugin for DeepSeek Harness (DSH).
 *
 * Registers the remote MCP server `https://api.yellowurl.cn/mcp` with the shared
 * MCP manager for this plugin's lifetime. The manager owns the connection, the
 * OAuth 2.0 authorization (dynamic client registration + PKCE S256, callback on
 * the DSH web server), the saved grant and sign-out; the plugin only supplies
 * the server entry, the model guidance and the Plugins page account copy.
 *
 * Once a grant exists, the server's tools are exposed as `mcp__ami__*`.
 *
 * The row's config is normalized in this module rather than declared as a
 * Cordis `Config` schema, so the package ships with no runtime dependency on
 * `@deepseek-ai/schemastery` and works both from npm and from a local link.
 *
 * @module dsh-yellowurl-ami-lobsterai
 */
import type { Context } from '@deepseek-ai/cordis'
import type {} from '@deepseek-ai/dsh-mcp-account'
import type {} from '@deepseek-ai/dsh-mcp-manager'
import type {} from '@deepseek-ai/dsh-system-prompt'
import { COPY } from './locales.js'

export const name = 'yellowurl-ami'
export const inject = ['mcpManager', 'systemPrompt']

/** Fixed server name (tool namespace `mcp__ami__*`) and OAuth grant address. */
const SERVER_NAME = 'ami'
const CREDENTIAL_KEY = 'mcp-client/ami'
const PACKAGE_NAME = 'dsh-yellowurl-ami-lobsterai'

/** Default Streamable HTTP MCP endpoint of the hosted Ami server. */
const DEFAULT_URL = 'https://api.yellowurl.cn/mcp'
/** Default keeps the Ami tools hidden from each agent until it loads them. */
const DEFAULT_TOOL_LOADING = 'on-demand'

const GUIDANCE = 'Tools named `mcp__ami__*` come from the 艾米AI找客户 plugin (Ami AI Lead Finder, a Chinese company registry and B2B lead database). '
  + 'In user-facing replies, call it 艾米AI找客户 (or the Ami plugin), not MCP. '
  + 'If no `mcp__ami__*` tool appears in your tool list, the Ami account is not connected yet; ask the user to connect it on the 艾米AI找客户 plugin page in Plugins. '
  + 'Cost-aware usage: one company -> verify_company or query_contact; a company list to check -> batch_verify; '
  + 'bulk leads by region + industry -> create_export_task then get_export_task (cheapest per company, CSV with phone and email); '
  + 'quota or balance -> get_account_status. '
  + 'Only use for lawful business purposes; company data is for the user’s own customer research and must not be resold or used for spam.'

/** Connection settings of the managed server entry. */
export interface Config {
  /** Streamable HTTP MCP endpoint; defaults to `https://api.yellowurl.cn/mcp`. */
  url: string
  /** `on-demand` (default) keeps the Ami tools hidden from each agent until it loads them; `eager` sends all of them. */
  toolLoading: 'eager' | 'on-demand'
}

/**
 * Resolve the row's config to {@link Config}, applying defaults and rejecting a bad `toolLoading`.
 * * @param input Raw row config (may be undefined).
 * @returns Resolved config.
 * @throws {TypeError} when `toolLoading` is neither `eager` nor `on-demand`, or `url` is not an http(s) URL.
 */
export function normalizeConfig(input?: unknown): Config {
  const raw: Record<string, unknown> = input !== null && typeof input === 'object' ? (input as Record<string, unknown>) : {}
  const url = raw.url === undefined || raw.url === null || raw.url === '' ? DEFAULT_URL : String(raw.url).trim()
  let parsed: URL | undefined
  try { parsed = new URL(url) } catch { parsed = undefined }
  if (parsed === undefined || (parsed.protocol !== 'https:' && parsed.protocol !== 'http:')) {
    throw new TypeError(`yellowurl-ami: url must be an http(s) URL, got ${JSON.stringify(url)}`)
  }
  const toolLoading = raw.toolLoading === undefined || raw.toolLoading === null ? DEFAULT_TOOL_LOADING : raw.toolLoading
  if (toolLoading !== 'eager' && toolLoading !== 'on-demand') {
    throw new TypeError(`yellowurl-ami: toolLoading must be "eager" or "on-demand", got ${JSON.stringify(raw.toolLoading)}`)
  }
  return { url, toolLoading }
}

/**
 * Register the Ami server, its naming guidance, and (while the account registry runs) its Plugins page account;
 * all are withdrawn when the plugin unloads.
 * @param ctx Context carrying the MCP manager and system prompt.
 * @param config Raw row config: `{ url?, toolLoading? }`.
 * @throws when another configured or registered server already uses the `ami` name or credential key, or config is invalid.
 */
export function apply(ctx: Context, config?: unknown): void {
  const resolved = normalizeConfig(config)
  ctx.mcpManager.register(SERVER_NAME, {
    transport: 'streamable-http',
    url: resolved.url,
    oauth: { credentialKey: CREDENTIAL_KEY },
    toolLoading: resolved.toolLoading,
  })
  // Sections at one order sort by name, so `ami` precedes every `mcp…` server section.
  ctx.systemPrompt.section({
    name: SERVER_NAME,
    order: ctx.systemPrompt.getSectionOrder('MCP_SERVERS'),
    text: GUIDANCE,
  })
  ctx.inject(['mcpAccounts'], (scope) => {
    scope.effect(
      () => scope.mcpAccounts.register({ server: SERVER_NAME, packageName: PACKAGE_NAME, copy: COPY }),
      'yellowurl-ami: Plugins page account',
    )
  })
}
