// Beta enrollment through Netlify Forms, as the original homepage form did.
// Netlify registers `beta-signups` at deploy from the static HTML: the visible
// form in /beta/ and a hidden copy on the homepage (BetaFormDefinition). The
// form submits URL-encoded fields to `/`, where that copy lives, and Netlify
// confirms a saved submission with a 2xx. The field names below must match
// the static markup; tests/browser.test.mjs checks the built pages.

export const formName = 'beta-signups'
export const honeypotName = 'bot-field'
export const emailName = 'email'
export const refName = 'ref'
export const maxEmailLength = 254
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** The same normalization as the legacy signup API: trimmed and lowercased. */
export function normalizeEmail(value: string) {
  return value.trim().toLowerCase()
}

export type EmailProblem = 'missing' | 'invalid' | 'too-long'

export function checkEmail(value: string): EmailProblem | null {
  const email = normalizeEmail(value)
  if (!email) return 'missing'
  if (email.length > maxEmailLength) return 'too-long'
  if (!emailPattern.test(email)) return 'invalid'
  return null
}

export type SubmitResult = 'success' | 'network' | 'server' | 'rate-limited'

/** `ref` is where the visitor's link was shared, such as whatsapp, or empty. */
export function encodeSubmission(email: string, honeypot = '', ref = '') {
  return new URLSearchParams({ 'form-name': formName, [honeypotName]: honeypot, [emailName]: normalizeEmail(email), [refName]: ref }).toString()
}

export async function submitEnrollment(email: string, honeypot = '', send: typeof fetch = fetch, ref = ''): Promise<SubmitResult> {
  let response: Response
  try {
    response = await send('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: encodeSubmission(email, honeypot, ref),
    })
  } catch {
    return 'network'
  }
  if (response.ok) return 'success'
  return response.status === 429 ? 'rate-limited' : 'server'
}

// Netlify Forms keeps every submission and can't report a repeat, so this
// browser remembers a one-way hash of each address it has enrolled. Nothing
// readable is stored, and nothing leaves the device.
const storageKey = 'tunga-beta-enrolled'

async function fingerprint(email: string) {
  if (!globalThis.crypto?.subtle) return null
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`tunga-beta:${normalizeEmail(email)}`))
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('')
}

function readHashes(): string[] {
  try {
    const value = JSON.parse(localStorage.getItem(storageKey) || '[]')
    return Array.isArray(value) ? value.filter(item => typeof item === 'string') : []
  } catch {
    return []
  }
}

export async function wasEnrolledHere(email: string) {
  const hash = await fingerprint(email).catch(() => null)
  return hash !== null && readHashes().includes(hash)
}

export async function rememberEnrollment(email: string) {
  try {
    const hash = await fingerprint(email)
    if (!hash) return
    const hashes = readHashes()
    if (!hashes.includes(hash)) localStorage.setItem(storageKey, JSON.stringify([...hashes, hash].slice(-10)))
  } catch {}
}
