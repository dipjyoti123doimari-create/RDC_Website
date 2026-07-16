# Phase 4.7 — Final Static Hero

## 1. Hero concept summary

A premium, full-viewport **static** homepage hero in the locked **Mixer World**
direction. The real RDC transit mixer is the dominant focal object, supported by
a softened batching-plant (silo) midground, atmospheric charcoal depth, a haze
band, a ground contact shadow, and a restrained cement/aggregate dust foreground.
Copy is minimal and confident. The composition is built to read as a strong
still — before any animation — so animation later enhances an already-premium
frame rather than rescuing a weak one.

Route: **`/hero-review`** (live homepage untouched).

## 2. Assets used

| Source file | Output file | Cleanup / processing | Intended usage |
|---|---|---|---|
| `assets/rdc/transit.png` (300×158, transparent) | `assets/hero/mixer-desktop.webp` (1600×843) | trimmed, upscaled ×~5.3 (lanczos), mild brightness/saturation, WebP q94 alpha | Desktop hero focal object |
| `assets/rdc/transit.png` | `assets/hero/mixer-mobile.webp` (760×400) | trimmed, resized, WebP q92 alpha | Mobile hero focal object |
| `assets/rdc/batching.jpg` (800×449) | `assets/hero/plant-bg.webp` (900×909) | cropped left 50% (removes welcome-board text + cars on right), darkened + desaturated + cool tint, slight blur | Wide plant background option |
| `assets/rdc/batching.jpg` | `assets/hero/silos.webp` (560×721) | tight crop on the green-topped silo cluster, graded | Plant **midground** (desktop + mobile base band) |
| `assets/rdc/logo.webp` | (reused) | — | Header identity + continuity preview |

Dust/aggregate foreground is **procedural CSS** (a few dozen restrained motes),
not a texture file — keeps it subtle and weightless.

## 3. Processing done to the assets

- Mixer: background already transparent (clean cutout); trimmed whitespace,
  upscaled for crisp full-scale display, exported as alpha WebP.
- Plant: cropped to remove on-site signage/UI remnants (welcome board text,
  parked cars, tents on the right), colour-graded dark + cool so it recedes as a
  background/midground rather than reading as a casual snapshot. A gradient mask
  in-composition fades the remaining lower signage out of view.

## 4. Desktop layout rationale

- Five explicit depth layers (sky → silos → haze → mixer+shadow → dust).
- Mixer occupies ~65% of visual weight on the right; copy ~35% on the left — a
  deliberate asymmetric balance, not center-center.
- Contact shadow + drop shadow separate the mixer from the background (depth).
- A bottom stats strip (140+ plants, #2, 18+ solutions, 30 yrs) adds
  credibility without paragraph clutter; a scroll cue anchors the fold.

## 5. Mobile layout rationale

- A **separate** composition (not a shrink): vertical rhythm — headline top,
  mixer as a large centred centrepiece over a soft silo base band, compact CTAs,
  a 2-up stat row. Keeps the mixer dominant and the type legible on narrow
  screens.

## 6. Colour palette used

Industrial **RDC green** (`#1f7a44` deep, `#33a862` accent), **white/off-white**
(`#f6f7f2`), **charcoal/black** (`#10140f` / `#0a0d0b`), **concrete grey**
(`#8f9184`). Green is restrained and premium — it lives in the silo tops and
mixer drum (the real brand green) and the accents/CTAs, never as a neon field.

## 7. Copy used

- Eyebrow: "RDC Concrete · Since 1993"
- Headline: **"CONCRETE, ENGINEERED TO MOVE INDIA."**
- Sub: "India's largest independent ready-mixed concrete manufacturer.
  Engineered quality, delivered from 140+ plants nationwide."
- CTAs: **Explore Products** (primary) · **See Plant Network** (secondary)

## 8. Remaining gaps

- The mixer is **line-art**, not photographic — reads clean but is a stylised
  illustration. A high-res/photographic mixer (or a GLB) would lift realism.
- The plant photo, even cropped/graded, is a documentary source; a clean plant
  render without site signage would be stronger.
- Real cement/aggregate macro textures could replace the procedural dust later.

## 9. What will be animated later (next phase, after approval)

- Intro: material particles forming the mixer, resolving into this exact frame.
- Idle motion: slow drum/dust drift, parallax depth on scroll.
- Hero → product-world and hero → inner-page shared-element transitions
  (previewed statically here).

## 10. Risks / limitations

- **No screenshots captured on this machine:** the headless browser is blocked
  by the environment's WDAC security policy (same one that blocked Tailwind's
  native binary). Build/lint/serve are verified and source assets visually
  confirmed, but the composed page must be reviewed in a browser.
- Line-art mixer sets a ceiling on photorealism until a better asset is provided.
- `ASSET REQUIRED` items above are shown honestly rather than faked with stock.
