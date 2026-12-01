import { useEffect } from 'react'
import BetaForm from '../BetaForm'
import { privacyPolicyPath } from '../PrivacyPolicy'
import { Icon, Wordmark } from '../ui'
import { available, balances, expectations, faqs, formatRwf, ledger, privacyPoints, shots, type ShotId } from './content'
import { startBetaMotion } from './motion'
import '../styles.css'
import './beta.css'

function Shot({ id, eager = false, decorative = false, sizes = '(max-width: 600px) 56vw, 300px' }: { id: ShotId; eager?: boolean; decorative?: boolean; sizes?: string }) {
  return <img src={`/screens/beta/${id}.webp`} srcSet={`/screens/beta/${id}-540.webp 540w, /screens/beta/${id}.webp 720w`} sizes={sizes}
    alt={decorative ? '' : shots[id]} width="720" height="1440"
    loading={eager ? 'eager' : 'lazy'} decoding={eager ? 'sync' : 'async'} fetchPriority={eager ? 'high' : undefined} />
}

function Device({ id, className = '', eager, decorative }: { id: ShotId; className?: string; eager?: boolean; decorative?: boolean }) {
  return <span className={`device ${className}`}><Shot id={id} eager={eager} decorative={decorative} /></span>
}

/** The tunga wordmark, drawn letter by letter, with its arrow mark arriving last. */
function WordmarkDraw({ className = '' }: { className?: string }) {
  return <svg className={`wm-draw ${className}`} viewBox="0 0 1054 376" aria-hidden="true" focusable="false">
    <path className="wm-letters" pathLength={1} d="M73 18v171c0 52 33 82 78 67 M18 84h128 M202 84v97a82 82 0 0 0 164 0V84 M418 261v-99a81 81 0 0 1 162 0v99 M806 170a87 89 0 1 1-174 0a87 89 0 1 1 174 0 M806 170v99a87 87 0 0 1-165 42" />
    <g transform="translate(840 64)"><path className="wm-mark" fillRule="evenodd" d="M0 107a106 107 0 0 1 212 0v94a17 17 0 0 1-34 0v-13A106 107 0 0 1 0 107Z M55 91h66l-16-16a16 16 0 0 1 23-23l43 44a16 16 0 0 1 0 23l-43 43a16 16 0 0 1-23-23l16-15H55a16.5 16.5 0 0 1 0-33Z" /></g>
  </svg>
}

function Tag({ label, amount, className = '' }: { label: string; amount?: string; className?: string }) {
  return <span className={`tag ${className}`}><span>{label}</span>{amount && <strong>{amount}</strong>}</span>
}

// Story moments, the obligations they bring to mind, and when each appears.
const storyTags = [
  { step: 1, id: 'bank', label: 'Bank account', amount: formatRwf(balances[0].amount) },
  { step: 1, id: 'momo', label: 'MoMo wallet', amount: formatRwf(balances[1].amount) },
  { step: 1, id: 'cash', label: 'Cash', amount: formatRwf(balances[2].amount) },
  { step: 2, id: 'rent', label: 'Rent · due on the 28th', amount: formatRwf(100_000) },
  { step: 2, id: 'loan', label: 'Loan installment', amount: formatRwf(40_000) },
  { step: 2, id: 'power', label: 'Electricity', amount: formatRwf(10_000) },
  { step: 2, id: 'food', label: 'Groceries until month end', amount: formatRwf(25_000) },
  { step: 2, id: 'save', label: 'Savings promise', amount: formatRwf(75_000) },
  { step: 3, id: 'dinner', label: 'Dinner with Aline · Friday, 7 pm' },
  { step: 4, id: 'total', label: 'Balance', amount: formatRwf(ledger.recorded) },
]

function StoryTags({ step }: { step: number }) {
  const tags = storyTags.filter(tag => tag.step === step)
  return tags.length ? <div className="story-inline" aria-hidden="true">{tags.map(tag => <Tag key={tag.id} label={tag.label} amount={tag.amount} />)}</div> : null
}

