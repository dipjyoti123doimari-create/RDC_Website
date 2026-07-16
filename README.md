# RDC Concrete Website Redesign

Project to rebuild the RDC Concrete corporate website into a premium, immersive, interactive experience, benchmarked (not copied) against best-in-class corporate storytelling sites.

This repository started empty — there was no prior codebase to migrate. See [AUDIT_REPORT.md](./AUDIT_REPORT.md) for the full pre-implementation audit: live-site content inventory, proposed architecture, phased implementation plan, and open questions requiring business input.

## Tech stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v3** for styling (see note below)
- Self-hosted variable fonts via `next/font` (Inter, JetBrains Mono)

> **Why Tailwind v3, not v4:** Tailwind v4 requires a native Rust (`oxide`) binary that this build machine's Windows Application Control (WDAC) policy blocks from loading. v3 is pure JavaScript/PostCSS and has no native dependency. Do not "upgrade" to v4 in this environment — the build will break. See commit history and `tailwind.config.ts` for details.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Project structure

```
src/
  app/                 # App Router pages, layout, global styles
    layout.tsx         # Root layout: fonts, metadata, header/footer shell
    page.tsx           # Homepage (Phase 1 branded placeholder)
    globals.css        # Design tokens (CSS custom properties) + Tailwind
  components/
    layout/            # SiteHeader, SiteFooter
  lib/
    navigation.ts      # Single source of truth for nav + company contact info
```

## Status

**Phase 1 — Foundation (complete):** design tokens (light/dark), typography, navigation shell (accessible header with dropdowns + mobile menu, footer), responsive/reduced-motion baseline.

**Phase 2/3 — Inner pages & content (complete):** all core routes built from the current rdc.in information architecture, driven by a typed content layer (`src/content/`):

- Home, About (vision/values/leadership), Ready Mixed Concrete (18 solutions)
- Capabilities: Operations, Quality, People, Service, Digitization
- Products & Services: Transport & Pumping, Technical Services, FAQs (with FAQ structured data)
- Contact & Plant Locations (interactive zone filter), Careers, Suppliers (form), CSR Policy, CSR Activities, Company News
- Investor Relations hub + 6 subpages, legal/resources pages, HTML sitemap
- `sitemap.xml` + `robots.txt` (generated), custom 404, and a Framer-Motion route-transition + scroll-reveal system (reduced-motion aware)

**32 routes**, all statically prerendered.

> Pages whose authoritative text is business-owned (investor-relations documents, legal policies, full CSR write-ups) use a clearly-marked "content pending" placeholder so nothing 404s while the real content is supplied.

**Phase 4 — Immersive homepage (in progress):** the cinematic visual system, built with a lightweight 2.5D approach (no WebGL/Three.js) per the audit's performance strategy:

- **Cinematic hero** — layered depth with pointer parallax (mouse only) and an animated concrete-particle Canvas backdrop
- **Product-world selector** — keyboard-accessible tablist that transitions scene tint + featured copy per solution
- **Scroll-driven production process** — GSAP ScrollTrigger narrative from raw materials to precision pour
- **Global smooth scroll** — Lenis, synced to GSAP, disabled on touch/reduced-motion

Every animated section is **reduced-motion aware** (static fallback), keeps its content as real server-rendered DOM (SEO-readable), and applies performance guards (DPR cap, viewport-paused canvas, touch/coarse-pointer opt-outs). Added deps: `framer-motion`, `gsap`, `lenis` — all pure-JS (WDAC-safe).
