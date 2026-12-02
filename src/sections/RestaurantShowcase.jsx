import { BellRing, ChefHat, FileX2, LayoutList, MessageCircle, QrCode, ScanLine, Star } from 'lucide-react'
import Button from '../components/Button'
import Reveal, { RevealGroup, RevealItem } from '../components/Reveal'
import DigitalMenu from '../components/demos/DigitalMenu'
import { startProject } from '../utils/projectIntent'
import './RestaurantShowcase.css'

const FEATURES = [
  { icon: ScanLine, title: 'Scan & browse', text: 'Guests scan the table QR — no app, no download.' },
  { icon: LayoutList, title: 'Categories & details', text: 'Clear sections, dietary tags and item options.' },
  { icon: ChefHat, title: 'Table ordering', text: 'Orders arrive tagged with the table number.' },
  { icon: MessageCircle, title: 'WhatsApp ordering', text: 'Takeaway orders land in your WhatsApp, ready to confirm.' },
  { icon: BellRing, title: 'Instant updates', text: 'Change prices or mark items sold out in seconds.' },
  { icon: Star, title: 'Review prompts', text: 'A gentle Google review CTA at the right moment.' },
]

const COMPARISON = [
  ['Pinch-and-zoom PDF', 'Built for phones, readable in one hand'],
  ['Reprint to change a price', 'Update from your dashboard, live instantly'],
  ['Read-only', 'Order to table or via WhatsApp'],
  ['No idea what guests view', 'See what gets ordered most'],
]

function QrFinder({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="0.45" y="0.45" width="4.1" height="4.1" rx="1.1" fill="none" stroke="currentColor" strokeWidth="0.9" />
      <rect x="1.6" y="1.6" width="1.8" height="1.8" rx="0.5" className="qr-accent" />
    </g>
  )
}

const QR_SIZE = 17
const QR_CELLS = (() => {
  const n = QR_SIZE
  const inFinder = (x, y) => (x < 5 && y < 5) || (x > n - 6 && y < 5) || (x < 5 && y > n - 6)
  const cells = []
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      if (!inFinder(x, y) && (x * 7 + y * 13 + x * y) % 5 < 2) cells.push([x, y])
    }
  }
  return cells
})()

/** Simple decorative QR — not a scannable code. */
function QrArt() {
  const n = QR_SIZE
  const cells = QR_CELLS.map(([x, y]) => (
    <rect key={`${x}-${y}`} x={x} y={y} width="0.92" height="0.92" rx="0.2" />
  ))
  return (
    <svg viewBox="-1 -1 19 19" className="rs-qr__code" aria-hidden="true">
      <g fill="currentColor">{cells}</g>
      <QrFinder x={0} y={0} />
      <QrFinder x={n - 5} y={0} />
      <QrFinder x={0} y={n - 5} />
    </svg>
  )
}

export default function RestaurantShowcase() {
  return (
    <section id="restaurant" className="section section--paper rs" aria-labelledby="rs-title">
      <div className="container rs__grid">
        <div className="rs__copy">
          <Reveal>
            <span className="eyebrow">Restaurant & Cafe Solutions</span>
          </Reveal>
          <Reveal as="h2" id="rs-title" className="h2 rs__title" delay={0.05}>
            A menu that takes orders, <span className="serif">not just</span> space.
          </Reveal>
          <Reveal as="p" className="lead rs__lead" delay={0.1}>
            We build QR menus, table ordering, WhatsApp ordering and reservations that work together — so guests
            order faster and your team spends less time running between tables.
          </Reveal>

          <Reveal className="rs__compare" delay={0.15}>
            <div className="rs__compare-head">
              <span>
                <FileX2 size={15} aria-hidden="true" /> PDF menu
              </span>
              <span>
                <QrCode size={15} aria-hidden="true" /> NEXORA menu
              </span>
            </div>
            <ul>
              {COMPARISON.map(([before, after]) => (
                <li key={before}>
                  <span className="rs__before">{before}</span>
                  <span className="rs__after">{after}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <RevealGroup as="ul" className="rs__features" stagger={0.06}>
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <RevealItem as="li" key={title}>
                <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal className="rs__cta">
            <Button
              href="#contact"
              variant="ink"
              magnetic
              onClick={(e) => {
                e.preventDefault()
                startProject('QR Digital Menu')
              }}
            >
              Build Your Digital Menu
            </Button>
          </Reveal>
        </div>

        <div className="rs__demo">
          <Reveal className="rs__stage" y={40}>
            <div className="rs__qr">
              <QrArt />
              <div>
                <p className="mono">Table 07</p>
                <p className="rs__qr-hint">Scan to view menu & order</p>
              </div>
            </div>
            <DigitalMenu />
            <p className="rs__label">
              <span className="badge-demo">Demo</span>
              Try it — browse, add items, and place an order. Sample venue & data.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
