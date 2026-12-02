/**
 * Product UIs painted onto the phone, tablet, chat card, notification toast
 * and QR table stand. Demo data for a fictional venue.
 */
import { BRAND, MONO, SANS, SERIF, circle, gradient, lines, pill, qr, radial, rect, star, stroke, text } from './canvas'

/* ---------------------------------------------------------------------- */
/* Phone — digital menu                                                    */
/* ---------------------------------------------------------------------- */

export const PHONE = { W: 430, VIEW_H: 929, HEADER_H: 262, FOOTER_H: 110, LIST_H: 1500 }

export function drawPhoneHeader(ctx) {
  const { W, HEADER_H } = PHONE
  rect(ctx, 0, 0, W, HEADER_H, '#faf8f4')
  text(ctx, '9:41', 34, 38, { size: 17, weight: 600, color: '#111' })
  text(ctx, 'Ember & Oak', 24, 112, { size: 30, weight: 700, color: '#111', spacing: -0.8 })
  text(ctx, 'Cafe · Kitchen', 24, 138, { size: 15, color: '#6b6f75' })
  pill(ctx, 'Table 07', 296, 90, { h: 34, size: 14, bg: '#141518', color: '#faf8f4', padX: 14 })
  rect(ctx, 20, 160, W - 40, 42, '#efebe4', 14)
  circle(ctx, 44, 181, 8, 'rgba(0,0,0,0)')
  stroke(ctx, 36, 173, 14, 14, '#8d9096', 7, 2)
  text(ctx, 'Search the menu', 62, 187, { size: 15, color: '#8d9096' })
  let x = 20
  ;['Coffee', 'Brunch', 'Mains', 'Desserts'].forEach((c, i) => {
    x += pill(ctx, c, x, 214, {
      h: 36,
      size: 14,
      padX: 16,
      bg: i === 0 ? '#141518' : '#faf8f4',
      color: i === 0 ? '#faf8f4' : '#141518',
      border: i === 0 ? undefined : 'rgba(0,0,0,0.18)',
    }) + 8
  })
}

const MENU = [
  ['Flat White', '₹210', ['#5b3a29', '#b07a52'], true],
  ['Orange Cold Brew', '₹240', ['#a8521f', '#f2a35a']],
  ['Pour Over', '₹260', ['#3a2a22', '#8a6248']],
  ['Avocado Toast', '₹360', ['#5f7a3a', '#b9cf7c'], true],
  ['Buttermilk Pancakes', '₹320', ['#a9743a', '#f0c27b']],
  ['Pesto Rigatoni', '₹450', ['#38612f', '#8fbf6a'], true],
  ['Charred Chicken Bowl', '₹480', ['#8a3b22', '#e27a4e']],
  ['Espresso Tiramisu', '₹290', ['#4a3022', '#a37a5a']],
  ['Seasonal Gelato', '₹220', ['#8a4a63', '#e3a0b8']],
]

export function drawPhoneList(ctx) {
  const { W, LIST_H } = PHONE
  rect(ctx, 0, 0, W, LIST_H, '#faf8f4')
  MENU.forEach(([name, price, tone, popular], i) => {
    const y = 14 + i * 160
    const g = radial(ctx, 44, y + 26, 90, [[0, tone[1]], [1, tone[0]]])
    rect(ctx, 20, y + 10, 100, 100, g, 18)
    circle(ctx, 70, y + 60, 28, 'rgba(255,255,255,0.22)')
    circle(ctx, 70, y + 60, 16, 'rgba(255,255,255,0.18)')
    text(ctx, name, 138, y + 38, { size: 19, weight: 650, color: '#141518' })
    if (popular) pill(ctx, 'Popular', 138, y + 50, { h: 22, size: 11, padX: 8, bg: 'rgba(255,106,61,0.16)', color: '#b33a12', weight: 700 })
    lines(ctx, 138, y + (popular ? 84 : 58), [210, 150], { color: 'rgba(0,0,0,0.1)', height: 8, gap: 16 })
    text(ctx, price, 138, y + 132, { size: 17, weight: 650, color: '#141518' })
    circle(ctx, 384, y + 60, 20, BRAND.accent)
    rect(ctx, 376, y + 58, 16, 4, BRAND.ink, 2)
    rect(ctx, 382, y + 52, 4, 16, BRAND.ink, 2)
    rect(ctx, 20, y + 152, W - 40, 1, 'rgba(0,0,0,0.08)')
  })
}

export function drawPhoneFooter(ctx) {
  const { W, FOOTER_H } = PHONE
  rect(ctx, 0, 0, W, FOOTER_H, gradient(ctx, 0, 0, 0, 30, [[0, 'rgba(250,248,244,0)'], [1, '#faf8f4']]))
  rect(ctx, 16, 22, W - 32, 62, '#141518', 18)
  circle(ctx, 50, 53, 15, BRAND.accent)
  text(ctx, '2', 50, 59, { size: 15, weight: 700, color: BRAND.ink, align: 'center' })
  text(ctx, 'View order', 78, 60, { size: 18, weight: 600, color: '#faf8f4' })
  text(ctx, '₹570', W - 36, 60, { size: 18, weight: 700, color: '#faf8f4', align: 'right' })
}

