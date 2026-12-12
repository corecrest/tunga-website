import { CSPProvider } from '@base-ui/react/csp-provider'
import { Menu } from '@base-ui/react/menu'
import { useEffect, useRef, useState } from 'react'
import About from './About'
import { BetaFormDefinition } from './BetaForm'
import { privacyPoints, questions, screenById, screens, type Screen } from './content'
import { balances, commitments, formatRwf, ledger, progressExamples, recordedExamples, toSpendNotes } from './money'
import { pagePaths, type Page } from './pages'
import Partners from './Partners'
import { pillars } from './pillars'
import PrivacyPolicy, { privacyPolicyPath } from './PrivacyPolicy'
import { revealOnScroll } from './reveal'
import ToSpendLedger from './ToSpendLedger'
import { betaPath, Icon, screenImage, Wordmark } from './ui'
import './styles.css'
import './editorial.css'

const nav = [['Features', '#features'], ['To spend', '#to-spend'], ['Screens', '#screens'], ['Privacy', '#privacy'], ['FAQ', '#faq'], ['Join the beta', betaPath]]
const download = import.meta.env.VITE_ANDROID_DOWNLOAD_URL
const downloadLabel = import.meta.env.VITE_ANDROID_DOWNLOAD_LABEL || 'Get tunga for Android'
const support = import.meta.env.VITE_SUPPORT_URL

/** The main action: the confirmed download once it's configured, the beta until then. */
const primary = download ? { href: download, label: downloadLabel, icon: 'diagonal' as const } : { href: betaPath, label: 'Join the beta', icon: 'arrow' as const }

function Phone({ screen, hero = false, eager = hero, decorative = false, sizes = '205px' }: { screen: Screen; hero?: boolean; eager?: boolean; decorative?: boolean; sizes?: string }) {
  return <span className="phone"><img {...screenImage(screen.id)} sizes={sizes} alt={decorative ? '' : screen.alt} width="720" height="1440" loading={eager ? 'eager' : 'lazy'} fetchPriority={hero ? 'high' : undefined} /></span>
}

function Header({ page }: { page: Page }) {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const home = page === 'home'
  return <header className="header" id="top" onKeyDown={event => {
    if (open && event.key === 'Escape') {
      setOpen(false)
      toggle.current?.focus()
    }
  }}>
    <div className="wrap header-inner">
      <a href={home ? '#top' : '/'} aria-label="tunga home" onClick={() => setOpen(false)}><Wordmark /></a>
      <button ref={toggle} className="menu-toggle" type="button" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'} <span className={open ? 'menu-mark open' : 'menu-mark'} aria-hidden="true" /></button>
      <nav id="main-nav" className={open ? 'nav is-open' : 'nav'} aria-label="Main navigation">
        {nav.map(([name, href]) => <a href={!home && href.startsWith('#') ? `/${href}` : href} key={href} onClick={() => setOpen(false)}>{name}</a>)}
        {download && <a href={download} className="nav-download">{downloadLabel} <Icon name="diagonal" /></a>}
      </nav>
    </div>
  </header>
}

const heroScreens = [
  { screen: screenById('home'), label: 'Home' },
  { screen: screenById('to-spend'), label: 'To spend' },
  { screen: screenById('insights'), label: 'Insights' },
  { screen: screenById('planned-payments'), label: 'Plans' },
  { screen: screenById('pay'), label: 'Pay' },
]

