import { motion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]

/**
 * Fade/slide-in on first view. Reduced motion is handled globally by
 * <MotionConfig reducedMotion="user"> in App.jsx.
 */
export default function Reveal({ as = 'div', delay = 0, y = 28, amount = 0.25, className, children, ...rest }) {
  const Component = motion[as] ?? motion.div
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.9, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </Component>
  )
}

/** Staggers direct <RevealItem> children. */
export function RevealGroup({ as = 'div', stagger = 0.08, amount = 0.2, className, children, ...rest }) {
  const Component = motion[as] ?? motion.div
  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
      {...rest}
    >
      {children}
    </Component>
  )
}

export function RevealItem({ as = 'div', y = 24, className, children, ...rest }) {
  const Component = motion[as] ?? motion.div
  return (
    <Component
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
      }}
      {...rest}
    >
      {children}
    </Component>
  )
}
