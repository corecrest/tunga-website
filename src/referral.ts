// Where a visitor's link was shared, from `?ref=` (such as ?ref=whatsapp), so
// beta enrollment events (../track.ts) can say where they came from. It's kept
// for this tab only, so it survives moving from / to /beta/, and taken out of
// the address bar so a link copied onward doesn't carry it. Nothing else is
// recorded about the visit.

const storageKey = 'tunga-ref'

/** Lowercase letters, digits, - and _, up to 40 characters; anything else is dropped. */
export function cleanRef(value: string | null | undefined) {
  const ref = (value ?? '').trim().toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40)
  return ref || null
}

export function captureRef() {
  try {
    const url = new URL(window.location.href)
    if (!url.searchParams.has('ref')) return
    const ref = cleanRef(url.searchParams.get('ref'))
    if (ref) sessionStorage.setItem(storageKey, ref)
    url.searchParams.delete('ref')
    history.replaceState(history.state, '', `${url.pathname}${url.search}${url.hash}`)
  } catch {}
}

export function storedRef() {
  try {
    return cleanRef(sessionStorage.getItem(storageKey)) ?? ''
  } catch {
    return ''
  }
}
