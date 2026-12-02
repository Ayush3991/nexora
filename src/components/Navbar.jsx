import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import brand, { whatsappLink } from '../config/brand'
import { useScrolled } from '../hooks/useScrolled'
import Logo from './Logo'
import Button from './Button'
import './Navbar.css'

const EASE = [0.22, 1, 0.36, 1]

export default function Navbar() {
  const scrolled = useScrolled(24)
  const [open, setOpen] = useState(false)
  const toggleRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const onResize = () => window.innerWidth >= 1024 && setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    const toggle = toggleRef.current
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
      toggle?.focus()
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="nav__inner container">
        <a href="#top" className="nav__brand" aria-label={`${brand.name} — back to top`} onClick={close}>
          <Logo />
        </a>

        <nav className="nav__links" aria-label="Primary">
          <ul>
            {brand.navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="nav__link" data-cursor="hover">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav__actions">
          <Button href={brand.primaryCta.href} size="sm" icon="up" magnetic className="nav__cta">
            {brand.primaryCta.label}
          </Button>
          <button
            ref={toggleRef}
            className="nav__toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <nav className="mobile-menu__inner container" aria-label="Mobile">
              <ul className="mobile-menu__list">
                {brand.navigation.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 32 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12, transition: { duration: 0.2 } }}
                    transition={{ duration: 0.6, ease: EASE, delay: 0.15 + i * 0.06 }}
                  >
                    <a href={item.href} onClick={close} className="mobile-menu__link">
                      <span className="mobile-menu__num">0{i + 1}</span>
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                className="mobile-menu__foot"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { delay: 0.5 } }}
                exit={{ opacity: 0 }}
              >
                <Button href={brand.primaryCta.href} onClick={close}>
                  {brand.primaryCta.label}
                </Button>
                <div className="mobile-menu__contact">
                  <a href={`mailto:${brand.contact.email}`}>{brand.contact.email}</a>
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                    WhatsApp <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
