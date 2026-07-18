# Phase 5A — Immersive Homepage V2

A completely new, visitor-facing immersive homepage on `/immersive-homepage-v2`,
built on the **approved RDC asset pack** (low-poly 3D-rendered mixers, batching
plants, M25/M35/M50 strength cubes, material clusters — all transparent, RDC-
branded). Delassus-grade interaction grammar; wholly original RDC concrete world.

The live homepage (`/`) and all business routes are untouched.

## Assets

### Image assets used (from RDC_Website_Asset_Pack → processed to WebP)

| Source (website_ready_transparent) | Output (public/assets/rdc-immersive) |
|---|---|
| geometric_cement_mixer_truck_model | `mixers/mixer-primary.webp` (hero object, World 1) |
| polygonal_cement_mixer_truck_design | `mixers/mixer-alt.webp` (support) |
| rdc_concrete_batching_plant_illustration | `plants/plant-primary.webp` (hero, World 3) |
| industrial_plant_in_isometric_view | `plants/plant-iso.webp` (support) |
| geometric_industrial_concrete_plant_scene | `plants/plant-geo.webp` (support) |
| geometric_construction_material_floating_cluster | `materials/materials-cluster.webp` (hero, World 5) |
| chaotic_floating_construction_debris_cluster | `materials/materials-debris.webp` (support) |
| industrial_concrete_cubes_with_embossed_labels | `quality/cubes-primary.webp` (hero, World 2) |
| floating_concrete_cubes_with_labels | `quality/cubes-floating.webp` (hero, World 4) |

Posters (`posters/hero-poster.webp`, `posters/cubes-poster.webp`) derived from
the stills for the video slots. Original PNG masters are **unchanged** in the
asset pack (the raw pack is gitignored, not committed; only WebP derivatives are).

### Video assets

The `RDC_Animated_Video_Pack` (six .mp4 loops) is **not present on disk**.
`<VideoLayer>` is wired for each specified slot (World 1/3/4) and **degrades
gracefully to the poster image** when the file is absent — no broken `<video>`,
no missing-file error. Drop the six .mp4s into
`public/assets/rdc-immersive/videos/` and they light up automatically.

## Structure (files created)

- `src/immersive/worlds.ts` — 5 worlds (palette, headline, copy, assets, CTA)
- `src/immersive/store.ts` — Zustand state (phase, world, menu, session gating)
- `src/immersive/useCursor.ts` — global lerped cursor (rAF, reduced-motion/coarse/visibility aware)
- `src/immersive/ParallaxLayer.tsx` — depth layer (imperative transform, no per-frame React render)
- `src/immersive/VideoLayer.tsx` — graceful video slot (IO pause, poster fallback, reduced-motion)
- `src/immersive/scenes/Loader.tsx` — Scene 0 (aggregate → RDC mark, real progress, skip@1.5s, 5s cap)
- `src/immersive/scenes/Intro.tsx` — Scene 1 (materials converge → mixer forms → hero, session-gated)
- `src/immersive/scenes/WorldScene.tsx` — layered world stage + GSAP world transitions
- `src/immersive/ui/` — TopBar, BottomBar, WorldSelector, DiscoverCTA (magnetic), MenuOverlay (focus trap)
- `src/immersive/ImmersiveRoot.tsx` — orchestrator (phases, palette interpolation, keyboard/swipe, Discover transition, debug)
- `src/app/immersive-homepage-v2/{page.tsx, ImmersiveClient.tsx, immersive.css}`

## Five worlds

1. Ready-Mixed Concrete · 2. Special Solutions (M25/M35/M50 cubes) · 3. Plant
Network · 4. Quality & Testing · 5. Sustainable Concrete. Switching interpolates
the background palette, slides the hero object, re-reveals the split headline,
and swaps copy/CTA — one persistent scene, no reload, no white flash.

## Interaction

- **Loader** → **Intro** (once per session) → **World**.
- Parallax depth budget honoured (bg 7 / plant 13 / hero 18 / foreground 30 /
  text 5 px), lerped, rAF, paused when tab hidden.
- World switch: click selector, **← / →** keys, or **swipe/drag**.
- **Discover** animates the hero aside, then routes (history-safe) — one proof
  transition (Ready-Mixed → `/ready-mixed-concrete`).
- Hamburger → full-screen menu (all real routes, focus trap, Esc to close).
- Magnetic Discover CTA.

## Copy

No invented statistics (per brief). Headlines are the approved directions;
supporting copy is short and qualitative ("India's independent ready-mixed
concrete specialist…"). No plant counts / rankings / years used.

## Performance

- One playing video at a time; videos pause offscreen (IntersectionObserver) and
  when the tab is hidden.
- Three.js **not** used — pure 2.5D (images + CSS transforms + GSAP), per brief.
- WebP derivatives (100–230 KB each) instead of the ~2 MB PNG masters.
- Critical preload = World 1 hero/support/poster only; other worlds' images load
  as React renders them.
- No layout shift (fixed full-viewport stage).

## Accessibility / reduced-motion

- Keyboard: arrows change world, Enter = Discover, menu focus-trapped, Esc closes.
- Reduced-motion: intro skipped to hero, parallax disabled, palette set instantly,
  videos show posters — the experience stays visually complete.
- Visible focus, accessible labels, videos are decorative (aria-hidden) and never
  the sole carrier of information.

## Debug

`?debug=true` shows an FPS meter + world jump buttons. Never shown otherwise; no
"Phase 5"/review text anywhere in the visitor-facing UI.

## Known limitations

1. **No screenshots/recording captured on this machine** — the headless browser
   is blocked by the environment's WDAC security policy (same one that blocked
   Tailwind's native binary). Build/lint/serve are green and source assets were
   visually verified, but the composed animated result must be reviewed in a
   browser. This is the one hard gap.
2. Video pack absent — video layers currently render their posters (see above).
3. Discover builds **one** transition proof (Ready-Mixed), per brief — not the
   full inner-page rollout.