function Hero() {
  const [active, setActive] = useState(0)

  return <section className="hero wrap" aria-labelledby="hero-title">
    <div className="hero-copy">
      <p className="eyebrow">Personal finance · Android beta · Rwanda</p>
      <h1 id="hero-title"><span>Your money.</span> <span>Your life.</span> <span>Your control.</span></h1>
      <p>Bring your mobile money, bank accounts and cash together. Know what you can spend, stay ahead of your commitments and build towards your goals.</p>
      <div className="hero-actions">
        <a className="button" href={primary.href}>{primary.label}<Icon name={primary.icon} /></a>
        <a className="text-link" href="#features">Explore tunga <Icon name="down" /></a>
      </div>
      <p className="hero-trust"><Icon name="lock" />Private by design. Always in your control.</p>
    </div>
    <div className="hero-art">
      <div className="poster" aria-hidden="true">
        <div className="poster-rings"><i /><i /><i /></div>
        <span className="poster-arrow"><Icon name="diagonal" /></span>
      </div>
      <span className="hero-note">Built in Rwanda<span aria-hidden="true">/</span>Made for life</span>
      <div className="hero-devices" id="hero-devices" aria-live="polite" aria-atomic="true">
        {heroScreens.map(({ screen }, index) => {
          const position = (index - active + heroScreens.length) % heroScreens.length
          return <div className="hero-device" data-position={position} aria-hidden={position !== 0} key={screen.id}>
            <Phone screen={screen} hero={index === 0} eager={index < 2} decorative={position !== 0} sizes="(max-width: 820px) 34vw, 245px" />
          </div>
        })}
      </div>
      <div className="hero-picker" role="group" aria-label="Choose an example screen">
        {heroScreens.map(({ screen, label }, index) => (
          <button
            type="button"
            key={screen.id}
            aria-pressed={index === active}
            aria-controls="hero-devices"
            onPointerEnter={event => {
              if (event.pointerType === 'mouse') setActive(index)
            }}
            onClick={() => setActive(index)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  </section>
}

function Problem() {
  return <section className="problem wrap" id="problem" aria-labelledby="problem-title">
    <div className="problem-copy">
      <h2 id="problem-title">Your money is everywhere. <em>Understanding it shouldn’t be complicated.</em></h2>
      <p className="lede">Some of it is in MoMo, some in the bank, some in your pocket. Rent is due on the 28th, a loan installment soon after, and you’re putting money aside for school fees.</p>
      <p>Each account knows its own balance. None of them can tell you what the rest of your month needs. tunga brings the pieces together, so you can see where you stand.</p>
    </div>
    <figure className="gather" data-reveal>
      <figcaption className="example-label">Illustrative example</figcaption>
      <div className="gather-group">
        <p className="gather-title">What you have</p>
        {balances.map(item => <span className="tag" key={item.id}><span>{item.label}</span><strong>{formatRwf(item.amount)}</strong></span>)}
      </div>
      <div className="gather-group">
        <p className="gather-title">What’s already promised</p>
        {commitments.map(item => <span className="tag" key={item.id}><span>{item.label}</span><strong>{formatRwf(item.amount)}</strong></span>)}
        {ledger.parts.filter(part => part.id === 'savings' || part.id === 'essentials').map(part => <span className="tag" key={part.id}><span>{part.detail}</span><strong>{formatRwf(part.amount)}</strong></span>)}
      </div>
      <a className="gather-result" href="#to-spend"><Wordmark /><span>One picture of your month</span><Icon name="down" /></a>
    </figure>
  </section>
}

function Pillars() {
  const [active, setActive] = useState(0)
  const pillar = pillars[active]
  const screen = screenById(pillar.screen)
  return <section className="feature-section" id="features" aria-labelledby="features-title">
    <div className="wrap">
      <h2 id="features-title">Take control of your money. <em>Make room for what matters.</em></h2>
      <div className="feature-grid">
        <div className="feature-list">
          {pillars.map(({ id, name, title, message, points }, index) => <div className="feature-item" key={id}>
            <h3><button id={`feature-toggle-${index}`} aria-expanded={index === active} aria-controls={`feature-panel-${index}`} onClick={() => setActive(index)} type="button">
              <span className="pillar-name">{String(index + 1).padStart(2, '0')} {name}</span>
              <span className="pillar-title">{title}</span>
              <Icon name={index === active ? 'down' : 'diagonal'} />
            </button></h3>
            <div id={`feature-panel-${index}`} className="disclosure-panel" inert={index !== active}><div>
              <p className="pillar-message">{message}</p>
              <ul className="pillar-points">{points.map(point => <li key={point}>{point}</li>)}</ul>
            </div></div>
          </div>)}
        </div>
        <figure className="feature-preview" aria-live="polite">
          <span key={screen.id} className="feature-shot"><Phone screen={screen} /></span>
          <PillarIllustration key={pillar.id} id={pillar.id} />
          <figcaption>{screen.name} · Example screen</figcaption>
        </figure>
      </div>
    </div>
  </section>
}

/**
 * A small illustration beside each pillar's real screen, in the annotation
 * language so it never reads as app UI. It plays once each time the pillar
 * opens; under reduced motion it simply appears.
 */
function PillarIllustration({ id }: { id: string }) {
  if (id === 'clarity') return <ol className="pillar-art pillar-feed" aria-hidden="true">
    {recordedExamples.map(item => <li className="tag" key={item.id}><span>{item.source}</span><strong>{item.label}</strong><b>{item.amount}</b></li>)}
    <li className="annot">One timeline</li>
  </ol>
  if (id === 'progress') return <div className="pillar-art pillar-progress" aria-hidden="true">
    {progressExamples.map(item => <span className="pillar-bar" data-percent={item.percent} key={item.id}>
      <span className="pillar-bar-row"><b>{item.label}</b><b>{item.percent}%</b></span>
      <span className="pillar-bar-track"><i /></span>
      <span className="pillar-bar-meta">{item.meta}</span>
    </span>)}
  </div>
  if (id === 'convenience') return <span className="pillar-art annot pillar-approve" aria-hidden="true">You approve it in MTN MoMo</span>
  if (id === 'confidence') return <span className="pillar-art annot pillar-approve" aria-hidden="true">What’s left once commitments are set aside</span>
  return null
}

function ToSpend() {
  return <section className="to-spend wrap" id="to-spend" aria-labelledby="to-spend-title">
    <p className="eyebrow">To spend</p>
    <h2 id="to-spend-title">Your balance isn’t <em>your budget.</em></h2>
    <p className="lede">What’s in your accounts isn’t all yours to spend. Some of it is already promised to rent, a loan, your savings or the rest of the month’s groceries. To spend shows what’s left.</p>
    <div className="to-spend-grid">
      <ToSpendLedger />
      <div className="to-spend-shot" data-reveal>
        <p className="annot">The same idea, in the app</p>
        <div className="crop crop-to-spend"><img {...screenImage('to-spend')} sizes="(max-width: 900px) 90vw, 420px" alt={screenById('to-spend').alt} width="720" height="1440" loading="lazy" /></div>
        <ul className="to-spend-notes">{toSpendNotes.map(note => <li key={note}>{note}</li>)}</ul>
      </div>
    </div>
    <p className="to-spend-close">Know what you can spend today, <em>while keeping tomorrow in mind.</em></p>
  </section>
}

function Gallery() {
  const [active, setActive] = useState(0)
  const track = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLDialogElement>(null)
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)
  const expanded = expandedIndex === null ? null : screens[expandedIndex]

  function stepExpanded(direction: -1 | 1) {
    setExpandedIndex(index => index === null ? null : (index + direction + screens.length) % screens.length)
  }

  function move(index: number, behavior: ScrollBehavior = 'auto') {
    const rail = track.current
    const card = rail?.children[index] as HTMLElement | undefined
    if (!rail || !card) return
    rail.scrollTo({ left: rail.scrollLeft + card.getBoundingClientRect().left - rail.getBoundingClientRect().left, behavior })
  }

  function observeScroll() {
    const rail = track.current
    if (!rail) return
    const start = rail.getBoundingClientRect().left
    const nearest = Array.from(rail.children).reduce((best, card, index) =>
      Math.abs(card.getBoundingClientRect().left - start) < Math.abs(rail.children[best].getBoundingClientRect().left - start) ? index : best, 0)
    setActive(nearest)
  }

  return <section className="gallery wrap" id="screens" aria-labelledby="gallery-title">
    <div className="gallery-heading">
      <div><h2 id="gallery-title">See tunga in action.</h2><p>From your balance today to the bills due next month, see how the pieces fit together.</p></div>
      <div className="gallery-controls">
        <span aria-live="polite">{active + 1} / {screens.length}</span>
        <button type="button" aria-label="Previous screen" disabled={active === 0} onClick={() => move(active - 1)}><Icon name="back" /></button>
        <button type="button" aria-label="Next screen" disabled={active === screens.length - 1} onClick={() => move(active + 1)}><Icon /></button>
      </div>
    </div>
    <div className="gallery-label">
      <span id="screen-picker-label">Example screens</span>
      <CSPProvider disableStyleElements>
        <Menu.Root modal={false}>
          <Menu.Trigger className="screen-picker" id="screen-picker" aria-labelledby="screen-picker-label screen-picker-value">
            <span id="screen-picker-value">{screens[active].name}</span>
            <span className="screen-picker-icon"><Icon name="chevron" /></span>
          </Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner className="screen-options-positioner" align="start" sideOffset={7}>
              <Menu.Popup className="screen-options">
                <Menu.RadioGroup className="screen-options-list" value={screens[active].id} onValueChange={id => {
                  move(screens.findIndex(screen => screen.id === id), 'instant')
                }}>
                  {screens.map(({ id, name }) => <Menu.RadioItem key={id} value={id} className="screen-option" closeOnClick>
                    <span>{name}</span>
                    <Menu.RadioItemIndicator className="screen-option-check"><Icon name="check" /></Menu.RadioItemIndicator>
                  </Menu.RadioItem>)}
                </Menu.RadioGroup>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </CSPProvider>
    </div>
    <div className="gallery-track" ref={track} onScroll={observeScroll} tabIndex={0} aria-label="Example screens gallery" onKeyDown={event => {
      if (event.target !== event.currentTarget) return
      const offsets: Record<string, number> = { ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: screens.length - 1 }
      if (!(event.key in offsets)) return
      event.preventDefault()
      move(Math.max(0, Math.min(screens.length - 1, offsets[event.key])))
    }}>
      {screens.map((screen, index) => <figure className="gallery-card" key={screen.id}>
        <button className="gallery-image" type="button" aria-label={`Enlarge ${screen.name} example screen`} onClick={() => {
          setExpandedIndex(index)
          frame.current?.showModal()
        }}>
          <Phone screen={screen} /><span className="enlarge" aria-hidden="true"><Icon name="diagonal" /></span>
        </button>
        <figcaption><strong>{screen.name}</strong><p>{screen.caption}</p></figcaption>
      </figure>)}
    </div>
    <dialog
      className="screen-dialog"
      ref={frame}
      aria-labelledby="dialog-title"
      onClose={() => setExpandedIndex(null)}
      onClick={event => {
        if (event.target === event.currentTarget) frame.current?.close()
      }}
      onKeyDown={event => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
        event.preventDefault()
        stepExpanded(event.key === 'ArrowLeft' ? -1 : 1)
      }}
    >
      <div className="dialog-content">
        <div className="dialog-header">
          <h3 id="dialog-title" aria-live="polite">{expanded?.name}</h3>
          <button type="button" onClick={() => frame.current?.close()}>Close</button>
        </div>
        {expanded && <><Phone screen={expanded} sizes="300px" /><p>{expanded.caption}</p></>}
        <div className="gallery-controls" role="group" aria-label="Enlarged screenshot navigation">
          <button type="button" aria-label="Previous screenshot" onClick={() => stepExpanded(-1)}><Icon name="back" /></button>
          <span>{expandedIndex === null ? '' : `${expandedIndex + 1} / ${screens.length}`}</span>
          <button type="button" aria-label="Next screenshot" onClick={() => stepExpanded(1)}><Icon /></button>
        </div>
      </div>
    </dialog>
  </section>
}

function Faq() {
  const [active, setActive] = useState<number | null>(null)

  return <section className="faq wrap" id="faq" aria-labelledby="faq-title">
    <h2 id="faq-title">FAQ.</h2>
    <div>
      {questions.map(([question, answer], index) => {
        const open = active === index
        return <div className="faq-item" key={question}>
          <h3><button type="button" aria-expanded={open} aria-controls={`faq-answer-${index}`} onClick={() => setActive(open ? null : index)}>
            {question}<span aria-hidden="true" />
          </button></h3>
          <div className="disclosure-panel" id={`faq-answer-${index}`} inert={!open}><div><p>{answer}</p></div></div>
        </div>
      })}
    </div>
  </section>
}

function Privacy() {
  return <section className="privacy-section" id="privacy" aria-labelledby="privacy-title">
    <div className="wrap privacy-grid">
      <div><span className="lock"><Icon name="lock" /></span><h2 id="privacy-title">Your money. Your data. <em>Your control.</em></h2>
        <p className="privacy-lede">Privacy isn’t a setting in tunga. It’s how the app is built.</p></div>
      <div>
        <ul className="privacy-points">{privacyPoints.map(point => <li key={point}><Icon name="check" />{point}</li>)}</ul>
        <p className="privacy-net">A few features use the internet, such as exchange rates and app updates. The privacy policy lists exactly what leaves your phone.</p>
        <a className="text-link" href={privacyPolicyPath}>Read the privacy policy <Icon name="diagonal" /></a>
        <p className="privacy-aside">Joining the beta is separate from using the app: the signup form sends us your email address, and the next steps use your Google account on Google Play. <a href={`${betaPath}#beta-privacy`}>How enrollment works</a></p>
      </div>
    </div>
  </section>
}

function Mission() {
  return <section className="mission wrap" id="mission" aria-labelledby="mission-title">
    <h2 id="mission-title">Built in Rwanda. <em>Designed for real life.</em></h2>
    <div className="mission-copy">
      <p className="lede">tunga starts with a simple belief: understanding your money shouldn’t depend on which bank you use, how you get paid or how you make payments.</p>
      <p>We’re building a more accessible way to manage money, starting with Rwanda and inspired by the realities of African digital economies, where mobile money, bank accounts and cash live side by side.</p>
      <a className="text-link" href={pagePaths.about}>About tunga <Icon /></a>
    </div>
  </section>
}

function Closing() {
  return <section className="closing" id="beta" aria-labelledby="closing-title">
    <div className="wrap closing-inner">
      <span className="closing-mark" aria-hidden="true"><Icon name="diagonal" /></span>
      <div>
        <h2 id="closing-title">Made for money. Built for life.</h2>
        <p>Understand your money. Stay ahead of your commitments. Make room for what matters.</p>
        {!download && <p className="closing-note">tunga is in beta on Android. Join the beta to try it now, and help shape what comes next.</p>}
      </div>
      <a className="button beta-cta" href={primary.href}>{primary.label}<Icon name={primary.icon} /></a>
      <BetaFormDefinition />
    </div>
  </section>
}

function Home() {
  useEffect(() => revealOnScroll(document), [])
  return <>
    <Hero />
    <Problem />
    <Pillars />
    <ToSpend />
    <Gallery />
    <Privacy />
    <Faq />
    <Mission />
    <Closing />
  </>
}

const pages = { home: Home, policy: PrivacyPolicy, about: About, partners: Partners }

export default function App({ page = 'home' }: { page?: Page }) {
  const Content = pages[page]
  const current = (target: Page) => page === target ? 'page' as const : undefined
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Header page={page} />
    <main id="main" tabIndex={-1}>
      <Content />
    </main>
    <footer><div className="wrap footer-inner">
      <a href={page === 'home' ? '#top' : '/'} aria-label="tunga home"><Wordmark light /></a>
      <p>Built by CoreCrest.</p>
      <div className="footer-links">
        <a href={pagePaths.about} aria-current={current('about')}>About tunga</a>
        <a href={pagePaths.partners} aria-current={current('partners')}>Partners</a>
        <a href={privacyPolicyPath} aria-current={current('policy')}>Privacy policy</a>
        {support && <a href={support}>Support</a>}
        {download && <a href={download}>{downloadLabel}</a>}
        <a href={betaPath}>Join the beta</a>
        <a href="#top">Back to top ↑</a>
      </div>
    </div></footer>
  </>
}
