// The three enrollment steps on /beta/, where they send people, the progress
// kept in this browser, and in-app browser detection. Steps 02 and 03 happen
// on Google: the site can't see group membership, the testing opt-in or
// installs, so step 02 moves on when the person says they've joined.

/** Step 01: the beta testers group. Membership is what gives tester access. */
export const joinUrl = 'https://groups.google.com/g/tunga-beta-testers'
/** Step 02: Google Play's closed-testing opt-in, which then offers the install. */
export const optInUrl = 'https://play.google.com/apps/testing/tech.corecrest.tunga'
/** For existing testers: tunga's Google Play listing. */
export const playUrl = 'https://play.google.com/store/apps/details?id=tech.corecrest.tunga'

export type Step = 1 | 2 | 3
export const steps: { step: Step; title: string }[] = [
  { step: 1, title: 'Register' },
  { step: 2, title: 'Join the beta testers' },
  { step: 3, title: 'Get tunga' },
]

/** The open step, and the furthest one reached, which can be reopened. */
export type Journey = { step: Step; reached: Step }
export const start: Journey = { step: 1, reached: 1 }

// Two step numbers, never the email.
const storageKey = 'tunga-beta-journey'
const isStep = (value: unknown): value is Step => value === 1 || value === 2 || value === 3

export function loadJourney(): Journey {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || 'null')
    if (isStep(saved?.step) && isStep(saved?.reached) && saved.step <= saved.reached) return { step: saved.step, reached: saved.reached }
  } catch {}
  return start
}

export function saveJourney(journey: Journey) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(journey))
  } catch {}
}

/** Opens a step, keeping the furthest one reached. */
export function goTo(journey: Journey, step: Step): Journey {
  return { step, reached: Math.max(journey.reached, step) as Step }
}

/**
 * Social apps such as TikTok, Instagram and Facebook open links in their own
 * browser, where Google sign-in can fail. WhatsApp and Telegram usually hand
 * links to the phone's browser, so they aren't listed.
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
