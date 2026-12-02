import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChefHat, MessageCircle, RotateCcw } from 'lucide-react'
import { formatPrice } from '../../data/menu'

const COLUMNS = [
  { id: 'new', label: 'New' },
  { id: 'preparing', label: 'Preparing' },
  { id: 'ready', label: 'Ready' },
]

const NEXT = { new: 'preparing', preparing: 'ready', ready: 'served' }
const ACTION = { new: 'Accept', preparing: 'Mark ready', ready: 'Served' }

const SEED = [
  { id: 'A-104', source: 'table', table: '07', items: ['Flat White ×2', 'Avocado Toast'], total: 780, status: 'new' },
  { id: 'A-105', source: 'whatsapp', table: null, items: ['Chicken Bowl', 'Cold Brew'], total: 720, status: 'new' },
  { id: 'A-102', source: 'table', table: '03', items: ['Pesto Rigatoni', 'Tiramisu'], total: 740, status: 'preparing' },
  { id: 'A-101', source: 'table', table: '11', items: ['Pancakes', 'Pour Over'], total: 580, status: 'ready' },
]

/** Kitchen view for QR table orders + WhatsApp orders. */
export default function OrdersDemo() {
  const [orders, setOrders] = useState(SEED)
  const [served, setServed] = useState(0)

  const advance = (id) => {
    const order = orders.find((o) => o.id === id)
    if (order?.status === 'ready') setServed((n) => n + 1)
    setOrders((cur) =>
      cur.map((o) => (o.id === id ? { ...o, status: NEXT[o.status] } : o)).filter((o) => o.status !== 'served'),
    )
  }

  return (
    <div className="demo-panel demo-panel--full">
      <div className="demo-panel__head">
        <p className="demo-panel__title">Kitchen board · Ember & Oak</p>
        <div className="od-head-meta">
          <span className="demo-chip">Served today: {served}</span>
          <button
            className="demo-icon-btn"
            onClick={() => {
              setOrders(SEED)
              setServed(0)
            }}
            aria-label="Reset demo orders"
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      <div className="od-board">
        {COLUMNS.map((col) => {
          const list = orders.filter((o) => o.status === col.id)
          return (
            <section key={col.id} className="od-col" aria-label={`${col.label} orders`}>
              <h4 className="od-col__title">
                {col.label} <span>{list.length}</span>
              </h4>
              <AnimatePresence mode="popLayout">
                {list.map((o) => (
                  <motion.article
                    layout
                    key={o.id}
                    className={`od-card od-card--${col.id}`}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35 }}
                  >
                    <div className="od-card__top">
                      <strong>{o.id}</strong>
                      <span className={`od-src od-src--${o.source}`}>
                        {o.source === 'table' ? <ChefHat size={11} aria-hidden="true" /> : <MessageCircle size={11} aria-hidden="true" />}
                        {o.source === 'table' ? `Table ${o.table}` : 'WhatsApp'}
                      </span>
                    </div>
                    <ul>
                      {o.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                    <div className="od-card__foot">
                      <span>{formatPrice(o.total)}</span>
                      <button onClick={() => advance(o.id)}>{ACTION[o.status]}</button>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
              {list.length === 0 && <p className="od-empty">No orders</p>}
            </section>
          )
        })}
      </div>
    </div>
  )
}
