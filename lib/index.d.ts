/**
 * Public types of the 艾米AI找客户 DeepSeek Harness connector plugin.
 * @module dsh-yellowurl-ami-lobsterai
 */

/** Connection settings of the managed server entry. */
export interface Config {
  /** Streamable HTTP MCP endpoint; defaults to `https://api.yellowurl.cn/mcp`. */
  url: string
  /** `on-demand` (default) keeps the Ami tools hidden from each agent until it loads them; `eager` sends all of them. */
  toolLoading: 'eager' | 'on-demand'
}

/** Input before defaults. */
export type ConfigInput = Partial<Config>

/** Cordis plugin name. */
export declare const name: 'yellowurl-ami'

/** Required services: the MCP manager and the system prompt. */
export declare const inject: readonly ['mcpManager', 'systemPrompt']

/** Resolve row config to {@link Config}, applying defaults and rejecting a bad `toolLoading`. */
export declare function normalizeConfig(input?: unknown): Config

/**
 * Register the Ami server, its naming guidance, and its Plugins page account.
 * @param ctx Context carrying the MCP manager and system prompt.
 * @param config Raw row config: `{ url?, toolLoading? }`.
 */
export declare function apply(ctx: unknown, config?: unknown): void
