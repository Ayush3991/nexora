import { Coffee, Croissant, MapPin, Star, Trophy } from 'lucide-react'
import { LogoMark } from './Logo'
import './ProjectPreview.css'

/**
 * Illustrated previews for concept/demo projects. When a project has a real
 * screenshot, pass `image` in src/data/projects.js and it is used instead.
 */
export default function ProjectPreview({ project }) {
  if (project.image) {
    return (
      <div className="pp pp--image">
        <img src={project.image} alt={project.imageAlt ?? project.title} loading="lazy" decoding="async" />
      </div>
    )
  }

  switch (project.preview) {
    case 'menu':
      return (
        <div className="pp pp--menu" aria-hidden="true">
          <div className="pp-phone">
            <p className="pp-phone__venue">Ember & Oak</p>
            <div className="pp-phone__tabs">
              <em>Coffee</em>
              <span>Brunch</span>
              <span>Mains</span>
            </div>
            {[
              ['#5b3a29', '#b07a52', 'Flat White', '₹210'],
              ['#5f7a3a', '#b9cf7c', 'Avocado Toast', '₹360'],
              ['#38612f', '#8fbf6a', 'Pesto Rigatoni', '₹450'],
              ['#4a3022', '#a37a5a', 'Tiramisu', '₹290'],
            ].map(([a, b, name, price]) => (
              <div className="pp-phone__row" key={name}>
                <i style={{ background: `linear-gradient(140deg, ${b}, ${a})` }} />
                <span>{name}</span>
                <b>{price}</b>
              </div>
            ))}
            <div className="pp-phone__cta">Order on WhatsApp</div>
          </div>
          <div className="pp-menu__qr">
            <span />
            <p>Table 07</p>
          </div>
        </div>
      )
    case 'cafe':
      return (
        <div className="pp pp--cafe" aria-hidden="true">
          <div className="pp-site">
            <nav>
              <strong>Slow Pour</strong>
              <span>Menu · Visit · Book</span>
            </nav>
            <h5>
              Coffee worth
              <br />
              <em>slowing down</em> for.
            </h5>
            <div className="pp-site__row">
              <span className="pp-site__btn">Book a table</span>
              <span className="pp-site__meta">
                <MapPin size={11} /> Open 8am – 10pm
              </span>
            </div>
            <div className="pp-cafe__art">
              <Coffee size={42} strokeWidth={1.2} />
              <Croissant size={30} strokeWidth={1.2} />
            </div>
          </div>
        </div>
      )
    case 'business':
      return (
        <div className="pp pp--business" aria-hidden="true">
          <div className="pp-site pp-site--dark">
            <nav>
              <strong>Northline</strong>
              <span>Services · Work · Contact</span>
            </nav>
            <h5>Interiors for spaces that work.</h5>
            <div className="pp-biz__grid">
              <span>Residential</span>
              <span>Commercial</span>
              <span>Consulting</span>
            </div>
            <div className="pp-biz__form">
              <i />
              <i />
              <b>Request a quote</b>
            </div>
          </div>
        </div>
      )
    case 'event':
      return (
        <div className="pp pp--event" aria-hidden="true">
          <p className="pp-event__kicker">Signal Summit</p>
          <h5>
            Build for <em>local.</em>
          </h5>
          <div className="pp-event__count">
            {['21', '05', '42', '18'].map((n, i) => (
              <span key={i}>{n}</span>
            ))}
          </div>
          <span className="pp-event__btn">Register</span>
        </div>
      )
    case 'game':
      return (
        <div className="pp pp--game" aria-hidden="true">
          <div className="pp-game__field">
            {Array.from({ length: 16 }, (_, i) => (
              <span key={i} className={[2, 7, 9, 14].includes(i) ? 'is-hot' : ''} />
            ))}
          </div>
          <div className="pp-game__board">
            <p>
              <Trophy size={12} /> Leaderboard
            </p>
            {[
              ['AK', 920],
              ['RS', 860],
              ['YOU', 845],
            ].map(([n, s]) => (
              <div key={n} className={n === 'YOU' ? 'is-you' : ''}>
                <span>{n}</span>
                <b>{s}</b>
              </div>
            ))}
          </div>
        </div>
      )
    case 'dashboard':
      return (
        <div className="pp pp--dash" aria-hidden="true">
          <aside>
            <LogoMark size={16} />
            <i />
            <i />
            <i />
          </aside>
          <div className="pp-dash__main">
            <div className="pp-dash__kpis">
              <span>
                <small>Leads</small>77
              </span>
              <span>
                <small>Bookings</small>41
              </span>
              <span>
                <small>Rating</small>4.8 <Star size={10} fill="currentColor" />
              </span>
            </div>
            <div className="pp-dash__bars">
              {[40, 62, 48, 75, 58, 90, 70].map((h, i) => (
                <span key={i} style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        </div>
      )
    default:
      return <div className="pp" aria-hidden="true" />
  }
}