/* ---------------------------------------------------------------------- */
/* Tablet — business dashboard (redrawn periodically with "live" data)      */
/* ---------------------------------------------------------------------- */

export const TABLET = { W: 1024, H: 696 }

export function drawDashboard(ctx, tick = 0) {
  const { W, H } = TABLET
  rect(ctx, 0, 0, W, H, '#0f1115')
  // sidebar
  rect(ctx, 0, 0, 84, H, '#0a0b0e')
  ctx.save()
  ctx.translate(26, 26)
  ctx.strokeStyle = '#edeef0'
  ctx.lineWidth = 3.4
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.beginPath()
  ctx.moveTo(8, 26)
  ctx.lineTo(8, 8)
  ctx.lineTo(26, 26)
  ctx.lineTo(26, 15)
  ctx.stroke()
  circle(ctx, 26, 6, 3.2, BRAND.accent)
  ctx.restore()
  ;[0, 1, 2, 3, 4].forEach((i) => rect(ctx, 28, 110 + i * 64, 28, 28, i === 0 ? BRAND.accent : '#22262c', 8))

  // header
  text(ctx, 'Good evening, Ember & Oak', 116, 62, { size: 28, weight: 650, color: '#edeef0', spacing: -0.5 })
  text(ctx, 'Here’s what’s happening today', 116, 90, { size: 16, color: '#7d838c' })
  pill(ctx, '● Live', 900, 40, { h: 34, size: 14, padX: 14, bg: 'rgba(70,201,138,0.14)', color: '#7ee0ad' })

  // KPIs
  const orders = 118 + (tick % 9)
  const kpis = [
    ['Orders today', String(orders), '+12%'],
    ['Table bookings', String(36 + (tick % 6)), '+8%'],
    ['WhatsApp leads', String(22 + (tick % 4)), '+15%'],
  ]
  kpis.forEach(([label, value, delta], i) => {
    const x = 116 + i * 300
    rect(ctx, x, 120, 280, 128, '#171a1f', 18)
    text(ctx, label, x + 22, 156, { size: 15, color: '#9ba1a8' })
    text(ctx, value, x + 22, 220, { size: 46, weight: 650, color: '#edeef0', spacing: -1.5 })
    text(ctx, delta, x + 258, 220, { size: 15, weight: 600, color: '#7ee0ad', align: 'right' })
  })

  // line chart
  rect(ctx, 116, 268, 560, 400, '#171a1f', 18)
  text(ctx, 'Orders this week', 140, 306, { size: 17, weight: 600, color: '#edeef0' })
  const base = [42, 58, 51, 72, 66, 94, 80]
  const pts = base.map((v, i) => {
    const wobble = Math.sin(tick * 0.9 + i) * 4
    return [150 + i * 84, 620 - (v + wobble) * 2.8]
  })
  for (let i = 0; i < 4; i++) rect(ctx, 140, 360 + i * 70, 510, 1, 'rgba(255,255,255,0.06)')
  ctx.beginPath()
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)))
  ctx.lineTo(pts[pts.length - 1][0], 640)
  ctx.lineTo(pts[0][0], 640)
  ctx.closePath()
  ctx.fillStyle = gradient(ctx, 0, 340, 0, 640, [[0, 'rgba(255,106,61,0.35)'], [1, 'rgba(255,106,61,0)']])
  ctx.fill()
  ctx.beginPath()
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)))
  ctx.strokeStyle = BRAND.accent
  ctx.lineWidth = 4
  ctx.stroke()
  pts.forEach(([x, y]) => {
    circle(ctx, x, y, 7, '#171a1f')
    circle(ctx, x, y, 4.5, BRAND.accent)
  })
  ;['M', 'T', 'W', 'T', 'F', 'S', 'S'].forEach((d, i) =>
    text(ctx, d, 150 + i * 84, 658, { size: 13, color: '#7d838c', align: 'center' }),
  )

  // recent orders
  rect(ctx, 696, 268, 304, 400, '#171a1f', 18)
  text(ctx, 'Recent orders', 718, 306, { size: 17, weight: 600, color: '#edeef0' })
  const recent = [
    ['Table 07', 'Preparing', BRAND.accent],
    ['WhatsApp', 'New', '#6e9bff'],
    ['Table 03', 'Ready', '#46c98a'],
    ['Table 11', 'Served', '#7d838c'],
    ['Pickup', 'New', '#6e9bff'],
  ]
  const offset = tick % recent.length
  for (let i = 0; i < 5; i++) {
    const [who, status, color] = recent[(i + offset) % recent.length]
    const y = 340 + i * 62
    circle(ctx, 734, y + 18, 16, '#22262c')
    text(ctx, who, 762, y + 16, { size: 16, weight: 600, color: '#edeef0' })
    text(ctx, `#A-${110 - i - offset}`, 762, y + 36, { size: 13, font: MONO, color: '#7d838c' })
    pill(ctx, status, 900, y + 2, { h: 28, size: 12, padX: 10, bg: 'rgba(255,255,255,0.06)', color })
  }
}

