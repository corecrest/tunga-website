import { createServer } from 'node:http'
import { DatabaseSync } from 'node:sqlite'

const database = new DatabaseSync(process.env.BETA_DATABASE || '/data/beta.sqlite')
database.exec(`
  CREATE TABLE IF NOT EXISTS signups (
    email TEXT PRIMARY KEY,
    signed_up_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )
`)
const register = database.prepare('INSERT INTO signups (email) VALUES (?) ON CONFLICT (email) DO NOTHING')
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

createServer({ requestTimeout: 10_000 }, async (request, response) => {
  const finish = status => response.writeHead(status, { 'Cache-Control': 'no-store' }).end()

  if (request.url !== '/api/beta-signups') return finish(404)
  if (request.method !== 'POST') return response.writeHead(405, { Allow: 'POST' }).end()
  if (request.headers['sec-fetch-site'] === 'cross-site' ||
      request.headers['content-type']?.split(';')[0].trim() !== 'application/json') return finish(415)

  const chunks = []
  let bytes = 0
  try {
    for await (const chunk of request.iterator({ destroyOnReturn: false })) {
      bytes += chunk.length
      if (bytes > 2048) {
        request.resume()
        return finish(413)
      }
      chunks.push(chunk)
    }
  } catch {
    if (!response.destroyed) return finish(400)
    return
  }

  let email
  try {
    email = JSON.parse(Buffer.concat(chunks).toString('utf8'))?.email
  } catch {
    return finish(400)
  }
  if (typeof email !== 'string') return finish(400)
  email = email.trim().toLowerCase()
  if (email.length > 254 || !emailPattern.test(email)) return finish(400)

  try {
    register.run(email)
    return finish(204)
  } catch {
    console.error('Could not save beta signup')
    return finish(503)
  }
}).listen(Number(process.env.BETA_PORT || 3000), '0.0.0.0')
