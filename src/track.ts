// Privacy-conscious counts for beta enrollment on /beta/. Each event is
// announced in the page as a `tunga:track` DOM event (tests read it), and is
// sent only when VITE_PLAUSIBLE_DOMAIN is set at build time, to Plausible's
// cookieless events API (or a self-hosted one at VITE_PLAUSIBLE_HOST).
//
// What's sent: the event name, the page address without its query or hash,
// and short labels: the share source from ?ref=. Never an email address or
// anything about money. beta_registration_completed means Netlify confirmed a
// new registration. A click is only a click: Google Groups knows who joined,
// and Google Play Console knows who opted in and installed.
import { storedRef } from './referral'

export type BetaEvent =
  | 'beta_registration_completed'
  | 'beta_join_clicked'
  | 'beta_optin_clicked'
  | 'beta_download_clicked'
  | 'beta_troubleshooting_opened'

const domain = import.meta.env.VITE_PLAUSIBLE_DOMAIN as string | undefined
const host = ((import.meta.env.VITE_PLAUSIBLE_HOST as string | undefined) || 'https://plausible.io').replace(/\/+$/, '')

/** Whether events leave the browser, which the privacy notice says. */
export const analyticsEnabled = Boolean(domain)

export function track(name: BetaEvent) {
  const props = { ref: storedRef() || 'none' }
  try {
    window.dispatchEvent(new CustomEvent('tunga:track', { detail: { name, props } }))
    if (!domain) return
    // text/plain keeps this a simple request, as Plausible's own script sends it.
    fetch(`${host}/api/event`, {
      method: 'POST',
      keepalive: true,
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify({ name, url: `${location.origin}${location.pathname}`, domain, props }),
    }).catch(() => {})
  } catch {}
}
