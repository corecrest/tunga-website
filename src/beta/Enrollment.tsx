// The #join section of /beta/: two steps to join the Google Play closed test,
// shown together. 01 joins the beta testers group; 02 opens Google Play's
// testing opt-in, which then offers the install. Both happen on Google, with
// one Google account, and the page asks for no email. tunga can't see whether
// either step worked, and the copy never claims to.
import { useEffect, useState, type ReactNode } from 'react'
import { privacyPolicyPath } from '../PrivacyPolicy'
import { storedRef } from '../referral'
import { analyticsEnabled, track } from '../track'
import { Icon } from '../ui'
import { chromeIntentUrl, isAndroid, isInAppBrowser, joinUrl, optInUrl, playUrl } from './journey'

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

export default function Enrollment() {
  const [inApp, setInApp] = useState(false)
  useEffect(() => setInApp(isInAppBrowser(navigator.userAgent)), [])

  return <section className="bx-enroll" id="join" aria-labelledby="join-title">
    <div className="wrap bx-enroll-grid">
      <div className="bx-enroll-copy">
        <h2 id="join-title">Be among the first.</h2>
        <p className="lede">Get early access to tunga in two simple steps.</p>
        <p className="enroll-account"><Icon name="lock" />Use the same Google account, the one your Play Store uses, for both steps.</p>
      </div>

      <div className="bx-enroll-steps">
        {inApp && <InAppNotice />}
        <ol className="enroll-steps" data-reveal>
          <li>
            <span className="enroll-num" aria-hidden="true">01</span>
            <h3>Join the beta testers</h3>
            <p>Join our beta testing programme using the Google account associated with your Play Store.</p>
            <GoogleLink className="button button-quiet" href={joinUrl} onOpen={() => track('beta_join_clicked')}>Join the beta testers</GoogleLink>
          </li>
          <li>
            <span className="enroll-num" aria-hidden="true">02</span>
            <h3>Get tunga</h3>
            <p>Accept the testing invitation on Google Play and install tunga.</p>
            <GoogleLink className="button enroll-primary" href={optInUrl} onOpen={() => track('beta_optin_clicked')}>Get tunga</GoogleLink>
          </li>
        </ol>

        <div className="enroll-existing">
          <p>Already a beta tester?</p>
          <GoogleLink className="text-link" href={playUrl} onOpen={() => track('beta_download_clicked')}>Download or update tunga</GoogleLink>
          <p className="enroll-free">Free early access. No waiting list.</p>
        </div>

        <details className="enroll-help" onToggle={event => { if (event.currentTarget.open) track('beta_troubleshooting_opened') }}>
          <summary>Having trouble installing tunga?<Icon name="chevron" /></summary>
          <ul>
            <li><strong>Check that you joined the beta testers.</strong> Open the group from step 01 again. Google Groups should show that you’re a member; if it offers ‘Join group’, you haven’t joined yet.</li>
            <li><strong>Use one Google account for both steps.</strong> It must be the account your Play Store uses. Check the profile picture at the top of each page, and in the Play Store tap it to switch accounts.</li>
            <li><strong>Accept the testing invitation.</strong> On the page from step 02, choose ‘Become a tester’, then install tunga from Google Play.</li>
            <li><strong>Give Google a little time.</strong> If the invitation says tunga isn’t available, Google may not have recognised your group membership yet. Wait a few minutes, then open step 02 again.</li>
            <li><strong>Inside TikTok, Instagram or another app?</strong> Their built-in browsers can block Google sign-in. Open this page in Chrome, or use the app’s menu and choose ‘Open in browser’.</li>
            <li><strong>Still stuck?</strong> Write to <a href="mailto:info@corecrest.tech">info@corecrest.tech</a>. Please don’t send passwords or financial details.</li>
          </ul>
        </details>
      </div>

      <div className="bx-notice" id="beta-privacy">
        <h3>How beta enrollment works with your data</h3>
        <p>This page doesn’t ask for your email. Joining the beta testers (a group in Google Groups), accepting the testing invitation and installing tunga all happen on Google’s services, with your Google account, under Google’s terms and privacy policy. As the group’s managers, we can see the names and email addresses of its members, and use them only to run the beta.</p>
        <p>If you arrived through a link that says where it was shared (for example, shared on WhatsApp), this browser tab remembers that source while you’re on the site.</p>
        {analyticsEnabled && <p>We count clicks on the enrollment links and opens of the help section, with that source, using Plausible Analytics. It doesn’t use cookies and never receives your email. A click doesn’t tell us whether you joined, opted in or installed tunga.</p>}
        <p>To leave, choose ‘Leave group’ in Google Groups, and ‘Leave the program’ on the testing invitation page. Questions: <a href="mailto:info@corecrest.tech">info@corecrest.tech</a>. The <a href={privacyPolicyPath}>app privacy policy</a> covers the tunga app itself.</p>
      </div>
    </div>
  </section>
}
