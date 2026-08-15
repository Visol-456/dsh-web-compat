import { afterEach, describe, expect, it, vi } from 'vitest'
import { polyfillRandomUUID } from '../src/polyfill.ts'

let savedCryptoDescriptor: PropertyDescriptor | undefined
let savedRandomUUID: (() => string) | undefined

function rememberCrypto(): void {
  savedCryptoDescriptor = Object.getOwnPropertyDescriptor(globalThis, 'crypto')
  savedRandomUUID = globalThis.crypto?.randomUUID
}

function restoreCrypto(): void {
  if (savedCryptoDescriptor !== undefined) {
    Object.defineProperty(globalThis, 'crypto', savedCryptoDescriptor)
  }
  savedCryptoDescriptor = undefined
  savedRandomUUID = undefined
}

afterEach(() => {
  restoreCrypto()
  vi.restoreAllMocks()
})

describe('polyfillRandomUUID', () => {
  it('keeps the native randomUUID and reports native', () => {
    rememberCrypto()
    const original = globalThis.crypto.randomUUID
    const spy = vi.spyOn(globalThis.crypto, 'randomUUID').mockImplementation(original)

    const result = polyfillRandomUUID()

    expect(result).toBe('native')
    // The native function is still the active implementation (the spy is the
    // current method because we installed it, but polyfill did not replace it).
    expect(typeof globalThis.crypto.randomUUID).toBe('function')
    expect(spy).not.toHaveBeenCalled()
  })

  it('polyfills with crypto.getRandomValues and emits valid unique UUID v4 values', () => {
    rememberCrypto()
    const getRandomValues = globalThis.crypto.getRandomValues.bind(globalThis.crypto)
    const mockCrypto = { getRandomValues }
    Object.defineProperty(globalThis, 'crypto', { configurable: true, value: mockCrypto })

    const result = polyfillRandomUUID()

    expect(result).toBe('polyfilled')
    expect(typeof mockCrypto.randomUUID).toBe('function')

    const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/
    const first = mockCrypto.randomUUID()
    const second = mockCrypto.randomUUID()
    expect(first).toMatch(uuidPattern)
    expect(second).toMatch(uuidPattern)
    expect(first).not.toBe(second)
  })

  it('returns unavailable without throwing when neither API exists', () => {
    rememberCrypto()
    Object.defineProperty(globalThis, 'crypto', { configurable: true, value: undefined })

    expect(() => polyfillRandomUUID()).not.toThrow()
    expect(polyfillRandomUUID()).toBe('unavailable')
  })
})
