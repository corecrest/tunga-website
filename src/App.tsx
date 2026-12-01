import { CSPProvider } from '@base-ui/react/csp-provider'
import { Menu } from '@base-ui/react/menu'
import { useRef, useState } from 'react'
import { features, moreFeatures, questions, screens, steps, type Screen } from './content'
import { BetaFormDefinition } from './BetaForm'
import PrivacyPolicy, { privacyPolicyPath } from './PrivacyPolicy'
import { betaPath, Icon, screenImage, Wordmark } from './ui'
import './styles.css'

const nav = [['Features', '#features'], ['Screens', '#screens'], ['Privacy', '#privacy'], ['FAQ', '#faq'], ['Join the beta', betaPath]]
const download = import.meta.env.VITE_ANDROID_DOWNLOAD_URL
const downloadLabel = import.meta.env.VITE_ANDROID_DOWNLOAD_LABEL || 'Get tunga for Android'
const support = import.meta.env.VITE_SUPPORT_URL

function Phone({ screen, hero = false, eager = hero, decorative = false, sizes = '205px' }: { screen: Screen; hero?: boolean; eager?: boolean; decorative?: boolean; sizes?: string }) {
  return <span className="phone"><img {...screenImage(screen.id)} sizes={sizes} alt={decorative ? '' : screen.alt} width="720" height="1440" loading={eager ? 'eager' : 'lazy'} fetchPriority={hero ? 'high' : undefined} /></span>
}

function Header({ onPolicy }: { onPolicy: boolean }) {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  return <header className="header" id="top" onKeyDown={event => {
    if (open && event.key === 'Escape') {
      setOpen(false)
      toggle.current?.focus()
    }
  }}>
    <div className="wrap header-inner">
      <a href={onPolicy ? '/' : '#top'} aria-label="tunga home" onClick={() => setOpen(false)}><Wordmark /></a>
      <button ref={toggle} className="menu-toggle" type="button" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'} <span className={open ? 'menu-mark open' : 'menu-mark'} aria-hidden="true" /></button>
      <nav id="main-nav" className={open ? 'nav is-open' : 'nav'} aria-label="Main navigation">
        {nav.map(([name, href]) => <a href={onPolicy && href.startsWith('#') ? `/${href}` : href} key={href} onClick={() => setOpen(false)}>{name}</a>)}
        {download && <a href={download} className="nav-download">{downloadLabel} <Icon name="diagonal" /></a>}
      </nav>
    </div>
  </header>
}

const heroScreens = [screens[0], screens[1], screens[4], screens[2]]

function Hero() {
  const [active, setActive] = useState(0)

  return <section className="hero wrap" aria-labelledby="hero-title">
    <div className="hero-copy">
      <h1 id="hero-title"><span>Pay from</span> <span>tunga.</span></h1>
      <p>Keep track of where all your money goes. Yep, even when you pay another way.</p>
      <div className="hero-actions">
        {download && <a className="button" href={download}>{downloadLabel}<Icon name="diagonal" /></a>}
        <a className={download ? 'text-link' : 'button'} href="#how">See how it works <Icon name="down" /></a>
      </div>
    </div>
    <div className="hero-art">
      <div className="poster" aria-hidden="true">
        <div className="poster-rings"><i /><i /><i /></div>
        <span className="poster-arrow"><Icon name="diagonal" /></span>
      </div>
      <span className="hero-note">Made for Rwanda <span aria-hidden="true">/</span> Android</span>
      <div className="hero-devices" id="hero-devices" aria-live="polite" aria-atomic="true">
        {heroScreens.map((screen, index) => {
          const position = (index - active + heroScreens.length) % heroScreens.length
          return <div className="hero-device" data-position={position} aria-hidden={position !== 0} key={screen.id}>
            <Phone screen={screen} hero={index === 0} eager={index < 2} decorative={position !== 0} sizes="(max-width: 820px) 34vw, 245px" />
          </div>
        })}
      </div>
      <div className="hero-picker" role="group" aria-label="Choose an example screen">
        {heroScreens.map((screen, index) => (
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
            {screen.name}
          </button>
        ))}
      </div>
    </div>
  </section>
}

