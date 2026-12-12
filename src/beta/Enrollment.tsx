// The #join section of /beta/: self-service enrollment in the Google Play
// closed test, in four steps. Step 1 registers an email with Netlify Forms
// (BetaForm). Steps 2 and 3 send people to Google and move on when they say
// they're done: tunga can't see Google Group membership or the opt-in, and
// the copy never claims to. Progress is kept in this browser (./journey.ts).
import { useEffect, useRef, useState, type ReactNode } from 'react'
import BetaForm, { type Registered } from '../BetaForm'
import { privacyPolicyPath } from '../PrivacyPolicy'
import { storedRef } from '../referral'
import { analyticsEnabled, track } from '../track'
import { Icon } from '../ui'
import { chromeIntentUrl, feedbackUrl, goTo, groupUrl, isAndroid, isInAppBrowser, loadJourney, optInUrl, playUrl, saveJourney, start, steps, type Journey, type Step } from './journey'

/** A link to a Google page, in a new tab so this page keeps the person's place. */
function GoogleLink({ href, onOpen, className = 'button', children }: { href: string; onOpen: () => void; className?: string; children: ReactNode }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer" onClick={onOpen}>
    {children}<Icon name="diagonal" /><span className="visually-hidden"> (opens in a new tab)</span>
  </a>
}

function Progress({ journey, onGo }: { journey: Journey; onGo: (step: Step) => void }) {
  return <ol className="journey-steps" aria-label="Enrollment steps">
    {steps.map(({ step, label }) => {
      const current = step === journey.step
      const done = step < journey.reached
      const content = <><span className="journey-num" aria-hidden="true">{done && !current ? <Icon name="check" /> : `0${step}`}</span><span>{label}</span></>
      return <li key={step} data-state={current ? 'current' : step <= journey.reached ? 'reached' : 'ahead'}>
        {current
          ? <span className="journey-step" aria-current="step"><span className="visually-hidden">Step {step} of 4, current: </span>{content}</span>
          : step <= journey.reached
            ? <button type="button" className="journey-step" onClick={() => onGo(step)}><span className="visually-hidden">Go to step {step}: </span>{content}</button>
            : <span className="journey-step"><span className="visually-hidden">Step {step}, not reached yet: </span>{content}</span>}
      </li>
    })}
  </ol>
}

/** For links opened inside Instagram, Facebook, TikTok and similar apps. */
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
  return <div className="journey-inapp" role="note">
    <p><strong>Open this page in your browser.</strong> You’re viewing it inside another app, where Google may not let you sign in. Use the app’s menu (⋯) and choose <strong>Open in browser</strong>, or:</p>
    <div className="journey-actions">
      {isAndroid(navigator.userAgent) && <a className="button" href={chromeIntentUrl(link)}>Open in Chrome<Icon name="diagonal" /></a>}
      <button type="button" className="text-link" onClick={copy}>Copy this page’s link</button>
    </div>
    <p className="enroll-hint" role="status">{copied === true ? 'Link copied. Paste it into Chrome or your phone’s browser.' : copied === false ? `Couldn’t copy here. The address is ${link.replace(/^https?:\/\//, '')}` : ''}</p>
  </div>
}

const continueNote = 'tunga can’t see your Google account, so this only moves you to the next step.'

