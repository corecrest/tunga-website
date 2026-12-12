// Unit tests for the shared enrollment logic. Node runs the TypeScript source directly.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { checkEmail, encodeSubmission, normalizeEmail, submitEnrollment } from '../src/enrollment.ts'

test('normalizes email like the legacy signup API', () => {
  assert.equal(normalizeEmail('  Name.Surname@Example.COM '), 'name.surname@example.com')
})

test('validates email addresses', () => {
  assert.equal(checkEmail(''), 'missing')
  assert.equal(checkEmail('   '), 'missing')
  assert.equal(checkEmail('name'), 'invalid')
  assert.equal(checkEmail('name@example'), 'invalid')
  assert.equal(checkEmail('na me@example.com'), 'invalid')
  assert.equal(checkEmail(`${'a'.repeat(250)}@example.com`), 'too-long')
  assert.equal(checkEmail('Name@Example.com'), null)
})

test('encodes the Netlify form fields with the honeypot and a normalized email', () => {
  const body = new URLSearchParams(encodeSubmission(' Name@Example.com '))
  assert.equal(body.get('form-name'), 'beta-signups')
  assert.equal(body.get('bot-field'), '')
  assert.equal(body.get('email'), 'name@example.com')
  assert.equal(body.get('ref'), '')
  assert.equal(new URLSearchParams(encodeSubmission('a@b.co', '', 'whatsapp')).get('ref'), 'whatsapp')
})

test('maps responses to enrollment results', async () => {
  const respond = status => async () => new Response(null, { status })
  assert.equal(await submitEnrollment('a@b.co', '', respond(200)), 'success')
  assert.equal(await submitEnrollment('a@b.co', '', respond(500)), 'server')
  assert.equal(await submitEnrollment('a@b.co', '', respond(404)), 'server')
  assert.equal(await submitEnrollment('a@b.co', '', respond(429)), 'rate-limited')
  assert.equal(await submitEnrollment('a@b.co', '', async () => { throw new TypeError('Failed to fetch') }), 'network')
})

test('posts URL-encoded data to the site root', async () => {
  let request
  await submitEnrollment('a@b.co', 'bot', async (url, init) => { request = { url, init }; return new Response(null, { status: 200 }) })
  assert.equal(request.url, '/')
  assert.equal(request.init.method, 'POST')
  assert.equal(request.init.headers['Content-Type'], 'application/x-www-form-urlencoded')
  assert.match(request.init.body, /bot-field=bot/)
})
