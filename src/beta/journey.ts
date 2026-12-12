// Where /beta/ sends people to join the Google Play closed test, and how it
// spots in-app browsers. Joining happens entirely on Google: the site can't
// see group membership, the testing opt-in or installs.

/** Step 01: the beta testers group. Membership is what gives tester access. */
export const joinUrl = 'https://groups.google.com/g/tunga-beta-testers'
/** Step 02: Google Play's closed-testing opt-in, which then offers the install. */
export const optInUrl = 'https://play.google.com/apps/testing/tech.corecrest.tunga'
/** For existing testers: tunga's Google Play listing. */
export const playUrl = 'https://play.google.com/store/apps/details?id=tech.corecrest.tunga'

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
