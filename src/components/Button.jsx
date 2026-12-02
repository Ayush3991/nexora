import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useMagnetic } from '../hooks/useMagnetic'

/**
 * Pill button / link with optional magnetic pull.
 * Renders an <a> when `href` is given, otherwise a <button>.
 */
export default function Button({
  href,
  variant = 'primary',
  size,
  icon = 'right',
  magnetic = false,
  className = '',
  children,
  ...rest
}) {
  const ref = useMagnetic(magnetic ? 0.25 : 0)
  const Icon = icon === 'up' ? ArrowUpRight : icon === 'right' ? ArrowRight : null
  const classes = ['btn', `btn--${variant}`, size && `btn--${size}`, className].filter(Boolean).join(' ')
  const content = (
    <>
      <span>{children}</span>
      {Icon && <Icon aria-hidden="true" />}
    </>
  )

  const wrapperRef = magnetic ? ref : undefined

  if (href) {
    return (
      <a ref={wrapperRef} href={href} className={classes} data-cursor="hover" {...rest}>
        {content}
      </a>
    )
  }
  return (
    <button ref={wrapperRef} type="button" className={classes} data-cursor="hover" {...rest}>
      {content}
    </button>
  )
}
