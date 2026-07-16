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

**Phase 1 — Foundation (complete):** design tokens (light/dark), typography, navigation shell (accessible header with dropdowns + mobile menu, footer), responsive/reduced-motion baseline, and a branded placeholder homepage. Cinematic hero, product-world scenes, and page transitions arrive in later phases per the audit plan.
