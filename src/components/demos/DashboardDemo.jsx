import { useMemo, useState } from 'react'
import { ArrowUpRight, CalendarCheck, MessageCircle, ShoppingBag } from 'lucide-react'

// Sample data only.
const DATA = {
  week: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    leads: [6, 9, 7, 11, 14, 18, 12],
    kpis: { leads: 77, bookings: 41, orders: 126 },
  },
  month: {
    labels: ['W1', 'W2', 'W3', 'W4'],
    leads: [58, 64, 71, 77],
    kpis: { leads: 270, bookings: 152, orders: 498 },
  },
}

const LEADS = [
  { name: 'Riya S.', source: 'WhatsApp', need: 'Birthday booking · 12 guests', status: 'New' },
  { name: 'Arjun M.', source: 'Website', need: 'Catering enquiry', status: 'Contacted' },
  { name: 'Neha K.', source: 'QR menu', need: 'Feedback · 5★', status: 'Closed' },
  { name: 'Kabir D.', source: 'Instagram', need: 'Corporate lunch', status: 'New' },
]

function Chart({ labels, values }) {
  const max = Math.max(...values) * 1.15
  const w = 320
  const h = 140
  const step = w / (values.length - 1)
  const points = values.map((v, i) => [i * step, h - (v / max) * h])
  const line = points.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ')
  const area = `${line} L${w} ${h} L0 ${h} Z`

  return (
    <figure className="db-chart">
      <svg viewBox={`0 -8 ${w} ${h + 16}`} preserveAspectRatio="none" role="img" aria-label={`Leads: ${values.join(', ')}`}>
        <defs>
          <linearGradient id="db-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#ff6a3d" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#ff6a3d" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((f) => (
          <line key={f} x1="0" x2={w} y1={h * f} y2={h * f} className="db-grid" />
        ))}
        <path d={area} fill="url(#db-fill)" />
        <path d={line} className="db-line" />
        {points.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="3" className="db-dot" />
        ))}
      </svg>
      <figcaption className="db-labels" aria-hidden="true">
        {labels.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </figcaption>
    </figure>
  )
}

/** Business overview: KPIs, lead trend and a lead inbox. */
export default function DashboardDemo() {
  const [range, setRange] = useState('week')
  const [filter, setFilter] = useState('All')
  const data = DATA[range]
  const leads = useMemo(() => (filter === 'All' ? LEADS : LEADS.filter((l) => l.status === filter)), [filter])

  const kpis = [
    { label: 'New leads', value: data.kpis.leads, icon: MessageCircle },
    { label: 'Bookings', value: data.kpis.bookings, icon: CalendarCheck },
    { label: 'Orders', value: data.kpis.orders, icon: ShoppingBag },
  ]

  return (
    <div className="demo-panel demo-panel--full db">
      <div className="demo-panel__head">
        <p className="demo-panel__title">Pulse · Business overview</p>
        <div className="db-range" role="radiogroup" aria-label="Date range">
          {['week', 'month'].map((r) => (
            <button key={r} role="radio" aria-checked={range === r} className={range === r ? 'is-on' : ''} onClick={() => setRange(r)}>
              This {r}
            </button>
          ))}
        </div>
      </div>

      <div className="db-kpis">
        {kpis.map(({ label, value, icon: Icon }) => (
          <div key={label} className="db-kpi">
            <span className="db-kpi__label">
              <Icon size={14} aria-hidden="true" /> {label}
            </span>
            <strong>{value}</strong>
            <span className="db-kpi__trend">
              <ArrowUpRight size={12} aria-hidden="true" /> {range === 'week' ? 'vs last week' : 'vs last month'}
            </span>
          </div>
        ))}
      </div>

      <div className="db-body">
        <div className="db-card">
          <p className="db-card__title">Leads over time</p>
          <Chart labels={data.labels} values={data.leads} />
        </div>
        <div className="db-card">
          <div className="db-card__row">
            <p className="db-card__title">Lead inbox</p>
            <div className="db-filters" role="radiogroup" aria-label="Filter leads">
              {['All', 'New', 'Contacted', 'Closed'].map((f) => (
                <button key={f} role="radio" aria-checked={filter === f} className={filter === f ? 'is-on' : ''} onClick={() => setFilter(f)}>
                  {f}
                </button>
              ))}
            </div>
          </div>
          <ul className="db-leads">
            {leads.map((l) => (
              <li key={l.name}>
                <span className="db-avatar" aria-hidden="true">
                  {l.name[0]}
                </span>
                <div>
                  <p className="db-leads__name">{l.name}</p>
                  <p className="db-leads__need">
                    {l.need} · {l.source}
                  </p>
                </div>
                <span className={`db-status db-status--${l.status.toLowerCase()}`}>{l.status}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