function Features() {
  const [active, setActive] = useState(0)
  const feature = features[active]
  return <section className="feature-section" id="features" aria-labelledby="features-title">
    <div className="wrap">
      <h2 id="features-title">Your money, <em>in one place.</em></h2>
      <div className="feature-grid">
        <div className="feature-list">
          {features.map(({ title, text }, index) => <div className="feature-item" key={title}>
            <h3><button id={`feature-toggle-${index}`} aria-expanded={index === active} aria-controls={`feature-panel-${index}`} onClick={() => setActive(index)} type="button">{title}<Icon name={index === active ? 'down' : 'diagonal'} /></button></h3>
            <div id={`feature-panel-${index}`} className="disclosure-panel" inert={index !== active}><div><p>{text}</p></div></div>
          </div>)}
        </div>
        <figure className="feature-preview" aria-live="polite">
          <span key={feature.screen.id} className="feature-shot"><Phone screen={feature.screen} /></span>
          <figcaption>{feature.screen.name} · Example screen</figcaption>
        </figure>
      </div>
      <div className="more-features">
        {moreFeatures.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}
      </div>
    </div>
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

function BetaSignup() {
  return <section className="beta-section" id="beta" aria-labelledby="beta-title">
    <div className="wrap beta-inner">
      <div>
        <h2 id="beta-title">Try tunga early.</h2>
        <p>The tunga beta is only available on Android for now. Sign up to hear when you can try it.</p>
      </div>
      <a className="button beta-cta" href={betaPath}>Join the beta<Icon /></a>
      <BetaFormDefinition />
    </div>
  </section>
}

export default function App({ onPolicy = false }: { onPolicy?: boolean }) {
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Header onPolicy={onPolicy} />
    <main id="main" tabIndex={-1}>
      {onPolicy ? <PrivacyPolicy /> : <>
        <Hero />
        <section className="how wrap" id="how" aria-labelledby="how-title">
          <h2 id="how-title">How it works.</h2>
          <ol className="steps">
            {steps.map(([title, text], index) => <li key={title}><span aria-hidden="true">0{index + 1}</span><h3>{title}</h3><p>{text}</p></li>)}
          </ol>
        </section>
        <Features />
        <Gallery />
        <section className="privacy-section" id="privacy" aria-labelledby="privacy-title">
          <div className="wrap privacy-grid">
            <div><span className="lock"><Icon name="lock" /></span><h2 id="privacy-title">Your money records stay on your phone.</h2></div>
            <div><p>tunga encrypts your financial records on your device. There’s no tunga account, advertising, or analytics tracking.</p><p>You choose which supported payment senders tunga reads, and you can turn access off in Android settings. Add a fingerprint lock or create an encrypted backup protected by your own password.</p>
            <a className="text-link" href={privacyPolicyPath}>Read the privacy policy <Icon name="diagonal" /></a></div>
          </div>
        </section>
        <Faq />
        <BetaSignup />
        <section className="closing" aria-labelledby="closing-title">
          <div className="wrap closing-inner"><span className="closing-mark" aria-hidden="true"><Icon name="diagonal" /></span><h2 id="closing-title">Get a clearer picture of your money.</h2>
          <a className="button" href={download || '#screens'}>{download ? downloadLabel : 'Explore the app screens'}<Icon name="diagonal" /></a></div>
        </section>
      </>}
    </main>
    <footer><div className="wrap footer-inner">
      <a href={onPolicy ? '/' : '#top'} aria-label="tunga home"><Wordmark light /></a>
      <p>Built by CoreCrest.</p>
      <div className="footer-links">
        <a href={privacyPolicyPath} aria-current={onPolicy ? 'page' : undefined}>Privacy policy</a>
        {support && <a href={support}>Support</a>}
        {download && <a href={download}>{downloadLabel}</a>}
        <a href={betaPath}>Join the beta</a>
        <a href="#top">Back to top ↑</a>
      </div>
    </div></footer>
  </>
}

