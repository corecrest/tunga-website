// Makes the beta page's delivery images from the original screenshots and
// renders its social preview. Run with `npm run beta:assets` after changing a
// screenshot or scripts/og/beta-social.html. The PNG sources stay in screenshots/.
import { mkdir, writeFile } from 'node:fs/promises'
import { launch } from './chrome.mjs'
import { serve } from './serve.mjs'

const screens = ['home', 'accounts', 'activity', 'insights', 'pay', 'beneficiaries', 'planned-payments', 'budgets', 'to-spend', 'goals', 'loans', 'transaction']
const widths = [720, 540]

const server = await serve(new URL('..', import.meta.url).pathname)
const chrome = await launch()
try {
  const page = await chrome.newPage({ width: 1200, height: 630 })
  await page.goto(`${server.url}/scripts/og/beta-social.html`)
  await mkdir(new URL('../public/screens/beta/', import.meta.url), { recursive: true })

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
    const name = width === 720 ? `${id}.webp` : `${id}-${width}.webp`
    await writeFile(new URL(`../public/screens/beta/${name}`, import.meta.url), bytes)
    console.log(`${name} ${(bytes.length / 1024).toFixed(0)} KB`)
  }

  await page.waitFor('document.documentElement.dataset.ready === "true"')
  await writeFile(new URL('../public/beta-social.png', import.meta.url), await page.screenshot())
  console.log('beta-social.png')
} finally {
  await chrome.close()
  await server.close()
}
