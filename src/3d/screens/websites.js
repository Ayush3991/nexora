/**
 * Website concepts painted onto the laptop screen in the hero.
 * Each `draw` paints a full, tall page; the screen shader scrolls through it.
 * All venues/brands here are fictional concepts.
 */
import {
  BRAND,
  MONO,
  SERIF,
  circle,
  gradient,
  lines,
  pill,
  plate,
  radial,
  rect,
  star,
  stroke,
  text,
} from './canvas'

export const PAGE_W = 1280
export const PAGE_H = 2400
export const CHROME_H = 64
export const VIEW_H = 800 // laptop screen is 16:10

/** Browser bar drawn above the scrolling page. */
export function drawChrome(ctx, url) {
  const W = PAGE_W
  rect(ctx, 0, 0, W, CHROME_H, '#202227')
  rect(ctx, 0, CHROME_H - 1, W, 1, 'rgba(255,255,255,0.08)')
  ;['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => circle(ctx, 30 + i * 24, CHROME_H / 2, 7, c))
  rect(ctx, W / 2 - 260, 14, 520, 36, '#2c2f35', 18)
  circle(ctx, W / 2 - 236, CHROME_H / 2, 5, '#46c98a')
  text(ctx, url, W / 2, 39, { size: 17, weight: 500, color: '#c9ccd1', align: 'center' })
  rect(ctx, W - 84, 24, 18, 16, 'rgba(255,255,255,0.25)', 3)
  rect(ctx, W - 54, 24, 18, 16, 'rgba(255,255,255,0.25)', 3)
}

/* ---------------------------------------------------------------------- */
/* 1. Restaurant website                                                   */
/* ---------------------------------------------------------------------- */

function drawRestaurant(ctx) {
  const W = PAGE_W
  const cream = '#f3e7d8'
  const muted = 'rgba(243,231,216,0.16)'
  rect(ctx, 0, 0, W, PAGE_H, '#16100c')
  rect(ctx, 0, 0, W, 980, radial(ctx, 940, 480, 700, [[0, 'rgba(255,106,61,0.28)'], [1, 'rgba(22,16,12,0)']]))

  // nav
  text(ctx, 'Ember & Oak', 64, 62, { size: 36, font: SERIF, color: cream })
  ;['Menu', 'Our story', 'Visit', 'Gift cards'].forEach((l, i) =>
    text(ctx, l, 560 + i * 120, 58, { size: 18, weight: 500, color: 'rgba(243,231,216,0.75)' }),
  )
  pill(ctx, 'Reserve a table', 1030, 28, { h: 48, size: 17 })

  // hero
  text(ctx, 'WOOD-FIRED KITCHEN  ·  OPEN TILL LATE', 64, 250, { size: 15, font: MONO, color: BRAND.accent, spacing: 1.5 })
  text(ctx, 'Wood-fired,', 60, 370, { size: 118, font: SERIF, color: cream })
  text(ctx, 'slow-crafted.', 60, 484, { size: 118, font: SERIF, color: BRAND.accent, italic: true })
  lines(ctx, 64, 548, [470, 420, 300], { color: muted, height: 12, gap: 26 })
  pill(ctx, 'Reserve a table', 64, 660, { h: 60, size: 20, padX: 30 })
  pill(ctx, 'View the menu', 300, 660, { h: 60, size: 20, padX: 30, bg: 'rgba(0,0,0,0)', color: cream, border: 'rgba(243,231,216,0.4)' })
  ;[0, 1, 2, 3, 4].forEach((i) => star(ctx, 76 + i * 28, 800, 11, '#f2b33d'))
  text(ctx, 'Loved by locals', 230, 807, { size: 18, color: 'rgba(243,231,216,0.7)' })

  plate(ctx, 930, 470, 250, ['#7a2e12', '#e0783e', '#9fd26a'])
  plate(ctx, 1170, 760, 130, ['#4a2a18', '#a8683c', '#f4e1c1'])
  plate(ctx, 720, 790, 110, ['#3b5d22', '#9bc35a', '#f6efe0'])

  // favourites
  text(ctx, 'Tonight’s favourites', 64, 1090, { size: 56, font: SERIF, color: cream })
  const dishes = [
    ['Smoked Aubergine', '₹420', ['#5a2a3a', '#b0527a', '#f4e1c1']],
    ['Charred Chicken', '₹520', ['#7a3412', '#e27a4e', '#ffe0a8']],
    ['Burnt Basque Cheesecake', '₹340', ['#5c3a1a', '#d29a55', '#f8e8cf']],
  ]
  dishes.forEach(([name, price, tones], i) => {
    const x = 64 + i * 392
    rect(ctx, x, 1140, 368, 470, '#211812', 22)
    plate(ctx, x + 184, 1320, 130, tones)
    text(ctx, name, x + 28, 1520, { size: 24, weight: 600, color: cream })
    lines(ctx, x + 28, 1542, [260, 200], { color: muted, height: 9, gap: 20 })
    text(ctx, price, x + 340, 1520, { size: 22, weight: 600, color: BRAND.accent, align: 'right' })
  })

  // visit
  text(ctx, 'Visit us', 64, 1740, { size: 56, font: SERIF, color: cream })
  rect(ctx, 64, 1790, 700, 400, '#1f1712', 22)
  ctx.save()
  ctx.beginPath()
  ctx.roundRect(64, 1790, 700, 400, 22)
  ctx.clip()
  for (let i = 0; i < 14; i++) rect(ctx, 64 + i * 56, 1790, 2, 400, 'rgba(243,231,216,0.06)')
  for (let i = 0; i < 8; i++) rect(ctx, 64, 1790 + i * 56, 700, 2, 'rgba(243,231,216,0.06)')
  rect(ctx, 64, 1960, 700, 26, 'rgba(243,231,216,0.1)')
  rect(ctx, 380, 1790, 22, 400, 'rgba(243,231,216,0.1)')
  ctx.restore()
  circle(ctx, 392, 1972, 26, BRAND.accent)
  circle(ctx, 392, 1972, 9, '#16100c')
  ;[['Mon – Thu', '12:00 – 23:00'], ['Fri – Sat', '12:00 – 01:00'], ['Sunday', '10:00 – 23:00']].forEach(([d, h], i) => {
    const y = 1850 + i * 70
    text(ctx, d, 820, y, { size: 22, weight: 500, color: 'rgba(243,231,216,0.7)' })
    text(ctx, h, 1216, y, { size: 22, weight: 600, color: cream, align: 'right' })
    rect(ctx, 820, y + 24, 396, 1, 'rgba(243,231,216,0.12)')
  })
  pill(ctx, 'Order on WhatsApp', 820, 2080, { h: 56, size: 19, bg: BRAND.whatsapp, color: '#fff', padX: 28 })

  rect(ctx, 0, 2260, W, 140, '#0f0b08')
  text(ctx, 'Ember & Oak', 64, 2340, { size: 30, font: SERIF, color: cream })
  lines(ctx, 900, 2310, [300, 220], { color: muted, height: 9, gap: 22 })
}

/* ---------------------------------------------------------------------- */
/* 2. Business website                                                     */
/* ---------------------------------------------------------------------- */

function drawBusiness(ctx) {
  const W = PAGE_W
  const ink = '#14171c'
  const soft = 'rgba(20,23,28,0.12)'
  rect(ctx, 0, 0, W, PAGE_H, '#f4f2ee')

  // nav
  rect(ctx, 64, 34, 30, 30, ink, 8)
  text(ctx, 'Northline', 106, 59, { size: 26, weight: 700, color: ink })
  ;['Services', 'Projects', 'Process', 'About'].forEach((l, i) =>
    text(ctx, l, 560 + i * 116, 56, { size: 18, weight: 500, color: '#4a4f57' }),
  )
  pill(ctx, 'Get a quote', 1068, 26, { h: 48, size: 17, bg: ink, color: '#fff' })

  // hero
  text(ctx, 'INTERIOR DESIGN STUDIO', 64, 220, { size: 15, font: MONO, color: '#8a6a3c', spacing: 1.5 })
  text(ctx, 'Interiors for', 60, 330, { size: 96, weight: 700, color: ink, spacing: -3 })
  text(ctx, 'spaces that work.', 60, 432, { size: 96, weight: 700, color: ink, spacing: -3 })
  lines(ctx, 64, 490, [460, 400, 330], { color: soft, height: 12, gap: 26 })
  pill(ctx, 'Book a consultation', 64, 600, { h: 58, size: 19, bg: ink, color: '#fff', padX: 28 })
  pill(ctx, 'See projects', 330, 600, { h: 58, size: 19, bg: 'rgba(0,0,0,0)', color: ink, border: 'rgba(20,23,28,0.3)', padX: 28 })

  // hero image: a lit room
  const ix = 700
  const iy = 150
  rect(ctx, ix, iy, 516, 560, gradient(ctx, ix, iy, ix, iy + 560, [[0, '#d9cbb6'], [0.62, '#cdb89a'], [0.62, '#a98b66'], [1, '#8c6f4f']]), 24)
  rect(ctx, ix + 300, iy + 60, 160, 220, gradient(ctx, 0, iy + 60, 0, iy + 280, [[0, '#fff6e2'], [1, '#f1dcb4']]), 6)
  rect(ctx, ix + 378, iy + 60, 4, 220, '#c9b08b')
  rect(ctx, ix + 300, iy + 168, 160, 4, '#c9b08b')
  rect(ctx, ix + 60, iy + 330, 300, 110, '#3d4a52', 28)
  rect(ctx, ix + 60, iy + 300, 300, 60, '#4a5962', 24)
  rect(ctx, ix + 400, iy + 290, 14, 160, '#2b2b2b', 7)
  circle(ctx, ix + 407, iy + 280, 42, '#e6d3a8')
  rect(ctx, ix + 120, iy + 470, 200, 40, 'rgba(0,0,0,0.12)', 20)

  // services
  text(ctx, 'What we do', 64, 900, { size: 52, weight: 700, color: ink, spacing: -1.5 })
  ;['Residential', 'Commercial', 'Consulting'].forEach((s, i) => {
    const x = 64 + i * 392
    rect(ctx, x, 950, 368, 300, '#fff', 22)
    text(ctx, `0${i + 1}`, x + 32, 1004, { size: 16, font: MONO, color: '#8a6a3c' })
    text(ctx, s, x + 32, 1160, { size: 30, weight: 650, color: ink })
    lines(ctx, x + 32, 1186, [280, 220], { color: soft, height: 10, gap: 22 })
  })

  // projects
  text(ctx, 'Recent projects', 64, 1380, { size: 52, weight: 700, color: ink, spacing: -1.5 })
  rect(ctx, 64, 1420, 720, 460, gradient(ctx, 64, 1420, 784, 1880, [[0, '#b7c4c9'], [1, '#6d7f88']]), 24)
  rect(ctx, 120, 1560, 300, 200, 'rgba(255,255,255,0.35)', 12)
  rect(ctx, 808, 1420, 408, 460, gradient(ctx, 808, 1420, 1216, 1880, [[0, '#e3c9a4'], [1, '#b68a5c']]), 24)
  circle(ctx, 1012, 1600, 80, 'rgba(255,255,255,0.35)')
  text(ctx, 'Coastal apartment', 64, 1930, { size: 24, weight: 600, color: ink })
  text(ctx, 'Cafe fit-out', 808, 1930, { size: 24, weight: 600, color: ink })

  // CTA band
  rect(ctx, 0, 2010, W, 390, ink)
  text(ctx, 'Let’s plan your space.', 64, 2130, { size: 60, weight: 700, color: '#fff', spacing: -2 })
  rect(ctx, 64, 2180, 360, 56, 'rgba(255,255,255,0.08)', 12)
  rect(ctx, 440, 2180, 360, 56, 'rgba(255,255,255,0.08)', 12)
  pill(ctx, 'Request a quote', 816, 2180, { h: 56, size: 19, padX: 30 })
}

/* ---------------------------------------------------------------------- */
/* 3. Event microsite                                                      */
/* ---------------------------------------------------------------------- */

function drawEvent(ctx) {
  const W = PAGE_W
  const white = '#f4f2ff'
  const muted = 'rgba(244,242,255,0.14)'
  rect(ctx, 0, 0, W, PAGE_H, '#0d0c14')
  rect(ctx, 0, 0, W, 1100, radial(ctx, 1100, 120, 760, [[0, 'rgba(255,106,61,0.55)'], [1, 'rgba(13,12,20,0)']]))
  rect(ctx, 0, 0, W, 1100, radial(ctx, 120, 900, 700, [[0, 'rgba(110,120,255,0.35)'], [1, 'rgba(13,12,20,0)']]))

  text(ctx, 'SIGNAL / SUMMIT', 64, 60, { size: 20, font: MONO, weight: 500, color: white, spacing: 2 })
  ;['Agenda', 'Speakers', 'Venue'].forEach((l, i) =>
    text(ctx, l, 760 + i * 116, 58, { size: 18, color: 'rgba(244,242,255,0.7)' }),
  )
  pill(ctx, 'Register', 1100, 28, { h: 46, size: 17, bg: white, color: '#0d0c14' })

  text(ctx, 'ONE NIGHT  ·  LIVE DEMOS  ·  QUIZ FINALE', 64, 250, { size: 16, font: MONO, color: BRAND.accent, spacing: 2 })
  text(ctx, 'Build for', 56, 420, { size: 160, weight: 700, color: white, spacing: -7 })
  text(ctx, 'local.', 60, 570, { size: 178, font: SERIF, italic: true, color: BRAND.accent })

  ;[['21', 'DAYS'], ['05', 'HRS'], ['42', 'MIN'], ['18', 'SEC']].forEach(([n, l], i) => {
    const x = 64 + i * 150
    rect(ctx, x, 650, 130, 130, 'rgba(255,255,255,0.06)', 18)
    stroke(ctx, x + 0.5, 650.5, 129, 129, 'rgba(255,255,255,0.14)', 18)
    text(ctx, n, x + 65, 728, { size: 52, font: MONO, color: white, align: 'center' })
    text(ctx, l, x + 65, 760, { size: 13, font: MONO, color: 'rgba(244,242,255,0.5)', align: 'center', spacing: 1.5 })
  })
  pill(ctx, 'Reserve your spot', 700, 690, { h: 64, size: 21, padX: 34 })

  text(ctx, 'Speakers', 64, 1010, { size: 54, weight: 700, color: white, spacing: -1.5 })
  const tones = [['#ff6a3d', '#ffb38a'], ['#6e78ff', '#b5bbff'], ['#2bb673', '#9be8c0'], ['#d84a8b', '#f6a8cc']]
  tones.forEach(([a, b], i) => {
    const x = 64 + i * 292
    rect(ctx, x, 1050, 268, 320, 'rgba(255,255,255,0.05)', 22)
    circle(ctx, x + 134, 1170, 76, radial(ctx, x + 110, 1140, 110, [[0, b], [1, a]]))
    lines(ctx, x + 40, 1290, [188, 130], { color: muted, height: 12, gap: 26 })
  })

  text(ctx, 'Agenda', 64, 1510, { size: 54, weight: 700, color: white, spacing: -1.5 })
  ;[['18:00', 'Doors & welcome drinks'], ['18:45', 'Keynote: building for local'], ['19:30', 'Live demos & photo booth'], ['20:30', 'Quiz finale & awards']].forEach(([t, l], i) => {
    const y = 1580 + i * 96
    rect(ctx, 64, y + 40, W - 128, 1, 'rgba(255,255,255,0.1)')
    text(ctx, t, 64, y + 14, { size: 22, font: MONO, color: BRAND.accent })
    text(ctx, l, 260, y + 14, { size: 30, weight: 600, color: white })
  })

  rect(ctx, 64, 2000, W - 128, 300, 'rgba(255,255,255,0.05)', 28)
  text(ctx, 'Save your seat', 120, 2100, { size: 48, weight: 700, color: white, spacing: -1 })
  rect(ctx, 120, 2150, 420, 60, 'rgba(255,255,255,0.08)', 30)
  pill(ctx, 'Get my pass', 560, 2150, { h: 60, size: 20, padX: 32 })
}

export const SITES = [
  { id: 'restaurant', label: 'Restaurant website', url: 'emberandoak.in', draw: drawRestaurant },
  { id: 'business', label: 'Business website', url: 'northline.studio', draw: drawBusiness },
  { id: 'event', label: 'Event microsite', url: 'signalsummit.events', draw: drawEvent },
]
