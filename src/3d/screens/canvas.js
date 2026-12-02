/** Tiny 2D-canvas drawing kit used to paint the UI shown on the 3D screens. */

export const SANS = '"Inter Tight", "Inter", system-ui, -apple-system, sans-serif'
export const SERIF = '"Instrument Serif", Georgia, serif'
export const MONO = '"JetBrains Mono", ui-monospace, Menlo, monospace'

export const BRAND = {
  accent: '#ff6a3d',
  ink: '#0d0e10',
  paper: '#f6f3ee',
  whatsapp: '#1f8f55',
}

export function makeCanvas(width, height) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  ctx.textBaseline = 'alphabetic'
  return { canvas, ctx }
}

export function rect(ctx, x, y, w, h, fill, r = 0) {
  ctx.fillStyle = fill
  ctx.beginPath()
  if (r) ctx.roundRect(x, y, w, h, r)
  else ctx.rect(x, y, w, h)
  ctx.fill()
}

export function stroke(ctx, x, y, w, h, color, r = 0, width = 1) {
  ctx.strokeStyle = color
  ctx.lineWidth = width
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, r)
  ctx.stroke()
}

export function circle(ctx, x, y, r, fill) {
  ctx.fillStyle = fill
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fill()
}

export function text(ctx, str, x, y, { size = 16, weight = 500, color = '#fff', font = SANS, align = 'left', italic = false, spacing = 0 } = {}) {
  ctx.font = `${italic ? 'italic ' : ''}${weight} ${size}px ${font}`
  ctx.fillStyle = color
  ctx.textAlign = align
  if ('letterSpacing' in ctx) ctx.letterSpacing = `${spacing}px`
  ctx.fillText(str, x, y)
  if ('letterSpacing' in ctx) ctx.letterSpacing = '0px'
  return ctx.measureText(str).width
}

/** Grey "body copy" bars — reads as text at a distance without visual noise. */
export function lines(ctx, x, y, widths, { color = 'rgba(0,0,0,0.12)', height = 8, gap = 16 } = {}) {
  widths.forEach((w, i) => rect(ctx, x, y + i * gap, w, height, color, height / 2))
}

export function pill(ctx, label, x, y, { h = 44, padX = 22, size = 16, bg = BRAND.accent, color = BRAND.ink, weight = 600, border } = {}) {
  ctx.font = `${weight} ${size}px ${SANS}`
  const w = ctx.measureText(label).width + padX * 2
  rect(ctx, x, y, w, h, bg, h / 2)
  if (border) stroke(ctx, x + 0.5, y + 0.5, w - 1, h - 1, border, h / 2, 1.5)
  text(ctx, label, x + w / 2, y + h / 2 + size * 0.36, { size, weight, color, align: 'center' })
  return w
}

export function gradient(ctx, x0, y0, x1, y1, stops) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1)
  stops.forEach(([o, c]) => g.addColorStop(o, c))
  return g
}

export function radial(ctx, x, y, r, stops) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r)
  stops.forEach(([o, c]) => g.addColorStop(o, c))
  return g
}

/** Illustrated plate of food seen from above. */
export function plate(ctx, x, y, r, tones) {
  ctx.save()
  ctx.shadowColor = 'rgba(0,0,0,0.35)'
  ctx.shadowBlur = r * 0.35
  ctx.shadowOffsetY = r * 0.12
  circle(ctx, x, y, r, '#f4f1ec')
  ctx.restore()
  circle(ctx, x, y, r * 0.82, '#ebe6de')
  circle(ctx, x, y, r * 0.62, radial(ctx, x - r * 0.15, y - r * 0.2, r * 0.75, [[0, tones[1]], [1, tones[0]]]))
  // garnish
  const rng = mulberry(Math.round(x * 7 + y))
  for (let i = 0; i < 9; i++) {
    const a = rng() * Math.PI * 2
    const d = rng() * r * 0.42
    circle(ctx, x + Math.cos(a) * d, y + Math.sin(a) * d, r * (0.04 + rng() * 0.05), tones[2] ?? 'rgba(255,255,255,0.6)')
  }
}

/** Decorative QR (not scannable). */
export function qr(ctx, x, y, size, { dark = BRAND.ink, accent = BRAND.accent, light = '#fff', seed = 7 } = {}) {
  const n = 25
  const cell = size / n
  rect(ctx, x - cell, y - cell, size + cell * 2, size + cell * 2, light, cell * 1.5)
  const rng = mulberry(seed)
  const inFinder = (i, j) => (i < 8 && j < 8) || (i > n - 9 && j < 8) || (i < 8 && j > n - 9)
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      if (!inFinder(i, j) && rng() < 0.47) rect(ctx, x + i * cell + 0.6, y + j * cell + 0.6, cell - 1.2, cell - 1.2, dark, cell * 0.2)
    }
  }
  for (const [i, j] of [[0, 0], [n - 7, 0], [0, n - 7]]) {
    const fx = x + i * cell
    const fy = y + j * cell
    rect(ctx, fx, fy, cell * 7, cell * 7, dark, cell * 1.6)
    rect(ctx, fx + cell, fy + cell, cell * 5, cell * 5, light, cell * 1.1)
    rect(ctx, fx + cell * 2, fy + cell * 2, cell * 3, cell * 3, accent, cell * 0.8)
  }
}

/** Deterministic PRNG so illustrations look the same on every load. */
export function mulberry(seed) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function star(ctx, cx, cy, r, fill) {
  ctx.fillStyle = fill
  ctx.beginPath()
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? r * 0.45 : r
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    ctx.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad)
  }
  ctx.closePath()
  ctx.fill()
}
