/**
 * Live screen content for the hero devices.
 *
 * Every screen is painted once onto a 2D canvas and uploaded as a texture.
 * Scrolling and cross-fading between website concepts happen in a tiny
 * shader (uniform changes only), so nothing is re-uploaded per frame.
 */
import * as THREE from 'three'
import { makeCanvas } from './canvas'
import { CHROME_H, PAGE_H, PAGE_W, SITES, VIEW_H, drawChrome } from './websites'
import {
  CHAT,
  PHONE,
  TABLET,
  TENT,
  TOAST,
  drawChat,
  drawDashboard,
  drawPhoneFooter,
  drawPhoneHeader,
  drawPhoneList,
  drawTent,
  drawToast,
} from './apps'

export { SITES }

const SITE_TIME = 7 // seconds each website stays on the laptop
const FADE_TIME = 0.9

/** Resolves once the brand fonts are ready (or after a short timeout). */
export const fontsReady =
  typeof document !== 'undefined' && document.fonts
    ? Promise.race([
        Promise.all([
          document.fonts.load('600 40px "Inter Tight"'),
          document.fonts.load('italic 40px "Instrument Serif"'),
          document.fonts.load('500 20px "JetBrains Mono"'),
        ]),
        new Promise((resolve) => setTimeout(resolve, 2500)),
      ]).catch(() => null)
    : Promise.resolve()

function paint(width, height, draw, scale, anisotropy) {
  const { canvas, ctx } = makeCanvas(Math.round(width * scale), Math.round(height * scale))
  ctx.scale(scale, scale)
  draw(ctx)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.flipY = false // glTF UVs have their origin at the top-left
  texture.anisotropy = anisotropy
  return { canvas, ctx, texture, scale }
}

const VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const FRAGMENT = /* glsl */ `
  uniform sampler2D uPage;
  uniform sampler2D uPage2;
  uniform sampler2D uHeader;
  uniform sampler2D uFooter;
  uniform float uHeaderH;
  uniform float uFooterH;
  uniform float uRepeat;
  uniform float uScroll;
  uniform float uScroll2;
  uniform float uMix;
  uniform float uBrightness;
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv; // v = 0 is the top edge of the screen
    vec4 col;
    if (uv.y < uHeaderH) {
      col = texture2D(uHeader, vec2(uv.x, uv.y / uHeaderH));
    } else {
      float y = (uv.y - uHeaderH) / (1.0 - uHeaderH);
      vec4 a = texture2D(uPage, vec2(uv.x, uScroll + y * uRepeat));
      vec4 b = texture2D(uPage2, vec2(uv.x, uScroll2 + y * uRepeat));
      col = mix(a, b, uMix);
      if (uFooterH > 0.0 && uv.y > 1.0 - uFooterH) {
        vec4 f = texture2D(uFooter, vec2(uv.x, (uv.y - (1.0 - uFooterH)) / uFooterH));
        col = mix(col, f, f.a);
      }
    }
    gl_FragColor = vec4(col.rgb * uBrightness, 1.0);
    #include <colorspace_fragment>
  }
`

function createScrollMaterial({ page, header, footer, headerH, footerH = 0, repeat }) {
  return new THREE.ShaderMaterial({
    vertexShader: VERTEX,
    fragmentShader: FRAGMENT,
    toneMapped: false,
    uniforms: {
      uPage: { value: page },
      uPage2: { value: page },
      uHeader: { value: header },
      uFooter: { value: footer ?? header },
      uHeaderH: { value: headerH },
      uFooterH: { value: footerH },
      uRepeat: { value: repeat },
      uScroll: { value: 0 },
      uScroll2: { value: 0 },
      uMix: { value: 0 },
      uBrightness: { value: 0.96 },
    },
  })
}

const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)

export class ScreenSet {
  constructor(renderer, { reducedMotion = false, onSiteChange } = {}) {
    const small = window.innerWidth < 768
    const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy())
    const s = small ? 0.55 : 1
    this.reducedMotion = reducedMotion
    this.onSiteChange = onSiteChange
    this.textures = []
    const track = (p) => {
      this.textures.push(p.texture)
      return p
    }

    // Laptop: one tall page + one browser bar per website concept
    this.sites = SITES.map((site) => ({
      ...site,
      page: track(paint(PAGE_W, PAGE_H, site.draw, s, aniso)).texture,
      chrome: track(paint(PAGE_W, CHROME_H, (ctx) => drawChrome(ctx, site.url), s, aniso)).texture,
    }))
    this.siteIndex = 0
    this.siteClock = 0
    this.fading = false
    this.laptop = createScrollMaterial({
      page: this.sites[0].page,
      header: this.sites[0].chrome,
      headerH: CHROME_H / VIEW_H,
      repeat: (VIEW_H - CHROME_H) / PAGE_H,
    })
    this.laptopMaxScroll = 1 - (VIEW_H - CHROME_H) / PAGE_H

