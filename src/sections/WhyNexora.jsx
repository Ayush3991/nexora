import { reasons } from '../data/content'
import brand from '../config/brand'
import SectionHead from '../components/SectionHead'
import { RevealGroup, RevealItem } from '../components/Reveal'
import './WhyNexora.css'

export default function WhyNexora() {
  return (
    <section id="why" className="section section--paper why" aria-labelledby="why-title">
      <div className="container">
        <SectionHead
          id="why-title"
          eyebrow={`Why ${brand.name}`}
          title={
            <>
              Built around your business, <span className="serif">not a template.</span>
            </>
          }
          aside="No inflated promises — just how we work, and what you can expect from us on every project."
        />

        <RevealGroup as="ol" className="why__list" stagger={0.06} amount={0.1}>
          {reasons.map((r, i) => (
            <RevealItem as="li" key={r.title} className="why__item">
              <span className="why__num mono">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="why__title">{r.title}</h3>
              <p className="why__text">{r.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
