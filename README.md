# KSMileStudio — International Health Tourism & Medical Concierge

An award-caliber, motion-rich, mobile-first **single-page showcase + weekly blog** for
**KSMileStudio**, an international health-tourism facilitator and private medical concierge.

Built with **Astro 5 + TypeScript + Tailwind CSS v4**, animated with **Three.js (WebGL)**,
**GSAP (ScrollTrigger)** and **Lenis**, localized in **Turkish (`tr`) + English (`en`)**
with a light/dark theme system — ready to deploy on **Vercel**.

---

## ✦ Highlights

- **Single-page showcase** — 3D hero, filterable treatments bento, scroll-driven
  concierge journey, partner standards with animated counters, blog preview, contact + footer.
- **Weekly blog** — `/blog` index + `/blog/[slug]` detail pages, powered by Astro Content
  Collections (Markdown), with categories, reading time, table of contents and localization.
- **i18n ready for 4+ languages** — path-based routing (`/tr`, `/en`), typed UI dictionaries,
  localized content collections. Adding a language = adding dictionaries + content, no refactors.
- **High-craft motion** — Three.js iridescent torus-knot scene, Lenis inertial scrolling,
  GSAP masked line reveals, scrubbed journey progress, character-scramble, 3D tilt cards,
  magnetic CTAs, cursor glow + contextual reticle, interactive hero carousel.
- **Light & dark themes** — no-FOUC init, `prefers-color-scheme` default, `localStorage` persistence.
- **Patient inquiry form** — real-time validation, focus states, success state + personalized
  WhatsApp hand-off, plus a floating glassmorphic WhatsApp concierge button.
- **`prefers-reduced-motion` honored** — heavy animation, tilt, magnetic and WebGL parallax all degrade gracefully.

---

## 🚀 Getting started

```bash
# 1. install dependencies (Node 18.17+, 20+, or 22+ recommended)
npm install

# 2. run the dev server
npm run dev          # → http://localhost:4321

# 3. production build + preview
npm run build
npm run preview
```

### Deploy to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. In Vercel, **Import Project** and select the repo.
3. Framework preset: **Astro** (auto-detected). Build command `npm run build`,
   output directory `dist` (auto-detected). No environment variables required.

> **Before launching**, replace the placeholder contact details in
> [`src/data/site.ts`](src/data/site.ts) (`whatsappNumber`, `email`, `phoneDisplay`,
> `phoneHref`, `socials`).

---

## 📦 Installed packages

| Package | Purpose |
| --- | --- |
| `astro` | Framework, content collections, static build |
| `tailwindcss` + `@tailwindcss/vite` | Styling (v4, CSS-first config) |
| `typescript` | Type safety across the app |
| `three` + `@types/three` | WebGL hero centerpiece |
| `gsap` | ScrollTrigger, reveals, scramble, counters, marquee |
| `lenis` | Inertial smooth scrolling |

---

## 🗂 Project structure

```
src/
├── layouts/
│   └── BaseLayout.astro        # <head>, theme no-FOUC script, header, footer, cursor, boot
├── components/
│   ├── three/                  # HeroCanvas.astro — the WebGL canvas the scene mounts into
│   ├── ui/                     # Header, Icon, ThemeToggle, LanguageSwitcher, WhatsAppButton…
│   └── sections/               # Hero, TickerBand, Treatments, Journey, WhyUs, BlogPreview, Contact, Footer
├── content/
│   └── blog/                   # Markdown posts (en-*.md / tr-*.md)
├── content.config.ts           # Blog collection schema
├── data/                       # site, verticals, journey, standards, showcase
├── i18n/                       # config, types, UI dictionaries (en/tr), helpers
├── scripts/                    # main, motion, interactions, carousel, three-scene
├── styles/                     # global.css (Tailwind theme + luxury design tokens)
└── pages/
    ├── index.astro             # redirects / → /tr
    └── [lang]/
        ├── index.astro         # single-page showcase
        └── blog/
            ├── index.astro     # blog index + category filter
            └── [slug].astro    # blog detail + TOC + related
```

---

## 🎨 How each system works

### Theme (light / dark)
- `BaseLayout.astro` injects an **inline** script in `<head>` that reads `localStorage('ks-theme')`
  (falling back to `prefers-color-scheme`) and toggles `.dark` on `<html>` **before first paint**.
- `src/scripts/main.ts` binds `[data-theme-toggle]` buttons to flip the class + persist the choice.
- Design tokens live in `src/styles/global.css` under `@theme` (colors, fonts) and `:root`/`.dark`
  (surfaces, hairlines, glass, glow).

