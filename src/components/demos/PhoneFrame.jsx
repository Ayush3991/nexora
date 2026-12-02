import { Icon } from '../../utils/icons'
import './PhoneFrame.css'

/** Device chrome for interactive mobile demos. */
export default function PhoneFrame({ label, className = '', children }) {
  return (
    <div className={`phone ${className}`} role="region" aria-label={label}>
      <div className="phone__screen">
        <div className="phone__status" aria-hidden="true">
          <span>9:41</span>
          <span className="phone__island" />
          <span className="phone__icons">
            <i />
            <i />
            <i />
          </span>
        </div>
        <div className="phone__content">{children}</div>
      </div>
    </div>
  )
}

/** Gradient food tile with an icon — stands in for product photography. */
export function FoodTile({ icon, tone, size = 56, className = '' }) {
  return (
    <span
      className={`food-tile ${className}`}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle at 30% 25%, rgba(255,255,255,0.28), transparent 55%), linear-gradient(140deg, ${tone[1]}, ${tone[0]})`,
      }}
      aria-hidden="true"
    >
      <Icon name={icon} size={size * 0.42} strokeWidth={1.5} />
    </span>
  )
}
