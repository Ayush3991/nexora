import Reveal from './Reveal'

/**
 * Consistent section header: eyebrow, title (string or JSX) and optional aside copy.
 */
export default function SectionHead({ id, eyebrow, title, aside, children, split = true }) {
  return (
    <header className={`section-head ${split ? 'section-head--split' : ''}`}>
      {eyebrow && (
        <Reveal className="section-head__eyebrow">
          <span className="eyebrow">{eyebrow}</span>
        </Reveal>
      )}
      <Reveal as="h2" id={id} className="h2 section-head__title" delay={0.05}>
        {title}
      </Reveal>
      {(aside || children) && (
        <Reveal className="section-head__aside" delay={0.15}>
          {aside && <p className="lead">{aside}</p>}
          {children}
        </Reveal>
      )}
    </header>
  )
}
