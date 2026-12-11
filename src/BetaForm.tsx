import { useEffect, useRef, useState, type FormEvent } from 'react'
import { checkEmail, emailName, formName, honeypotName, maxEmailLength, refName, rememberEnrollment, submitEnrollment, wasEnrolledHere, type EmailProblem } from './enrollment'
import { storedRef } from './referral'
import { Icon } from './ui'

type Status = 'idle' | 'invalid' | 'sending' | 'success' | 'duplicate' | 'network' | 'server' | 'rate-limited'

const problems: Record<EmailProblem, string> = {
  missing: 'Enter your email address.',
  invalid: 'Enter an email address like name@example.com.',
  'too-long': 'That email address is too long. Use one with 254 characters or fewer.',
}

const failures: Partial<Record<Status, string>> = {
  network: 'We couldn’t reach tunga. Check your connection and try again.',
  server: 'Something went wrong on our side, and your email wasn’t saved. Please try again.',
  'rate-limited': 'Too many attempts. Wait a minute, then try again.',
}

/**
 * The one beta enrollment form, used on the homepage and on /beta/. It
 * submits to Netlify Forms and shows success only after Netlify confirms it.
 * Without JavaScript, the form posts natively with the browser's own checks.
 */
export default function BetaForm({ privacyHref, className = '' }: { privacyHref: string; className?: string }) {
  const [status, setStatus] = useState<Status>('idle')
  const [problem, setProblem] = useState<EmailProblem | null>(null)
  const sending = useRef(false)
  const form = useRef<HTMLFormElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const done = status === 'success' || status === 'duplicate'

  useEffect(() => {
    // With JavaScript, validation messages are shown in the page instead of browser bubbles.
    if (form.current) form.current.noValidate = true
  }, [])

  useEffect(() => {
    if (done) heading.current?.focus()
  }, [done])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending.current) return
    const data = new FormData(event.currentTarget)
    const email = String(data.get(emailName) ?? '')
    const found = checkEmail(email)
    if (found) {
      setProblem(found)
      setStatus('invalid')
      input.current?.focus()
      return
    }

    sending.current = true
    setProblem(null)
    setStatus('sending')
    try {
      if (await wasEnrolledHere(email)) return setStatus('duplicate')
      if (navigator.onLine === false) return setStatus('network')
      const result = await submitEnrollment(email, String(data.get(honeypotName) ?? ''), fetch, storedRef())
      if (result === 'success') await rememberEnrollment(email)
      setStatus(result)
    } finally {
      sending.current = false
    }
  }

  function reset() {
    setStatus('idle')
    requestAnimationFrame(() => input.current?.focus())
  }

  if (done) {
    const repeat = status === 'duplicate'
    return <div className={['enroll-done', className].filter(Boolean).join(' ')} data-status={status}>
      <svg className="enroll-check" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24" /><path d="m15 27 7 7 15-16" /></svg>
      <img className="enroll-wordmark" src="/brand/tunga-wordmark.svg" alt="" width="92" height="35" />
      <h3 ref={heading} tabIndex={-1}>{repeat ? 'You’re already on the list.' : 'You’re on the list.'}</h3>
      <p role="status">{repeat
        ? 'This email has already joined the tunga beta on this device. We’ll be in touch with information about accessing the Android app.'
        : 'Thanks for joining the tunga beta. We’ll be in touch with information about accessing the Android app.'}</p>
      <button type="button" className="text-link" onClick={reset}>Use a different email <Icon name="back" /></button>
    </div>
  }

  const message = problem ? null : failures[status]
  return <form ref={form} name={formName} method="POST" data-netlify="true" netlify-honeypot={honeypotName} onSubmit={submit} className={['beta-form', className].filter(Boolean).join(' ')} data-status={status}>
    <input type="hidden" name="form-name" value={formName} />
    <input type="hidden" name={refName} defaultValue="" />
    <p hidden><label>Leave this field empty <input name={honeypotName} autoComplete="off" tabIndex={-1} /></label></p>
    <label htmlFor="beta-email">Email address</label>
    <input
      ref={input} id="beta-email" name={emailName} type="email" inputMode="email" autoComplete="email" autoCapitalize="none"
      spellCheck={false} enterKeyHint="send" maxLength={maxEmailLength} required placeholder="name@example.com"
      aria-invalid={problem ? true : undefined} aria-describedby={problem ? 'beta-email-error beta-email-use' : 'beta-email-use'}
      onChange={() => { if (status !== 'idle' && status !== 'sending') { setStatus('idle'); setProblem(null) } }}
    />
    {problem && <p className="enroll-error" id="beta-email-error">{problems[problem]}</p>}
    <p id="beta-email-use" className="enroll-use">We’ll use your email to contact you about the tunga Android beta. <a href={privacyHref}>How we handle it</a></p>
    <button className="button" type="submit" aria-disabled={status === 'sending' || undefined}>
      {status === 'sending' ? <>Joining…<span className="enroll-spinner" aria-hidden="true" /></> : <>Join the Android beta<Icon /></>}
    </button>
    <p role="status" className={message ? 'enroll-message is-error' : 'enroll-message'}>{status === 'sending' ? 'Joining the beta…' : message}</p>
  </form>
}

/**
 * A hidden, static copy of the form's fields for Netlify's deploy-time form
 * detection, on pages that link to /beta/ instead of showing the form. It
 * keeps `beta-signups` registered from the homepage, where it always was.
 * It's never shown or submitted.
 */
export function BetaFormDefinition() {
  return <form name={formName} method="POST" data-netlify="true" netlify-honeypot={honeypotName} hidden aria-hidden="true">
    <input type="hidden" name="form-name" value={formName} />
    <input name={honeypotName} tabIndex={-1} autoComplete="off" />
    <input name={emailName} type="email" tabIndex={-1} autoComplete="off" />
    <input type="hidden" name={refName} />
  </form>
}
