/**
 * Web-compat UI copy. The namespace is `web-compat`; the harness locale
 * service registers one dictionary per locale and binds the `t` seat from the
 * registration's `locale:` field.
 * @module @visol-456/dsh-web-compat/client/locales
 */

export const en = {
  nav: 'Web 兼容',
  title: 'Web compatibility',
  subtitle: 'Status of crypto.randomUUID in this browser context. On plain-http LAN access the polyfill is installed automatically so image attachments no longer crash the official conversation UI.',
  secureContext: 'Secure context',
  yes: 'Yes',
  no: 'No',
  randomUUIDSource: 'crypto.randomUUID source',
  sourceNative: 'Native',
  sourcePolyfilled: 'Polyfilled (UUID v4 via crypto.getRandomValues)',
  sourceUnavailable: 'Unavailable',
  description: 'If this page shows “Polyfilled”, the web-compat bundle already installed a standards-compliant UUID v4 fallback before the official UI could call crypto.randomUUID().',
}

export const zh = {
  nav: 'Web 兼容',
  title: 'Web 兼容',
  subtitle: '当前浏览器上下文中 crypto.randomUUID 的状态。通过纯 http 局域网访问时，插件会自动安装 polyfill，避免官方会话界面添加图片附件时崩溃。',
  secureContext: '安全上下文',
  yes: '是',
  no: '否',
  randomUUIDSource: 'crypto.randomUUID 来源',
  sourceNative: '原生',
  sourcePolyfilled: 'Polyfill（基于 crypto.getRandomValues 的 UUID v4）',
  sourceUnavailable: '不可用',
  description: '如果本页显示“Polyfill”，说明 web-compat bundle 已在官方 UI 调用 crypto.randomUUID() 之前安装了符合标准的 UUID v4 回退实现。',
}

export type WebCompatKey = keyof typeof zh
