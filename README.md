# NEXORA — Digital Studio website

> Digital Experiences, Built to Move You Forward.

The marketing site for NEXORA. It covers websites, restaurant tech, WhatsApp solutions, business automation,
event experiences and custom web apps. Built with React, Vite, Three.js / React Three Fiber, GSAP and Framer Motion.

## Run, build, deploy

```bash
npm install
npm run dev       # local dev server → http://localhost:5173
npm run build     # production build → dist/
npm run preview   # serve the production build locally
npm run lint
```

**Deploy:** the output in `dist/` is a static site, so any static host works.

- **Vercel / Netlify:** import the repo. Build command `npm run build`, output directory `dist`.
- **Cloudflare Pages:** same settings, framework preset "Vite".
- **Any server / S3:** upload the contents of `dist/`.

Before launch, replace the placeholder domain `https://www.nexora.studio` in `index.html`, `public/robots.txt`,
`public/sitemap.xml` and `src/config/brand.js`.

## Project structure

```
src/
  config/brand.js        ← brand name, tagline, contact, socials, navigation, form options
  data/                  ← services, projects, menu demo data, process, pricing, testimonials…
  sections/              ← page sections (Hero, Services, RestaurantShowcase, Demos, Portfolio…)
  components/            ← Logo, Navbar, Button, Cursor, Reveal, previews, interactive demos
  3d/                    ← hero 3D: config, GLB model, canvas, CSS fallback
  hooks/  utils/  styles/  pages/  assets/
public/
  models/nexora-hero.glb ← hero 3D asset (exported from Blender)
  logo/                  ← standalone SVG logo files
  images/                ← og-image.png, project screenshots
  textures/
blender/                 ← .blend source, build/export script, asset spec (see blender/README.md)
```

## Common edits

### Change brand information

Edit **`src/config/brand.js`**: `name`, `tagline`, `description`, `positioning`, `navigation`, CTAs,
`projectTypes` and `budgetRanges`. Everything on the site reads from this file. SEO tags are static HTML,
so also update the title, description and Open Graph tags in **`index.html`**.

### Change contact details

In `src/config/brand.js` → `contact`:

- `email`: the studio email
- `whatsappNumber`: digits only, with country code (e.g. `919876543210`)
- `whatsappDisplay`: how the number is shown
- `socialLinks`: entries with an empty `url` are hidden

**Enquiry form backend:** set `form.endpoint` to a Formspree URL (`https://formspree.io/f/xxxx`) or your
own API route. Without an endpoint, the form validates and then opens a pre-filled email. See
`src/utils/enquiry.js` for the payload and for notes on Resend or a custom API.

### Replace the logo

All logo usages go through **`src/components/Logo.jsx`** (`<Logo />` and `<LogoMark />`). Replace the SVG
inside `LogoMark`, or render an `<img src="/logo/your-logo.svg" />`. Also update:

- `public/favicon.svg`
- `public/logo/*.svg` (standalone files)
- `public/images/og-image.png` (social preview)

### Replace the Blender GLB

1. Export your scene as GLB to **`public/models/nexora-hero.glb`**, or change `MODEL_URL` in `src/3d/heroConfig.js`.
2. Name top-level groups `Grp_<Name>` so they float independently.
3. Name materials `NX_Surface`, `NX_Accent`, etc. to get the brand palette, or use your own materials.
   Name screen materials `NX_Screen_<Name>` to show live UI on them. The website and app screens are
   drawn in `src/3d/screens/` (`websites.js`, `apps.js`), which is where you edit or add concepts.
4. Adjust `MOBILE_HIDDEN_GROUPS`, `FLOAT` and `PALETTE` in `heroConfig.js`.

To regenerate the current asset, run `blender/scripts/build_nexora_hero.py`. The command, the naming rules
and the performance budget are in `blender/README.md`. If the GLB is missing or fails to load, the site shows
the CSS fallback in `src/3d/HeroFallback.jsx`.

### Add projects

Add an object to **`src/data/projects.js`**:

```js
{
  id: 'my-project',
  title: 'Client Name — Website',
  category: 'Websites',         // also creates a filter tab
  status: 'Client',             // 'Client' | 'Concept' | 'Demo' — be honest
  client: 'Client Name',
  link: 'https://…',            // optional, for live client work
  description: '…',
  technologies: ['React', 'Vite'],
  image: '/images/projects/my-project.webp', // optional real screenshot
  imageAlt: 'Homepage of …',
}
```

Without an `image`, set `preview` to one of `menu | cafe | business | event | game | dashboard` to use an
illustrated preview.

### Edit services

Edit **`src/data/services.js`**: title, summary, capabilities, icon, CTA label, and the `projectType` that the
CTA pre-selects in the enquiry form. The card illustrations live in `src/components/ServiceVisual.jsx`.

### Pricing and testimonials

- Pricing: `pricing` in `src/data/content.js`. **Confirm the "starting from" values before launch.** Set one
  to `null` to show "Custom quote" instead.
- Testimonials: add real, approved quotes to `testimonials` in `src/data/content.js`. While the list is empty,
  the section shows a "coming soon" state. Never add invented quotes.

## Performance and accessibility notes

- The 3D hero lives in its own lazy chunk. It loads after first paint, only when WebGL is available and
  data-saver is off. It also pauses rendering when scrolled out of view.
- On small screens, the hero uses fewer 3D objects and a lower pixel ratio.
- `prefers-reduced-motion` turns off intro animations, parallax and idle motion, and switches the 3D scene
  to static rendering.
- The site includes a skip link, visible focus styles, semantic landmarks, keyboard-operable tabs and
  accessible form errors. The custom cursor is off on touch devices.
