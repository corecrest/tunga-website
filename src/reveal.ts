// Scroll reveals shared by the homepage and /beta/. The prerendered page
// shows every element in its final state. This only arms [data-reveal]
// elements that are still below the viewport, so nothing visible ever
// disappears, and it does nothing under reduced motion or without
// IntersectionObserver.
import { available, ledger } from './money'

const format = (amount: number) => amount.toLocaleString('en-US')

export function revealOnScroll(doc: Document) {
  const view = doc.defaultView!
  if (!('IntersectionObserver' in view) || view.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}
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
