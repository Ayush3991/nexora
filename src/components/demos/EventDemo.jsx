import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, MapPin } from 'lucide-react'

const AGENDA = [
  { time: '18:00', title: 'Doors & welcome drinks' },
  { time: '18:45', title: 'Keynote: building for local' },
  { time: '19:30', title: 'Live demos & photo booth' },
  { time: '20:30', title: 'Quiz finale & awards' },
]

const QUIZ = {
  q: 'Which feature helps guests order fastest?',
  options: ['A printed PDF menu', 'QR table ordering', 'Calling the waiter'],
  answer: 1,
}

// A fixed date ~3 weeks ahead so the countdown always ticks in the demo.
const TARGET = Date.now() + 1000 * 60 * 60 * 24 * 21 + 1000 * 60 * 60 * 5

function useCountdown(target) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  const diff = Math.max(0, target - now)
  return {
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff / 3600000) % 24),
    m: Math.floor((diff / 60000) % 60),
    s: Math.floor((diff / 1000) % 60),
  }
}

/** Event microsite: countdown, agenda, RSVP and a one-question quiz. */
export default function EventDemo() {
  const t = useCountdown(TARGET)
  const [rsvp, setRsvp] = useState({ name: '', done: false })
  const [pick, setPick] = useState(null)

  return (
    <div className="ev">
      <div className="ev-hero">
        <p className="mono ev-kicker">Signal Summit · Concept event</p>
        <h4 className="ev-title">
          Build for <span className="serif">local.</span>
        </h4>
        <p className="ev-where">
          <MapPin size={14} aria-hidden="true" /> A one-night meetup for local business owners
        </p>
        <div className="ev-count" aria-label={`${t.d} days ${t.h} hours ${t.m} minutes to go`}>
          {[
            ['Days', t.d],
            ['Hours', t.h],
            ['Min', t.m],
            ['Sec', t.s],
          ].map(([label, v]) => (
            <div key={label} aria-hidden="true">
              <strong>{String(v).padStart(2, '0')}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="ev-grid">
        <div className="demo-panel">
          <p className="demo-panel__title">Agenda</p>
          <ol className="ev-agenda">
            {AGENDA.map((a) => (
              <li key={a.time}>
                <span className="mono">{a.time}</span>
                {a.title}
              </li>
            ))}
          </ol>
        </div>

        <div className="demo-panel">
          <p className="demo-panel__title">RSVP</p>
          <AnimatePresence mode="wait">
            {rsvp.done ? (
              <motion.p key="ok" className="ev-ok" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <Check size={16} aria-hidden="true" /> You’re on the list, {rsvp.name.split(' ')[0]}. Your digital pass is on its way.
              </motion.p>
            ) : (
              <motion.form
                key="form"
                className="ev-form"
                exit={{ opacity: 0 }}
                onSubmit={(e) => {
                  e.preventDefault()
                  if (rsvp.name.trim().length > 1) setRsvp((r) => ({ ...r, done: true }))
                }}
              >
                <label htmlFor="ev-name" className="sr-only">
                  Your name
                </label>
                <input
                  id="ev-name"
                  placeholder="Your name"
                  value={rsvp.name}
                  onChange={(e) => setRsvp({ name: e.target.value, done: false })}
                  autoComplete="off"
                />
                <button className="demo-btn" type="submit" disabled={rsvp.name.trim().length < 2}>
                  Reserve my spot
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          <div className="ev-quiz">
            <p className="ev-quiz__q">{QUIZ.q}</p>
            <div className="ev-quiz__opts" role="radiogroup" aria-label="Quiz answer">
              {QUIZ.options.map((o, i) => {
                const state = pick === null ? '' : i === QUIZ.answer ? 'is-right' : i === pick ? 'is-wrong' : ''
                return (
                  <button key={o} role="radio" aria-checked={pick === i} className={state} onClick={() => setPick(i)} disabled={pick !== null}>
                    {o}
                  </button>
                )
              })}
            </div>
            {pick !== null && (
              <p className="ev-quiz__result" role="status">
                {pick === QUIZ.answer ? 'Correct — +10 points on the leaderboard.' : 'Close! QR ordering wins.'}{' '}
                <button className="dm-link" onClick={() => setPick(null)}>
                  Try again
                </button>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
