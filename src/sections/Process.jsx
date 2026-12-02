import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { processSteps } from '../data/content'
import Reveal from '../components/Reveal'
import { useReducedMotion } from '../hooks/useMediaQuery'
import './Process.css'

gsap.registerPlugin(ScrollTrigger)

export default function Process() {
  const root = useRef(null)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const steps = gsap.utils.toArray('.process__step')

      // Progress rail fills as you scroll through the steps
      gsap.fromTo(
        '.process__rail-fill',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: '.process__steps', start: 'top 60%', end: 'bottom 60%', scrub: reduced ? false : 0.6 },
        },
      )

      steps.forEach((step) => {
        ScrollTrigger.create({
          trigger: step,
          start: 'top 62%',
          end: 'bottom 62%',
          toggleClass: { targets: step, className: 'is-active' },
        })
        if (!reduced) {
          gsap.from(step.querySelectorAll('.process__anim'), {
            y: 40,
            opacity: 0,
            duration: 1,
            ease: 'expo.out',
            stagger: 0.08,
            scrollTrigger: { trigger: step, start: 'top 80%' },
          })
        }
      })
    }, root)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section id="process" ref={root} className="section process" aria-labelledby="process-title">
      <div className="container process__grid">
        <div className="process__intro">
          <div className="process__sticky">
            <Reveal>
              <span className="eyebrow">Process</span>
            </Reveal>
            <Reveal as="h2" id="process-title" className="h2" delay={0.05}>
              A clear path from <span className="serif">idea</span> to launch.
            </Reveal>
            <Reveal as="p" className="lead" delay={0.1}>
              Four steps, no black box. You always know what we’re working on, what’s next and what it costs.
            </Reveal>
          </div>
        </div>

        <div className="process__track">
        <span className="process__rail" aria-hidden="true">
          <span className="process__rail-fill" />
        </span>
        <ol className="process__steps">
          {processSteps.map((step) => (
            <li key={step.number} className="process__step">
              <span className="process__dot" aria-hidden="true" />
              <span className="process__num process__anim">{step.number}</span>
              <h3 className="process__title process__anim">{step.title}</h3>
              <p className="process__text process__anim">{step.text}</p>
              <ul className="process__points process__anim">
                {step.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        </div>
      </div>
    </section>
  )
}