function Hero() {
  return <section className="bx-hero" id="top" aria-labelledby="hero-title">
    <div className="wrap bx-hero-grid">
      <div className="bx-hero-copy">
        <p className="eyebrow">Early access · Android · Rwanda</p>
        <h1 id="hero-title"><span>Life is more</span> <span>than money.</span></h1>
        <p className="bx-hero-sub">Managing it shouldn’t get in the way of living it.</p>
        <p className="bx-hero-text">From everyday payments to the plans you’re working towards, tunga helps you understand your money and make financial decisions with greater confidence.</p>
        <div className="hero-actions">
          <a className="button" href="#join">Join the beta<Icon /></a>
          <a className="text-link" href="#story">Discover the difference <Icon name="down" /></a>
        </div>
      </div>
      <div className="bx-hero-art">
        <span className="bx-hero-panel" aria-hidden="true" />
        <div className="bx-fragments" aria-hidden="true">
          <Tag className="f1" label="Bank account" amount="RWF 250,000" />
          <Tag className="f2" label="MoMo" amount="RWF 85,000" />
          <Tag className="f3" label="Cash" amount="RWF 15,000" />
          <Tag className="f4" label="Savings" amount="RWF 75,000" />
          <Tag className="f5" label="Rent · due soon" amount="RWF 100,000" />
        </div>
        <Device id="home" className="bx-hero-device" eager />
        <span className="annot bx-hero-annot" aria-hidden="true">Your money, brought together</span>
        <span className="sticker bx-hero-sticker" aria-hidden="true">Beta</span>
      </div>
    </div>
  </section>
}

function Story() {
  return <section className="bx-story" id="story" aria-labelledby="story-title">
    <div className="wrap bx-story-grid">
      <div className="bx-story-steps">
        <div className="story-step" data-story-step="0" data-reveal>
          <p className="index-label">A familiar moment</p>
          <h2 id="story-title">It’s the 23rd of the month.</h2>
        </div>
        <div className="story-step" data-story-step="1" data-reveal>
          <p>You have money in your bank account.</p>
          <p>Some in your MoMo wallet.</p>
          <p>A little cash in your pocket.</p>
          <StoryTags step={1} />
        </div>
        <div className="story-step" data-story-step="2" data-reveal>
          <p>Your rent is coming up. Your loan payment is due soon. And you promised yourself you’d save something this month.</p>
          <StoryTags step={2} />
        </div>
        <div className="story-step" data-story-step="3" data-reveal>
          <p>Then a friend invites you out for dinner.</p>
          <StoryTags step={3} />
        </div>
        <div className="story-step" data-story-step="4" data-reveal>
          <p>You check your balance.</p>
          <StoryTags step={4} />
        </div>
      </div>
      <div className="bx-board-wrap" aria-hidden="true">
        <div className="bx-board">
          {storyTags.map(tag => <Tag key={tag.id} className={`t-${tag.id}`} label={tag.label} amount={tag.amount} />)}
        </div>
      </div>
    </div>
    <div className="wrap bx-climax" data-story-step="5" data-reveal>
      <p>You have money.</p>
      <p>But can you afford to spend it?</p>
    </div>
  </section>
}

