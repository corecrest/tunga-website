// The #join section of /beta/: three steps to join the Google Play closed
// test, as a vertical stepper. 01 registers the person's Google Play email and
// share source with Netlify Forms (BetaForm); 02 joins the beta testers group;
// 03 opens Google Play's testing opt-in, which offers the install. Only the
// open step shows its content; finished ones collapse to a ticked title that
// can be reopened. Progress is kept in this browser (./journey.ts). tunga
// can't see whether 02 or 03 worked, and the copy never claims to.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import BetaForm, { type Registered } from '../BetaForm'
import { privacyPolicyPath } from '../PrivacyPolicy'
import { storedRef } from '../referral'
import { analyticsEnabled, track } from '../track'
import { Icon } from '../ui'
import { chromeIntentUrl, goTo, isAndroid, isInAppBrowser, joinUrl, loadJourney, optInUrl, playUrl, saveJourney, start, steps, type Journey, type Step } from './journey'

/** A link to Google, in a new tab so this page stays open for the next step. */
function GoogleLink({ href, onOpen, className, children }: { href: string; onOpen: () => void; className: string; children: ReactNode }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer" onClick={onOpen}>
    {children}<Icon name="diagonal" /><span className="visually-hidden"> (opens in a new tab)</span>
  </a>
}

/** For links opened inside TikTok, Instagram and similar apps. */
function InAppNotice() {
  const [copied, setCopied] = useState<boolean | null>(null)
  const ref = storedRef()
  const link = `${location.origin}${location.pathname}${ref ? `?ref=${ref}` : ''}`
  async function copy() {
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }
  return <div className="enroll-inapp" role="note">
    <p><strong>Open this page in your browser.</strong> You’re viewing it inside another app, where Google may not let you sign in. Use the app’s menu (⋯) and choose <strong>Open in browser</strong>, or:</p>
    <div className="enroll-inapp-actions">
      {isAndroid(navigator.userAgent) && <a className="button" href={chromeIntentUrl(link)}>Open in Chrome<Icon name="diagonal" /></a>}
      <button type="button" className="text-link" onClick={copy}>Copy this page’s link</button>
    </div>
    <p className="enroll-hint" role="status">{copied === true ? 'Link copied. Paste it into Chrome or your phone’s browser.' : copied === false ? `Couldn’t copy here. The address is ${link.replace(/^https?:\/\//, '')}` : ''}</p>
  </div>
}

const continueNote = 'tunga can’t see your Google account, so this only opens the next step.'

