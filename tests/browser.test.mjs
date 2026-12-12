// Browser tests against the production build in dist/ (run `npm run build` first,
// or `npm test`). Form posts are intercepted in Chrome, so nothing reaches Netlify.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { after, before, describe, test } from 'node:test'
import { setTimeout as delay } from 'node:timers/promises'
import { launch } from '../scripts/chrome.mjs'
import { serve } from '../scripts/serve.mjs'
import { encodeSubmission } from '../src/enrollment.ts'

let chrome, server

before(async () => {
  server = await serve(new URL('../dist', import.meta.url).pathname)
  chrome = await launch()
})
after(async () => {
  await chrome?.close()
  await server?.close()
})

/** Opens a page whose form posts are answered by the test. */
async function openWithBackend(path, options = {}) {
  const page = await chrome.newPage(options)
  const backend = { mode: 200, hold: false, posts: [], held: [] }
  await page.call('Fetch.enable', { patterns: [{ urlPattern: '*', requestStage: 'Request' }] })
  page.on('Fetch.requestPaused', ({ requestId, request }) => {
    if (request.method !== 'POST') return page.call('Fetch.continueRequest', { requestId }).catch(() => {})
    backend.posts.push(request.postData ?? '')
    const respond = () => backend.mode === 'offline'
      ? page.call('Fetch.failRequest', { requestId, errorReason: 'InternetDisconnected' })
      : page.call('Fetch.fulfillRequest', { requestId, responseCode: backend.mode, body: '' })
    backend.hold ? backend.held.push(respond) : respond()
  })
  await page.goto(server.url + path)
  return { page, backend }
}

/** Whether step n is the open one. */
const step = n => `document.querySelector('#join li[data-step="${n}"]')?.getAttribute('aria-current') === 'step'`

const reopen = n => `document.querySelector('#join li[data-step="${n}"] .enroll-reopen').click()`

/** Records tunga's analytics events, and keeps links to Google from opening, in this page load. */
const watchEvents = `(() => {
  window.__events = []
  addEventListener('tunga:track', event => __events.push(event.detail))
  document.addEventListener('click', event => { if (event.target.closest('a[target=_blank]')) event.preventDefault() }, true)
  return true
})()`

const clickText = label => `[...document.querySelectorAll('.bx-enroll a, .bx-enroll button, .bx-enroll summary')].find(el => el.textContent.includes(${JSON.stringify(label)})).click()`

const urls = {
  join: 'https://groups.google.com/g/tunga-beta-testers',
  optIn: 'https://play.google.com/apps/testing/tech.corecrest.tunga',
  play: 'https://play.google.com/store/apps/details?id=tech.corecrest.tunga',
}

const text = selector => `document.querySelector(${JSON.stringify(selector)})?.textContent.trim()`

async function fillAndSubmit(page, value) {
  await page.evaluate(`(() => { const input = document.querySelector('#beta-email'); input.focus(); input.select() })()`)
  await page.call('Input.insertText', { text: value })
  await page.evaluate(`document.querySelector('.beta-form button[type=submit]').click()`)
}

describe('search and share metadata', () => {
  const site = 'https://tunga\\.corecrest\\.tech'
  test('home, policy, about and partners pages have absolute canonical and share URLs', async () => {
    for (const [file, path] of [['index.html', '/'], ['privacy-policy/index.html', '/privacy-policy/'], ['about/index.html', '/about/'], ['partners/index.html', '/partners/']]) {
      const html = await readFile(new URL(`../dist/${file}`, import.meta.url), 'utf8')
      const url = `${site}${path}`
      assert.match(html, new RegExp(`<link rel="canonical" href="${url}">`), file)
      assert.match(html, new RegExp(`<meta property="og:url" content="${url}">`), file)
      assert.match(html, new RegExp(`property="og:image" content="${site}/social-preview\\.png"`), file)
    }
  })

  test('the homepage leads with the new positioning in search and share tags', async () => {
    const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8')
    assert.match(html, /<title>tunga \| Personal Finance &amp; Financial Wellness for Rwanda<\/title>/)
    assert.match(html, /<meta name="description" content="Bring your mobile money, bank accounts and cash together\./)
    for (const [file, title] of [['about/index.html', 'About tunga | Made for money. Built for life.'], ['partners/index.html', 'Partner with tunga']]) {
      const page = await readFile(new URL(`../dist/${file}`, import.meta.url), 'utf8')
      assert.ok(page.includes(`<title>${title}</title>`), file)
      assert.equal(page.match(/<link rel="canonical"/g).length, 1, `${file} has one canonical URL`)
    }
  })

  test('the homepage structured data parses and names the app', async () => {
    const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8')
    const data = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])
    const app = data['@graph'].find(item => item['@type'] === 'MobileApplication')
    assert.equal(app.name, 'tunga')
    assert.equal(app.operatingSystem, 'Android')
  })

  test('the sitemap lists only URLs that serve without a redirect', async () => {
    const sitemap = await readFile(new URL('../public/sitemap.xml', import.meta.url), 'utf8')
    assert.deepEqual([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]), ['https://tunga.corecrest.tech/', 'https://tunga.corecrest.tech/beta/', 'https://tunga.corecrest.tech/about/', 'https://tunga.corecrest.tech/partners/', 'https://tunga.corecrest.tech/privacy-policy/'])
  })
})