function Realization() {
  return <section className="bx-real" id="difference" aria-labelledby="real-title">
    <div className="wrap">
      <h2 id="real-title">There’s a difference between the money you have and <em>the money you can afford to spend.</em></h2>
      <p className="lede">Your balance tells you what you have today. It doesn’t necessarily tell you what you need for tomorrow.</p>
      <div className="bx-real-grid">
        <figure className="bx-ledger" data-reveal data-ledger>
          <figcaption className="example-label">Illustrative example · Not a personal calculation</figcaption>
          <div className="bx-ledger-figure">
            <span className="bx-ledger-label" data-ledger-label>Estimated available to spend</span>
            <span className="bx-ledger-amount" aria-hidden="true"><small>RWF</small> <span data-ledger-amount>{available.toLocaleString('en-US')}</span></span>
          </div>
          <div className="bx-bar" aria-hidden="true">
            {ledger.parts.map(part => <i key={part.id} className={`seg seg-${part.id}`} data-ledger-part />)}
            <i className="seg seg-available" data-ledger-part />
          </div>
          <dl className="bx-rows">
            <div className="bx-row is-recorded"><dt>Recorded balances <span>Bank, MoMo and cash</span></dt><dd>{formatRwf(ledger.recorded)}</dd></div>
            {ledger.parts.map(part => <div key={part.id} className={`bx-row row-${part.id}`} data-ledger-row>
              <dt>{part.label} <span>{part.detail}</span></dt><dd><span aria-hidden="true">− </span><span className="sr-only">minus </span>{formatRwf(part.amount)}</dd>
            </div>)}
            <div className="bx-row is-total" data-ledger-row><dt>Estimated available to spend</dt><dd>{formatRwf(available)}</dd></div>
          </dl>
        </figure>
        <div className="bx-real-shot" data-reveal>
          <p className="annot">This is the idea behind To spend in tunga</p>
          <div className="crop crop-to-spend"><Shot id="to-spend" sizes="(max-width: 900px) 90vw, 420px" /></div>
          <p className="bx-real-note">To spend estimates what’s left from your recorded balances after goals, bills, essential budgets and your safety cushion. Income that hasn’t arrived isn’t counted.</p>
        </div>
      </div>
    </div>
  </section>
}

function Meet() {
  return <section className="bx-meet" id="meet" aria-labelledby="meet-title" data-reveal>
    <div className="wrap">
      <p className="eyebrow">Less guessing. More understanding.</p>
      <h2 id="meet-title"><span className="bx-meet-word">Meet</span> <WordmarkDraw /><span className="sr-only">tunga.</span></h2>
      <p className="lede">A clearer picture of your money. A simpler way to make everyday payments. More confidence in the decisions you make.</p>
      <div className="bx-meet-stage">
        <Device id="activity" className="meet-left" />
        <div className="meet-centre">
          <Device id="home" decorative />
          <span className="hl hl-worth" aria-hidden="true" />
          <span className="hl hl-actions" aria-hidden="true" />
          <span className="annot annot-worth" aria-hidden="true">Net worth across every account</span>
          <span className="annot annot-actions" aria-hidden="true">Send, scan, pay and buy airtime</span>
        </div>
        <Device id="insights" className="meet-right" />
      </div>
    </div>
  </section>
}

