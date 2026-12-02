import { useState } from 'react'
import { Eye, EyeOff, Minus, Plus } from 'lucide-react'
import { formatPrice, menuItems } from '../../data/menu'
import { FoodTile } from './PhoneFrame'

const START = menuItems.filter((i) => i.popular).map((i) => ({ ...i, available: true }))

/** Owner-side view: edit prices and availability, see the guest view update live. */
export default function MenuEditorDemo() {
  const [items, setItems] = useState(START)

  const update = (id, patch) => setItems((cur) => cur.map((i) => (i.id === id ? { ...i, ...patch } : i)))

  return (
    <div className="demo-split">
      <div className="demo-panel">
        <div className="demo-panel__head">
          <p className="demo-panel__title">Menu manager</p>
          <span className="demo-chip">Owner view</span>
        </div>
        <ul className="me-list">
          {items.map((item) => (
            <li key={item.id} className={item.available ? '' : 'is-off'}>
              <span className="me-name">{item.name}</span>
              <div className="me-price" role="group" aria-label={`Price of ${item.name}`}>
                <button onClick={() => update(item.id, { price: Math.max(50, item.price - 10) })} aria-label="Lower price by 10">
                  <Minus size={12} />
                </button>
                <span>{formatPrice(item.price)}</span>
                <button onClick={() => update(item.id, { price: item.price + 10 })} aria-label="Raise price by 10">
                  <Plus size={12} />
                </button>
              </div>
              <button
                className={`me-toggle ${item.available ? 'is-on' : ''}`}
                role="switch"
                aria-checked={item.available}
                aria-label={`${item.name} available`}
                onClick={() => update(item.id, { available: !item.available })}
              >
                <span />
              </button>
            </li>
          ))}
        </ul>
        <p className="demo-note">Changes publish instantly — no reprinting, no new PDF.</p>
      </div>

      <div className="demo-panel demo-panel--light">
        <div className="demo-panel__head">
          <p className="demo-panel__title">What guests see</p>
          <span className="demo-chip demo-chip--live">
            <i /> Live
          </span>
        </div>
        <ul className="me-preview">
          {items.map((item) => {
            return (
              <li key={item.id} className={item.available ? '' : 'is-off'}>
                <FoodTile icon={item.icon} tone={item.tone} size={44} />
                <div>
                  <p className="me-preview__name">{item.name}</p>
                  <p className="me-preview__meta">
                    {item.available ? (
                      <>
                        <Eye size={12} aria-hidden="true" /> {formatPrice(item.price)}
                      </>
                    ) : (
                      <>
                        <EyeOff size={12} aria-hidden="true" /> Sold out today
                      </>
                    )}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
