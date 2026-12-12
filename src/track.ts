// Privacy-conscious counts for the beta enrollment journey. Each event is
// announced in the page as a `tunga:track` DOM event (tests read it), and is
// sent only when VITE_PLAUSIBLE_DOMAIN is set at build time, to Plausible's
// cookieless events API (or a self-hosted one at VITE_PLAUSIBLE_HOST).
//
// What's sent: the event name, the page address without its query or hash,
// and a few short labels: the share source from ?ref= and where a link was.
// Never an email address or anything about money. A *_link_clicked event
// means a link was clicked; it doesn't mean the person joined the group,
// opted in or installed the app, which only Google can see.
import { storedRef } from './referral'

export type BetaEvent =
  | 'beta_registration_completed'
  | 'beta_group_link_clicked'
  | 'beta_optin_link_clicked'
  | 'beta_download_link_clicked'

const domain = import.meta.env.VITE_PLAUSIBLE_DOMAIN as string | undefined
const host = ((import.meta.env.VITE_PLAUSIBLE_HOST as string | undefined) || 'https://plausible.io').replace(/\/+$/, '')

/** Whether events leave the browser, which the privacy notice says. */
export const analyticsEnabled = Boolean(domain)

/** Short labels only: lowercase letters, digits, - and _. */
const label = (value: string) => value.toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40)

export function track(name: BetaEvent, props: Record<string, string> = {}) {
  const clean: Record<string, string> = { ref: storedRef() || 'none' }
  for (const [key, value] of Object.entries(props)) clean[label(key)] = label(value)
  try {
    window.dispatchEvent(new CustomEvent('tunga:track', { detail: { name, props: clean } }))
    if (!domain) return
    // text/plain keeps this a simple request, as Plausible's own script sends it.
    fetch(`${host}/api/event`, {
      method: 'POST',
      keepalive: true,
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify({ name, url: `${location.origin}${location.pathname}`, domain, props: clean }),
    }).catch(() => {})
  } catch {}
}