function Chapters() {
  return <section className="bx-chapters" id="chapters" aria-labelledby="chapters-title">
    <div className="wrap">
      <h2 id="chapters-title">Everyday life, <em>made clearer.</em></h2>

      <article className="chapter" data-reveal aria-labelledby="ch-a">
        <div className="chapter-copy">
          <p className="index-label"><b>A</b> Clarity</p>
          <h3 id="ch-a">Know where you stand.</h3>
          <p>You shouldn’t have to check three different accounts and do mental calculations just to understand how much money you have.</p>
          <p className="chapter-detail">Add MoMo, bank accounts, cards, cash and savings, and see your balances and net worth together.</p>
        </div>
        <div className="chapter-visual vis-a">
          <div className="vis-a-tags" aria-hidden="true">
            <Tag label="MoMo" amount="RWF 225,500" />
            <Tag label="Cash" amount="RWF 45,000" />
            <Tag label="Current account" amount="RWF 3,010,000" />
            <Tag label="Savings" amount="RWF 2,400,000" />
            <span className="vis-a-sum">= RWF 5,680,500</span>
          </div>
          <div className="vis-a-phone">
            <Device id="accounts" />
            <span className="hl hl-total" aria-hidden="true" />
          </div>
        </div>
      </article>

      <article className="chapter is-flip" data-reveal aria-labelledby="ch-b">
        <div className="chapter-copy">
          <p className="index-label"><b>B</b> Convenience</p>
          <h3 id="ch-b">Take care of everyday life.</h3>
          <p className="chapter-lead">Send money home. Pay for lunch. Buy airtime. Pay a merchant.</p>
          <p>Everyday payments should fit naturally into your day.</p>
          <p className="chapter-detail">Send money, pay a merchant by code or QR, buy airtime or pay a supported bill, and save the people you pay often. You approve every payment in MTN MoMo, and its confirmation lets tunga record it.</p>
        </div>
        <div className="chapter-visual vis-b">
          <Device id="beneficiaries" className="vis-b-back" />
          <Device id="pay" className="vis-b-front" />
          <svg className="vis-b-flow" viewBox="0 0 200 120" aria-hidden="true"><path pathLength={1} d="M8 104C52 104 60 22 120 22s58 30 72 30" /><circle r="5" cx="192" cy="52" /></svg>
          <span className="annot vis-b-annot" aria-hidden="true">You approve it in MTN MoMo</span>
        </div>
      </article>

      <article className="chapter" data-reveal aria-labelledby="ch-c">
        <div className="chapter-copy">
          <p className="index-label"><b>C</b> Confidence</p>
          <h3 id="ch-c">Be ready for tomorrow.</h3>
          <p className="chapter-lead">Rent. School fees. Loan installments. The things you know are coming.</p>
          <p>Understand what is due before deciding what to spend today.</p>
          <p className="chapter-detail">Keep bills and expected income on a calendar, with reminders on your phone. Essential budgets and To spend take what’s due into account.</p>
        </div>
        <div className="chapter-visual vis-c">
          <ol className="timeline" aria-label="Example upcoming payments">
            <li><time>29 Nov</time><span>Internet</span><strong>RWF 25,000</strong></li>
            <li><time>29 Nov</time><span>School fees</span><strong>RWF 90,000</strong></li>
            <li><time>5 Dec</time><span>Gym</span><strong>RWF 20,000</strong></li>
            <li><time>16 Dec</time><span>Car loan</span><strong>RWF 150,000</strong></li>
          </ol>
          <div className="vis-c-phones">
            <Device id="budgets" className="vis-c-back" />
            <Device id="planned-payments" className="vis-c-front" />
          </div>
        </div>
      </article>

      <article className="chapter is-flip" data-reveal aria-labelledby="ch-d">
        <div className="chapter-copy">
          <p className="index-label"><b>D</b> Progress</p>
          <h3 id="ch-d">Make room for what matters.</h3>
          <p className="chapter-lead">A new home. An emergency fund. Becoming debt-free. Something you’ve been saving towards.</p>
          <p>Your everyday financial decisions should help you move towards the life you want.</p>
          <p className="chapter-detail">Track the money you set aside for goals and what’s left to repay on loans. tunga keeps count; moving the money stays your decision.</p>
        </div>
        <div className="chapter-visual vis-d">
          <Device id="loans" className="vis-d-back" />
          <Device id="goals" className="vis-d-front" />
          <div className="vis-d-detail" aria-hidden="true">
            <span className="detail-label">Close-up</span>
            <span className="vis-d-row"><b>Emergency fund</b><b>60%</b></span>
            <span className="vis-d-bar"><i /></span>
            <span className="vis-d-meta">RWF 900,000 of RWF 1,500,000</span>
          </div>
        </div>
      </article>
    </div>
  </section>
}

function Privacy() {
  return <section className="bx-privacy" id="privacy" aria-labelledby="privacy-title">
    <div className="wrap bx-privacy-grid">
      <div className="bx-privacy-visual" data-reveal>
        <svg className="boundary" viewBox="0 0 300 520" preserveAspectRatio="none" aria-hidden="true"><rect pathLength={1} x="4" y="4" width="292" height="512" rx="46" /></svg>
        <Device id="transaction" />
        <span className="bx-lock" aria-hidden="true"><Icon name="lock" /></span>
        <span className="annot bx-privacy-annot" aria-hidden="true">Encrypted on your phone</span>
      </div>
      <div className="bx-privacy-copy">
        <p className="eyebrow">Privacy is personal</p>
        <h2 id="privacy-title">Your money. Your business.</h2>
        <p className="lede">Your financial life is personal. We believe it should stay that way.</p>
        <ul className="checks">{privacyPoints.map(point => <li key={point}><Icon name="check" />{point}</li>)}</ul>
        <p className="bx-privacy-net">The app uses the internet for a few things, such as exchange rates and updates, without sending your financial data.</p>
        <a className="text-link" href={privacyPolicyPath}>Read the app privacy policy <Icon name="diagonal" /></a>
        <p className="bx-privacy-aside">Joining the beta is separate from using the app: the form on this page sends us your email address. <a href="#beta-privacy">How we handle it</a></p>
      </div>
    </div>
  </section>
}