describe('beta page', () => {
  test('is prerendered with its content, form and metadata', async () => {
    const html = await readFile(new URL('../dist/beta/index.html', import.meta.url), 'utf8')
    assert.match(html, /<title>Join the tunga Beta — Made for Money\. Built for Life\.<\/title>/)
    assert.match(html, /<link rel="canonical" href="https:\/\/tunga\.corecrest\.tech\/beta\/">/)
    assert.match(html, /property="og:image" content="https:\/\/tunga\.corecrest\.tech\/beta-social\.png"/)
    for (const copy of ['Life is more', 'It’s the 23rd of the month.', 'But what can you confidently do with it?', 'Your money. Your business.', 'Help shape a better way to manage money.', 'Be among the first.', 'Get early access to tunga in three simple steps.', 'Register', 'Join the beta testers', 'Get tunga', 'Your Google Play email', 'Get early access', 'Already a beta tester?', 'Download or update tunga', 'Free early access. No waiting list.', 'Having trouble installing tunga?', 'How can I provide feedback?', 'Made for money. Built for life.'])
      assert.ok(html.includes(copy), `prerendered HTML contains “${copy}”`)
    for (const stale of ['on the list', 'waiting list for', 'places open', 'instant access', 'invitation or access instructions', 'when we invite you', 'Join the Android beta', 'Join the community', 'Your next chapter starts here.', 'two simple steps', 'approval'])
      assert.ok(!html.includes(stale), `no outdated wording: “${stale}”`)
    const form = html.match(/<form [^>]*>/)?.[0] ?? ''
    for (const attribute of ['name="beta-signups"', 'method="POST"', 'data-netlify="true"', 'netlify-honeypot="bot-field"']) assert.ok(form.includes(attribute), attribute)
    assert.match(html, /name="form-name" value="beta-signups"/)
  })

  test('renders with sound structure and no errors', async () => {
    const page = await chrome.newPage()
    await page.goto(`${server.url}/beta/`)
    const report = await page.evaluate(`(() => {
      const headings = [...document.querySelectorAll('h1,h2,h3,h4')].map(h => Number(h.tagName[1]))
      const skips = headings.filter((level, i) => i > 0 && level > headings[i - 1] + 1).length
      const unnamed = [...document.querySelectorAll('a,button')].filter(el => !el.closest('[hidden],[inert]') && !(el.getAttribute('aria-label') || el.textContent.trim())).length
      return {
        lang: document.documentElement.lang, h1: document.querySelectorAll('h1').length, firstHeading: headings[0], skips, unnamed,
        imagesWithoutAlt: [...document.images].filter(img => !img.hasAttribute('alt')).length,
        landmarks: ['header', 'main', 'footer'].every(tag => document.querySelector(tag)),
        label: document.querySelector('label[for=beta-email]')?.textContent,
        ids: [...document.querySelectorAll('[id]')].map(el => el.id).filter((id, i, all) => all.indexOf(id) !== i),
      }
    })()`)
    assert.deepEqual(report, { lang: 'en', h1: 1, firstHeading: 1, skips: 0, unnamed: 0, imagesWithoutAlt: 0, landmarks: true, label: 'Your Google Play email', ids: [] })
    assert.deepEqual(page.errors, [])
    await page.close()
  })

  test('links lead to real places', async () => {
    const page = await chrome.newPage()
    await page.goto(`${server.url}/beta/`)
    const links = await page.evaluate(`[...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href'))`)
    for (const href of new Set(links)) {
      if (href.startsWith('#')) assert.ok(await page.evaluate(`!!document.getElementById(${JSON.stringify(href.slice(1))})`), `${href} exists`)
      else if (href.startsWith('/')) assert.equal((await fetch(server.url + href)).status, 200, `${href} responds`)
      else if (href.startsWith('mailto:')) assert.match(href, /^mailto:info@corecrest\.tech(\?subject=[\w%.-]+)?$/)
      else assert.ok(Object.values(urls).includes(href), `${href} is an enrollment link`)
    }
    assert.equal(await page.evaluate(`document.querySelector('.bx-hero .button').getAttribute('href')`), '#join')
    assert.equal(await page.evaluate(`document.querySelector('.bx-hero .text-link').getAttribute('href')`), '#story')
    await page.close()
  })

  test('first Tab reaches the skip link with a visible focus ring', async () => {
    const page = await chrome.newPage()
    await page.goto(`${server.url}/beta/`)
    await page.call('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 })
    await page.call('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 })
    assert.equal(await page.evaluate(`document.activeElement.className`), 'skip')
    assert.notEqual(await page.evaluate(`getComputedStyle(document.activeElement).outlineStyle`), 'none')
    await page.close()
  })
})

describe('enrollment form', () => {
  test('shows validation errors without sending', async () => {
    const { page, backend } = await openWithBackend('/beta/')
    await page.evaluate(`document.querySelector('.beta-form button[type=submit]').click()`)
    await page.waitFor(`!!document.querySelector('#beta-email-error')`)
    assert.equal(await page.evaluate(text('#beta-email-error')), 'Enter your email address.')
    assert.equal(await page.evaluate(`document.querySelector('#beta-email').getAttribute('aria-invalid')`), 'true')
    assert.equal(await page.evaluate(`document.activeElement.id`), 'beta-email')
    await fillAndSubmit(page, 'not-an-email')
    await page.waitFor(`document.querySelector('#beta-email-error')?.textContent.includes('like name@example.com')`)
    assert.equal(backend.posts.length, 0)
    await page.close()
  })

  test('shows loading, sends once, and confirms only after the backend does', async () => {
    const { page, backend } = await openWithBackend('/beta/')
    backend.hold = true
    await fillAndSubmit(page, '  New.Person@Example.com ')
    await page.waitFor(`document.querySelector('.beta-form button[type=submit]').getAttribute('aria-disabled') === 'true'`)
    assert.match(await page.evaluate(text('.beta-form button[type=submit]')), /Registering…/)
    await page.evaluate(`document.querySelector('.beta-form button[type=submit]').click()`)
    await delay(150)
    assert.equal(backend.posts.length, 1, 'a second click does not send again')
    assert.equal(await page.evaluate(step(2)), false, 'no next step before the backend answers')

    await backend.held.shift()()
    await page.waitFor(step(2))
    assert.equal(await page.evaluate(text('.enroll-registered')), 'You’re registered.')
    assert.match(await page.evaluate(`document.activeElement.textContent`), /^Join the beta testers, step 2 of 3, current$/)
    const body = new URLSearchParams(backend.posts[0])
    assert.equal(body.get('form-name'), 'beta-signups')
    assert.equal(body.get('email'), 'new.person@example.com')
    assert.equal(body.get('bot-field'), '')
    assert.equal(body.get('ref'), '', 'no ref without a shared link')

    // The same address again, from this browser, is recognised without a new submission.
    await page.goto(`${server.url}/beta/`)
    await page.waitFor(step(2))
    await page.evaluate(watchEvents)
    await page.evaluate(reopen(1))
    await page.waitFor(step(1))
    await fillAndSubmit(page, 'new.person@example.com')
    await page.waitFor(step(2))
    assert.equal(await page.evaluate(text('.enroll-registered')), 'This email is already registered on this device.')
    assert.equal(backend.posts.length, 1)
    assert.deepEqual(await page.evaluate('__events'), [], 'a repeat isn’t counted as a new registration')
    await page.close()
  })

  for (const [mode, message] of [[500, 'Something went wrong on our side'], [429, 'Too many attempts'], ['offline', 'Check your connection']]) {
    test(`explains a failure (${mode}) and keeps the email`, async () => {
      const { page, backend } = await openWithBackend('/beta/')
      backend.mode = mode
      await fillAndSubmit(page, `failure-${mode}@example.com`)
      await page.waitFor(`document.querySelector('.enroll-message')?.textContent.includes(${JSON.stringify(message)})`)
      assert.equal(await page.evaluate(`document.querySelector('#beta-email').value`), `failure-${mode}@example.com`)
      assert.equal(await page.evaluate(step(2)), false)
      assert.equal(await page.evaluate(`document.querySelector('.beta-form button[type=submit]').hasAttribute('aria-disabled')`), false)
      await page.close()
    })
  }

  test('says where a shared link came from, after moving from the homepage', async () => {
    const { page, backend } = await openWithBackend('/?ref=WhatsApp%20Status')
    assert.equal(await page.evaluate(`location.pathname + location.search`), '/', 'ref is taken out of the address bar')
    await page.goto(`${server.url}/beta/`)
    await fillAndSubmit(page, 'shared@example.com')
    await page.waitFor(step(2))
    assert.equal(new URLSearchParams(backend.posts[0]).get('ref'), 'whatsappstatus')
    await page.close()
  })

  test('matches the Netlify form registered in the static HTML', async () => {
    // What Netlify parses at deploy: every beta-signups form in the built pages.
    const sent = [...new URLSearchParams(encodeSubmission('a@b.co')).keys()].sort()
    for (const file of ['index.html', 'beta/index.html']) {
      const html = await readFile(new URL(`../dist/${file}`, import.meta.url), 'utf8')
      const forms = html.match(/<form [^>]*name="beta-signups"[^>]*>[\s\S]*?<\/form>/g) ?? []
      assert.equal(forms.length, 1, `${file} has one beta-signups form`)
      const [form] = forms
      for (const attribute of ['data-netlify="true"', 'netlify-honeypot="bot-field"', 'method="POST"']) assert.ok(form.includes(attribute), `${file}: ${attribute}`)
      assert.match(form, /name="form-name" value="beta-signups"/)
      const fields = [...new Set([...form.matchAll(/<input [^>]*name="([^"]+)"/g)].map(match => match[1]))].sort()
      assert.deepEqual(fields, sent, `${file} declares exactly the fields the script sends`)
    }
  })

  test('posts to the site root, where the homepage registers the form', async () => {
    const { page, backend } = await openWithBackend('/beta/')
    const urls = []
    page.on('Network.requestWillBeSent', ({ request }) => { if (request.method === 'POST') urls.push(new URL(request.url).pathname) })
    await page.call('Network.enable')
    await fillAndSubmit(page, 'root@example.com')
    await page.waitFor(step(2))
    assert.deepEqual(urls, ['/'])
    assert.equal(backend.posts.length, 1)
    await page.close()
  })
})

describe('enrollment steps', () => {
  test('goes through all three steps with progress, survives a reload and reopens a step', async () => {
    const { page, backend } = await openWithBackend('/beta/?ref=TikTok')
    const outside = []
    page.on('Network.requestWillBeSent', ({ request }) => { if (!request.url.startsWith(server.url) && !request.url.startsWith('data:')) outside.push(request.url) })
    await page.call('Network.enable')
    await page.evaluate(watchEvents)
    const states = `[...document.querySelectorAll('#join li[data-step]')].map(li => li.dataset.state).join()`
    assert.equal(await page.evaluate(states), 'current,ahead,ahead')
    assert.equal(await page.evaluate(`document.querySelectorAll('#join .enroll-steps a[target=_blank]').length`), 0, 'later steps stay closed')

    await fillAndSubmit(page, 'Steps.Person@Example.com')
    await page.waitFor(step(2))
    assert.equal(await page.evaluate(states), 'done,current,ahead')
    const link = text => `(() => { const a = [...document.querySelectorAll('#join a')].find(a => a.textContent.includes(${JSON.stringify(text)})); return { href: a.getAttribute('href'), target: a.target, rel: a.rel } })()`
    assert.deepEqual(await page.evaluate(link('Join the beta testers')), { href: urls.join, target: '_blank', rel: 'noopener noreferrer' })
    await page.evaluate(clickText('Join the beta testers'))
    assert.equal(await page.evaluate(step(3)), false, 'opening the group doesn’t move on by itself')
    await page.evaluate(clickText('I’ve joined the beta testers'))
    await page.waitFor(step(3))
    assert.equal(await page.evaluate(states), 'done,done,current')
    assert.match(await page.evaluate(`document.activeElement.textContent`), /^Get tunga, step 3 of 3, current$/)
    assert.deepEqual(await page.evaluate(link('Get tunga')), { href: urls.optIn, target: '_blank', rel: 'noopener noreferrer' })
    await page.evaluate(clickText('Get tunga'))
    await page.evaluate(clickText('Download or update tunga'))
    await page.evaluate(clickText('Having trouble installing tunga?'))

    assert.deepEqual(await page.evaluate('__events'), ['beta_registration_completed', 'beta_join_clicked', 'beta_optin_clicked', 'beta_download_clicked', 'beta_troubleshooting_opened'].map(name => ({ name, props: { ref: 'tiktok' } })))
    assert.ok(!JSON.stringify(await page.evaluate('__events')).includes('@'), 'no email in events')
    assert.equal(new URLSearchParams(backend.posts[0]).get('ref'), 'tiktok')
    assert.equal(new URLSearchParams(backend.posts[0]).get('email'), 'steps.person@example.com')

    // A reload reopens the same step; finished steps can be reopened.
    await page.goto(`${server.url}/beta/`)
    await page.waitFor(step(3))
    assert.equal(await page.evaluate(states), 'done,done,current')
    await page.evaluate(reopen(2))
    await page.waitFor(step(2))
    assert.equal(await page.evaluate(states), 'done,current,reached')
    const saved = await page.evaluate(`JSON.stringify(localStorage)`)
    assert.ok(!saved.includes('@') && !saved.toLowerCase().includes('steps.person'), 'no email kept in the browser')
    assert.deepEqual(JSON.parse(await page.evaluate(`localStorage.getItem('tunga-beta-journey')`)), { step: 2, reached: 3 })
    assert.equal(backend.posts.length, 1)
    assert.deepEqual(outside, [], 'nothing is sent outside while no analytics site is configured')
    assert.deepEqual(page.errors, [])
    await page.close()
  })

  test('someone who registered before can continue to step 02 without sending anything', async () => {
    const { page, backend } = await openWithBackend('/beta/')
    await page.evaluate(clickText('Already registered? Continue to step 02'))
    await page.waitFor(step(2))
    assert.equal(await page.evaluate(`!!document.querySelector('.enroll-registered')`), false, 'no claim of registration')
    assert.equal(backend.posts.length, 0)
    await page.close()
  })

  test('the existing-tester link and the section copy', async () => {
    const page = await chrome.newPage()
    await page.goto(`${server.url}/?ref=reddit`)
    await page.goto(`${server.url}/beta/`)
    await page.evaluate(watchEvents)
    const download = await page.evaluate(`(() => { const a = document.querySelector('.enroll-existing a'); return { href: a.getAttribute('href'), target: a.target, rel: a.rel } })()`)
    assert.deepEqual(download, { href: urls.play, target: '_blank', rel: 'noopener noreferrer' })
    await page.evaluate(clickText('Download or update tunga'))
    assert.deepEqual(await page.evaluate('__events'), [{ name: 'beta_download_clicked', props: { ref: 'reddit' } }], 'the share source carries over from the homepage')
    const copy = await page.evaluate(`[...document.querySelectorAll('.bx-enroll-copy, .enroll-steps, .enroll-existing')].map(el => el.textContent).join(' ')`)
    assert.ok(!/Google Group/i.test(copy), 'the main copy doesn’t name Google Groups')
    assert.match(copy, /same Google account/)
    assert.equal(await page.evaluate(`document.getElementById('beta-privacy').textContent.includes('Plausible')`), false)
    await page.close()
  })

  test('the troubleshooting help covers membership, one account, the invitation, timing and in-app browsers', async () => {
    const page = await chrome.newPage({ width: 390, height: 844, mobile: true })
    await page.goto(`${server.url}/beta/`)
    const help = await page.evaluate(`document.querySelector('.enroll-help').textContent`)
    for (const point of ['joined the beta testers', 'one Google account', 'Accept the testing invitation', 'Become a tester', 'a little time', 'Chrome']) assert.ok(help.includes(point), point)
    await page.close()
  })

  test('inside a social app, it suggests opening the page in Chrome, keeping the source', async () => {
    const page = await chrome.newPage({ width: 390, height: 844, mobile: true })
    await page.call('Emulation.setUserAgentOverride', { userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8 Build/AP1A; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/131.0 Mobile Safari/537.36 musical_ly_2023' })
    await page.goto(`${server.url}/beta/?ref=tiktok`)
    await page.waitFor(`!!document.querySelector('.enroll-inapp')`)
    assert.equal(await page.evaluate(`document.querySelector('.enroll-inapp a').getAttribute('href')`), `intent://${new URL(server.url).host}/beta/?ref=tiktok#Intent;scheme=https;package=com.android.chrome;end`)
    await page.close()

    const plain = await chrome.newPage({ width: 390, height: 844, mobile: true })
    await plain.goto(`${server.url}/beta/`)
    await delay(200)
    assert.equal(await plain.evaluate(`!!document.querySelector('.enroll-inapp')`), false)
    await plain.close()
  })

  for (const width of [320, 390, 768]) {
    test(`each step and its buttons fit at ${width}px`, async () => {
      const page = await chrome.newPage({ width, height: 860, mobile: width < 700 })
      await page.goto(`${server.url}/beta/`)
      for (const n of [1, 2, 3]) {
        await page.evaluate(`localStorage.setItem('tunga-beta-journey', JSON.stringify({ step: ${n}, reached: 3 }))`)
        await page.goto(`${server.url}/beta/?view=${n}`)
        await page.waitFor(step(n))
        await page.evaluate(`document.getElementById('join').scrollIntoView({behavior:'instant'})`)
        const outside = await page.evaluate(`[...document.querySelectorAll('#join .button, #join button, #join summary, #join .text-link')].filter(el => { const r = el.getBoundingClientRect(); return r.left < 0 || r.right > innerWidth || r.height < 44 }).map(el => el.textContent)`)
        assert.deepEqual(outside, [], `step ${n}`)
        assert.equal(await page.evaluate('document.documentElement.scrollWidth - document.documentElement.clientWidth'), 0, `step ${n}`)
      }
      await page.close()
    })
  }
})

describe('motion and responsive behaviour', () => {
  test('reduced motion shows every section at rest', async () => {
    for (const path of ['/', '/beta/']) {
      const page = await chrome.newPage({ reducedMotion: true })
      await page.goto(`${server.url}${path}`)
      assert.equal(await page.evaluate(`document.querySelectorAll('[data-state=armed]').length`), 0, path)
      assert.equal(await page.evaluate(text('[data-ledger-amount]')), '85,000', path)
      await page.close()
    }
  })

  test('armed sections reveal as they are reached, and the example adds up', async () => {
    const page = await chrome.newPage()
    await page.goto(`${server.url}/beta/`)
    assert.ok(await page.evaluate(`document.querySelectorAll('[data-state=armed]').length`) > 5)
    assert.equal(await page.evaluate(text('[data-ledger-amount]')), '350,000')
    const height = await page.evaluate('document.documentElement.scrollHeight')
    for (let y = 0; y < height; y += 400) {
      await page.evaluate(`scrollTo(0, ${y})`)
      await delay(40)
    }
    await page.waitFor(`document.querySelectorAll('[data-state=armed]').length === 0`)
    await page.waitFor(`document.querySelector('[data-ledger-amount]').textContent === '85,000'`, 8000)
    await page.close()
  })

  for (const width of [320, 360, 390, 768, 1024, 1440]) {
    test(`has no horizontal overflow at ${width}px`, async () => {
      for (const path of ['/', '/beta/', '/about/', '/partners/', '/privacy-policy/']) {
        const page = await chrome.newPage({ width, height: 860, mobile: width < 700 })
        await page.goto(`${server.url}${path}`)
        assert.equal(await page.evaluate('document.documentElement.scrollWidth - document.documentElement.clientWidth'), 0, path)
        await page.close()
      }
    })
  }

  test('the small-screen join bar appears after the hero and steps aside at the form', async () => {
    const page = await chrome.newPage({ width: 390, height: 844, mobile: true })
    await page.goto(`${server.url}/beta/`)
    const dock = `document.querySelector('.bx-dock')`
    await page.waitFor(`${dock}.dataset.visible === 'false' && ${dock}.inert`)
    await page.evaluate(`document.getElementById('story').scrollIntoView({behavior:'instant'}); scrollBy(0, 900)`)
    await page.waitFor(`${dock}.dataset.visible === 'true' && !${dock}.inert`)
    await page.evaluate(`document.getElementById('join').scrollIntoView({behavior:'instant'})`)
    await page.waitFor(`${dock}.dataset.visible === 'false'`)
    await page.close()
  })
})

describe('existing website', () => {
  test('fonts are versioned WOFF2 files, preloaded, cacheable and loaded', async () => {
    const headers = await readFile(new URL('../dist/_headers', import.meta.url), 'utf8')
    assert.match(headers, /^\/assets\/\*\n\s+Cache-Control: public, max-age=31536000, immutable$/m)
    const stylesheets = [...(await readFile(new URL('../dist/index.html', import.meta.url), 'utf8')).matchAll(/href="(\/assets\/[^"]+\.css)"/g)].map(match => match[1])
    const css = (await Promise.all(stylesheets.map(path => readFile(new URL(`../dist${path}`, import.meta.url), 'utf8')))).join('\n')
    const cssFonts = [...new Set([...css.matchAll(/url\((\/assets\/[^)]+\.woff2)\)/g)].map(match => match[1]))].sort()
    assert.equal(cssFonts.length, 2)
    for (const path of ['/', '/beta/', '/privacy-policy/', '/about/']) {
      const page = await chrome.newPage()
      const fontRequests = []
      page.on('Network.requestWillBeSent', ({ request }) => { if (/\.(woff2|ttf)$/.test(request.url)) fontRequests.push(new URL(request.url).pathname) })
      await page.call('Network.enable')
      await page.goto(server.url + path)
      const preloads = (await page.evaluate(`[...document.querySelectorAll('link[rel=preload][as=font]')].map(link => new URL(link.href).pathname)`)).sort()
      assert.deepEqual(preloads, cssFonts, `${path} preloads the fonts its CSS uses`)
      assert.deepEqual([...new Set(fontRequests)].sort(), cssFonts, `${path} downloads only the WOFF2 fonts`)
      assert.equal(await page.evaluate(`document.fonts.check('400 16px Inter') && document.fonts.check('700 32px Space')`), true)
      await page.close()
    }
  })

  test('homepage has its sections and points Join the beta to /beta/', async () => {
    const page = await chrome.newPage()
    await page.goto(`${server.url}/`)
    const result = await page.evaluate(`({
      sections: ['problem', 'features', 'to-spend', 'screens', 'privacy', 'faq', 'mission', 'beta'].every(id => document.getElementById(id)),
      nav: [...document.querySelectorAll('#main-nav a')].find(a => a.textContent === 'Join the beta')?.getAttribute('href'),
      button: document.querySelector('#beta a.beta-cta')?.getAttribute('href'),
      visibleForms: [...document.querySelectorAll('form')].filter(form => form.offsetParent).length,
      definition: document.querySelector('#beta form[name=beta-signups]')?.hidden,
      gallery: document.querySelectorAll('.gallery-card').length,
    })`)
    assert.deepEqual(result, { sections: true, nav: '/beta/', button: '/beta/', visibleForms: 0, definition: true, gallery: 13 })
    assert.equal(await page.evaluate(text('h1')), 'Your money. Your life. Your control.')
    assert.equal(await page.evaluate(text('#closing-title')), 'Made for money. Built for life.')
    assert.equal(await page.evaluate(`document.querySelector('.hero-actions .button').getAttribute('href')`), '/beta/')
    assert.deepEqual(page.errors, [])
    await page.close()
  })

  test('the hero picker shows the five lead screens', async () => {
    const page = await chrome.newPage()
    await page.goto(`${server.url}/`)
    assert.deepEqual(await page.evaluate(`[...document.querySelectorAll('.hero-picker button')].map(b => b.textContent)`), ['Home', 'To spend', 'Insights', 'Plans', 'Pay'])
    await page.evaluate(`document.querySelectorAll('.hero-picker button')[1].click()`)
    await page.waitFor(`document.querySelector('.hero-device[data-position="0"] img').alt.startsWith('tunga Insights To spend')`)
    await page.close()
  })

  test('the four pillars open one at a time, each with its own screen', async () => {
    const page = await chrome.newPage()
    await page.goto(`${server.url}/`)
    assert.deepEqual(await page.evaluate(`[...document.querySelectorAll('.pillar-name')].map(n => n.textContent.replace(/^\\d+ /, ''))`), ['Clarity', 'Confidence', 'Progress', 'Convenience'])
    for (const [index, screen] of [[1, 'tunga Insights To spend'], [2, 'tunga Goals'], [3, 'tunga Pay']]) {
      await page.evaluate(`document.getElementById('feature-toggle-${index}').click()`)
      await page.waitFor(`document.querySelector('.feature-preview img').alt.startsWith(${JSON.stringify(screen)})`)
      assert.equal(await page.evaluate(`document.querySelectorAll('.feature-item [aria-expanded=true]').length`), 1)
    }
    await page.evaluate(`document.getElementById('feature-toggle-2').click()`)
    assert.deepEqual(await page.evaluate(`[...document.querySelectorAll('.pillar-bar')].map(bar => bar.dataset.percent)`), ['60', '50'])
    await page.evaluate(`document.getElementById('feature-toggle-0').click()`)
    await page.waitFor(`document.querySelectorAll('.pillar-feed .tag').length === 3`)
    assert.equal(await page.evaluate(`document.querySelector('.pillar-art').getAttribute('aria-hidden')`), 'true')
    await page.close()
  })

  test('both pages show the same To spend example, and it adds up', async () => {
    const rows = []
    for (const path of ['/', '/beta/']) {
      const page = await chrome.newPage({ reducedMotion: true })
      await page.goto(`${server.url}${path}`)
      rows.push(await page.evaluate(`[...document.querySelectorAll('.bx-ledger .bx-row')].map(row => [row.querySelector('dt').firstChild.textContent.trim(), Number(row.querySelector('dd').textContent.replace(/[^0-9]/g, ''))])`))
      await page.close()
    }
    assert.deepEqual(rows[0], rows[1])
    const [[, recorded], ...rest] = rows[0]
    const [, total] = rest.pop()
    assert.equal(recorded - rest.reduce((sum, [, amount]) => sum + amount, 0), total)
    assert.deepEqual(rows[0].map(([label]) => label), ['Recorded balances', 'Reserved savings', 'Upcoming commitments', 'Remaining essential budgets', 'Safety cushion', 'Estimated available to spend'])
  })

  test('about and partners pages render, with footer links to both', async () => {
    for (const [path, heading] of [['/about/', 'Understanding your money shouldn’t depend on where you keep it.'], ['/partners/', 'Let’s make managing money easier, together.']]) {
      const page = await chrome.newPage()
      await page.goto(`${server.url}${path}`)
      assert.equal(await page.evaluate(text('h1')), heading)
      assert.equal(await page.evaluate(`document.querySelector('footer a[aria-current=page]')?.getAttribute('href')`), path)
      assert.ok(await page.evaluate(`[...document.querySelectorAll('a[href^="mailto:"]')].some(a => a.href.startsWith('mailto:info@corecrest.tech'))`))
      assert.deepEqual(page.errors, [])
      await page.close()
    }
    const page = await chrome.newPage()
    await page.goto(`${server.url}/`)
    assert.deepEqual(await page.evaluate(`['/about/', '/partners/'].map(href => !!document.querySelector('footer a[href="' + href + '"]'))`), [true, true])
    await page.close()
  })

  test('privacy policy still renders, with working navigation', async () => {
    const page = await chrome.newPage()
    await page.goto(`${server.url}/privacy-policy/`)
    assert.equal(await page.evaluate(text('h1')), 'tunga privacy policy')
    const hrefs = await page.evaluate(`[...document.querySelectorAll('#main-nav a')].map(a => a.getAttribute('href'))`)
    assert.deepEqual(hrefs, ['/#features', '/#to-spend', '/#screens', '/#privacy', '/#faq', '/beta/'])
    await page.close()
  })
})
