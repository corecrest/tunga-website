import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build, loadEnv } from 'vite'

await build()

const renderDirectory = await mkdtemp(fileURLToPath(new URL('../node_modules/.tunga-render-', import.meta.url)))
try {
  await build({
    build: {
      ssr: 'src/entry-server.tsx',
      outDir: renderDirectory,
      copyPublicDir: false,
      rollupOptions: { output: { entryFileNames: 'render.mjs' } },
    },
  })
  const { render, renderBeta } = await import(pathToFileURL(join(renderDirectory, 'render.mjs')).href)
  const file = new URL('../dist/index.html', import.meta.url)
  const template = await readFile(file, 'utf8')
  const prerender = (page, path) => page.replace('<div id="root"></div>', () => `<div id="root">${render(path)}</div>`)
  const { VITE_SITE_URL } = loadEnv('production', process.cwd())
  const origin = new URL(process.env.VITE_SITE_URL || VITE_SITE_URL || 'https://tunga.corecrest.tech')
  if (origin.protocol !== 'https:') throw new Error('VITE_SITE_URL must be an HTTPS URL')
  // Share previews and search engines need absolute URLs.
  const absolute = path => new URL(path, origin).href.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
  const pageUrl = path => `<link rel="canonical" href="${absolute(path)}">\n    <meta property="og:url" content="${absolute(path)}">`
  const html = template.replace('content="/social-preview.png"', `content="${absolute('/social-preview.png')}"`)
  await writeFile(file, prerender(html.replace(/(<title>[^<]*<\/title>)/, `$1\n    ${pageUrl('/')}`), '/'))

  // Pages that reuse the homepage's HTML with their own title and description.
  const pages = [
    { path: '/privacy-policy/', title: 'tunga privacy policy', description: 'The privacy policy for the tunga Android app by CoreCrest. Learn what tunga reads, what it keeps, and what leaves your phone.' },
    { path: '/about/', title: 'About tunga | Made for money. Built for life.', description: 'tunga is a privacy-first personal finance app built in Rwanda by CoreCrest, helping people understand, plan and manage their money with confidence.' },
    { path: '/partners/', title: 'Partner with tunga', description: 'Work with tunga, a privacy-first financial wellness platform designed for African digital economies, starting with Rwanda. Get in touch with CoreCrest.' },
  ]
  for (const { path, title, description } of pages) {
    const page = html
      .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>\n    ${pageUrl(path)}`)
      .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*"/g, `$1${description}"`)
      .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${title}"`)
    const directory = new URL(`../dist${path}`, import.meta.url)
    await mkdir(directory, { recursive: true })
    await writeFile(new URL('index.html', directory), prerender(page, path))
  }

  // The beta page has its own HTML entry, with absolute share and canonical URLs.
  const betaFile = new URL('../dist/beta/index.html', import.meta.url)
  const betaTemplate = await readFile(betaFile, 'utf8')
  await writeFile(betaFile, betaTemplate.replace('<div id="root"></div>', () => `<div id="root">${renderBeta()}</div>`))
} finally {
  await rm(renderDirectory, { recursive: true, force: true })
}