/* ---------------------------------------------------------------------- */
/* Chat card — WhatsApp ordering                                           */
/* ---------------------------------------------------------------------- */

export const CHAT = { W: 640, H: 453 }

export function drawChat(ctx) {
  const { W, H } = CHAT
  rect(ctx, 0, 0, W, H, '#0b141a')
  rect(ctx, 0, 0, W, 78, '#1f2c33')
  circle(ctx, 44, 39, 22, '#ff6a3d')
  text(ctx, 'E', 44, 47, { size: 22, weight: 700, color: BRAND.ink, align: 'center' })
  text(ctx, 'Ember & Oak', 80, 36, { size: 20, weight: 600, color: '#e9edef' })
  text(ctx, 'Business account · online', 80, 60, { size: 14, color: '#8696a0' })

  const bubble = (str, y, mine, w) => {
    const x = mine ? W - w - 22 : 22
    rect(ctx, x, y, w, 52, mine ? '#005c4b' : '#202c33', 14)
    text(ctx, str, x + 16, y + 33, { size: 17, color: '#e9edef', font: SANS })
  }
  bubble('Hi! 2 flat whites for pickup at 9:30?', 100, false, 360)
  bubble('Of course ☕ ₹420 — shall we confirm?', 166, true, 372)
  bubble('Yes please!', 232, false, 140)
  rect(ctx, W - 22 - 420, 298, 420, 96, '#005c4b', 14)
  text(ctx, '✓ Order #A-106 confirmed', W - 22 - 404, 334, { size: 17, weight: 600, color: '#e9edef' })
  text(ctx, 'Ready at 9:30 · Pay at pickup', W - 22 - 404, 364, { size: 15, color: '#b7d7cf' })
  rect(ctx, 22, 408, W - 44, 34, '#202c33', 17)
  text(ctx, 'Message', 44, 431, { size: 15, color: '#8696a0' })
}

/* ---------------------------------------------------------------------- */
/* Toast — live notifications                                              */
/* ---------------------------------------------------------------------- */

export const TOAST = { W: 800, H: 160 }

export const TOAST_MESSAGES = [
  ['New booking', '4 guests · Tonight 8:00 PM', 'now'],
  ['Order #A-107', 'Table 07 · 3 items · ₹780', '1m'],
  ['New enquiry', 'Website · Event microsite', '2m'],
  ['New review ★★★★★', '“Loved the QR ordering!”', '4m'],
]

export function drawToast(ctx, index = 0) {
  const { W, H } = TOAST
  const [title, sub, time] = TOAST_MESSAGES[index % TOAST_MESSAGES.length]
  ctx.clearRect(0, 0, W, H)
  rect(ctx, 0, 0, W, H, '#16181c', H / 2)
  circle(ctx, 80, H / 2, 46, BRAND.accent)
  ctx.save()
  ctx.strokeStyle = BRAND.ink
  ctx.lineWidth = 7
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.beginPath()
  ctx.moveTo(60, 82)
  ctx.lineTo(75, 96)
  ctx.lineTo(102, 66)
  ctx.stroke()
  ctx.restore()
  text(ctx, title, 156, 70, { size: 36, weight: 650, color: '#edeef0', spacing: -0.5 })
  text(ctx, sub, 156, 114, { size: 28, color: '#a7acb3' })
  text(ctx, time, W - 56, 72, { size: 24, color: '#7d838c', align: 'right' })
}

/* ---------------------------------------------------------------------- */
/* QR table stand                                                           */
/* ---------------------------------------------------------------------- */

export const TENT = { W: 600, H: 829 }

export function drawTent(ctx) {
  const { W, H } = TENT
  rect(ctx, 0, 0, W, H, '#f6f3ee')
  text(ctx, 'Ember & Oak', W / 2, 96, { size: 52, font: SERIF, color: '#16100c', align: 'center' })
  text(ctx, 'SCAN TO VIEW THE MENU & ORDER', W / 2, 140, { size: 16, font: MONO, color: '#6b6f75', align: 'center', spacing: 1.5 })
  qr(ctx, 150, 190, 300, { seed: 11 })
  pill(ctx, 'TABLE 07', W / 2 - 80, 540, { h: 52, size: 20, bg: '#16100c', color: '#f6f3ee', padX: 34 })
  rect(ctx, 80, 640, W - 160, 1, 'rgba(0,0,0,0.12)')
  ;[0, 1, 2, 3, 4].forEach((i) => star(ctx, W / 2 - 64 + i * 32, 700, 12, '#f2a71b'))
  text(ctx, 'Enjoyed your visit? Leave a review', W / 2, 752, { size: 20, color: '#4a4d52', align: 'center' })
}
