// Where someone is in the two-step beta enrollment (register, then install),
// kept in this browser so a reload or a return visit picks up where they left
// off. It holds two step numbers and nothing else: no email, and nothing about
// Google.

export const playUrl = 'https://play.google.com/store/apps/details?id=tech.corecrest.tunga'
export const feedbackUrl = 'mailto:info@corecrest.tech?subject=tunga%20beta%20feedback'

export type Step = 1 | 2
export const steps: { step: Step; label: string }[] = [
  { step: 1, label: 'Register' },
  { step: 2, label: 'Install tunga' },
]

/** The step on screen, and the furthest one reached, which can be revisited. */
export type Journey = { step: Step; reached: Step }
export const start: Journey = { step: 1, reached: 1 }

const storageKey = 'tunga-beta-journey'
// Progress saved by the earlier four-step journey (steps 1 to 4) counts as
// registered from step 2 on.
const toStep = (value: unknown): Step | null => value === 1 ? 1 : value === 2 || value === 3 || value === 4 ? 2 : null

export function loadJourney(): Journey {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || 'null')
    const step = toStep(saved?.step), reached = toStep(saved?.reached)
    if (step && reached && step <= reached) return { step, reached }
  } catch {}
  return start
}

export function saveJourney(journey: Journey) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(journey))
  } catch {}
}

/** Moves to a step, keeping the furthest one reached. */
export function goTo(journey: Journey, step: Step): Journey {
  return { step, reached: Math.max(journey.reached, step) as Step }
}

/**
 * Social apps such as Instagram, Facebook and TikTok open links in their own
 * browser, where Google Play may not open or let people sign in. WhatsApp and Telegram
 * usually hand links to the phone's browser, so they aren't listed.
 */
export function isInAppBrowser(userAgent: string) {
  return /FBAN|FBAV|FB_IAB|FBIOS|Instagram|musical_ly|TikTok|Bytedance|Snapchat|LinkedInApp|Twitter|Line\/|; wv\)/i.test(userAgent)
}

export const isAndroid = (userAgent: string) => /Android/i.test(userAgent)

/** This page in Chrome on Android, with the share source kept. */
export function chromeIntentUrl(pageUrl: string) {
  const url = new URL(pageUrl)
  return `intent://${url.host}${url.pathname}${url.search}#Intent;scheme=https;package=com.android.chrome;end`
}
