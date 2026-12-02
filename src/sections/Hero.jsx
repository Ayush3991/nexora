import { Suspense, lazy, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ArrowDown, ArrowRight } from 'lucide-react'
import brand from '../config/brand'
import Button from '../components/Button'
import ErrorBoundary from '../components/ErrorBoundary'
import { LogoMark } from '../components/Logo'
import HeroFallback from '../3d/HeroFallback'
import { useMediaQuery, useReducedMotion } from '../hooks/useMediaQuery'
import { prefersDataSaving, supportsWebGL, whenIdle } from '../utils/webgl'
import './Hero.css'

const HeroCanvas = lazy(() => import('../3d/HeroCanvas'))

// Headline split into words for the staggered intro; `serif` marks the editorial accent.
const HEADLINE = [
  { text: 'Digital' },
  { text: 'Experiences,' },
  { text: 'Built' },
  { text: 'to' },
  { text: 'Move' },
  { text: 'You' },
  { text: 'Forward', serif: true, period: true },
]

export default function Hero() {
  const root = useRef(null)
  const reducedMotion = useReducedMotion()
  const stacked = useMediaQuery('(max-width: 1023px)')
  const [can3D] = useState(() => supportsWebGL() && !prefersDataSaving())
  const [load3D, setLoad3D] = useState(false)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)

  // Defer the 3D chunk until the browser is idle so text paints first.
  useEffect(() => {
    if (!can3D) return
    return whenIdle(() => setLoad3D(true))
  }, [can3D])

  const handleReady = useCallback(() => setReady(true), [])
  const handleError = useCallback(() => setFailed(true), [])
  const [site, setSite] = useState(null)
  const handleSiteChange = useCallback((s) => setSite({ id: s.id, label: s.label, url: s.url }), [])
  const screenApi = useRef(null)

  useLayoutEffect(() => {
    if (reducedMotion) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.from('.hero__word-inner', { yPercent: 110, duration: 1.3, stagger: 0.06 }, 0.1)
        .from('.hero__eyebrow', { opacity: 0, y: 12, duration: 1 }, 0)
        .from('.hero__lead, .hero__ctas', { opacity: 0, y: 24, duration: 1.1, stagger: 0.1 }, 0.55)
        .from('.hero__meta', { opacity: 0, duration: 1.2 }, 0.9)
        .from('.hero__wordmark', { yPercent: 30, opacity: 0, duration: 1.8 }, 0.3)
    }, root)
    return () => ctx.revert()
  }, [reducedMotion])

  const showCanvas = load3D && !failed

  return (
    <section ref={root} className="hero" id="top" aria-labelledby="hero-title">
      <div className={`hero__visual ${ready && !failed ? 'is-ready' : ''}`}>
        <HeroFallback />
        {showCanvas && (
          <ErrorBoundary onError={handleError}>
            <Suspense fallback={null}>
              <HeroCanvas
                compact={stacked}
                reducedMotion={reducedMotion}
                onReady={handleReady}
                onSiteChange={handleSiteChange}
                apiRef={screenApi}
              />
            </Suspense>
          </ErrorBoundary>
        )}
        {ready && !failed && site && (
          <div className="hero__showing">
            <span className="hero__showing-label mono">On screen</span>
            <span className="hero__showing-site" aria-live="polite">
              {site.label}
              <span className="badge-demo">Concept</span>
            </span>
            <button
              type="button"
              className="hero__showing-next"
              onClick={() => screenApi.current?.next()}
              aria-label="Show the next website concept"
            >
              Next
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      <div className="hero__inner container">
        <div className="hero__content">
          <p className="hero__eyebrow">
            <LogoMark size={18} />
            <span className="hero__brand">{brand.name}</span>
            <span className="hero__type">{brand.type}</span>
          </p>

          <h1 id="hero-title" className="hero__title" aria-label={brand.tagline}>
            {HEADLINE.map((word, i) => (
              <span className="hero__word" key={i} aria-hidden="true">
                <span className={`hero__word-inner ${word.serif ? 'serif' : ''}`}>
                  {word.text}
                  {word.period && <span className="hero__period">.</span>}
                </span>
              </span>
            ))}
          </h1>

          <p className="hero__lead">{brand.description}</p>

          <div className="hero__ctas">
            <Button href={brand.primaryCta.href} magnetic>
              {brand.primaryCta.label}
            </Button>
            <Button href={brand.secondaryCta.href} variant="ghost" icon="up">
              {brand.secondaryCta.label}
            </Button>
          </div>
        </div>

        <div className="hero__meta">
          <p className="hero__status">
            <span className="hero__pulse" aria-hidden="true" />
            {brand.contact.availability}
          </p>
          <a href="#capabilities" className="hero__scroll" aria-label="Scroll to what we do">
            <span>Scroll</span>
            <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="hero__wordmark" aria-hidden="true">
        {brand.name}
      </div>
    </section>
  )
}
