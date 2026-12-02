import { Quote } from 'lucide-react'
import { testimonials } from '../data/content'
import Reveal, { RevealGroup, RevealItem } from '../components/Reveal'
import { startProject } from '../utils/projectIntent'
import './Testimonials.css'

/**
 * Real testimonials only. Add entries to `testimonials` in src/data/content.js
 * and they appear here automatically; until then a "coming soon" state shows.
 */
export default function Testimonials() {
  const hasTestimonials = testimonials.length > 0

  return (
    <section id="testimonials" className="section testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        {hasTestimonials ? (
          <>
            <Reveal>
              <span className="eyebrow">Client words</span>
            </Reveal>
            <Reveal as="h2" id="testimonials-title" className="h2 testimonials__title" delay={0.05}>
              In their words.
            </Reveal>
            <RevealGroup className="testimonials__grid">
              {testimonials.map((t) => (
                <RevealItem as="figure" key={`${t.name}-${t.company}`} className="testimonial">
                  <Quote size={22} aria-hidden="true" />
                  <blockquote>{t.quote}</blockquote>
                  <figcaption>
                    <strong>{t.name}</strong>
                    <span>
                      {t.role}
                      {t.company && `, ${t.company}`}
                    </span>
                  </figcaption>
                </RevealItem>
              ))}
            </RevealGroup>
          </>
        ) : (
          <Reveal className="testimonials__soon">
            <span className="testimonials__quote" aria-hidden="true">
              “
            </span>
            <div>
              <span className="eyebrow">Client stories</span>
              <h2 id="testimonials-title" className="h3 testimonials__soon-title">
                Our first client stories are being written.
              </h2>
              <p className="muted">
                We won’t fill this space with made-up quotes. Want yours to be one of the first here?
              </p>
            </div>
            <a
              href="#contact"
              className="link-arrow"
              onClick={(e) => {
                e.preventDefault()
                startProject()
              }}
            >
              Work with us
            </a>
          </Reveal>
        )}
      </div>
    </section>
  )
}
