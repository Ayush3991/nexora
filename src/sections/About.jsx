import brand from '../config/brand'
import { aboutCapabilities, technologies } from '../data/content'
import Reveal, { RevealGroup, RevealItem } from '../components/Reveal'
import { LogoMark } from '../components/Logo'
import './About.css'

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container">
        <div className="about__grid">
          <div className="about__mark" aria-hidden="true">
            <LogoMark size={120} />
          </div>

          <div className="about__body">
            <Reveal>
              <span className="eyebrow">About {brand.name}</span>
            </Reveal>
            <Reveal as="h2" id="about-title" className="about__statement" delay={0.05}>
              {brand.name} is {brand.positioning.replace(/^A /, 'a ').replace(/\.$/, '')}
              <span className="about__dot">.</span>
            </Reveal>

            <div className="about__cols">
              <Reveal as="p" className="lead" delay={0.1}>
                {brand.name} is intentionally small and hands-on. We take on a limited number of projects at a time, so
                you always work directly with the people designing and building your product.
              </Reveal>
              <Reveal as="p" className="muted" delay={0.15}>
                Our work sits where design, engineering and business meet — from a cafe’s first website to ordering
                systems, internal dashboards and interactive 3D experiences. We care about the details you notice and
                the ones you don’t: speed, accessibility and code that’s easy to maintain.
              </Reveal>
            </div>

            <RevealGroup as="ul" className="about__caps" stagger={0.05}>
              {aboutCapabilities.map((c) => (
                <RevealItem as="li" key={c} y={12}>
                  {c}
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>

        {/* Technology — framed by what it means for the client, not as a CV */}
        <div className="tech" aria-labelledby="tech-title">
          <Reveal className="tech__head">
            <h3 id="tech-title" className="tech__title">
              Modern tools, <span className="serif">chosen with purpose.</span>
            </h3>
            <p className="muted">The technology behind our work — and why it matters for yours.</p>
          </Reveal>
          <RevealGroup as="ul" className="tech__list" stagger={0.05} amount={0.1}>
            {technologies.map((t) => (
              <RevealItem as="li" key={t.name} className="tech__item">
                <span className="tech__name">{t.name}</span>
                <span className="tech__note">{t.note}</span>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  )
}