export default function Enrollment() {
  const [journey, setJourney] = useState<Journey>(start)
  const [registered, setRegistered] = useState<Registered | null>(null)
  const [inApp, setInApp] = useState(false)
  const list = useRef<HTMLOListElement>(null)
  const moved = useRef(false)

  // The prerendered page opens step 01 (Netlify reads that form at deploy);
  // the saved step replaces it once the page is running.
  useEffect(() => {
    setJourney(loadJourney())
    setInApp(isInAppBrowser(navigator.userAgent))
  }, [])

  useEffect(() => {
    if (!moved.current) return
    moved.current = false
    const heading = list.current?.querySelector<HTMLElement>('[aria-current="step"] h3')
    heading?.focus({ preventScroll: true })
    heading?.scrollIntoView({ block: 'nearest' })
  }, [journey.step])

  function go(step: Step) {
    moved.current = true
    setJourney(current => {
      const next = goTo(current, step)
      saveJourney(next)
      return next
    })
  }

  function onRegistered(result: Registered) {
    if (result === 'success') track('beta_registration_completed')
    setRegistered(result)
    go(2)
  }

  const content: Record<Step, ReactNode> = {
    1: <>
      <BetaForm privacyHref="#beta-privacy" onRegistered={onRegistered} />
      <button type="button" className="text-link enroll-skip" onClick={() => go(2)}>Already registered? Continue to step 02<Icon /></button>
    </>,
    2: <>
      {registered && <p className="enroll-registered" role="status"><Icon name="check" />{registered === 'success' ? 'You’re registered.' : 'This email is already registered on this device.'}</p>}
      <p>Join our beta testing programme using the Google account associated with your Play Store.</p>
      <GoogleLink className="button" href={joinUrl} onOpen={() => track('beta_join_clicked')}>Join the beta testers</GoogleLink>
      <p className="enroll-hint">On the page that opens, sign in if asked and choose ‘Join group’. Opening the page doesn’t join you by itself.</p>
      <button type="button" className="button button-quiet" onClick={() => go(3)}>I’ve joined the beta testers<Icon /></button>
      <p className="enroll-hint">{continueNote}</p>
    </>,
    3: <>
      <p>Accept the testing invitation on Google Play and install tunga.</p>
      <GoogleLink className="button enroll-primary" href={optInUrl} onOpen={() => track('beta_optin_clicked')}>Get tunga</GoogleLink>
      <p className="enroll-hint">Choose ‘Become a tester’, then install. If Google Play says tunga isn’t available yet, wait a few minutes and try again.</p>
    </>,
  }

  return <section className="bx-enroll" id="join" aria-labelledby="join-title">
    <div className="wrap bx-enroll-grid">
      <div className="bx-enroll-copy">
        <h2 id="join-title">Be among the first.</h2>
        <p className="lede">Get early access to tunga in three simple steps.</p>
        <p className="enroll-account"><Icon name="lock" />Use the same Google account, the one your Play Store uses, in every step.</p>
      </div>

      <div className="bx-enroll-steps">
        {inApp && <InAppNotice />}
        <ol className="enroll-steps" ref={list} aria-label="Enrollment steps">
          {steps.map(({ step, title }) => {
            const current = step === journey.step
            const done = step < journey.reached && !current
            const reopen = step <= journey.reached && !current
            return <li key={step} data-step={step} data-state={current ? 'current' : done ? 'done' : reopen ? 'reached' : 'ahead'} aria-current={current ? 'step' : undefined}>
              <span className="enroll-num" aria-hidden="true">{done ? <Icon name="check" /> : `0${step}`}</span>
              <h3 tabIndex={current ? -1 : undefined}>
                {reopen
                  ? <button type="button" className="enroll-reopen" onClick={() => go(step)}>{title}<span className="visually-hidden">{done ? ', done. Open this step again' : '. Open this step'}</span></button>
                  : <>{title}{current ? <span className="visually-hidden">, step {step} of 3, current</span> : <span className="visually-hidden">, step {step} of 3, not reached yet</span>}</>}
              </h3>
              {current && <div className="enroll-body" key={step}>{content[step]}</div>}
            </li>
          })}
        </ol>

        <div className="enroll-existing">
          <p>Already a beta tester?</p>
          <GoogleLink className="text-link" href={playUrl} onOpen={() => track('beta_download_clicked')}>Download or update tunga</GoogleLink>
          <p className="enroll-free">Free early access. No waiting list.</p>
        </div>

        <details className="enroll-help" onToggle={event => { if (event.currentTarget.open) track('beta_troubleshooting_opened') }}>
          <summary>Having trouble installing tunga?<Icon name="chevron" /></summary>
          <ul>
            <li><strong>Check that you joined the beta testers.</strong> Open the group from step 02 again. Google Groups should show that you’re a member; if it offers ‘Join group’, you haven’t joined yet.</li>
            <li><strong>Use one Google account for every step.</strong> It must be the account your Play Store uses. Check the profile picture at the top of each page, and in the Play Store tap it to switch accounts.</li>
            <li><strong>Accept the testing invitation.</strong> On the page from step 03, choose ‘Become a tester’, then install tunga from Google Play.</li>
            <li><strong>Give Google a little time.</strong> If the invitation says tunga isn’t available, Google may not have recognised your group membership yet. Wait a few minutes, then open step 03 again.</li>
            <li><strong>Inside TikTok, Instagram or another app?</strong> Their built-in browsers can block Google sign-in. Open this page in Chrome, or use the app’s menu and choose ‘Open in browser’.</li>
            <li><strong>Still stuck?</strong> Write to <a href="mailto:info@corecrest.tech">info@corecrest.tech</a>. Please don’t send passwords or financial details.</li>
          </ul>
        </details>
      </div>

      <div className="bx-notice" id="beta-privacy">
        <h3>How beta enrollment works with your data</h3>
        <p>When you register, we receive the email address you enter and, if you arrived through a link that says where it was shared (for example, on WhatsApp), that source. The form is processed and stored by Netlify, which hosts this website, and may include technical details such as your IP address. We use your email to contact you about the tunga Android beta.</p>
        <p>Joining the beta testers (a group in Google Groups), accepting the testing invitation and installing tunga happen on Google’s services, with your Google account, under Google’s terms and privacy policy. As the group’s managers, we can see the names and email addresses of its members, and use them only to run the beta.</p>
        <p>This browser keeps your place in the steps and a one-way code made from your email, not the address itself, so it can tell you if you’ve already registered. Neither is sent to us.</p>
        {analyticsEnabled && <p>We count completed registrations, clicks on the enrollment links and opens of the help section, with the share source, using Plausible Analytics. It doesn’t use cookies and never receives your email. A click doesn’t tell us whether you joined, opted in or installed tunga.</p>}
        <p>To have your email removed from the registrations, write to us. To leave the beta, choose ‘Leave group’ in Google Groups, and ‘Leave the program’ on the testing invitation page. Questions: <a href="mailto:info@corecrest.tech">info@corecrest.tech</a>. The <a href={privacyPolicyPath}>app privacy policy</a> covers the tunga app itself.</p>
      </div>
    </div>
  </section>
}