function Invitation() {
  return <section className="bx-invite" id="invitation" aria-labelledby="invite-title">
    <div className="wrap bx-invite-grid">
      <div>
        <h2 id="invite-title">Be part of what comes next.</h2>
      </div>
      <div>
        <p className="lede">We’re building tunga for the way people live, spend and manage money in Rwanda.</p>
        <p>Join the Android beta, experience a clearer way to manage your money, and help us shape what tunga becomes.</p>
        <ol className="expect" data-reveal>{expectations.map(([title, text], index) => <li key={title}><span aria-hidden="true">0{index + 1}</span><h3>{title}</h3><p>{text}</p></li>)}</ol>
      </div>
    </div>
  </section>
}

function Enroll() {
  return <section className="bx-enroll" id="join" aria-labelledby="join-title">
    <div className="wrap bx-enroll-grid">
      <div className="bx-enroll-copy">
        <h2 id="join-title">Your next chapter starts here.</h2>
        <p className="lede">Join the tunga Android beta.</p>
      </div>
      <BetaForm privacyHref="#beta-privacy" />
      <div className="bx-notice" id="beta-privacy">
        <h3>How we handle your email</h3>
        <p>When you join, we receive the email address you enter. The form is processed and stored by Netlify, which hosts this website, and may include technical details such as your IP address.</p>
        <p>We’ll use your email to contact you about the tunga Android beta, including your invitation or access instructions.</p>
        <p>This browser also keeps a one-way code made from your email, not the address itself, so it can tell you if you’ve already joined.</p>
        <p>To have your email removed, write to <a href="mailto:info@corecrest.tech">info@corecrest.tech</a>. The <a href={privacyPolicyPath}>app privacy policy</a> covers the tunga app itself.</p>
      </div>
    </div>
  </section>
}

function Faq() {
  return <section className="bx-faq" id="faq" aria-labelledby="faq-title">
    <div className="wrap bx-faq-grid">
      <h2 id="faq-title">Questions.</h2>
      <div>{faqs.map(([question, answer]) => <details key={question} className="bx-faq-item">
        <summary><h3>{question}</h3><span aria-hidden="true" /></summary>
        <p>{answer}</p>
      </details>)}</div>
    </div>
  </section>
}

function Closing() {
  return <section className="bx-close" id="closing" aria-labelledby="close-title" data-reveal>
    <div className="wrap bx-close-inner">
      <h2 id="close-title">Life is more than money.</h2>
      <p className="bx-close-sub">Make room for what matters.</p>
      <WordmarkDraw className="is-light" />
      <p className="bx-sign">Made for money. Built for life.</p>
      <a className="button button-lime" href="#join">Join the beta<Icon /></a>
    </div>
  </section>
}

export default function BetaPage() {
  useEffect(() => startBetaMotion(document), [])

  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="header">
      <div className="wrap header-inner">
        <a href="/" aria-label="tunga home"><Wordmark /></a>
        <nav className="bx-nav" aria-label="Beta page">
          <a href="/" className="bx-nav-link">Explore tunga</a>
          <a href="#join" className="button bx-nav-cta">Join the beta</a>
        </nav>
      </div>
    </header>
    <main id="main" tabIndex={-1} className="bx">
      <Hero />
      <Story />
      <Realization />
      <Meet />
      <Chapters />
      <Privacy />
      <Invitation />
      <Enroll />
      <Faq />
      <Closing />
    </main>
    <footer><div className="wrap footer-inner">
      <a href="/" aria-label="tunga home"><Wordmark light /></a>
      <p>Built by CoreCrest.</p>
      <div className="footer-links">
        <a href="/">tunga home</a>
        <a href={privacyPolicyPath}>App privacy policy</a>
        <a href="#beta-privacy">Beta signup privacy</a>
        <a href="#top">Back to top ↑</a>
      </div>
    </div></footer>
    <a className="bx-dock button" href="#join" data-visible="false" inert>Join the beta<Icon /></a>
  </>
}
