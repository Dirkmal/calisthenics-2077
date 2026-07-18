/**
 * `crypto.randomUUID()` only exists in secure contexts (https, or localhost).
 * Testing over plain HTTP at a LAN IP — e.g. opening the phone-testing URL
 * before deploying — is not a secure context, so this falls back to a
 * Math.random()-based UUID v4 there. IDs are just Dexie primary keys, not a
 * security boundary, so the weaker randomness source is fine.
 */
export function generateId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function' && window.isSecureContext) {
    return crypto.randomUUID()
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (char) => {
    const random = (Math.random() * 16) | 0
    const value = char === 'x' ? random : (random & 0x3) | 0x8
    return value.toString(16)
  })
}
