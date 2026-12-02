/**
 * NEXORA temporary logo.
 *
 * Mark: an abstract "N" drawn as a single connected path, with a detached
 * accent node — connection + forward movement.
 *
 * To replace with a final logo, swap <LogoMark /> for your SVG (or an <img>
 * pointing at /logo/your-logo.svg). Every usage on the site goes through
 * this component, so one change updates the navbar, footer and favicon-sized
 * marks. Standalone SVG versions live in /public/logo/.
 */
import brand from '../config/brand'
import './Logo.css'

export function LogoMark({ size = 28, className = '', decorative = true }) {
  return (
    <svg
      className={`logo-mark ${className}`}
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden={decorative || undefined}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : brand.name}
    >
      <path
        d="M9 23V9l14 14v-9"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle className="logo-mark__node" cx="23" cy="8.4" r="2.6" />
    </svg>
  )
}

export default function Logo({ variant = 'full', size = 28, className = '' }) {
  if (variant === 'mark') return <LogoMark size={size} className={className} decorative={false} />

  return (
    <span className={`logo ${className}`}>
      <LogoMark size={size} />
      <span className="logo__word">{brand.name}</span>
    </span>
  )
}
