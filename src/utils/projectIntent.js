/**
 * Lets any CTA on the page pre-select a project type in the enquiry form
 * and scroll to it — e.g. "Build Your Digital Menu" → "QR Digital Menu".
 */
const EVENT = 'nexora:project-intent'

export function startProject(projectType) {
  if (projectType) {
    window.dispatchEvent(new CustomEvent(EVENT, { detail: projectType }))
  }
  const target = document.getElementById('contact')
  if (target) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  }
}

export function onProjectIntent(handler) {
  const listener = (e) => handler(e.detail)
  window.addEventListener(EVENT, listener)
  return () => window.removeEventListener(EVENT, listener)
}
