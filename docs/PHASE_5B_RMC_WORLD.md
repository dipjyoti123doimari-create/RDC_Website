# Phase 5B — Immersive Ready-Mixed Concrete Product World

The **actual public route** `/ready-mixed-concrete` rebuilt as an immersive
product world that continues the homepage experience. Business content fully
preserved; presentation and interaction completely rebuilt. No visible review
text; this IS the visitor-facing page.

## Scenes

1. **Intro hero** — full-viewport, shared mixer + plant + material parallax,
   real intro copy, scroll cue. Plays a continuation timeline when arriving via
   the homepage Discover (mixer continues from the homepage exit).
2. **Why ready-mixed concrete** — scroll-controlled production story; the four
   verified benefits (Assured quality, Solution diversity, Superior service,
   Cost & pollution savings) reveal beside the relevant process stage.
3. **Solution explorer** — all 18 products in an interactive selector (drag,
   swipe, arrow keys, prev/next, rail). Selecting transitions scene colour, hero
   object, title and description. Deep-linkable via `?p=<slug>`.
4. **Product detail** — focused overlay retaining the selected visual + palette
   family, full verified description, Technical Services + Contact CTAs,
   `?p=<slug>&detail=1`, Esc/Back to close.
5. **Immersive footer** — same design system (green/concrete), compact company
   details, existing links, legal, social.

## Shared homepage → page transition

Homepage Discover (Ready-Mixed) arms a sessionStorage handoff, animates the
mixer to the lower-left foreground, then routes. The RMC hero reads the handoff
and continues the mixer into position — no white flash, no cold load, Back-safe.
Direct/deep-link visits get a clean cold entrance instead.

## Product scene mappings (visual families)

| Family | Products | Hero metaphor |
|---|---|---|
| Flow & workability | SelfCrete*, ProCrete, TempCrete | flowing concrete / mixer |
| Strength & speed | SuperCrete*, FasttrackCrete, ExpressCrete | rising M25/M35/M50 cubes |
| Reinforcement & durability | FibreCrete*, SteelfibreCrete, ToughCrete, Crackfreecrete, Corrodresistcrete, PassiveCrete | fibre / debris cluster + cubes |
| Lightweight & specialised | LiteCrete, ImpreCrete, BagCrete, WaterproofCrete* | plant iso / lightweight forms |
| Sustainable & water | GreenCrete*, NatureCrete | material cluster + plant |

`*` = the five flagships with bespoke hero/support/metaphor overrides
(SelfCrete, FibreCrete, GreenCrete, SuperCrete, WaterproofCrete). No single image
is reused for all 18 — each product shows its correct title, description, family
visual, palette and CTA.

## Exact assets used (all under public/assets/rdc-immersive/)

- `mixers/mixer-primary.webp` — hero (intro, SelfCrete, service stage)
- `plants/plant-primary.webp`, `plants/plant-geo.webp`, `plants/plant-iso.webp` — plant midgrounds / family heroes
- `materials/materials-cluster.webp`, `materials/materials-debris.webp` — material heroes/supports
- `quality/cubes-primary.webp`, `quality/cubes-floating.webp` — strength/quality heroes (SuperCrete, quality stage)
- `posters/hero-poster.webp` — video poster fallback
- `videos/rdc_hero_mixer_plant_loop.mp4` — hero video slot (falls back to poster; the .mp4 pack isn't in the repo yet)

No old line-art truck, stock, screenshots, collages, neon, or white blobs.

## Content preservation (parity verified)

All 18 product names/taglines/descriptions, the four benefits, the intro copy,
SEO metadata, and the Technical-Services/Contact CTAs are preserved. The route
still prerenders (`○`) SSR HTML containing every product + benefit (in a
screen-reader-accessible `.sr-only` block) plus JSON-LD `ItemList` — so content
is real HTML, crawlable, and not hidden inside canvas/WebGL.

## Accessibility / reduced-motion

Keyboard: arrows change solution, Enter/Discover opens detail, Esc closes
detail/menu, focus visible and trapped in overlays. Reduced-motion: parallax and
scroll-scrub disabled, palette set instantly, transitions become instant —
experience stays complete. Videos are decorative (aria-hidden).

## Performance

One video at a time (IntersectionObserver pause, tab-hidden pause); one hero
object shown at a time (no 18 simultaneous scenes); WebP derivatives (100–230
KB); no Three.js; no layout shift (SSR content + fixed stage); GSAP contexts
reverted on unmount.

## Files

**Created:** `src/rmc/` (families, transition, RmcWorld, RmcNav, RmcHero, WhyRmc,
SolutionExplorer, ProductDetail, ImmersiveFooter); `src/app/ready-mixed-concrete/`
(rmc.css, RmcClient); `docs/PHASE_5B_RMC_WORLD.md`.
**Modified:** `src/app/ready-mixed-concrete/page.tsx` (rebuilt, content preserved
+ JSON-LD + SSR block); `src/app/layout.tsx` (wrap chrome in `[data-site-chrome]`);
`src/app/globals.css` (hide chrome on immersive routes);
`src/immersive/ImmersiveRoot.tsx` (arm shared transition on Discover).

## Known limitations

1. **No screenshots/recording captured on this machine** — headless browser
   blocked by WDAC (same policy as earlier phases). Build/lint/serve/content-
   parity are green and assets were visually verified, but the composed animated
   experience must be reviewed in a browser. This is the one hard gap.
2. Video pack absent — the hero video slot shows its poster until the .mp4 is
   added to `public/assets/rdc-immersive/videos/`.
3. Non-flagship products share their family hero image (per brief: correct
   title/description/metaphor/palette each, distinct flagships).
