# Phase 4.5 — Asset Inventory

Assets pulled from the live RDC site (`https://www.rdc.in/img/…`) and processed for the prototype. Stored in `public/assets/rdc/`.

**Brand green sampled from the real mixer drum:** `#00b51a` (vivid signal green). This is RDC's actual brand green and anchors the art direction. For a *premium* feel it is paired with a deeper forest green and mineral/concrete darks (see `art-direction`), rather than used flat.

## Usable assets

| Asset | Source | Resolution | Current quality | Intended usage | Processing done | Output | Desktop target | Mobile target |
|---|---|---|---|---|---|---|---|---|
| Transit mixer | rdc.in/img/transit.png | 300×158, RGBA (transparent) | Clean flat illustration, low-res | **Hero focal object** (layered, parallaxed) | Upscaled ×3 (lanczos) → WebP, alpha preserved | `transit-mixer.webp` (900×474, 120KB) | ≤900px wide | ≤480px wide (srcset) |
| RDC logo | rdc.in/img/logo.png | 152×90, RGBA | Low-res but usable brand mark | Loader + hero wordmark | → WebP | `logo.webp` (8KB) | as-is | as-is |
| Batching plant photo | rdc.in/img/batching.jpg | 800×449, JPEG | Documentary photo (cars/tents/overcast) — **not hero-grade** | Reference only — used to inform a **procedural stylised silo silhouette**, not shown directly | Kept as reference | (not shipped in hero) | — |
| Digitization image | rdc.in/img/digit.jpg | 800×449 | Generic | Reference | — | — | — |
| Quality/lab image | rdc.in/img/Quality1.jpg | — | Generic | Reference | — | — | — |
| "We Promise We Deliver" mark | rdc.in/img/wepromise.png | 1366×164, RGBA | Wide transparent tagline lockup | Possible hero/intro tagline reveal | downloaded | raw | — | — |
| Great Place to Work badge | rdc.in/img/greatplace.jpg | — | Certification badge | Trust strip (later) | downloaded | — | — | — |

## ASSET REQUIRED (missing — flagged, not hidden behind text)

These are needed to reach full benchmark quality. The prototype ships **clearly-labelled placeholders / procedural stand-ins** for each, never silent CSS substitutes:

| Missing asset | Why needed | Prototype stand-in |
|---|---|---|
| **High-res transit mixer** (2000px+, or a GLB 3D model) | The 300px source limits hero sharpness at full-viewport scale | Upscaled WebP + procedural depth/shadow compositing; labelled `ASSET REQUIRED: hero-grade mixer` in debug overlay |
| **Batching-plant silhouette (clean vector/PNG)** | For a stylised plant skyline in hero/back layers | Procedurally-drawn SVG silo silhouette informed by the real photo |
| **Concrete / aggregate textures** (seamless, high-res) | Surface realism on hero + SuperCrete environment | Procedural canvas grain + CSS blend; labelled where texture would go |
| **Product brand marks** (SuperCrete etc., vector) | Product-world scene identity | Typographic treatment as stand-in |
| **Real photography of concrete applications** (art-directed) | Application scenes in later phases | Not needed for this prototype scope |

## Notes

- No generic stock photography is used anywhere in the prototype (per brief).
- The batching-plant *photo* is deliberately **not** placed in the hero — it reads as a casual snapshot and would undercut the premium direction. Its silo shapes inform a procedural silhouette instead.
- All shipped raster assets are WebP with alpha where relevant; device-appropriate sizes handled at usage via `next/image` or responsive `<img>`.
