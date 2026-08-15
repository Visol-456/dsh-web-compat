/**
 * Node half of @visol-456/dsh-web-compat.
 *
 * The actual fix lives in the client half: the bundle calls
 * `polyfillRandomUUID()` at module top level so `crypto.randomUUID` exists
 * before any official UI interaction can crash on non-secure LAN HTTP. This
 * node half only exists to satisfy the cordis plugin format and to make the
 * installed plugin visible in server logs.
 *
 * @module @visol-456/dsh-web-compat
 */

import type { Context } from '@deepseek-ai/cordis'

export const name = 'web-compat'

/**
 * Install the node half of the compatibility plugin.
 * @param ctx - plugin context.
 */
export function apply(ctx: Context): void {
  ctx.logger.info('web-compat: node half loaded; client polyfill is injected via dsh.client')
}
