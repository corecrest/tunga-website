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

/** A registration Netlify confirmed, or an email this browser already registered. */
export type Registered = 'success' | 'duplicate'

/**
 * The beta registration form, step 1 of the enrollment on /beta/. It submits
 * to Netlify Forms and calls `onRegistered` only after Netlify confirms it, or
 * when this browser already registered the address. Without JavaScript, the
 * form posts natively with the browser's own checks.
 */
export default function BetaForm({ privacyHref, onRegistered, className = '' }: { privacyHref: string; onRegistered: (result: Registered) => void; className?: string }) {
  const [status, setStatus] = useState<Status>('idle')
  const [problem, setProblem] = useState<EmailProblem | null>(null)
  const sending = useRef(false)
  const form = useRef<HTMLFormElement>(null)
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => {
    // With JavaScript, validation messages are shown in the page instead of browser bubbles.
    if (form.current) form.current.noValidate = true
  }, [])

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
    let result: Status = 'server'
    try {
      if (await wasEnrolledHere(email)) result = 'duplicate'
      else if (navigator.onLine === false) result = 'network'
      else {
        result = await submitEnrollment(email, String(data.get(honeypotName) ?? ''), fetch, storedRef())
        if (result === 'success') await rememberEnrollment(email)
      }
    } finally {
      sending.current = false
      setStatus(result === 'success' || result === 'duplicate' ? 'idle' : result)
    }
    if (result === 'success' || result === 'duplicate') onRegistered(result)
  }

  const message = problem ? null : failures[status]
  return <form ref={form} name={formName} method="POST" data-netlify="true" netlify-honeypot={honeypotName} onSubmit={submit} className={['beta-form', className].filter(Boolean).join(' ')} data-status={status}>
    <input type="hidden" name="form-name" value={formName} />
    <input type="hidden" name={refName} defaultValue="" />
    <p hidden><label>Leave this field empty <input name={honeypotName} autoComplete="off" tabIndex={-1} /></label></p>
    <label htmlFor="beta-email">Your Google Play email</label>
    <p id="beta-email-hint" className="enroll-hint">The Google account you use in the Play Store on your Android phone. Use the same account to install tunga.</p>
    <input
      ref={input} id="beta-email" name={emailName} type="email" inputMode="email" autoComplete="email" autoCapitalize="none"
      spellCheck={false} enterKeyHint="send" maxLength={maxEmailLength} required placeholder="name@example.com"
      aria-invalid={problem ? true : undefined} aria-describedby={problem ? 'beta-email-error beta-email-hint beta-email-use' : 'beta-email-hint beta-email-use'}
      onChange={() => { if (status !== 'idle' && status !== 'sending') { setStatus('idle'); setProblem(null) } }}
    />
    {problem && <p className="enroll-error" id="beta-email-error">{problems[problem]}</p>}
    <p id="beta-email-use" className="enroll-use">We’ll use your email to contact you about the tunga Android beta. <a href={privacyHref}>How we handle it</a></p>
    <button className="button" type="submit" aria-disabled={status === 'sending' || undefined}>
      {status === 'sending' ? <>Registering…<span className="enroll-spinner" aria-hidden="true" /></> : <>Get early access<Icon /></>}
    </button>
    <p role="status" className={message ? 'enroll-message is-error' : 'enroll-message'}>{status === 'sending' ? 'Registering your email…' : message}</p>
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
