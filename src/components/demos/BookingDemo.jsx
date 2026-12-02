import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CalendarCheck, Minus, Plus } from 'lucide-react'

const SLOTS = ['12:30', '13:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30']
// deterministic "unavailable" slots per day for the demo
const isTaken = (dayIndex, slot) => (dayIndex * 3 + SLOTS.indexOf(slot)) % 5 === 0

function nextDays(count) {
  const today = new Date()
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(today)
    d.setDate(today.getDate() + i)
    return d
  })
}

/** Table reservation flow: date → guests → time → confirm. */
export default function BookingDemo() {
  const days = useMemo(() => nextDays(7), [])
  const [day, setDay] = useState(0)
  const [guests, setGuests] = useState(2)
  const [slot, setSlot] = useState(null)
  const [confirmed, setConfirmed] = useState(false)

  const dateLabel = days[day].toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })

  return (
    <div className="demo-split">
      <div className="demo-panel">
        <div className="demo-panel__head">
          <p className="demo-panel__title">Reserve a table</p>
          <span className="demo-chip">Ember & Oak</span>
        </div>

        <p className="bk-label" id="bk-date">Date</p>
        <div className="bk-days" role="radiogroup" aria-labelledby="bk-date">
          {days.map((d, i) => (
            <button
              key={i}
              role="radio"
              aria-checked={day === i}
              className={day === i ? 'is-on' : ''}
              onClick={() => {
                setDay(i)
                setSlot(null)
                setConfirmed(false)
              }}
            >
              <span>{d.toLocaleDateString('en-GB', { weekday: 'short' })}</span>
              <strong>{d.getDate()}</strong>
            </button>
          ))}
        </div>

        <div className="bk-row">
          <p className="bk-label">Guests</p>
          <div className="bk-stepper" role="group" aria-label="Number of guests">
            <button onClick={() => setGuests((g) => Math.max(1, g - 1))} aria-label="Fewer guests">
              <Minus size={14} />
            </button>
            <span aria-live="polite">{guests}</span>
            <button onClick={() => setGuests((g) => Math.min(12, g + 1))} aria-label="More guests">
              <Plus size={14} />
            </button>
          </div>
        </div>

        <p className="bk-label" id="bk-time">Time</p>
        <div className="bk-slots" role="radiogroup" aria-labelledby="bk-time">
          {SLOTS.map((s) => {
            const taken = isTaken(day, s)
            return (
              <button
                key={s}
                role="radio"
                aria-checked={slot === s}
                disabled={taken}
                className={slot === s ? 'is-on' : ''}
                onClick={() => {
                  setSlot(s)
                  setConfirmed(false)
                }}
              >
                {s}
              </button>
            )
          })}
        </div>
      </div>

      <div className="demo-panel demo-panel--light bk-summary">
        <AnimatePresence mode="wait">
          {confirmed ? (
            <motion.div key="ok" className="bk-confirm" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <CalendarCheck size={28} aria-hidden="true" />
              <h4>Table reserved</h4>
              <p>
                {guests} {guests === 1 ? 'guest' : 'guests'} · {dateLabel} · {slot}
              </p>
              <p className="demo-note">A confirmation and reminder go out on WhatsApp and email automatically.</p>
              <button className="demo-btn demo-btn--ghost" onClick={() => setConfirmed(false)}>
                Change booking
              </button>
            </motion.div>
          ) : (
            <motion.div key="sum" className="bk-sum" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <p className="demo-panel__title">Your booking</p>
              <dl>
                <div>
                  <dt>Date</dt>
                  <dd>{dateLabel}</dd>
                </div>
                <div>
                  <dt>Guests</dt>
                  <dd>{guests}</dd>
                </div>
                <div>
                  <dt>Time</dt>
                  <dd>{slot ?? '—'}</dd>
                </div>
              </dl>
              <button className="demo-btn" disabled={!slot} onClick={() => setConfirmed(true)}>
                {slot ? 'Confirm reservation' : 'Choose a time'}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
