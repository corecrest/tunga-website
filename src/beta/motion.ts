// Progressive motion for /beta/. The prerendered page shows every element in
// its final state. This only arms elements that are still below the viewport,
// so nothing visible ever disappears, and does nothing under reduced motion.
import { available, ledger } from './content'

const format = (amount: number) => amount.toLocaleString('en-US')

export function startBetaMotion(doc: Document) {
  const view = doc.defaultView!
  const reduce = view.matchMedia('(prefers-reduced-motion: reduce)').matches
  const canObserve = 'IntersectionObserver' in view
  const cleanups: (() => void)[] = []
  if (canObserve) {
    cleanups.push(watchStory(doc), watchDock(doc))
    if (!reduce) cleanups.push(revealOnScroll(doc))
  }
  return () => cleanups.forEach(cleanup => cleanup())
}

/** Arms [data-reveal] elements below the fold and sets data-state="in" as each arrives. */
function revealOnScroll(doc: Document) {
  const view = doc.defaultView!
  const timers: number[] = []
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      const element = entry.target as HTMLElement
      observer.unobserve(element)
      element.dataset.state = 'in'
      if (element.hasAttribute('data-ledger')) timers.push(...playLedger(element))
    }
  }, { rootMargin: '0px 0px -18% 0px' })

  for (const element of doc.querySelectorAll<HTMLElement>('[data-reveal]')) {
    if (element.getBoundingClientRect().top < view.innerHeight * 0.92) continue
    element.dataset.state = 'armed'
    if (element.hasAttribute('data-ledger')) armLedger(element)
    observer.observe(element)
  }
  return () => {
    observer.disconnect()
    timers.forEach(timer => view.clearTimeout(timer))
  }
}

function armLedger(figure: HTMLElement) {
  figure.dataset.step = '0'
  figure.querySelector('[data-ledger-amount]')!.textContent = format(ledger.recorded)
  figure.querySelector('[data-ledger-label]')!.textContent = 'Recorded balances'
}

/** Takes away each part of the example, a step at a time, down to what’s available. */
function playLedger(figure: HTMLElement) {
  const view = figure.ownerDocument.defaultView!
  const amount = figure.querySelector<HTMLElement>('[data-ledger-amount]')!
  const label = figure.querySelector<HTMLElement>('[data-ledger-label]')!
  let shown = ledger.recorded
  const timers: number[] = []
  ledger.parts.forEach((part, index) => {
    timers.push(view.setTimeout(() => {
      figure.dataset.step = String(index + 1)
      const from = shown
      shown -= part.amount
      tween(view, from, shown, value => { amount.textContent = format(value) })
    }, 450 + index * 700))
  })
  timers.push(view.setTimeout(() => {
    figure.dataset.step = String(ledger.parts.length + 1)
    label.textContent = 'Estimated available to spend'
    amount.textContent = format(available)
  }, 450 + ledger.parts.length * 700))
  return timers
}

function tween(view: Window, from: number, to: number, write: (value: number) => void, duration = 480) {
  const start = view.performance.now()
  const frame = (now: number) => {
    const progress = Math.min(1, (now - start) / duration)
    const eased = 1 - (1 - progress) ** 3
    write(Math.round((from + (to - from) * eased) / 500) * 500)
    if (progress < 1) view.requestAnimationFrame(frame)
  }
  view.requestAnimationFrame(frame)
}

/** Tells the story board which moment is at the reading line. */
function watchStory(doc: Document) {
  const board = doc.querySelector<HTMLElement>('.bx-board')
  const steps = Array.from(doc.querySelectorAll<HTMLElement>('[data-story-step]'))
  if (!board || !steps.length) return () => {}
  const visible = new Set<number>()
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const step = Number((entry.target as HTMLElement).dataset.storyStep)
      entry.isIntersecting ? visible.add(step) : visible.delete(step)
    }
    if (visible.size) board.dataset.active = String(Math.max(...visible))
    else if (steps[0].getBoundingClientRect().top > 0) board.dataset.active = '0'
  }, { rootMargin: '-38% 0px -38% 0px' })
  steps.forEach(step => observer.observe(step))
  return () => observer.disconnect()
}

/** Shows the small-screen Join the beta bar between the hero and the form. */
function watchDock(doc: Document) {
  const dock = doc.querySelector<HTMLElement>('.bx-dock')
  const watched = [...['top', 'join', 'closing'].map(id => doc.getElementById(id)), doc.querySelector('footer')].filter(Boolean) as HTMLElement[]
  if (!dock || watched.length < 4) return () => {}
  const inView = new Set<Element>()
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) entry.isIntersecting ? inView.add(entry.target) : inView.delete(entry.target)
    const show = inView.size === 0
    dock.dataset.visible = String(show)
    dock.inert = !show
  })
  watched.forEach(element => observer.observe(element))
  return () => observer.disconnect()
}
