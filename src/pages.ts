// The pages served from the homepage's HTML template, prerendered by
// scripts/build.mjs. Paths end in a slash: Netlify redirects the bare path.
export type Page = 'home' | 'policy' | 'about' | 'partners'

export const pagePaths = { home: '/', policy: '/privacy-policy/', about: '/about/', partners: '/partners/' } satisfies Record<Page, string>

export function pageFor(path: string): Page {
  const normalized = path.replace(/\/?$/, '/')
  return (Object.keys(pagePaths) as Page[]).find(page => pagePaths[page] === normalized) ?? 'home'
}
