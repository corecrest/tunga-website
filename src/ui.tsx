export type IconName = 'arrow' | 'back' | 'down' | 'diagonal' | 'lock' | 'chevron' | 'check'

export function Icon({ name = 'arrow' }: { name?: IconName }) {
  const paths = {
    arrow: 'M4 12h15m-6-6 6 6-6 6',
    back: 'M20 12H5m6 6-6-6 6-6',
    down: 'M12 4v15m-6-6 6 6 6-6',
    diagonal: 'M5 19 19 5M7 5h12v12',
    chevron: 'm6 9 6 6 6-6',
    check: 'm5 12 4 4L19 6',
    lock: 'M6 10h12a2 2 0 0 1 2 2v8H4v-8a2 2 0 0 1 2-2Zm2 0V7a4 4 0 0 1 8 0v3m-4 4v2',
  }
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>
}

export function Wordmark({ light = false }: { light?: boolean }) {
  return <img className="wordmark" src={light ? '/brand/tunga-wordmark-light.svg' : '/brand/tunga-wordmark.svg'} alt="tunga" width="92" height="35" loading={light ? 'lazy' : undefined} />
}

export const betaPath = '/beta/'

const screenWidths = [360, 540, 720]

/** A screenshot's WebP files, made from screenshots/ by `npm run assets`. */
export function screenImage(id: string) {
  return {
    src: `/screens/${id}-720.webp`,
    srcSet: screenWidths.map(width => `/screens/${id}-${width}.webp ${width}w`).join(', '),
  }
}
