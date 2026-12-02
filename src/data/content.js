/**
 * Smaller content blocks: capability strip, process, why NEXORA,
 * about, technology, pricing and testimonials.
 */

export const capabilities = [
  { label: 'Websites', icon: 'Globe' },
  { label: 'Restaurant Tech', icon: 'UtensilsCrossed' },
  { label: 'Business Solutions', icon: 'BriefcaseBusiness' },
  { label: 'Interactive Experiences', icon: 'Sparkles' },
  { label: 'Custom Web Apps', icon: 'Code2' },
]

export const processSteps = [
  {
    number: '01',
    title: 'Discover',
    text: 'We learn how your business works, who you serve and what needs to change. You get a clear scope, timeline and quote before anything is built.',
    points: ['Goals & audience', 'Scope & priorities', 'Fixed quote'],
  },
  {
    number: '02',
    title: 'Design',
    text: 'Structure first, then visual design. You review real screens for mobile and desktop and we refine them together.',
    points: ['User flows', 'Interface design', 'Review rounds'],
  },
  {
    number: '03',
    title: 'Build',
    text: 'We develop with modern, maintainable code and share progress as it happens — so there are no surprises at the end.',
    points: ['Development', 'Integrations', 'Testing on real devices'],
  },
  {
    number: '04',
    title: 'Launch',
    text: 'We handle deployment, domains and final checks, then show you how to manage it. Ongoing support is available when you need it.',
    points: ['Deployment', 'Handover', 'Support options'],
  },
]

export const reasons = [
  {
    title: 'Built around your business',
    text: 'We start from how you actually operate — your customers, your team, your daily workflow — not from a template.',
  },
  {
    title: 'Mobile-first',
    text: 'Most of your visitors arrive on a phone. Every layout is designed for small screens first, then scaled up.',
  },
  {
    title: 'Fast and scalable',
    text: 'Lean, modern code that loads quickly and leaves room to add features as you grow.',
  },
  {
    title: 'Modern design',
    text: 'A considered, current look that makes your business feel as good online as it does in person.',
  },
  {
    title: 'Easy to maintain',
    text: 'Clear structure and content you can update — so small changes do not need a developer every time.',
  },
  {
    title: 'Direct communication',
    text: 'You talk to the people designing and building your project. No account-manager relay.',
  },
  {
    title: 'Custom solutions',
    text: 'When your need is specific, we build exactly that — no bending your business to fit a plugin.',
  },
]

export const aboutCapabilities = [
  'React',
  'Modern Web Development',
  'Interactive Experiences',
  '3D Web',
  'Responsive Design',
  'Custom Solutions',
]

export const technologies = [
  { name: 'React', note: 'Interfaces that stay fast and maintainable as they grow.' },
  { name: 'JavaScript', note: 'One language across the interface and the integrations.' },
  { name: 'Three.js', note: 'Real-time 3D that runs in any modern browser.' },
  { name: 'React Three Fiber', note: '3D scenes built from the same components as the site.' },
  { name: 'GSAP', note: 'Precise, smooth motion — used with restraint.' },
  { name: 'APIs', note: 'WhatsApp, payments, forms and the tools you already use.' },
  { name: 'Responsive Web', note: 'Designed for every screen from 360px upward.' },
  { name: '3D Web', note: 'Product and brand moments that people remember.' },
]

/**
 * Pricing — TODO: confirm "startingFrom" values before launch.
 * Set startingFrom to null to show "Custom quote" instead.
 */
export const pricing = [
  {
    title: 'Websites',
    startingFrom: '₹24,999',
    description: 'Business, cafe, portfolio and landing page websites.',
    includes: ['Custom design', 'Mobile-first build', 'Basic SEO setup', 'Contact & WhatsApp CTAs'],
  },
  {
    title: 'Restaurant Solutions',
    startingFrom: '₹9,999',
    description: 'Digital menus, QR ordering, reservations and review QR.',
    includes: ['Interactive QR menu', 'Easy menu updates', 'WhatsApp ordering', 'Printable QR set'],
    highlight: true,
  },
  {
    title: 'Business Solutions',
    startingFrom: '₹39,999',
    description: 'Enquiry systems, booking flows, dashboards and automation.',
    includes: ['Workflow mapping', 'Admin dashboard', 'Integrations', 'Team handover'],
  },
  {
    title: 'Custom Projects',
    startingFrom: null,
    description: 'Web applications, event experiences and 3D or interactive work.',
    includes: ['Discovery workshop', 'Technical planning', 'Phased delivery', 'Ongoing support'],
  },
]

/**
 * Testimonials — ONLY add real quotes from real clients, with permission.
 * While this array is empty the section shows a tasteful "coming soon" state.
 *
 * Example:
 * { quote: '…', name: 'Full Name', role: 'Owner', company: 'Business Name' }
 */
export const testimonials = []