    // Phone: fixed header + scrolling menu + sticky cart bar
    const listView = PHONE.VIEW_H - PHONE.HEADER_H
    this.phone = createScrollMaterial({
      page: track(paint(PHONE.W, PHONE.LIST_H, drawPhoneList, small ? 0.8 : 1.4, aniso)).texture,
      header: track(paint(PHONE.W, PHONE.HEADER_H, drawPhoneHeader, small ? 0.8 : 1.4, aniso)).texture,
      footer: track(paint(PHONE.W, PHONE.FOOTER_H, drawPhoneFooter, small ? 0.8 : 1.4, aniso)).texture,
      headerH: PHONE.HEADER_H / PHONE.VIEW_H,
      footerH: PHONE.FOOTER_H / PHONE.VIEW_H,
      repeat: listView / PHONE.LIST_H,
    })
    this.phoneMaxScroll = 1 - listView / PHONE.LIST_H

    // Tablet dashboard (repainted every few seconds), chat, toast, QR stand
    this.dashboard = track(paint(TABLET.W, TABLET.H, (ctx) => drawDashboard(ctx, 0), small ? 0.6 : 1, aniso))
    this.toast = track(paint(TOAST.W, TOAST.H, (ctx) => drawToast(ctx, 0), small ? 0.6 : 1, aniso))
    const chat = track(paint(CHAT.W, CHAT.H, drawChat, small ? 0.7 : 1, aniso))
    const tent = track(paint(TENT.W, TENT.H, drawTent, small ? 0.6 : 1, aniso))
    this.tick = 0
    this.tickClock = 0
    this.toastIndex = 0
    this.toastClock = 0

    const basic = (map, extra = {}) => new THREE.MeshBasicMaterial({ map, toneMapped: false, ...extra })
    this.materials = {
      NX_Screen_Laptop: this.laptop,
      NX_Screen_Phone: this.phone,
      NX_Screen_Tablet: basic(this.dashboard.texture),
      NX_Screen_Chat: basic(chat.texture),
      NX_Screen_Toast: basic(this.toast.texture, { transparent: true }),
      NX_Screen_Tent: new THREE.MeshStandardMaterial({ map: tent.texture, roughness: 0.65 }),
    }
  }

  get site() {
    return this.sites[this.siteIndex]
  }

  /** Cross-fade to the next website concept. */
  next() {
    if (this.fading) return
    const nextSite = this.sites[(this.siteIndex + 1) % this.sites.length]
    const u = this.laptop.uniforms
    u.uPage2.value = nextSite.page
    u.uScroll2.value = 0
    this.fading = true
    this.fadeClock = 0
    if (this.reducedMotion) this.finishFade()
  }

  finishFade() {
    const u = this.laptop.uniforms
    this.siteIndex = (this.siteIndex + 1) % this.sites.length
    u.uPage.value = this.site.page
    u.uHeader.value = this.site.chrome
    u.uScroll.value = 0
    u.uMix.value = 0
    this.fading = false
    this.siteClock = 0
    this.onSiteChange?.(this.site)
  }

  update(elapsed, delta) {
    const u = this.laptop.uniforms

    if (this.fading) {
      this.fadeClock += delta
      const k = Math.min(1, this.fadeClock / FADE_TIME)
      u.uMix.value = ease(k)
      if (k >= 0.5) u.uHeader.value = this.sites[(this.siteIndex + 1) % this.sites.length].chrome
      if (k >= 1) this.finishFade()
    }

    if (this.reducedMotion) return

    // Laptop: gentle scroll down the page, then move on to the next site
    this.siteClock += delta
    const progress = Math.min(1, this.siteClock / (SITE_TIME - FADE_TIME))
    u.uScroll.value = ease(progress) * this.laptopMaxScroll * 0.9
    if (this.siteClock >= SITE_TIME - FADE_TIME && !this.fading) this.next()

    // Phone: slow ping-pong scroll through the menu
    this.phone.uniforms.uScroll.value = this.phoneMaxScroll * (0.5 - 0.5 * Math.cos(elapsed * 0.22))
    this.phone.uniforms.uScroll2.value = this.phone.uniforms.uScroll.value

    // Dashboard "live" refresh
    this.tickClock += delta
    if (this.tickClock > 2.4) {
      this.tickClock = 0
      this.tick += 1
      const { ctx, texture, scale } = this.dashboard
      ctx.setTransform(scale, 0, 0, scale, 0, 0)
      drawDashboard(ctx, this.tick)
      texture.needsUpdate = true
    }

    // Rotating notification
    this.toastClock += delta
    if (this.toastClock > 3.6) {
      this.toastClock = 0
      this.toastIndex += 1
      const { ctx, texture, scale } = this.toast
      ctx.setTransform(scale, 0, 0, scale, 0, 0)
      drawToast(ctx, this.toastIndex)
      texture.needsUpdate = true
    }
  }

  dispose() {
    this.textures.forEach((t) => t.dispose())
    Object.values(this.materials).forEach((m) => m.dispose())
  }
}
