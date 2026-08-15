/**
 * UUID v4 polyfill for non-secure browser contexts.
 *
 * Browsers only expose `crypto.randomUUID()` in secure contexts
 * (https, localhost, 127.0.0.1). Plain-http LAN access such as
 * `http://192.168.3.2:3080` is not a secure context, so the official
 * conversation UI crashes when it calls `crypto.randomUUID()` while adding
 * image attachments. `crypto.getRandomValues()` is available in non-secure
 * contexts, so it is used as the entropy source for a standards-compliant
 * UUID v4 fallback.
 *
 * @module @visol-456/dsh-web-compat/polyfill
 */

export type RandomUUIDSource = 'native' | 'polyfilled' | 'unavailable'

/** Minimal structural shape of the Web Crypto object used by this polyfill. */
interface WebCompatibleCrypto {
  randomUUID?: () => string
  getRandomValues?: <T extends ArrayBufferView>(array: T) => T
}

/** Build a UUID v4 string from 16 random bytes. */
function uuidv4FromBytes(bytes: Uint8Array): string {
  // Version 4: RFC 4122 section 4.4.
  bytes[6] = (bytes[6] & 0x0f) | 0x40
  // Variant 10xx: RFC 4122 section 4.1.1.
  bytes[8] = (bytes[8] & 0x3f) | 0x80

  const hex = Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('')
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`
}

/**
 * Ensure `globalThis.crypto.randomUUID` exists.
 *
 * - If a native implementation is present it is left untouched.
 * - Otherwise a UUID v4 implementation backed by `crypto.getRandomValues`
 *   is installed when possible.
 * - If neither API is available the function returns `'unavailable'`
 *   without throwing.
 *
 * @returns which implementation is active after the call.
 */
export function polyfillRandomUUID(): RandomUUIDSource {
  const cryptoObject = globalThis.crypto as WebCompatibleCrypto | undefined
  if (cryptoObject && typeof cryptoObject.randomUUID === 'function') {
    return 'native'
  }

  if (!cryptoObject || typeof cryptoObject.getRandomValues !== 'function') {
    return 'unavailable'
  }

  const getRandomValues = cryptoObject.getRandomValues
  if (typeof getRandomValues !== 'function') {
    return 'unavailable'
  }
  // Native Web Crypto methods require `this` to be the Crypto instance.
  // Binding here avoids "TypeError: Illegal invocation" when the polyfilled
  // randomUUID is called from the official UI.
  const boundGetRandomValues = getRandomValues.bind(cryptoObject)

  const randomUUID = (): string => {
    const bytes = new Uint8Array(16)
    boundGetRandomValues(bytes)
    return uuidv4FromBytes(bytes)
  }

  try {
    Object.defineProperty(cryptoObject, 'randomUUID', {
      configurable: true,
      enumerable: true,
      writable: true,
      value: randomUUID,
    })
  } catch {
    // Some older browsers expose a non-extensible Crypto instance. Try the
    // simple assignment as a last resort before giving up.
    try {
      ;(cryptoObject as unknown as { randomUUID?: () => string }).randomUUID = randomUUID
    } catch {
      return 'unavailable'
    }
  }

  return typeof cryptoObject.randomUUID === 'function' ? 'polyfilled' : 'unavailable'
}
