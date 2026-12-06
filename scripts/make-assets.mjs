// Makes the site's screenshot images and both social previews.
// Each screenshot in screenshots/ becomes 360, 540 and 720 px WebP files in
// public/screens/, used through screenImage() in src/ui.tsx. Run with
// `npm run assets` after changing a screenshot or a page in scripts/og/.
import { mkdir, writeFile } from 'node:fs/promises'
import { launch } from './chrome.mjs'
import { serve } from './serve.mjs'

const screens = ['home', 'accounts', 'activity', 'insights', 'pay', 'beneficiaries', 'planned-payments', 'planned-month', 'budgets', 'to-spend', 'goals', 'loans', 'transaction']
const widths = [360, 540, 720]

const server = await serve(new URL('..', import.meta.url).pathname)
const chrome = await launch()
try {
  const page = await chrome.newPage({ width: 1200, height: 630 })
  await page.goto(`${server.url}/scripts/og/beta-social.html`)
  await mkdir(new URL('../public/screens/', import.meta.url), { recursive: true })

  for (const id of screens) for (const width of widths) {
    const data = await page.evaluate(`(async () => {
      const image = new Image()
      image.src = '/screenshots/${id}.png'
      await image.decode()
      const canvas = document.createElement('canvas')
      canvas.width = ${width}
      canvas.height = Math.round(${width} * image.naturalHeight / image.naturalWidth)
      const context = canvas.getContext('2d')
      context.imageSmoothingQuality = 'high'
      context.drawImage(image, 0, 0, canvas.width, canvas.height)
      return canvas.toDataURL('image/webp', 0.86).split(',')[1]
    })()`)
    const bytes = Buffer.from(data, 'base64')
    const name = `${id}-${width}.webp`
    await writeFile(new URL(`../public/screens/${name}`, import.meta.url), bytes)
    console.log(`${name} ${(bytes.length / 1024).toFixed(0)} KB`)
  }

  for (const [template, output] of [['beta-social', 'beta-social'], ['home-social', 'social-preview']]) {
    await page.goto(`${server.url}/scripts/og/${template}.html`)
    await page.waitFor('document.documentElement.dataset.ready === "true"')
    await writeFile(new URL(`../public/${output}.png`, import.meta.url), await page.screenshot())
    console.log(`${output}.png`)
  }
} finally {
  await chrome.close()
  await server.close()
}
