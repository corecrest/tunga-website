// Progressive motion for /beta/. The prerendered page shows every element in
// its final state. Scroll reveals and the To spend ledger come from
// ../reveal.ts, shared with the homepage; this adds the story board and the
// small-screen join bar.
import { revealOnScroll } from '../reveal'

export function startBetaMotion(doc: Document) {
  const view = doc.defaultView!
  const cleanups = [revealOnScroll(doc)]
  if ('IntersectionObserver' in view) cleanups.push(watchStory(doc), watchDock(doc))
  return () => cleanups.forEach(cleanup => cleanup())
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
