import { Check } from 'lucide-react'
import { pricing } from '../data/content'
import SectionHead from '../components/SectionHead'
import Button from '../components/Button'
import { RevealGroup, RevealItem } from '../components/Reveal'
import { startProject } from '../utils/projectIntent'
import './Pricing.css'

const PROJECT_TYPE = {
  Websites: 'Website',
  'Restaurant Solutions': 'Restaurant Solution',
  'Business Solutions': 'Business Automation',
  'Custom Projects': 'Custom Web App',
}

export default function Pricing() {
  return (
    <section id="pricing" className="section pricing" aria-labelledby="pricing-title">
      <div className="container">
        <SectionHead
          id="pricing-title"
          eyebrow="Investment"
          title={
            <>
              Clear pricing, <span className="serif">scoped to you.</span>
            </>
          }
          aside="Every project is quoted after a short discovery call, so you only pay for what your business needs. These are typical starting points."
        />

        <RevealGroup className="pricing__grid" stagger={0.08} amount={0.1}>
          {pricing.map((p) => (
            <RevealItem key={p.title} as="article" className={`price ${p.highlight ? 'price--highlight' : ''}`}>
              <h3 className="price__title">{p.title}</h3>
              <p className="price__desc">{p.description}</p>
              <div className="price__amount">
                {p.startingFrom ? (
                  <>
                    <span className="price__from">Starting from</span>
                    <strong>{p.startingFrom}</strong>
                  </>
                ) : (
                  <>
                    <span className="price__from">Scoped per project</span>
                    <strong>Custom quote</strong>
                  </>
                )}
              </div>
              <ul className="price__list">
                {p.includes.map((item) => (
                  <li key={item}>
                    <Check size={15} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button
                href="#contact"
                variant={p.highlight ? 'primary' : 'ghost'}
                size="sm"
                className="price__cta"
                onClick={(e) => {
                  e.preventDefault()
                  startProject(PROJECT_TYPE[p.title])
                }}
              >
                Get a Quote
              </Button>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
