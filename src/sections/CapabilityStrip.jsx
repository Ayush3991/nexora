import { capabilities } from '../data/content'
import { Icon } from '../utils/icons'
import { RevealGroup, RevealItem } from '../components/Reveal'
import './CapabilityStrip.css'

export default function CapabilityStrip() {
  const loop = [...capabilities, ...capabilities]

  return (
    <section id="capabilities" className="caps" aria-label="What we do">
      <div className="container">
        <RevealGroup as="ul" className="caps__grid" stagger={0.07}>
          {capabilities.map(({ label, icon }, i) => {
            return (
              <RevealItem as="li" key={label} className="caps__item">
                <span className="caps__num mono">0{i + 1}</span>
                <Icon name={icon} className="caps__icon" size={22} strokeWidth={1.5} aria-hidden="true" />
                <span className="caps__label">{label}</span>
              </RevealItem>
            )
          })}
        </RevealGroup>
      </div>

      <div className="caps__marquee" aria-hidden="true">
        <div className="caps__track">
          {loop.map(({ label }, i) => (
            <span key={i} className="caps__word">
              {label}
              <i />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
