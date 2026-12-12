// A minimal Chrome DevTools Protocol client with no dependencies, used by the
// asset scripts and the browser tests. It needs Chrome or Chromium installed.
import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'

const candidates = [
  process.env.CHROME_PATH,
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean)

export function findChrome() {
  const path = candidates.find(candidate => existsSync(candidate))
  if (!path) throw new Error('Chrome was not found. Set CHROME_PATH to run the browser checks.')
  return path
}

export async function launch() {
  const profile = await mkdtemp(join(tmpdir(), 'tunga-chrome-'))
  const child = spawn(findChrome(), [
    '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`,
    '--no-first-run', '--no-default-browser-check', '--disable-gpu', '--hide-scrollbars',
    '--disable-background-networking', '--disable-extensions', 'about:blank',
  ], { stdio: 'ignore' })

  let port
  for (let attempt = 0; attempt < 100 && !port; attempt++) {
    await delay(100)
    try {
      port = (await readFile(join(profile, 'DevToolsActivePort'), 'utf8')).split('\n')[0]
    } catch {}
  }
  if (!port) {
    child.kill()
    throw new Error('Chrome did not start')
  }
  const { webSocketDebuggerUrl } = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json()
  const socket = new WebSocket(webSocketDebuggerUrl)
  await new Promise((resolve, reject) => {
    socket.addEventListener('open', resolve, { once: true })
    socket.addEventListener('error', reject, { once: true })
  })

  let nextId = 0
  const pending = new Map()
  const listeners = new Set()
  socket.addEventListener('message', ({ data }) => {
    const message = JSON.parse(data)
    if (message.id && pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id)
      pending.delete(message.id)
      message.error ? reject(new Error(message.error.message)) : resolve(message.result)
    } else if (message.method) {
      for (const listener of listeners) listener(message)
    }
  })
  const send = (method, params = {}, sessionId) => new Promise((resolve, reject) => {
    const id = ++nextId
    pending.set(id, { resolve, reject })
    socket.send(JSON.stringify({ id, method, params, sessionId }))
  })

  async function newPage({ width = 1440, height = 900, mobile = false, reducedMotion = false } = {}) {
    // Each page gets its own storage, like a fresh visitor.
    const { browserContextId } = await send('Target.createBrowserContext')
    const { targetId } = await send('Target.createTarget', { url: 'about:blank', browserContextId })
    const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true })
    const call = (method, params) => send(method, params, sessionId)
    await call('Page.enable')
    await call('Runtime.enable')
    await call('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: mobile ? 2 : 1, mobile })
    if (mobile) await call('Emulation.setTouchEmulationEnabled', { enabled: true })
    await call('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: reducedMotion ? 'reduce' : 'no-preference' }] })

    const on = (method, handler) => {
      const listener = message => { if (message.sessionId === sessionId && message.method === method) handler(message.params) }
      listeners.add(listener)
      return () => listeners.delete(listener)
    }

    const errors = []
    on('Runtime.exceptionThrown', ({ exceptionDetails }) => errors.push(exceptionDetails.exception?.description || exceptionDetails.text))
    on('Runtime.consoleAPICalled', ({ type, args }) => { if (type === 'error') errors.push(args.map(arg => arg.value ?? arg.description).join(' ')) })

    async function evaluate(expression) {
      const { result, exceptionDetails } = await call('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })
      if (exceptionDetails) throw new Error(exceptionDetails.exception?.description || exceptionDetails.text)
      return result.value
    }

    return {
      call, on, evaluate, errors,
      async goto(url) {
        const loaded = new Promise(resolve => { const off = on('Page.loadEventFired', () => { off(); resolve() }) })
        await call('Page.navigate', { url })
        await loaded
        await evaluate('document.fonts.ready.then(() => true)')
      },
      async waitFor(expression, timeout = 5000) {
        const end = Date.now() + timeout
        while (Date.now() < end) {
          if (await evaluate(expression)) return
          await delay(50)
        }
        throw new Error(`Timed out waiting for: ${expression}`)
      },
      async screenshot({ fullPage = false, format = 'png', quality, clip } = {}) {
        let params = { format, quality, captureBeyondViewport: fullPage }
        if (fullPage) {
          const { cssContentSize } = await call('Page.getLayoutMetrics')
          params.clip = { x: 0, y: 0, width: cssContentSize.width, height: cssContentSize.height, scale: 1 }
        } else if (clip) params.clip = clip
        const { data } = await call('Page.captureScreenshot', params)
        return Buffer.from(data, 'base64')
      },
      async close() {
        await send('Target.closeTarget', { targetId })
        await send('Target.disposeBrowserContext', { browserContextId }).catch(() => {})
      },
    }
  }

  return {
    newPage,
    async close() {
      socket.close()
      child.kill()
      await new Promise(resolve => child.once('exit', resolve))
      await rm(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 })
    },
  }
}
