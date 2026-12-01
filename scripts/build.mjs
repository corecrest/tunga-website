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
  const siteUrl = process.env.VITE_SITE_URL || VITE_SITE_URL
  let html = template
  if (siteUrl) {
    const origin = new URL(siteUrl)
    if (origin.protocol !== 'https:') throw new Error('VITE_SITE_URL must be an HTTPS URL')
    const image = new URL('/social-preview.png', origin).href.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
    html = template.replace('content="/social-preview.png"', `content="${image}"`)
  }
  await writeFile(file, prerender(html, '/'))

  const policyTitle = 'tunga privacy policy'
  const policyDescription = 'The privacy policy for the tunga Android app by CoreCrest. Learn what tunga reads, what it keeps, and what leaves your phone.'
  const policyCanonical = 'https://tunga.corecrest.tech/privacy-policy'
  const policyTemplate = html
    .replace(/<title>[^<]*<\/title>/, `<title>${policyTitle}</title>\n    <link rel="canonical" href="${policyCanonical}">`)
    .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*"/g, `$1${policyDescription}"`)
    .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${policyTitle}"`)
  const policyDirectory = new URL('../dist/privacy-policy/', import.meta.url)
  await mkdir(policyDirectory, { recursive: true })
  await writeFile(new URL('index.html', policyDirectory), prerender(policyTemplate, '/privacy-policy'))

  // The beta page has its own HTML entry, with absolute share and canonical URLs.
  const betaFile = new URL('../dist/beta/index.html', import.meta.url)
  const betaTemplate = await readFile(betaFile, 'utf8')
  await writeFile(betaFile, betaTemplate.replace('<div id="root"></div>', () => `<div id="root">${renderBeta()}</div>`))
} finally {
  await rm(renderDirectory, { recursive: true, force: true })
}
