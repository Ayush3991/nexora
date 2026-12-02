import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import './Cursor.css'

const HOVER_SELECTOR = 'a, button, [data-cursor="hover"], input, select, textarea, label, [role="tab"]'

/**
 * Subtle desktop cursor: a small dot plus a trailing ring that expands
 * over interactive elements. Not rendered on touch / coarse pointers or
 * when reduced motion is preferred — the native cursor stays in place.
 */
export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dot = dotRef.current
    const ring = ringRef.current
    if (!fine || reduced || !dot || !ring) return

    document.documentElement.classList.add('has-custom-cursor')
    gsap.set([dot, ring], { xPercent: -50, yPercent: -50 })
    const dotX = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3' })
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3' })
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3' })
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3' })

    let visible = false
    const onMove = (e) => {
      if (!visible) {
        visible = true
        gsap.set([dot, ring], { x: e.clientX, y: e.clientY })
        document.documentElement.classList.add('cursor-visible')
      }
      dotX(e.clientX)
      dotY(e.clientY)
      ringX(e.clientX)
      ringY(e.clientY)
    }
    const onOver = (e) => {
      const target = e.target.closest?.(HOVER_SELECTOR)
      const isText = target?.matches('input, textarea, select')
      ring.classList.toggle('is-hover', Boolean(target) && !isText)
      ring.classList.toggle('is-text', Boolean(isText))
      dot.classList.toggle('is-hidden', Boolean(target))
    }
    const onLeave = () => {
      visible = false
      document.documentElement.classList.remove('cursor-visible')
    }
    // 3D objects (e.g. the clickable laptop in the hero) report hover via an event
    const on3DHover = (e) => {
      ring.classList.toggle('is-hover', e.detail)
      dot.classList.toggle('is-hidden', e.detail)
    }
    window.addEventListener('nexora:cursor-hover', on3DHover)
    const onDown = () => ring.classList.add('is-down')
    const onUp = () => ring.classList.remove('is-down')

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver)
    document.documentElement.addEventListener('pointerleave', onLeave)
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)

    return () => {
      document.documentElement.classList.remove('has-custom-cursor', 'cursor-visible')
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('nexora:cursor-hover', on3DHover)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
    }
  }, [])

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  )
}
