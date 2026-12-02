import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  Check,
  ChefHat,
  Flame,
  Leaf,
  MessageCircle,
  Minus,
  Plus,
  Search,
  Star,
  X,
} from 'lucide-react'
import { demoVenue, formatPrice, menuCategories, menuItems } from '../../data/menu'
import { Icon } from '../../utils/icons'
import PhoneFrame, { FoodTile } from './PhoneFrame'
import './DigitalMenu.css'

const EASE = [0.22, 1, 0.36, 1]
const extraCost = (option) => Number(option.match(/\+(\d+)/)?.[1] ?? 0)

function Tags({ tags }) {
  return (
    <span className="dm-tags">
      {tags.map((tag) => (
        <span key={tag} className={`dm-tag dm-tag--${tag.toLowerCase().replace(/\s+/g, '-')}`}>
          {tag === 'Veg' && <Leaf size={10} aria-hidden="true" />}
          {tag === 'Spicy' && <Flame size={10} aria-hidden="true" />}
          {tag}
        </span>
      ))}
    </span>
  )
}

function ItemSheet({ item, onClose, onAdd }) {
  const [qty, setQty] = useState(1)
  const [options, setOptions] = useState([])
  const unit = item.price + options.reduce((sum, o) => sum + extraCost(o), 0)

  const toggle = (opt) =>
    setOptions((cur) => (cur.includes(opt) ? cur.filter((o) => o !== opt) : [...cur, opt]))

  return (
    <motion.div
      className="dm-sheet-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="dm-sheet"
        role="dialog"
        aria-label={item.name}
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ duration: 0.45, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="dm-sheet__close" onClick={onClose} aria-label="Close item details">
          <X size={16} />
        </button>
        <div className="dm-sheet__media" style={{ background: `linear-gradient(140deg, ${item.tone[1]}, ${item.tone[0]})` }}>
          <Icon name={item.icon} size={64} strokeWidth={1.2} aria-hidden="true" />
        </div>
        <div className="dm-sheet__body">
          <div className="dm-sheet__head">
            <h4>{item.name}</h4>
            <strong>{formatPrice(item.price)}</strong>
          </div>
          <Tags tags={item.tags} />
          <p>{item.description}</p>
          {item.options?.length > 0 && (
            <fieldset className="dm-options">
              <legend>Customise</legend>
              {item.options.map((opt) => (
                <label key={opt} className={`dm-option ${options.includes(opt) ? 'is-on' : ''}`}>
                  <input type="checkbox" checked={options.includes(opt)} onChange={() => toggle(opt)} />
                  <span className="dm-option__box">{options.includes(opt) && <Check size={11} />}</span>
                  {opt}
                </label>
              ))}
            </fieldset>
          )}
          <div className="dm-sheet__actions">
            <div className="dm-qty" role="group" aria-label="Quantity">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
                <Minus size={14} />
              </button>
              <span aria-live="polite">{qty}</span>
              <button onClick={() => setQty((q) => Math.min(9, q + 1))} aria-label="Increase quantity">
                <Plus size={14} />
              </button>
            </div>
            <button className="dm-primary" onClick={() => onAdd(item, options, qty, unit)}>
              Add · {formatPrice(unit * qty)}
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

/**
 * Interactive digital menu demo: categories → item details → cart →
 * table order or WhatsApp order → review prompt. Demo data only.
 */
export default function DigitalMenu() {
  const [category, setCategory] = useState(menuCategories[0].id)
  const [active, setActive] = useState(null)
  const [cart, setCart] = useState([])
  const [view, setView] = useState('menu') // menu | cart | done
  const [mode, setMode] = useState('table') // table | whatsapp
  const [reviewed, setReviewed] = useState(false)

  const items = useMemo(() => menuItems.filter((i) => i.category === category), [category])
  const count = cart.reduce((n, line) => n + line.qty, 0)
  const total = cart.reduce((n, line) => n + line.qty * line.unit, 0)

  const addToCart = (item, options, qty, unit) => {
    const key = `${item.id}|${options.join(',')}`
    setCart((cur) => {
      const existing = cur.find((l) => l.key === key)
      if (existing) return cur.map((l) => (l.key === key ? { ...l, qty: l.qty + qty } : l))
      return [...cur, { key, item, options, qty, unit }]
    })
    setActive(null)
  }

  const quickAdd = (item) => addToCart(item, [], 1, item.price)

  const changeQty = (key, delta) =>
    setCart((cur) =>
      cur.map((l) => (l.key === key ? { ...l, qty: l.qty + delta } : l)).filter((l) => l.qty > 0),
    )

  const whatsappMessage = [
    `New order — ${demoVenue.name}`,
    ...cart.map((l) => `• ${l.qty}× ${l.item.name}${l.options.length ? ` (${l.options.join(', ')})` : ''}`),
    `Total: ${formatPrice(total)}`,
    `Table ${demoVenue.table}`,
  ].join('\n')

  const reset = () => {
    setCart([])
    setView('menu')
    setReviewed(false)
  }

  return (
    <PhoneFrame label="Interactive digital menu demo" className="dm-phone">
      <div className="dm">
        <AnimatePresence mode="wait" initial={false}>
          {view === 'menu' && (
            <motion.div
              key="menu"
              className="dm-view"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35, ease: EASE }}
            >
              <header className="dm-header">
                <div>
                  <p className="dm-venue">{demoVenue.name}</p>
                  <p className="dm-kind">{demoVenue.kind}</p>
                </div>
                <span className="dm-table">
                  <ChefHat size={12} aria-hidden="true" /> Table {demoVenue.table}
                </span>
              </header>

              <div className="dm-search" aria-hidden="true">
                <Search size={14} />
                <span>Search the menu</span>
              </div>

              <div className="dm-cats" role="tablist" aria-label="Menu categories">
                {menuCategories.map((c) => (
                  <button
                    key={c.id}
                    role="tab"
                    aria-selected={category === c.id}
                    className={`dm-cat ${category === c.id ? 'is-active' : ''}`}
                    onClick={() => setCategory(c.id)}
                  >
                    {c.label}
                  </button>
                ))}
              </div>

              <ul className="dm-list" role="tabpanel" aria-label={category}>
                {items.map((item) => {
                  return (
                    <li key={item.id} className="dm-item">
                      <button className="dm-item__main" onClick={() => setActive(item)} aria-label={`${item.name}, ${formatPrice(item.price)} — view details`}>
                        <FoodTile icon={item.icon} tone={item.tone} size={58} />
                        <span className="dm-item__text">
                          <span className="dm-item__name">
                            {item.name}
                            {item.popular && <span className="dm-pop">Popular</span>}
                          </span>
                          <span className="dm-item__desc">{item.description}</span>
                          <span className="dm-item__price">{formatPrice(item.price)}</span>
                        </span>
                      </button>
                      <button className="dm-add" onClick={() => quickAdd(item)} aria-label={`Add ${item.name} to order`}>
                        <Plus size={15} />
                      </button>
                    </li>
                  )
                })}
              </ul>

              <AnimatePresence>
                {count > 0 && (
                  <motion.button
                    className="dm-cartbar"
                    onClick={() => setView('cart')}
                    initial={{ y: 80 }}
                    animate={{ y: 0 }}
                    exit={{ y: 80 }}
                    transition={{ duration: 0.4, ease: EASE }}
                  >
                    <span className="dm-cartbar__count">{count}</span>
                    View order
                    <strong>{formatPrice(total)}</strong>
                  </motion.button>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {view === 'cart' && (
            <motion.div
              key="cart"
              className="dm-view dm-view--pad"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.35, ease: EASE }}
            >
              <header className="dm-subhead">
                <button onClick={() => setView('menu')} aria-label="Back to menu">
                  <ArrowLeft size={16} />
                </button>
                <h4>Your order</h4>
                <span className="dm-table">Table {demoVenue.table}</span>
              </header>

              {cart.length === 0 ? (
                <p className="dm-empty">Your order is empty.</p>
              ) : (
                <ul className="dm-lines">
                  {cart.map((line) => (
                    <li key={line.key}>
                      <div>
                        <p className="dm-line__name">{line.item.name}</p>
                        {line.options.length > 0 && <p className="dm-line__opts">{line.options.join(' · ')}</p>}
                        <p className="dm-line__price">{formatPrice(line.unit * line.qty)}</p>
                      </div>
                      <div className="dm-qty dm-qty--sm" role="group" aria-label={`Quantity of ${line.item.name}`}>
                        <button onClick={() => changeQty(line.key, -1)} aria-label="Decrease">
                          <Minus size={12} />
                        </button>
                        <span>{line.qty}</span>
                        <button onClick={() => changeQty(line.key, 1)} aria-label="Increase">
                          <Plus size={12} />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              <div className="dm-checkout">
                <div className="dm-mode" role="radiogroup" aria-label="How to order">
                  <button role="radio" aria-checked={mode === 'table'} className={mode === 'table' ? 'is-on' : ''} onClick={() => setMode('table')}>
                    <ChefHat size={14} aria-hidden="true" /> Order to table
                  </button>
                  <button role="radio" aria-checked={mode === 'whatsapp'} className={mode === 'whatsapp' ? 'is-on' : ''} onClick={() => setMode('whatsapp')}>
                    <MessageCircle size={14} aria-hidden="true" /> WhatsApp
                  </button>
                </div>
                <div className="dm-total">
                  <span>Total</span>
                  <strong>{formatPrice(total)}</strong>
                </div>
                <button
                  className={`dm-primary dm-primary--block ${mode === 'whatsapp' ? 'is-wa' : ''}`}
                  disabled={cart.length === 0}
                  onClick={() => setView('done')}
                >
                  {mode === 'table' ? 'Send to kitchen' : 'Order on WhatsApp'}
                </button>
              </div>
            </motion.div>
          )}

          {view === 'done' && (
            <motion.div
              key="done"
              className="dm-view dm-view--pad dm-done"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <span className={`dm-done__icon ${mode === 'whatsapp' ? 'is-wa' : ''}`}>
                {mode === 'table' ? <Check size={22} /> : <MessageCircle size={22} />}
              </span>
              <h4>{mode === 'table' ? 'Order sent to the kitchen' : 'WhatsApp order ready'}</h4>
              {mode === 'table' ? (
                <ol className="dm-steps">
                  <li className="is-done">Received</li>
                  <li className="is-current">Preparing</li>
                  <li>Served to Table {demoVenue.table}</li>
                </ol>
              ) : (
                <>
                  <p className="dm-done__note">In a live menu, WhatsApp opens with this message:</p>
                  <pre className="dm-wa-preview">{whatsappMessage}</pre>
                </>
              )}

              <div className="dm-review">
                {reviewed ? (
                  <p className="dm-review__thanks">
                    <Check size={14} aria-hidden="true" /> Opens your Google review page in a live menu.
                  </p>
                ) : (
                  <>
                    <p>Enjoyed your visit?</p>
                    <button className="dm-review__btn" onClick={() => setReviewed(true)}>
                      <span className="dm-stars" aria-hidden="true">
                        {[0, 1, 2, 3, 4].map((i) => (
                          <Star key={i} size={13} fill="currentColor" />
                        ))}
                      </span>
                      Leave a Google review
                    </button>
                  </>
                )}
              </div>

              <button className="dm-link" onClick={reset}>
                Start a new order
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {active && <ItemSheet key={active.id} item={active} onClose={() => setActive(null)} onAdd={addToCart} />}
        </AnimatePresence>
      </div>
    </PhoneFrame>
  )
}