### i18n
- Locales: `src/i18n/config.ts`. Routes are path-based: `/tr`, `/en` (default `/` → `/tr`).
- UI strings: `src/i18n/dictionaries/{en,tr}.ts`, typed against `src/i18n/ui.ts`.
- Content strings: data files use `LocalizedText = { en: "…", tr: "…" }`, resolved with `local(locale, text)`.
- The language switcher calls `pathForLocale(targetLocale, currentPath)` to swap locale while
  preserving the current route.

### Three.js hero scene (`src/scripts/three-scene.ts`)
- Abstract torus-knot ribbon rendered with a `MeshPhysicalMaterial` (iridescence + clearcoat +
  brushed-gold), plus a wireframe halo and additive particle field.
- Bound to pointer/scroll parallax, theme-aware lighting, pauses offscreen via
  `IntersectionObserver`, caps pixel ratio at 2, and renders a single static frame under
  `prefers-reduced-motion`. Loaded via **dynamic import** so blog pages never download WebGL.

### GSAP + Lenis motion engine (`src/scripts/motion.ts`)
- Lenis drives smooth scroll and feeds `ScrollTrigger.update()` through GSAP's ticker.
- Masked line reveals, `[data-reveal]` fades, character scramble, animated counters,
  infinite marquee and the scrubbed journey progress line all register `ScrollTrigger` instances.
- `src/scripts/interactions.ts` handles 3D tilt (+ specular sheen), magnetic pull, and the
  cursor glow / contextual reticle.

---

## ✍️ Adding a new blog post

1. Create a Markdown file in `src/content/blog/`, prefixed by locale, e.g. `en-my-new-post.md`.
2. Add frontmatter (keep the same `path` for the `en` and `tr` versions to pair them):

```yaml
---
title: "My Post Title"
excerpt: "One-sentence summary shown on cards."
path: "my-new-post"
locale: "en"                 # or "tr"
category: "dental"           # dental | eye | travel
tags: ["implants", "guide"]
author: "KSMileStudio"
publishedAt: 2025-07-01
featured: false
---
```

3. Write the article body in Markdown — `##` and `###` headings automatically populate the
   table of contents, and reading time is computed from word count.

---

## 🦷 Adding a new medical vertical (e.g. Plastic Surgery)

The treatment showcase is fully data-driven — **no component changes are needed**.

1. Open `src/data/verticals.ts`.
2. Add a new `Vertical` object to `verticals` (or promote one from `futureVerticals`):

```ts
{
  id: 'plastic-surgery',
  icon: 'sculpt',
  accent: 'champagne',
  name: { en: 'Plastic & Reconstructive Surgery', tr: 'Plastik & Rekonstrüktif Cerrahi' },
  tagline: { en: 'Aesthetic & reconstructive', tr: 'Estetik & rekonstrüktif' },
  description: { en: '…', tr: '…' },
  treatments: [
    { slug: 'rhinoplasty', icon: 'sculpt', name: { en: 'Rhinoplasty', tr: 'Rinoplasti' },
      summary: { en: '…', tr: '…' }, details: [{ en: '…', tr: '…' }], meta: { en: '…', tr: '…' } },
  ],
}
```

3. Done — the filter pills, bento grid, tilt cards and detail modal all pick it up automatically.
   Add any new icon key to `src/components/ui/Icon.astro` if you use a new `icon` name.

---

## 🌍 Adding a new language (future → 4+)

1. `src/i18n/config.ts` — add the code to `locales` (and `rtlLocales` for e.g. `ar`).
2. `src/i18n/dictionaries/<code>.ts` — add a UI dictionary implementing the `UI` interface.
3. `src/content.config.ts` — extend the `locale` enum.
4. Add localized Markdown posts and `LocalizedText` entries in `src/data/*`.
   RTL is handled automatically via `isRtl()` → `dir="rtl"` on `<html>`.

---

## ♿ Performance & accessibility

- `prefers-reduced-motion` disables Lenis, reveals, tilt, magnetic, scramble and WebGL animation.
- Reveal/scrub animations are gated behind a `.js` class, so content is never hidden without JS.
- WebGL scene is code-split, pauses offscreen, and caps DPR at 2 for mobile battery.
- Keyboard-navigable carousel, focus-visible outlines, skip link, and ARIA labels throughout.

---

## ⚠️ Notes

- Contact form is **front-end only** in this phase (simulated submission + WhatsApp hand-off).
  Wire `data-inquiry-form` in `src/components/sections/Contact.astro` to your backend/CRM or
  a serverless function to persist leads.
- Placeholder legal pages (`#` links) and contact details are intentionally stubbed in
  `src/data/site.ts` and `src/components/sections/Footer.astro`.
