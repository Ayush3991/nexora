import { ArrowUpRight } from 'lucide-react'
import services from '../data/services'
import { Icon } from '../utils/icons'
import { startProject } from '../utils/projectIntent'
import SectionHead from '../components/SectionHead'
import ServiceVisual from '../components/ServiceVisual'
import { RevealGroup, RevealItem } from '../components/Reveal'
import './Services.css'

function ServiceCard({ service }) {
  const handleCta = (e) => {
    if (service.anchor) return // plain in-page link
    e.preventDefault()
    startProject(service.projectType)
  }

  return (
    <RevealItem as="article" className={`svc svc--${service.id} svc--${service.span}`} aria-labelledby={`svc-${service.id}`}>
      <div className="svc__top">
        <span className="svc__num mono">{service.number}</span>
        <span className="svc__icon">
          <Icon name={service.icon} size={18} strokeWidth={1.6} aria-hidden="true" />
        </span>
      </div>

      <div className="svc__visual">
        <ServiceVisual type={service.visual} />
      </div>

      <div className="svc__body">
        <h3 id={`svc-${service.id}`} className="svc__title">
          {service.title}
        </h3>
        <p className="svc__summary">{service.summary}</p>
        <ul className="svc__caps">
          {service.capabilities.map((cap) => (
            <li key={cap}>{cap}</li>
          ))}
        </ul>
        <a
          href={service.anchor ?? '#contact'}
          className="svc__cta link-arrow"
          onClick={handleCta}
          data-cursor="hover"
        >
          {service.cta}
          <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </RevealItem>
  )
}

export default function Services() {
  return (
    <section id="services" className="section services" aria-labelledby="services-title">
      <div className="container">
        <SectionHead
          id="services-title"
          eyebrow="Services"
          title={
            <>
              Everything your business needs <span className="serif">online</span> — designed and built in one place.
            </>
          }
          aside="From a first website to the tools that run your day-to-day, we design, build and support digital products that are genuinely useful."
        />

        <RevealGroup className="services__grid" stagger={0.08} amount={0.05}>
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
