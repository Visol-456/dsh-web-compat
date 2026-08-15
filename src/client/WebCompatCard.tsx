/**
 * Minimal status card for the Settings > Web 兼容 section.
 *
 * It shows whether the current page is a secure context and where
 * `crypto.randomUUID` comes from (native, polyfilled, or unavailable).
 * Inline styles only; no CSS module is needed for this small card.
 *
 * @module @visol-456/dsh-web-compat/client/web-compat-card
 */

import type { CSSProperties } from 'react'
import type { WebCompatKey } from './locales.ts'

/** Injected dependencies of the settings section. */
export interface WebCompatCardInjected {
  /** Section copy. */
  t: (key: WebCompatKey, params?: Record<string, unknown>) => string
  /** Result captured when the client bundle first loaded. */
  source: 'native' | 'polyfilled' | 'unavailable'
}

/** Props delivered by the slot outlet: the inject face spread flat. */
export type WebCompatCardProps = Partial<WebCompatCardInjected>

const cardStyle: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
  padding: '16px 20px',
  border: '1px solid #e5e7eb',
  borderRadius: '12px',
  background: '#ffffff',
  maxWidth: '720px',
}

const rowStyle: CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  gap: '16px',
  padding: '8px 0',
  borderBottom: '1px solid #f3f4f6',
}

const labelStyle: CSSProperties = {
  fontWeight: 600,
  color: '#374151',
}

const valueStyle: CSSProperties = {
  color: '#111827',
  textAlign: 'right',
}

const descriptionStyle: CSSProperties = {
  margin: 0,
  fontSize: '13px',
  lineHeight: 1.5,
  color: '#6b7280',
}

/**
 * The settings section body.
 * @param props - injected t/source plus the fallback-less render seat.
 */
export function WebCompatCard({ t, source }: WebCompatCardProps) {
  if (t === undefined) return null

  const isSecureContext = typeof window !== 'undefined' && window.isSecureContext === true
  const sourceLabel = source === 'polyfilled'
    ? t('sourcePolyfilled')
    : source === 'native'
      ? t('sourceNative')
      : t('sourceUnavailable')

  return (
    <div style={cardStyle}>
      <h2 style={{ margin: 0, fontSize: '18px', color: '#111827' }}>{t('title')}</h2>
      <p style={{ margin: 0, fontSize: '14px', lineHeight: 1.6, color: '#4b5563' }}>{t('subtitle')}</p>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={rowStyle}>
          <span style={labelStyle}>{t('secureContext')}</span>
          <span style={valueStyle}>{isSecureContext ? t('yes') : t('no')}</span>
        </div>
        <div style={{ ...rowStyle, borderBottom: 'none' }}>
          <span style={labelStyle}>{t('randomUUIDSource')}</span>
          <span style={valueStyle}>{sourceLabel}</span>
        </div>
      </div>
      <p style={descriptionStyle}>{t('description')}</p>
    </div>
  )
}
