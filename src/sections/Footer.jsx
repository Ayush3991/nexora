import { ArrowUp, ArrowUpRight } from 'lucide-react'
import brand, { emailLink, whatsappLink } from '../config/brand'
import Logo from '../components/Logo'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()
  const socials = brand.socialLinks.filter((s) => s.url)

  return (
    <footer className="footer" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">
        Footer
      </h2>
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#top" aria-label={`${brand.name} — back to top`}>
              <Logo size={30} />
            </a>
            <p className="footer__tagline">{brand.tagline}</p>
            <p className="footer__desc">{brand.positioning}</p>
          </div>

          <nav className="footer__col" aria-label="Services">
            <h3 className="footer__heading">Services</h3>
            <ul>
              {brand.services.map((s) => (
                <li key={s}>
                  <a href="#services">{s}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer__col" aria-label="Footer">
            <h3 className="footer__heading">Studio</h3>
            <ul>
              {brand.navigation.map((n) => (
                <li key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__col">
            <h3 className="footer__heading">Contact</h3>
            <ul>
              <li>
                <a href={emailLink()}>{brand.contact.email}</a>
              </li>
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  WhatsApp {brand.contact.whatsappDisplay}
                </a>
              </li>
            </ul>
            {socials.length > 0 && (
              <ul className="footer__socials" aria-label="Social links">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer">
                      {s.label}
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {year} {brand.name}. All rights reserved.
          </p>
          <a href="#top" className="footer__top-link">
            Back to top <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
