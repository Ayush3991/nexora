/**
 * Service categories. Edit copy, capabilities and CTAs here.
 *
 * `visual` selects the small illustration rendered on the card
 * (see src/components/ServiceVisual.jsx). `span` controls the card size
 * in the bento grid: 'wide' | 'tall' | 'regular'.
 */

const services = [
  {
    id: 'websites',
    number: '01',
    title: 'Websites',
    summary:
      'Fast, considered websites that explain what you do and make it easy for people to contact you.',
    capabilities: [
      'Business websites',
      'Restaurant & cafe websites',
      'Landing pages',
      'Portfolio websites',
      'Product & service websites',
    ],
    icon: 'Globe',
    visual: 'browser',
    span: 'wide',
    cta: 'Plan a website',
    projectType: 'Website',
  },
  {
    id: 'restaurant',
    number: '02',
    title: 'Restaurant Solutions',
    summary:
      'Menus guests can actually use — plus ordering, reservations and reviews connected in one flow.',
    capabilities: [
      'QR & interactive digital menus',
      'QR table ordering',
      'WhatsApp & direct ordering',
      'Table reservations',
      'Google review QR',
    ],
    icon: 'UtensilsCrossed',
    visual: 'menu',
    span: 'tall',
    cta: 'Explore restaurant tech',
    projectType: 'Restaurant Solution',
    anchor: '#restaurant',
  },
  {
    id: 'whatsapp',
    number: '03',
    title: 'WhatsApp Solutions',
    summary:
      'Meet customers where they already are. Enquiries, orders and bookings that arrive ready to act on.',
    capabilities: [
      'Enquiry systems',
      'WhatsApp ordering',
      'Booking flows',
      'Lead collection',
      'Automated replies & updates',
    ],
    icon: 'MessageCircle',
    visual: 'chat',
    span: 'regular',
    cta: 'Set up WhatsApp flows',
    projectType: 'WhatsApp Solution',
  },
  {
    id: 'automation',
    number: '04',
    title: 'Business Automation',
    summary:
      'Replace spreadsheets and scattered messages with simple tools built around how your team works.',
    capabilities: [
      'Lead management',
      'Booking & enquiry systems',
      'Customer forms',
      'Admin & business dashboards',
      'Custom internal tools',
    ],
    icon: 'Workflow',
    visual: 'flow',
    span: 'regular',
    cta: 'Automate a workflow',
    projectType: 'Business Automation',
  },
  {
    id: 'events',
    number: '05',
    title: 'Event Experiences',
    summary:
      'Microsites, registrations and interactive moments that give people a reason to take part.',
    capabilities: [
      'Event microsites & registration',
      'Digital invitations',
      'Interactive games & quizzes',
      'Photo booth experiences',
      'Campaign, feedback & survey sites',
    ],
    icon: 'Sparkles',
    visual: 'event',
    span: 'regular',
    cta: 'Design an experience',
    projectType: 'Event Experience',
  },
  {
    id: 'apps',
    number: '06',
    title: 'Custom Web Applications',
    summary:
      'When off-the-shelf software does not fit, we build the system your business actually needs.',
    capabilities: [
      'React applications',
      'Custom dashboards',
      'Management systems',
      'Booking & order systems',
      'API integrations',
    ],
    icon: 'Code2',
    visual: 'code',
    span: 'wide',
    cta: 'Scope an application',
    projectType: 'Custom Web App',
  },
]

export default services
