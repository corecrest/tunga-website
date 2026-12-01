// A small static server for local checks. It serves a folder with clean URLs,
// as Netlify and the NGINX container do: /beta/ serves beta/index.html.
import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import { createServer } from 'node:http'
import { extname, join, normalize, resolve } from 'node:path'

const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.webp': 'image/webp', '.ttf': 'font/ttf', '.xml': 'application/xml', '.txt': 'text/plain',
}

export function serve(root) {
  const base = resolve(root)
  const server = createServer(async (request, response) => {
    const path = normalize(decodeURIComponent(new URL(request.url, 'http://x').pathname))
    if (request.method !== 'GET' && request.method !== 'HEAD') return response.writeHead(405).end()
    let file = join(base, path)
    if (!file.startsWith(base)) return response.writeHead(403).end()
    try {
      if ((await stat(file)).isDirectory()) file = join(file, 'index.html')
      await stat(file)
    } catch {
      return response.writeHead(404).end()
    }
    response.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream' })
    createReadStream(file).pipe(response)
  })
  return new Promise(resolvePromise => server.listen(0, '127.0.0.1', () => resolvePromise({
    url: `http://127.0.0.1:${server.address().port}`,
    close: () => new Promise(done => server.close(done)),
  })))
}
