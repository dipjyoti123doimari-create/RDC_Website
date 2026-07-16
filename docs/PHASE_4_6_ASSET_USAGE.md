# Phase 4.6 — Asset Usage

Real RDC assets processed for the art-direction review. Sources are the live RDC
site (`https://www.rdc.in/img/…`); processing done locally with `sharp`. Outputs
in `public/assets/rdc/`.

## Palette note — RDC red

The brief specifies **RDC red** as the primary brand colour. RDC's older on-site
assets available to this project use the **green-drum mixer logo** and contain
**no red to sample** (verified: no strong-red pixels in `logo.png` or
`wepromise.png`). The 2023 rebrand introduced red, but that asset is not present
in the files reachable from the current site.

**Action taken:** used a considered industrial RDC red `#c8362a` (with
`#e24a34` bright / `#8f2318` deep) as primary. **This must be confirmed against
RDC's official 2023 rebrand brand guide** before final implementation.
`ASSET REQUIRED: official RDC rebrand logo (red) + brand colour hex values.`

## Assets used

| Asset | Source | Original res | Process performed | New path | Intended scene |
|---|---|---|---|---|---|
| Transit mixer (line-art, green drum) | rdc.in/img/transit.png | 300×158, RGBA (transparent) | trimmed, upscaled ×~4.6 (lanczos) to 1400px, mild brightness/saturation lift, exported WebP with full alpha | `assets/rdc/mixer-hero.webp` (1400×737, 220KB) | **Concept A** hero object; Concept B formation target; continuity object |
| Batching plant photo | rdc.in/img/batching.jpg | 800×449, JPEG | cropped to silo/structure (left 62%), darkened + desaturated + warm tint for cinematic grade, WebP | `assets/rdc/plant-graded.webp` (1000×905, 69KB) | **Concept C** background structure layer |
| RDC logo | rdc.in/img/logo.png | 152×90, RGBA | → WebP | `assets/rdc/logo.webp` (8KB) | Header identity across concepts |
| "We Promise We Deliver" lockup | rdc.in/img/wepromise.png | 1366×164, RGBA | retained | `assets/rdc/wepromise.png` | Optional tagline reveal |

## Honest asset facts

- **The only real RDC vehicle asset is line-art**, not a photograph. It is
  recognisably the RDC mixer (green drum + "RDC"), so it is used as the hero
  object in Concept A. Its **green drum is authentic RDC brand identity** (part
  of the logo) — this is *not* the rejected neon-green theme; the surrounding
  palette is red/charcoal/concrete per the brief.
- The batching-plant image is a real RDC plant but a documentary photo; it is
  **graded and used as a background layer** (never as a bare snapshot), with
  foreground materials and vignette composited over it in Concept C.

## ASSET REQUIRED (missing — shown as labelled placeholders, never faked)

| Missing | Needed for | Why it can't be substituted |
|---|---|---|
| Official RDC rebrand logo (red) + brand hex | Correct primary red | Not present in reachable assets; red is currently a considered value |
| High-resolution / photographic RDC mixer (or GLB) | Sharper, photoreal hero | Only a 300px line-art cutout exists |
| Clean batching-plant render or high-res photo | Concept C focal structure | Only one documentary photo exists |
| Aggregate / cement / sand macro photography | Concept B material realism | None available; represented procedurally + labelled |
| Concrete application photography (high-rise, bridge, road) | SuperCrete real-context | None available; represented with structural composition + labelled |

No unrelated stock imagery is used anywhere. Where a real RDC visual is
unavailable, the review shows a clearly-labelled `ASSET REQUIRED` placeholder.
