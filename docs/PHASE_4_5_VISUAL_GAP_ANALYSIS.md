# Phase 4.5 — Visual Gap Analysis

**Date:** 2026-07-16
**Subject:** Honest audit of the current live homepage (https://rdc-website-ten.vercel.app/) against the approved creative direction (Delassus-level art direction, original RDC universe).
**Stance:** This document does not defend the current build. The brief was cinematic and immersive; the current result is a competent corporate template. That is the gap, stated plainly.

---

## Verdict

The current homepage is **technically correct and creatively generic.** It reads as a well-built Tailwind corporate site — the kind a competent team ships in a week — not as a distinctive, memorable, cinematic experience. Nothing about it is *wrong*; everything about it is *expected*. For a benchmark like Delassus, "expected" is the failure mode.

The core problem: the current build treats motion as **decoration applied to a document**. Delassus (and the approved direction) treats the page as a **choreographed environment you move through**. Those are different products. We built the first and were asked for the second.

---

## Specific failures, itemised

### 1. Standard navigation bar
A sticky white/translucent bar with text links and dropdowns. Identical in silhouette to thousands of B2B sites. No art direction, no integration with the scene, no sense of being part of a designed world. It announces "template" in the first 100 pixels.

### 2. Static headline layout
The hero is a left-aligned `<h1>` + paragraph + two buttons on a soft radial-gradient background. This is the single most common hero layout on the web. The words animate in with a fade-lift, but the *composition* is a document header, not a scene. There is no focal object, no depth you can feel, no reason to stop and look.

### 3. Text-heavy sections
Below the hero: a stats row, a selector, a process list, a capabilities grid, a product tag cloud. Every section is "heading + supporting copy + repeated elements." The page communicates by *telling* (paragraphs) rather than *showing* (environments). Delassus shows first and tells second.

### 4. Ordinary cards
Capabilities and products render as bordered rounded rectangles with a hover border-color change and a tiny accent bar. This is the default SaaS card. The brief explicitly rejects "ordinary SaaS-style cards" — and this is exactly that.

### 5. Weak visual hierarchy
Everything sits at roughly the same visual weight: same border treatment, same surface color, same spacing rhythm, same type scale steps. Nothing dominates. There is no single hero moment your eye is pulled to. A cinematic page has a clear protagonist; this page has a uniform grid of equals.

### 6. Insufficient depth
The "2.5D" parallax moves layers by up to ~40px on a soft gradient and a thin particle canvas. On screen it barely registers — the layers are low-contrast and the displacement is small, so the depth illusion is subliminal at best. There is no real z-axis, no atmospheric perspective, no depth-of-field, no contact shadows. It looks flat because it essentially is.

### 7. Limited scene-based storytelling
The "product world" selector swaps a tinted gradient panel and some text. It is a tabbed content box with a color fade — not a *world*. There is no environment, no metaphor made visual, no sense of place. The process section is a vertical list with a scroll-linked line. Informative; not cinematic.

### 8. No cinematic opening sequence
There is no intro at all. The page just appears. The approved direction calls for a 5–8s material-formation sequence (dust → aggregate → water → RDC object → hero). Its complete absence is the most visible gap versus the benchmark.

### 9. No memorable hero object
There is nothing to remember. No transit mixer, no batching plant, no forming concrete structure, no signature object rendered with care. The hero is typography on a gradient. Ask someone what the RDC homepage "looks like" and there is no image to recall.

### 10. No persistent visual during route transitions
The route transition is a 0.35s opacity/translate on the whole page via `template.tsx`. Content fades out, new content fades in. Nothing is shared or carried between states. There is no continuity, no shared-element morph, no sense that the selected thing travels with you.

### 11. No premium product-world interaction
Selecting a product changes a background color and swaps a paragraph. There is no pointer-reactive depth, no idle motion, no layered environment, no visual metaphor for the product's actual property (strength, flow, water-resistance). It is a color picker with captions.

### 12. Generic white corporate styling
Light theme, near-white surfaces, thin grey borders, one red accent. Clean, safe, and completely undifferentiated. The approved palette is deep RDC green, mineral grey, black, warm concrete — an *atmosphere*. The current site has a *color scheme*, not an atmosphere.

### 13. Insufficient use of RDC visual assets
The build uses **zero** real RDC imagery. No logo mark (just an "R" in a rounded square), no mixer photography, no plant imagery, no product branding, no concrete texture. The entire visual identity is CSS primitives. A concrete company's website currently contains no concrete.

---

## Root-cause summary

| Symptom | Root cause |
|---|---|
| Feels like a template | Composition is document-flow (stacked sections), not scene-based |
| No memorability | No hero object; identity built from CSS shapes, not real material/assets |
| Flat despite "parallax" | Depth cues too weak (small displacement, low contrast, no shadows/DoF/z-axis) |
| Tells instead of shows | Every section is copy-led; visuals are secondary |
| Generic atmosphere | Light corporate palette instead of the approved deep-green mineral world |
| No opening impact | No intro sequence exists |
| No continuity | Transitions are page-level opacity, nothing shared/persistent |

---

## What "good" requires (the bar for Phase 4.5)

1. A **full-viewport, scene-based hero** with a real focal object, layered depth you can *feel* on pointer move, directional light, and contact shadow — in the deep-green mineral palette.
2. A **cinematic intro** that forms an RDC object from material particles and hands off *continuously* into that hero (no cut, no white flash).
3. **SuperCrete presented as an environment** — a visual metaphor for compressive strength (a form emerging/compressing from a concrete mass), with foreground/mid/background depth, idle motion, and pointer parallax — not a card.
4. A **shared transition** hero → SuperCrete that transforms part of the hero object rather than fading the page.
5. **Real RDC assets** (logo, mixer, plant, product marks) or clearly-labelled `ASSET REQUIRED` placeholders — never CSS standing in silently for missing identity.
6. An **art-direction system** (palette, concrete texture, lighting model, type, negative space) applied consistently, explicitly avoiding gradient blobs, SaaS cards, glassmorphism, and floating icons.

Phase 4.5 builds exactly this, in isolation, on `/experience-prototype`, without touching the live homepage until approved.