export default function Enrollment() {
  const [journey, setJourney] = useState<Journey>(start)
  const [registered, setRegistered] = useState<Registered | null>(null)
  const [inApp, setInApp] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const moved = useRef(false)

  // The prerendered page shows step 1 (Netlify reads that form at deploy);
  // the saved step replaces it once the page is running.
  useEffect(() => {
    setJourney(loadJourney())
    setInApp(isInAppBrowser(navigator.userAgent))
  }, [])

  useEffect(() => {
    if (!moved.current) return
    moved.current = false
    heading.current?.focus({ preventScroll: true })
    heading.current?.closest('.bx-journey')?.scrollIntoView({ block: 'nearest' })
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

  const { step } = journey
  const back = step > 1 && <button type="button" className="text-link journey-back" onClick={() => go((step - 1) as Step)}><Icon name="back" />Back</button>

  return <section className="bx-enroll" id="join" aria-labelledby="join-title">
    <div className="wrap bx-enroll-grid">
      <div className="bx-enroll-copy">
        <h2 id="join-title">Your next chapter starts here.</h2>
        <p className="lede">Get early access to tunga for Android in four short steps, at your own pace.</p>
        <Progress journey={journey} onGo={go} />
        <p className="journey-existing">Already testing tunga? <GoogleLink className="text-link" href={playUrl} onOpen={() => track('beta_download_link_clicked', { placement: 'existing-tester' })}>Download or update it on Google Play</GoogleLink></p>
      </div>

      <div className="bx-journey">
        {inApp && <InAppNotice />}
        {step === 1 ? <div className="enroll-step is-form" key={1} data-step="1">
          <p className="journey-label">Step 1 of 4</p>
          <h3 ref={heading} tabIndex={-1}>Register with your Google Play email.</h3>
          <BetaForm privacyHref="#beta-privacy" onRegistered={onRegistered} />
          <button type="button" className="text-link journey-skip" onClick={() => go(2)}>Registered before? Continue to step 2<Icon /></button>
        </div> : <div className="enroll-step" key={step} data-step={step}>
          {step === 2 && registered && <p className="journey-registered" role="status">
            <svg className="enroll-check" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24" /><path d="m15 27 7 7 15-16" /></svg>
            {registered === 'success' ? 'You’re registered.' : 'This email is already registered on this device.'}
          </p>}

          {step === 2 && <>
            <p className="journey-label">Step 2 of 4</p>
            <h3 ref={heading} tabIndex={-1}>Join the tunga beta community.</h3>
            <p>Google Play makes the tunga beta available to members of our Google Group, so joining it is what lets you test.</p>
            <p className="journey-key">Use the same Google account throughout: the one you’ll use in the Play Store on your Android phone.</p>
            <GoogleLink href={groupUrl} onOpen={() => track('beta_group_link_clicked')}>Open the Google Group</GoogleLink>
            <p className="enroll-hint">On the group’s page, sign in if asked and choose <strong>Join group</strong>. Opening the page doesn’t join you by itself.</p>
            <button type="button" className="button button-quiet" onClick={() => go(3)}>I’ve joined the community<Icon /></button>
            <p className="enroll-hint">{continueNote}</p>
          </>}

          {step === 3 && <>
            <p className="journey-label">Step 3 of 4</p>
            <h3 ref={heading} tabIndex={-1}>Become a tester.</h3>
            <p>Open the tunga testing invitation on Google Play, signed in with the same Google account, and choose <strong>Become a tester</strong>.</p>
            <GoogleLink href={optInUrl} onOpen={() => track('beta_optin_link_clicked')}>Open the testing invitation</GoogleLink>
            <p className="enroll-hint">If the page says the invitation isn’t available, Google may still be adding you to the group. Wait a few minutes, then open it again.</p>
            <button type="button" className="button button-quiet" onClick={() => go(4)}>I’ve opted in<Icon /></button>
            <p className="enroll-hint">{continueNote}</p>
          </>}

          {step === 4 && <>
            <p className="journey-label">Step 4 of 4</p>
            <h3 ref={heading} tabIndex={-1}>Welcome to the tunga beta.</h3>
            <p>We’re really glad you’re here. tunga is made in Kigali for the way people live and manage money, and your experience will help shape what it becomes. Thank you for trying it with us.</p>
            <GoogleLink className="button button-lime journey-download" href={playUrl} onOpen={() => track('beta_download_link_clicked', { placement: 'install-step' })}>Get tunga on Google Play</GoogleLink>
            <p className="enroll-hint">Open it in the Play Store with the same Google account and choose <strong>Install</strong>. On a computer, Google Play can install tunga on your phone. If tunga isn’t available yet, Google Play may still be adding you as a tester: try again a little later.</p>
            <div className="journey-feedback">
              <h4>Tell us what you think</h4>
              <p>What works, what doesn’t, what you’d like tunga to do: <a href={feedbackUrl}>email info@corecrest.tech</a>, or send private feedback from tunga’s page on Google Play.</p>
            </div>
          </>}
          {back}
        </div>}

        <details className="journey-help">
          <summary>Having trouble?<Icon name="chevron" /></summary>
          <dl>
            <dt>I used a different Google account</dt>
            <dd>The group, the testing invitation and the Play Store need to use the same Google account. Check the account shown at the top of the group and testing pages, and in the Play Store (tap your profile picture to switch). If they differ, repeat steps 2 and 3 with the account on your phone.</dd>
            <dt>Google Play says tunga isn’t available</dt>
            <dd>Check that you joined the group and chose Become a tester with that account. It can take a while, occasionally a few hours, before Google Play offers tunga to a new tester. Open it from the link on this page rather than searching for it.</dd>
            <dt>Google won’t let me sign in</dt>
            <dd>Links opened inside apps such as Instagram, Facebook or TikTok use the app’s own browser, where Google sign-in can be blocked. Open this page in Chrome or your phone’s browser instead.</dd>
            <dt>I have an iPhone</dt>
            <dd>The beta is for Android only.</dd>
            <dt>Still stuck?</dt>
            <dd>Write to <a href="mailto:info@corecrest.tech">info@corecrest.tech</a>. Please don’t send passwords or financial details.</dd>
          </dl>
        </details>
      </div>

      <div className="bx-notice" id="beta-privacy">
        <h3>How beta enrollment handles your data</h3>
        <p>When you register, we receive the email address you enter and, if you arrived through a link that says where it was shared (such as WhatsApp), that source. The form is processed and stored by Netlify, which hosts this website, and may include technical details such as your IP address. We use your email to contact you about the tunga Android beta, for example if there’s a problem with your access.</p>
        <p>The next steps happen on Google’s services, under Google’s terms and privacy policy: joining the tunga beta testers Google Group, opting in to testing on Google Play and installing the app all use your Google account. As the group’s managers, we can see the Google account email of its members.</p>
        <p>This browser keeps your place in the steps and a one-way code made from your email, not the address itself, so it can tell you if you’ve already registered. Neither is sent to us.</p>
        {analyticsEnabled && <p>We count completed registrations and clicks on the Google Group, testing and Google Play links, with the share source, using Plausible Analytics. It doesn’t use cookies, and never receives your email. A click doesn’t tell us whether you joined, opted in or installed tunga.</p>}
        <p>To have your email removed, write to <a href="mailto:info@corecrest.tech">info@corecrest.tech</a>. You can leave the group from its page in Google Groups, and stop testing from the testing invitation page. The <a href={privacyPolicyPath}>app privacy policy</a> covers the tunga app itself.</p>
      </div>
    </div>
  </section>
}
