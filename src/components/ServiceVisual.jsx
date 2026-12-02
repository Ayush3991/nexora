import { Check, MessageCircle, QrCode } from 'lucide-react'
import './ServiceVisual.css'

/** Small CSS illustrations that make each service card distinct. */
export default function ServiceVisual({ type }) {
  switch (type) {
    case 'browser':
      return (
        <div className="sv sv--browser" aria-hidden="true">
          <div className="sv-win">
            <div className="sv-win__bar">
              <i />
              <i />
              <i />
              <span />
            </div>
            <div className="sv-win__hero">
              <div>
                <b />
                <b className="w60" />
                <em />
              </div>
              <span className="sv-win__img" />
            </div>
            <div className="sv-win__grid">
              <span />
              <span />
              <span />
            </div>
          </div>
          <div className="sv-win sv-win--mobile">
            <span className="sv-win__img" />
            <b />
            <b className="w60" />
            <em />
          </div>
        </div>
      )
    case 'menu':
      return (
        <div className="sv sv--menu" aria-hidden="true">
          <div className="sv-qr">
            <QrCode size={40} strokeWidth={1.4} />
            <span>Scan · Table 07</span>
          </div>
          <div className="sv-menu">
            <div className="sv-menu__tabs">
              <em>Coffee</em>
              <span>Brunch</span>
              <span>Mains</span>
            </div>
            {['Flat White', 'Cold Brew', 'Pour Over'].map((name, i) => (
              <div className="sv-menu__row" key={name}>
                <span className={`sv-menu__dot t${i}`} />
                <span className="sv-menu__name">{name}</span>
                <span className="sv-menu__add">+</span>
              </div>
            ))}
            <div className="sv-menu__cta">Order on WhatsApp</div>
          </div>
        </div>
      )
    case 'chat':
      return (
        <div className="sv sv--chat" aria-hidden="true">
          <div className="sv-bubble sv-bubble--in">Hi! Is a table for 4 free tonight?</div>
          <div className="sv-bubble sv-bubble--out">
            Yes — 8:00 PM is available. Confirm booking? <Check size={12} />
          </div>
          <div className="sv-bubble sv-bubble--in sv-bubble--short">Confirm ✓</div>
          <MessageCircle className="sv-chat__icon" size={18} />
        </div>
      )
    case 'flow':
      return (
        <div className="sv sv--flow" aria-hidden="true">
          {['Enquiry', 'Qualify', 'Booked'].map((step, i) => (
            <div className={`sv-node ${i === 2 ? 'is-on' : ''}`} key={step}>
              <span>{step}</span>
            </div>
          ))}
          <svg className="sv-flow__lines" viewBox="0 0 200 120" preserveAspectRatio="none">
            <path d="M30 30 C 90 30, 90 60, 100 60 S 150 90, 170 90" />
          </svg>
        </div>
      )
    case 'event':
      return (
        <div className="sv sv--event" aria-hidden="true">
          <div className="sv-ticket">
            <span className="mono">Admit one</span>
            <strong>Launch Night</strong>
            <div className="sv-ticket__count">
              {['12', '08', '45'].map((n, i) => (
                <span key={i}>
                  {n}
                  <small>{['d', 'h', 'm'][i]}</small>
                </span>
              ))}
            </div>
          </div>
        </div>
      )
    case 'code':
      return (
        <div className="sv sv--code" aria-hidden="true">
          <pre>
            <code>
              <span className="c-k">const</span> booking = <span className="c-k">await</span> api.
              <span className="c-f">create</span>({'{'}
              {'\n'}  guests: <span className="c-n">4</span>,{'\n'}  slot: <span className="c-s">'20:00'</span>,
              {'\n'}  notify: <span className="c-s">'whatsapp'</span>
              {'\n'}
              {'}'}){'\n'}
              <span className="c-c">// → confirmed, synced to dashboard</span>
            </code>
          </pre>
          <div className="sv-code__stats">
            <span>
              <i className="ok" /> API
            </span>
            <span>
              <i className="ok" /> Dashboard
            </span>
            <span>
              <i /> Payments
            </span>
          </div>
        </div>
      )
    default:
      return null
  }
}
