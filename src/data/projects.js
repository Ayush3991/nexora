/**
 * Portfolio projects.
 *
 * `status` must be honest:
 *   'Concept' — self-initiated design/build exploration
 *   'Demo'    — working demo built with sample data
 *   'Client'  — real client work (add `client` and, ideally, a `link`)
 *
 * `preview` picks the illustrated preview in src/components/ProjectPreview.jsx.
 * To use a real screenshot instead, add `image: '/images/projects/your-image.webp'`
 * (and `imageAlt`) — it takes priority over the illustrated preview.
 */

const projects = [
  {
    id: 'restaurant-menu',
    title: 'Ember & Oak — Digital Menu',
    category: 'Restaurant',
    status: 'Concept',
    description:
      'A QR menu with categories, dietary tags, item details and WhatsApp ordering — designed to replace a static PDF.',
    technologies: ['React', 'QR', 'WhatsApp API'],
    preview: 'menu',
    featured: true,
  },
  {
    id: 'cafe-website',
    title: 'Slow Pour Cafe — Website',
    category: 'Websites',
    status: 'Concept',
    description:
      'A warm, mobile-first cafe website with menu highlights, opening hours, location and table booking.',
    technologies: ['React', 'Vite', 'Responsive'],
    preview: 'cafe',
  },
  {
    id: 'local-business',
    title: 'Northline Studio — Business Site',
    category: 'Websites',
    status: 'Concept',
    description:
      'A service business website focused on clear offers, trust signals and a short enquiry form.',
    technologies: ['React', 'SEO', 'Forms'],
    preview: 'business',
  },
  {
    id: 'event-microsite',
    title: 'Signal Summit — Event Microsite',
    category: 'Events',
    status: 'Demo',
    description:
      'Countdown, agenda, speakers and registration in a single focused microsite built for mobile traffic.',
    technologies: ['React', 'GSAP', 'Registration'],
    preview: 'event',
    featured: true,
  },
  {
    id: 'event-game',
    title: 'Tap Rush — Interactive Event Game',
    category: 'Events',
    status: 'Concept',
    description:
      'A quick browser game for brand activations with a live leaderboard and instant QR access.',
    technologies: ['JavaScript', 'Canvas', 'QR'],
    preview: 'game',
  },
  {
    id: 'dashboard',
    title: 'Pulse — Business Dashboard',
    category: 'Apps',
    status: 'Demo',
    description:
      'Leads, bookings and orders in one place, with simple filters and a weekly overview for owners.',
    technologies: ['React', 'APIs', 'Charts'],
    preview: 'dashboard',
  },
]

export const projectCategories = ['All', ...new Set(projects.map((p) => p.category))]

export default projects
