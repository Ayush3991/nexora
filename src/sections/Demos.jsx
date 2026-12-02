import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BarChart3, CalendarDays, ChefHat, PartyPopper, QrCode } from 'lucide-react'
import SectionHead from '../components/SectionHead'
import Reveal from '../components/Reveal'
import MenuEditorDemo from '../components/demos/MenuEditorDemo'
import OrdersDemo from '../components/demos/OrdersDemo'
import BookingDemo from '../components/demos/BookingDemo'
import DashboardDemo from '../components/demos/DashboardDemo'
import EventDemo from '../components/demos/EventDemo'
import './Demos.css'

const DEMOS = [
  {
    id: 'menu',
    label: 'Digital Menu',
    icon: QrCode,
    title: 'Edit once, update everywhere',
    text: 'Owners change prices and availability from a simple manager. Guests see it instantly.',
    Component: MenuEditorDemo,
  },
  {
    id: 'orders',
    label: 'Restaurant Ordering',
    icon: ChefHat,
    title: 'Table and WhatsApp orders, one board',
    text: 'Every order is tagged by table or channel and moves through the kitchen in a tap.',
    Component: OrdersDemo,
  },
  {
    id: 'booking',
    label: 'Booking',
    icon: CalendarDays,
    title: 'Reservations without the phone tag',
    text: 'Guests pick a date, party size and free slot. Confirmations go out automatically.',
    Component: BookingDemo,
  },
  {
    id: 'dashboard',
    label: 'Business Dashboard',
    icon: BarChart3,
    title: 'Your business at a glance',
    text: 'Leads, bookings and orders from every channel — with an inbox your team can work from.',
    Component: DashboardDemo,
  },
  {
    id: 'event',
    label: 'Event Microsite',
    icon: PartyPopper,
    title: 'Events people actually join',
    text: 'Countdown, agenda, RSVP and a live quiz — a microsite built for one night.',
    Component: EventDemo,
  },
]

export default function Demos() {
  const [active, setActive] = useState(DEMOS[0].id)
  const tabRefs = useRef([])
  const current = DEMOS.find((d) => d.id === active)
  const { Component } = current

  const onKeyDown = (e, index) => {
    const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!dir) return
    e.preventDefault()
    const next = (index + dir + DEMOS.length) % DEMOS.length
    setActive(DEMOS[next].id)
    tabRefs.current[next]?.focus()
  }

  return (
    <section id="demos" className="section demos" aria-labelledby="demos-title">
      <div className="container">
        <SectionHead
          id="demos-title"
          eyebrow="Product demos"
          title={
            <>
              Don’t imagine it. <span className="serif">Try it.</span>
            </>
          }
          aside="Working mini-demos of the systems we build. Click around — they run on sample data, not client work."
        />

        <Reveal className="demos__tabs-wrap">
          <div className="demos__tabs" role="tablist" aria-label="Product demos">
            {DEMOS.map((d, i) => {
              const Icon = d.icon
              const selected = d.id === active
              return (
                <button
                  key={d.id}
                  ref={(el) => {
                    tabRefs.current[i] = el
                  }}
                  role="tab"
                  id={`demo-tab-${d.id}`}
                  aria-selected={selected}
                  aria-controls="demo-panel"
                  tabIndex={selected ? 0 : -1}
                  className={`demos__tab ${selected ? 'is-active' : ''}`}
                  onClick={() => setActive(d.id)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                >
                  {selected && <motion.span layoutId="demo-tab-bg" className="demos__tab-bg" transition={{ type: 'spring', bounce: 0.15, duration: 0.6 }} />}
                  <Icon size={16} aria-hidden="true" />
                  <span>{d.label}</span>
                </button>
              )
            })}
          </div>
        </Reveal>

        <Reveal className="demos__stage" delay={0.05}>
          <div className="demos__info">
            <span className="badge-demo">Demo</span>
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="h3">{current.title}</h3>
                <p className="muted">{current.text}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div id="demo-panel" role="tabpanel" aria-labelledby={`demo-tab-${current.id}`} className="demos__panel">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <Component />
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
