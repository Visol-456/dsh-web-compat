/**
 * Client half of @visol-456/dsh-web-compat.
 *
 * The module top-level `polyfillRandomUUID()` call is the actual fix: it runs
 * as soon as this bundle is loaded by the web shell, before any official UI
 * interaction can call `crypto.randomUUID()` and crash on a non-secure LAN
 * HTTP context. The same module also registers a small Settings section that
 * shows the current secure-context status and where `randomUUID` comes from.
 *
 * @module @visol-456/dsh-web-compat/client
 */

import type { ClientContext } from '@deepseek-ai/dsh-client-runtime/client'
// Type-only: pulls the settings.section slot declaration into this program.
import type {} from '@deepseek-ai/dsh-client-ui-settings/client'
// Type-only: pulls the ctx.locale Context merge into this program.
import type {} from '@deepseek-ai/dsh-client-locale/client'
import { polyfillRandomUUID, type RandomUUIDSource } from '../polyfill.ts'
import { WebCompatCard, type WebCompatCardInjected } from './WebCompatCard.tsx'
import { zh, en, type WebCompatKey } from './locales.ts'

export type { RandomUUIDSource } from '../polyfill.ts'
export type { WebCompatCardInjected, WebCompatCardProps } from './WebCompatCard.tsx'
export type { WebCompatKey } from './locales.ts'
export { polyfillRandomUUID } from '../polyfill.ts'

declare module '@deepseek-ai/dsh-client-ui-slots' {
  interface LocaleNamespaceMap {
    /** The web compatibility page copy. */
    'web-compat': WebCompatKey
  }
}

/** Dictionary namespace owned by this plugin. */
const NS = 'web-compat'

/** Required services: slots and locale for the settings section. */
export const inject = ['slots', 'locale']

/**
 * Run the polyfill immediately on bundle load. This assignment is a module
 * side effect, which is intentional: it must happen before any UI code can
 * touch `crypto.randomUUID`.
 */
const randomUUIDSource: RandomUUIDSource = polyfillRandomUUID()

/**
 * Register the Settings > Web 兼容 section.
 * @param ctx - client root context.
 */
export function apply(ctx: ClientContext): void {
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'web-compat: dictionaries')

  const t = ctx.locale.bind(NS) as (key: WebCompatKey, params?: Record<string, unknown>) => string
  const injected = (): WebCompatCardInjected => ({ t, source: randomUUIDSource })

  ctx.slots.inject('settings.section', () => ctx.slots.register({
    name: 'settings.section',
    id: 'web-compat',
    order: 20,
    label: () => t('nav'),
    locale: NS,
    inject: injected,
  }, WebCompatCard))
}
