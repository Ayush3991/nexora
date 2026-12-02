/**
 * NEXORA — central brand configuration.
 *
 * Change the brand name, tagline, contact details, social links and
 * navigation from this one file. Everything on the site reads from here.
 *
 * Values marked TODO are placeholders — replace them with real details
 * before launch.
 */

const brand = {
  name: 'NEXORA',
  type: 'Digital Studio',
  tagline: 'Digital Experiences, Built to Move You Forward.',
  supportingLine: 'We build digital experiences that help businesses move forward.',
  description:
    'We design and build websites, business solutions, restaurant experiences and custom digital products that turn ideas into useful experiences.',
  positioning:
    'A modern digital studio building websites, business tools and interactive digital experiences.',

  // TODO: replace with the production domain (also update index.html, robots.txt, sitemap.xml)
  siteUrl: 'https://www.nexora.studio',

  contact: {
    // TODO: replace with the real studio email
    email: 'hello@nexora.studio',
    // TODO: replace with the real WhatsApp number — digits only, with country code
    whatsappNumber: '910000000000',
    // How the number is displayed on the site
    whatsappDisplay: '+91 00000 00000',
    whatsappGreeting: 'Hi NEXORA, I would like to talk about a project.',
    availability: 'Currently accepting new projects',
    responseNote: 'We reply to every enquiry personally.',
  },

  // TODO: point these at the real profiles. Entries with an empty url are hidden.
  socialLinks: [
    { label: 'Instagram', url: 'https://www.instagram.com/' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/' },
    { label: 'GitHub', url: 'https://github.com/' },
    { label: 'Behance', url: '' },
  ],

  navigation: [
    { label: 'Work', href: '#work' },
    { label: 'Services', href: '#services' },
    { label: 'Process', href: '#process' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],

  primaryCta: { label: 'Start a Project', href: '#contact' },
  secondaryCta: { label: 'Explore Our Work', href: '#work' },

  // Short service list used in the footer and capability strip
  services: [
    'Websites',
    'Restaurant Solutions',
    'WhatsApp Solutions',
    'Business Automation',
    'Event Experiences',
    'Custom Web Applications',
  ],

  // Enquiry form options
  projectTypes: [
    'Website',
    'Restaurant Solution',
    'QR Digital Menu',
    'WhatsApp Solution',
    'Business Automation',
    'Event Experience',
    'Custom Web App',
    'Other',
  ],
  // TODO: adjust budget ranges / currency to suit your market
  budgetRanges: ['Under ₹25k', '₹25k – ₹75k', '₹75k – ₹2L', '₹2L+', 'Not sure yet'],

  form: {
    // Paste a Formspree endpoint (https://formspree.io/f/xxxx) or your own API URL.
    // When empty, the form opens a pre-filled email instead of posting.
    endpoint: '',
  },
}

export const whatsappLink = (message = brand.contact.whatsappGreeting) =>
  `https://wa.me/${brand.contact.whatsappNumber}?text=${encodeURIComponent(message)}`

export const emailLink = (subject = `Project enquiry — ${brand.name}`, body = '') =>
  `mailto:${brand.contact.email}?subject=${encodeURIComponent(subject)}${
    body ? `&body=${encodeURIComponent(body)}` : ''
  }`

export default brand
