# RDC Concrete Website — Pre-Redesign Audit & Planning Report

**Date:** 2026-07-16
**Phase:** Audit and planning only — no code written, no assets modified, no packages installed.
**Scope note:** The local project directory `d:\Dipjyoti Doimari\AI\RDC_Company_Website` was found completely empty (no Git history, no source files, no package.json). This is a **greenfield build**, not a migration of an existing codebase. This report substitutes a live-site content/UX audit of https://www.rdc.in/ for the "existing codebase" audit originally requested, and proposes a new stack from scratch. This substitution was confirmed with the user before proceeding.

---

## 1. Executive Summary

RDC Concrete (India) Limited's current website (rdc.in, legacy alias rdcconcrete.com) is a traditional, server-rendered corporate site (PHP-style routes, e.g. `.php?id=`) with a conventional dropdown mega-menu, static content blocks, and no evident client-side animation framework, SPA routing, or WebGL/3D layer. It is content-rich — 16+ concrete product variants, 140 plants across India, detailed CSR/careers/investor-relations sections — but visually flat: mostly text blocks, static photos, and PDF downloads.

There is **no existing local codebase** to preserve or migrate. This is a from-scratch build. That removes migration risk but means every design token, component, route, and asset must be created new — nothing can be "lifted" from a prior repo. The main risk is scope: the brief calls for cinematic/3D-grade interaction (Delassus-level), which is a large undertaking for a from-zero project and needs to be phased carefully to avoid shipping an unfinished "animation demo."

Recommended path: Next.js + TypeScript + Tailwind, GSAP for orchestration, Framer Motion for UI-level transitions, and **no Three.js/R3F in the first release** — use layered 2.5D (parallax div/SVG/Canvas) for hero scenes, adding real WebGL later only where it earns its cost (see Section 9). Content architecture should preserve every business fact currently on rdc.in (products, plants, certifications, leadership, CSR, careers, investor-relations documents) while restructuring it into an immersive, story-driven layout.

---

## 2. Existing Technical Stack

**Local project:** None. Empty directory, no `.git`, no `package.json`, no `node_modules`, no config files of any kind. Git has now been initialized (`git init`) per Step 1 below; no commits exist yet.

**Live site (rdc.in) — inferred from external inspection only** (no source access):
- Traditional server-rendered pages, not an SPA — routes resolve directly (e.g. `/about`, `/ready-mixed-concrete`) and some legacy endpoints use `.php` query patterns (`csr-activity-detail.php?id=2`, `event-detail.php?id=22`), indicating a PHP or classic CMS backend, not React/Next/Vite.
- A legacy domain alias `rdcconcrete.com` still resolves and is referenced inside the sitemap — worth checking during migration for canonicalization/redirect handling.
- No client framework signature (no React/Vue/Next markers) detected via page-level inspection.
- No animation library evidence (no GSAP/Framer/Three.js signatures observed).
- No headless CMS detected; content appears hand-coded or driven by a simple custom admin (PDF brochures are static files, e.g. `RDCSelfCrete.pdf`).
- Forms present: Suppliers registration form (dropdowns + CAPTCHA), Careers application (email + Google Form link), Contact/Feedback forms — all appear to be classic POST forms, not API-driven.
- No analytics/chat-widget scripts were detected in the fetched markup (this is a shallow read via text extraction, not a full network-trace audit — a real header/script audit would need direct HTML/DevTools access, flagged as a verification gap below).
- SEO: basic page titles present and reasonably descriptive (e.g. "FAQ's : RDC Concrete (India) Pvt Ltd."); no structured-data/schema.org markers detected; no visible Open Graph audit possible from this tool.
- Mobile support: a dedicated "Please rotate your device" style pattern was **not** seen on RDC (that was a Delassus pattern) — RDC's mobile behavior could not be fully verified without a live device/browser pass.

**Verification gap:** All of the above is from text-extraction fetches of rendered HTML, not a full technical inspection (no view-source, no network tab, no Lighthouse run, no DNS/hosting lookup). If a deeper technical audit of rdc.in specifically (hosting provider, CMS identification, exact JS libraries, cookie/analytics inventory) is needed before deciding on data-migration tooling, that should be a explicit follow-up task using direct HTTP/header inspection.

---

## 3. Current Route Inventory (rdc.in)

| Route | Title / Purpose | Preserve / Consolidate / Redesign |
|---|---|---|
| `/` | Homepage — hero tagline "Shaping India's Infrastructure with Digital Precision," company intro, achievements carousel, stats, featured products, capability cards, plant listing | Redesign (full cinematic rebuild) |
| `/about` | Company Profile — history since 1993, MD bio (Anil Banchhor), Vision, Values (IDEPOST), Great Place to Work cert | Preserve content, redesign layout |
| `/capital-marketing-disclosure` | Capital Market Disclosures (Investor Relations) | Preserve (compliance-critical) |
| `/investor-relations/materialcreditors` | Material Creditors list | Preserve (compliance-critical) |
| `/investor-relations/financial-statement-of-subsidiaries-group-companies` | Financial statements of subsidiaries | Preserve (compliance-critical) |
| `/investor-relations/material-contracts` | Material Contracts | Preserve (compliance-critical) |
| `/investor-relations/industry-report` | Industry Report(s) | Preserve (compliance-critical) |
| `/investor-relations/governance` | Governance/Policies — currently **"No Record(s) Found!"** (empty) | Flag to business — page exists but has no content |
| `/ready-mixed-concrete` | 16+ specialty concrete products (SelfCrete, FibreCrete, LiteCrete, etc.), each with PDF brochure | Redesign as interactive product-world/selector |
| `/transport-pumbing` (note: misspelled URL slug, live as-is) | Transit mixer + concrete pump logistics services | Redesign as animated logistics scene |
| `/technical-services` | Concrete lifecycle guidance: formwork, reinforcement, placement, compaction, curing | Preserve content, redesign as scrollytelling process page |
| `/faqs` | 18 FAQ items | Preserve, restyle as accordion/interactive |
| `/operations` | Batching plant capacity (30–120 m³/hr), GPS tracking overview | Redesign as process/data visualization |
| `/quality` | QA/QC, QCI certification, BIS Codal Committee membership | Redesign as lab/testing interactive scene |
| `/people` | HR/training programs, Deeksha e-learning, Prerna Awards, Disha Workshops | Preserve content, redesign |
| `/service` | Service capabilities overview | Consider consolidating into Operations or Capabilities hub |
| `/digitization` | RDCTRAK, ERP, online weighbridges, energy metering, Sales Force app, HRIS | Redesign as flagship "digital precision" interactive showcase |
| `/csr-policies` | CSR Policy document | Preserve (compliance-critical) |
| `/csr-activities` | 29 CSR initiative summaries, links to `csr-activity-detail.php?id=2..29` | Preserve content, redesign as story gallery |
| `/careers` | 8 open roles (Trainee Engineers, Safety Officers, QA/QC, CA, Sales Officers), apply via email/Google Form | Preserve, redesign with better job-board UX |
| `/suppliers` | Supplier registration form (company info, category, item, CAPTCHA) | Preserve functionality, restyle form |
| `/events` | ~25+ news items (awards, plant openings, partnerships), links to `event-detail.php?id=22..59` | Preserve content, redesign as media/press hub |
| `/alumni.php` | Alumni page (legacy `.php` extension still live) | Preserve, migrate off legacy extension |
| `/contactus` | Actually labeled "Plant Locations" — head office + regional plant listings across 20+ states/regions, GST numbers, phone numbers | Redesign as interactive India map |
| `/feedback` | Feedback form (found only via sitemap, not in main nav) | Preserve — unlinked/hidden route, confirm still needed |
| `/privacy-policy` | Privacy Policy | Preserve (legal) |
| `/usefullinks` | Useful Links | Preserve, review relevance |
| `/sitemap` | HTML sitemap page | Preserve/regenerate for new site |
| `/csr-activity-detail.php?id=N` | Individual CSR story detail (N = 2–29) | Preserve content, migrate to clean dynamic route (e.g. `/csr/[slug]`) |
| `/event-detail.php?id=N` | Individual news/event detail (N = 22–59) | Preserve content, migrate to clean dynamic route (e.g. `/media/[slug]`) |

**Legacy domain alias found:** `rdcconcrete.com` resolves and is self-referenced inside the sitemap page — needs a decision on 301 redirect / canonicalization strategy during migration (flagged in Section 16).

**Hidden/unlinked routes confirmed:** `/feedback` appears in the sitemap but not in the primary header/footer navigation — worth asking the business whether it's still active/used.

**Not independently verified (would need direct crawl):** whether additional orphaned routes exist beyond the sitemap listing (the sitemap itself may be incomplete/stale, since it still points at the old `rdcconcrete.com` domain). A full crawl (e.g. via a sitemap.xml if one exists, or a spidering tool) is recommended before final content migration.

---

## 4. Existing Component Inventory

Not applicable in the traditional sense — there is no component-based frontend to inventory (no React/Vue components, no design system). What exists, functionally, are recurring **page patterns** on rdc.in that a new component library should account for:

- Global header with multi-level dropdown nav (5 top items with submenus, 2 with nested sub-submenus under Investor Relations)
- Global footer with 3-column quick-links + bottom legal bar
- Head-office contact block (repeated near-identically on almost every page)
- Product/brochure card (image + name + PDF link) — repeated 16+ times on Ready Mixed Concrete page
- Capability card grid (4 categories) on homepage
- Achievement/stat carousel on homepage
- CSR/event summary card with "Read More" linking to a detail page
- Supplier/careers form blocks (dropdown-heavy forms with CAPTCHA)
- Regional plant-location list grouped by city, using a region dropdown

These map cleanly to a future component library: `Header`, `MegaMenu`, `Footer`, `ContactBlock`, `ProductCard`, `CapabilityCard`, `StatCarousel`, `StoryCard`, `FormBlock`, `PlantLocationList`.

---

## 5. Existing Content Inventory

Business-critical content confirmed present on rdc.in that **must not be lost** in the rebuild:

- **Corporate facts:** founded 1993, first commercial RMC plant in India, 140 RMC plants, 67 owned transit mixers + 928 leased, 32 owned concrete pumps + 148 leased, CIN U74999MH1993PLC172842, "second largest RMC company by revenue FY2025"
- **Leadership:** Anil Banchhor, Managing Director & CEO (photo + bio)
- **Vision statement** and **IDEPOST values** framework
- **Certifications:** Great Place to Work (5th consecutive year), Top 50 Mid-size Workplace, QCI certification on most plants, BIS Codal Committee CED 2.2 membership
- **16+ named concrete products** (SelfCrete, FibreCrete, LiteCrete, ImpreCrete, TempCrete, BagCrete, GreenCrete, NatureCrete, WaterproofCrete, SuperCrete, FasttrackCrete, Crackfreecrete, ToughCrete, ExpressCrete, SteelfibreCrete, Corrodresistcrete, PassiveCrete, ProCrete) each with a dedicated PDF spec sheet
- **Digitization systems:** RDCTRAK, ERP integration, online weighbridges, GPRS energy metering, "Sales Force" Android app, HRIS, planned customer-facing ordering app
- **29 CSR activity write-ups** (schools, water purification, COVID response, tree planting, disability support)
- **~25+ news/event/award items** (National Cube Test Competition, ET Now Infra Focus Award, BITS Pilani partnership, 100th plant opening in Surat, 2023 investor stake acquisition, 2023 rebrand)
- **8 live job postings** with qualifications and vacancy counts
- **Plant/office locations** across 20+ states/regions with GST numbers and local phone numbers
- **18 FAQ entries** covering technical and commercial questions
- **Investor relations documents:** Capital Market Disclosures, Material Creditors, Financial Statements of Subsidiaries, Material Contracts, Industry Reports (Governance/Policies page currently empty — flagged)
- **Legal:** Privacy Policy, CSR Policy

None of this should be deleted, shortened, or silently dropped during redesign — it should be re-architected into the new experience.

---

## 6. Existing Asset Inventory

**No local assets exist** — the project folder is empty, so there is nothing on disk to catalogue (no logos, photos, PDFs, or icons currently in this repository).

From the live site, the following asset **categories** were observed by reference (filenames only, not downloaded, dimensions/file sizes not obtainable without direct file access):

| Category | Evidence found | Notes |
|---|---|---|
| RDC logo | Present in header/footer on every page | Needs sourcing in vector (SVG) form for new build |
| Leadership photo | 1 (Anil Banchhor, MD & CEO) | Needs high-res source |
| Values/motto graphics | "IDEPOST" values graphic, "We Promise We Deliver" motto graphic | Likely low-res/raster — candidates for redraw |
| Product photography | Generic thumbnails per product (16+ files referenced, e.g. tied to `RDCSelfCrete.pdf` etc.) | Likely small/low-res marketing thumbnails, not hero-grade |
| Plant/operations photo | 1 batching-plant photograph on Operations page | Single generic image — insufficient for a plant "world" |
| Quality/lab photo | 1 file referenced as `Quality1.jpg` | Generic, needs supplementing |
| People/HR photo | 1 file referenced as `manpower.jpg` | Generic, needs supplementing |
| Service photo | 1 file referenced as `serv.jpg` | Generic |
| Transit mixer / pump images | 1 each on Transport & Pumping page | Basic product photography |
| CSR images | Thumbnails per activity; some show a placeholder graphic (`imprecrete.jpg` used as filler) | Indicates real photography is missing for several CSR entries |
| Map graphic | "1 Plant - May 26" map image on Plant Locations page | Static image, not interactive — replace with real interactive map |
| PDF brochures | 16+ product spec PDFs (`RDCSelfCrete.pdf`, `RDCFibreCrete.pdf`, etc.) | Reusable as downloadable collateral, but not visual/hero assets |
| Icons | Social icons (Facebook, LinkedIn, YouTube, Instagram) | Standard, easily rebuilt |
| Videos | None detected | Confirmed gap |
| Illustrations/decorative graphics | None detected beyond the values/motto graphic | Confirmed gap |
| Awards/certificates imagery | Referenced in text (Deloitte, ET Now, Great Place to Work) but no certificate photography confirmed | Needs sourcing |

**Conclusion:** the current visual asset library is thin, generic, and low-resolution by the standards this redesign targets. Nearly everything usable for a premium hero-grade site will need to be **newly commissioned or newly produced** (real photography, vector redraws, or original 2.5D/3D illustration) rather than lifted from the current site. This is expected for a from-scratch premium rebuild and is not a blocker — it's a scoping input for Section 7.

**Caveat:** file paths, exact dimensions, byte sizes, and transparency (alpha channel) could not be determined without direct filesystem/network access to the live CMS's asset store — this table is built from filename references and visual descriptions surfaced by page-content extraction, not a binary inspection. A follow-up task should download and directly inspect actual source files once the client shares them or once site-scraping is authorized.

---

## 7. Missing Visual Assets & Recommended Production Method

| Needed visual | Preferred production method | Rationale |
|---|---|---|
| Animated RDC transit mixer (hero-grade) | Layered 2.5D artwork (illustrated, parallax-separated layers) or short WebM loop | Full 3D unlikely to justify cost/perf for a single hero moment; 2.5D gets 80% of the visual richness at a fraction of the payload |
| Batching plant illustration | Layered 2.5D / SVG + GSAP | Good candidate for scroll-driven "process" storytelling without WebGL |
| Concrete production process (raw materials → mix → pour) | Canvas/SVG procedural animation, GSAP-driven | Particle-style diagram communicates process better than photography |
| Cement / sand / aggregate / fly ash / water / admixture particles | Canvas or lightweight WebGL particle system (only if budget allows) | Otherwise, well-art-directed SVG/Lottie can substitute |
| Concrete pouring | Short WebM/MP4 loop (real or CG-rendered) | Motion realism matters here; procedural animation looks unconvincing for fluid pour |
| Product application scenes (roads, high-rises, bridges) | AI-generated or commissioned illustration, layered 2.5D | Reinforces brand story without needing real 3D scenes per product |
| India plant-location map (interactive) | SVG map + JS interaction (no WebGL needed) | A well-built SVG map with hover/city markers is lighter and more accessible than a 3D globe |
| Laboratory testing / cube testing | Short video loop or layered 2.5D illustration | Real QA/QC photography (if obtainable) would be strongest here |
| Sustainability / water recycling | Layered 2.5D or Lottie animation | Communicates cyclical process well in a lightweight format |
| Digital tracking / RDCTRAK visualization | SVG/Canvas dashboard-style animation, GSAP | Matches the "digital precision" brand tagline directly |
| Concrete structures forming from particles | Canvas/WebGL procedural effect — reserve for homepage hero only | Highest visual-impact candidate for a single, carefully scoped WebGL moment (see Section 9) |
| Loading-point animation | SVG + CSS/GSAP | Simple diagrammatic motion, no need for heavier tooling |
| Mobile fallback visuals | Static layered PNG/WebP or short muted video poster frame | Every heavy desktop scene needs a lightweight mobile equivalent |

General principle applied throughout: **prefer 2.5D, SVG, Canvas, and GSAP over real-time 3D** unless a specific moment (most likely just the homepage hero) clearly benefits from true WebGL. This keeps the "visual gap" list achievable without turning the project into a 3D-engineering effort.

---

## 8. Proposed RDC Visual Direction (Storytelling Mapping)

| RDC business area | Proposed interactive treatment |
|---|---|
| Ready-mixed concrete | Product-world selector: horizontal or category-based scene switcher, each product swaps background color/texture and hero graphic (layered 2.5D) |
| Special concrete solutions | Card-based reveal grid with hover/tap depth effect, linking into a shared product-detail template |
| Production process | Scroll-driven procedural diagram: raw materials → batching → mixing → transit → pour, using SVG/Canvas stages tied to scroll position (GSAP ScrollTrigger) |
| Transit mixers & logistics | Animated route/map motif — a mixer icon travels along a stylized road/map path as the user scrolls |
| Quality assurance | "Lab" scene — cube-testing motif, certification badges animating into view |
| Research & development | Timeline or milestone-based scroll narrative |
| Digitisation | Dashboard-style animated UI mockup showing RDCTRAK/ERP/weighbridge data points lighting up — reinforces "digital precision" tagline directly |
| Sustainability | Cyclical/circular motion graphic (water recycling loop, particle reduction visual) |
| CSR | Story-gallery format — card grid linking to individual CSR narratives, each with photography (real photos preferred over illustration here for authenticity) |
| Pan-India plant network | Interactive SVG map of India with clustered markers by state/region, filterable, linking to plant details |

---

## 9. Recommended Frontend Architecture

| Technology | Include? | Why | Where used | Bundle-size impact | Lighter native alternative? | Mobile perf impact |
|---|---|---|---|---|---|---|
| **Next.js (App Router) + TypeScript** | Yes | SSR/SSG for SEO-critical corporate content, file-based routing, built-in image optimization, route-level code splitting | Entire site | Framework baseline (~90KB gzip core) | Vite+React possible but loses SSR/SEO/image-optimization out of the box — not worth it for a content-heavy, SEO-dependent corporate site | Neutral-to-positive (SSR improves first paint) |
| **Tailwind CSS** | Yes | Fast, consistent design-token-driven styling; purges unused CSS | Global | Near-zero after purge | Plain CSS/CSS Modules possible but slower to iterate on a design-heavy rebuild | Neutral |
| **GSAP (+ ScrollTrigger)** | Yes | Best-in-class scroll-driven animation orchestration, timeline control, works outside React's render cycle (better perf for complex sequences) | Scroll-driven storytelling sections (process diagrams, map reveals, homepage hero) | ~40–70KB gzip depending on plugins used | CSS scroll-driven animations (`animation-timeline`) exist but browser support/precision is still weaker for complex multi-stage sequences | Must throttle/disable on low-power devices (Section 8 performance rules) |
| **Framer Motion** | Yes, scoped use | Declarative React-idiomatic transitions for UI-level motion (menu open/close, route transitions, hover states) — complements GSAP rather than duplicating it | Nav, page-transition wrapper, micro-interactions | ~50KB gzip | CSS transitions/View Transitions API could cover simple cases | Keep to simple transforms/opacity on mobile |
| **Three.js / React Three Fiber / Drei** | **No, not in Phase 1** | Real WebGL adds meaningful bundle weight, GPU/battery cost, and engineering complexity; the visual-gap analysis (Section 7) shows 2.5D/Canvas/GSAP can deliver most needed scenes | Reserve only for a possible single homepage hero moment in a later phase, evaluated after 2.5D prototype is judged insufficient | R3F + Drei + Three ~600KB+ gzip before scene assets | 2.5D layered parallax + Canvas particle effects cover ~90% of the brief's visual ambition at a fraction of the cost | High risk on mid/low-end Android devices common in the Indian market — a real concern given RDC's actual user base skews toward site engineers/procurement on mobile, not desktop art directors |
| **Lenis (smooth scroll)** | Yes, lightweight | Improves scroll feel for the scrollytelling sections without reimplementing native scroll | Global, but must respect `prefers-reduced-motion` and remain keyboard/wheel-accessible | ~5KB gzip | Native scroll is simpler and more accessible by default — only add Lenis if the GSAP ScrollTrigger sections need frame-perfect sync; otherwise skip | Disable or fall back to native scroll on touch/low-power devices |
| **Zustand** | Yes, minimal use | Small global store for cross-component animation/UI state (e.g. "has intro played this session," active product-scene index) — lighter than Context for frequently-updating values | Intro sequencer, product-scene selector state | ~1KB gzip | React Context works fine for low-frequency state; Zustand only earns its place for higher-frequency animation state | Negligible |
| **SVG** | Yes | Resolution-independent, accessible (can carry titles/labels), ideal for the India map, icons, diagrams | Map, icons, process diagrams | Minimal, scales with complexity | — | Excellent, cheapest option |
| **Canvas 2D** | Yes, targeted | Needed for particle-style effects (concrete mix visualization) that SVG would struggle to animate performantly at scale | Production-process particle visuals | Depends on custom code, no library required | Could use a lightweight particle library only if hand-rolled Canvas proves too slow to build | Must cap particle count and pause off-screen (Section 8) |
| **WebGL shaders (raw, no Three.js)** | No, not planned | Only relevant if a bespoke shader effect is required; not justified without a concrete design need identified yet | — | — | — | — |
| **Image CDN (e.g. Cloudinary) or Next/Image** | Start with Next/Image; evaluate CDN later | Next.js's built-in image optimization (AVIF/WebP, responsive `srcset`, lazy loading) covers most needs without an external dependency; a CDN adds value mainly if editorial/marketing teams need on-the-fly transforms outside code deploys | All imagery | Zero extra client bundle (server-side) | Cloudinary is the "add later if needed" option, not a day-one dependency | Directly improves mobile performance (smaller responsive images) |
| **GLB/GLTF + Draco** | No, not in Phase 1 | No confirmed use case since Three.js/R3F is deferred; revisit only if a specific 3D model (e.g. a hero transit mixer) is greenlit later | — | — | — | — |

**Summary judgment:** the architecture leans on a proven Next.js + Tailwind + GSAP + Framer Motion stack, deliberately **excludes Three.js/WebGL from the initial build**, and treats SVG/Canvas/2.5D as the default toolkit for "immersive" effects. This keeps the dependency list lean and directly answers the brief's own instruction not to recommend every library reflexively.

---

## 10. Animation & Interaction Architecture

**Cinematic introduction**
- Optional, skippable full-screen intro (not autoplaying sound — mute-by-default with an explicit sound-on toggle, matching accessibility best practice, unlike a forced audio-on pattern)
- Session-based gating via `sessionStorage`/cookie so repeat visitors within a session don't see it again; a "Replay" control available from the homepage for anyone who wants to re-trigger it
- Loading-progress indicator tied to real asset-preload progress, not a fake timer
- `prefers-reduced-motion` alternative: intro is skipped entirely, replaced by a static branded hero frame

**Homepage product world**
- Full-screen scene blocks per capability/product category, background/color transitions on category change
- Mouse-parallax on desktop (subtle, capped translation range), touch drag/swipe on mobile mapped to the same category-switch interaction rather than parallax (parallax-on-touch is usually more nauseating than delightful)
- Keyboard accessible: arrow-key or tab-based category switching, visible focus states

**Route transitions**
- Shared-element pattern: the selected product/category visual persists or morphs across the homepage → detail-page transition (Framer Motion layout animations)
- Mask-based reveal transitions between major sections
- Must remain compatible with browser back/forward and support deep-linking directly into a product/category state (no transition system that breaks a shared URL)

**Reduced-motion & no-WebGL fallback**
- Since Phase 1 has no WebGL dependency, "no-WebGL browser" fallback is largely moot for the initial build — but the architecture should still detect `prefers-reduced-motion` globally and swap GSAP/Framer sequences for instant-state transitions site-wide, not just in the intro.

---

## 11. Responsive Strategy

| Device class | Behavior |
|---|---|
| Large desktop (≥1440px) | Full scene complexity, parallax, all scroll-driven sequences enabled |
| Laptop (1024–1439px) | Same feature set, scaled layout, slightly reduced parallax travel distance |
| Tablet landscape (768–1023px) | Simplify multi-layer parallax to 1–2 layers; keep scroll storytelling |
| Tablet portrait (600–767px) | Touch-first interaction; convert hover-based reveals to tap; reduce animation layer count further |
| Mobile (<600px) | Static or minimally-animated hero (poster image or short muted video loop); scroll-triggered fades only, no parallax; India map becomes a simplified list/accordion by region |
| Low-power devices | Feature-detect via `navigator.deviceMemory`/`hardwareConcurrency` where available, or a simple perf heuristic; drop to CSS-only transitions |
| Reduced-motion users | All motion swapped for instant/opacity-only transitions site-wide |
| No-WebGL browsers | Not a Phase 1 concern given the architecture avoids WebGL; becomes relevant only if a later phase adds a Three.js hero moment, at which point a static-image fallback is mandatory |

---

## 12. Performance Strategy

- Route-based code splitting via Next.js App Router by default; dynamic `import()` for any heavy GSAP plugin bundles or rarely-visited page sections
- Images: Next/Image with AVIF/WebP output, responsive `srcset`, lazy-loaded below the fold, explicit width/height to avoid layout shift
- Video loops: compressed WebM/MP4, muted, `preload="metadata"`, poster frame fallback, paused via IntersectionObserver when off-screen
- Cap devicePixelRatio for any Canvas rendering (e.g. clamp to 2x even on 3x displays) to control particle-effect cost
- Pause all rGSAP ScrollTrigger/rAF-driven animations when their section leaves the viewport
- Preload only above-the-fold critical assets (hero image/video poster, primary font subset); defer everything else
- Font strategy: subset, `font-display: swap`, self-hosted rather than render-blocking third-party requests
- Core Web Vitals targets: LCP < 2.5s, INP < 200ms, CLS < 0.1 — treated as acceptance criteria per phase, not an afterthought
- Asset caching via standard HTTP cache headers / Next.js static asset hashing
- SEO-readable HTML: all critical business content (product names, plant locations, certifications) must render as real HTML text server-side, never as canvas-only or animation-only content with no DOM equivalent

---

## 13. Accessibility and SEO Strategy

- Semantic HTML structure preserved under every animated layer (headings, landmarks, lists) so screen readers get the same information sighted users do
- All interactive custom controls (category switchers, map markers, intro skip/sound toggle) keyboard-operable with visible focus and correct ARIA roles
- `prefers-reduced-motion` respected globally, not just in the intro
- Color contrast maintained through category color transitions (design tokens should be contrast-checked, not just visually chosen)
- Structured data (Organization, LocalBusiness per plant location, JobPosting for careers) added — a clear improvement over the current site, which showed no structured-data markers
- Canonical URL strategy resolved for the `rdc.in` vs `rdcconcrete.com` duplication
- Clean dynamic routes replacing legacy `.php?id=` patterns, each with a real slug and unique meta title/description
- XML sitemap regenerated programmatically (Next.js sitemap generation) rather than a static HTML sitemap page only

---

## 14. Phased Implementation Plan

1. **Safe setup and foundation** — Objective: scaffold Next.js/TS/Tailwind project, ESLint/Prettier, base folder structure, CI-ready config. Files: root config only. Dependencies: none of the animation stack yet. Risks: over-scaffolding before design direction is locked. Acceptance: `npm run dev` serves a blank branded page. Rollback: delete scaffold, no shared history to break yet.
2. **Design tokens and global layout** — Objective: color/type/spacing tokens, header/footer shell. Files: `styles/`, `app/layout.tsx`. Dependencies: Tailwind config. Risks: locking tokens before brand direction is approved. Acceptance: token doc + working shell on all breakpoints. Rollback: token file revert.
3. **Navigation and menu experience** — Objective: rebuild mega-menu with animated reveal. Files: `components/Header`, `MegaMenu`. Dependencies: Framer Motion. Risks: accessibility regressions vs. current simple dropdown. Acceptance: full keyboard + screen-reader nav parity with current site's link coverage. Rollback: feature-flag old static nav.
4. **Homepage cinematic prototype** — Objective: build and validate the intro + hero scene system on a prototype route before wiring real content. Files: `app/(prototype)/`. Dependencies: GSAP, Lenis. Risks: scope creep into full 3D. Acceptance: prototype hits Core Web Vitals targets on mid-tier mobile emulation. Rollback: prototype isolated from main routes.
5. **Product/capability scene system** — Objective: generalize the prototype into the reusable scene component driving Products, Capabilities sections. Files: `components/Scene*`. Dependencies: none new. Risks: over-abstracting before 2–3 real use cases exist. Acceptance: at least 2 distinct product scenes running off one shared component. Rollback: keep prior static section as fallback branch.
6. **Shared page-transition system** — Objective: implement mask/shared-element transitions between routes. Files: `app/template.tsx` or transition provider. Dependencies: Framer Motion layout animations. Risks: breaking back-button/deep-link behavior. Acceptance: manual QA of back/forward, direct URL entry, reduced-motion fallback. Rollback: disable transition wrapper, fall back to instant nav.
7. **Inner-page redesign** — Objective: rebuild About, Ready-Mixed Concrete, Technical Services, FAQ, Operations, Quality, People, Service, Digitization with real content from Section 5. Files: respective `app/[route]/page.tsx`. Dependencies: CMS or MDX content source decision (business input needed, see Section 16). Risks: content gaps if business doesn't supply updated copy/photos in time. Acceptance: content parity checklist against Section 3 inventory. Rollback: per-route, since each is independent.
8. **Plant-location experience** — Objective: interactive SVG/India map replacing the static map image and dropdown list. Files: `components/PlantMap`, plant data source. Dependencies: plant/GST data (business-owned data, not public). Risks: data accuracy for 20+ regions/GST numbers. Acceptance: every plant currently listed on rdc.in appears and is verifiably correct. Rollback: fallback to plain list view.
9. **CSR, careers and corporate pages** — Objective: rebuild CSR story gallery (29 entries), careers board (8+ roles), investor relations section, legal pages. Files: respective routes + dynamic `[slug]` templates for CSR/events. Dependencies: none new. Risks: investor-relations pages are compliance-sensitive — errors here have real legal exposure. Acceptance: legal/compliance sign-off before launch on IR pages specifically. Rollback: keep old IR pages live longest, migrate last.
10. **Performance optimisation** — Objective: full pass against Section 12 targets. Files: cross-cutting. Dependencies: real production assets (final images/video, not placeholders). Risks: performance regressions discovered late if not tested incrementally per phase. Acceptance: Lighthouse/CrUX targets met on 4G mid-tier Android emulation. Rollback: n/a, this is a hardening phase.
11. **Accessibility and SEO** — Objective: full audit against Section 13. Files: cross-cutting, plus structured data. Dependencies: none new. Risks: motion-heavy components are the most common a11y regression source — retest every animated component. Acceptance: automated (axe) + manual screen-reader pass with zero critical issues. Rollback: n/a.
12. **Browser/device testing** — Objective: cross-browser/device QA including older Android WebViews common among field/procurement users. Files: n/a. Dependencies: device lab or BrowserStack-equivalent. Risks: unknown until tested — India's device mix skews toward budget Android, which is exactly the audience most affected by heavy animation. Acceptance: sign-off checklist across a defined device/browser matrix. Rollback: n/a.
13. **Production deployment** — Objective: cutover from old site, redirect mapping for every legacy `.php`/legacy-domain URL, DNS/hosting switch. Files: redirect config, hosting config. Dependencies: business sign-off, DNS access. Risks: losing SEO ranking if redirects aren't 1:1 mapped; losing investor-relations document links that may be cited externally. Acceptance: redirect map tested for every URL in Section 3 inventory. Rollback: DNS/hosting revert plan documented and rehearsed before cutover, not improvised during it.

---

## 15. Risks and Mitigations

| Risk | Mitigation |
|---|---|
| No existing codebase means everything (content, assets, components) must be produced new — timeline risk if underestimated | Treat Sections 6–9 as the scoping baseline; phase plan explicitly sequences prototype validation (Phase 4) before full rollout (Phase 5+) |
| Visual asset library on the live site is thin/low-res/generic | Section 7 already assumes new asset production; budget for photography/illustration commissioning early, not late |
| Scope pressure toward "Delassus-level" WebGL everywhere | Architecture explicitly defers Three.js/R3F (Section 9); revisit only after 2.5D prototype (Phase 4) is judged insufficient, with a specific design justification |
| Mobile performance on budget Android devices (a real segment of RDC's actual site visitors — engineers/procurement in the field) | Responsive strategy (Section 11) mandates a materially lighter experience below tablet breakpoint, not just a scaled-down version of the desktop scene |
| Investor Relations / compliance content errors during migration | Phase 9 requires explicit compliance sign-off before those routes go live; migrate IR pages last and verify byte-for-byte content parity |
| Legacy URL structure (`rdcconcrete.com`, `.php?id=` routes) breaking SEO/backlinks on cutover | Phase 13 requires a full 1:1 redirect map tested against the Section 3 inventory before DNS cutover |
| `/investor-relations/governance` page is currently empty ("No Record(s) Found!") | Flagged to business in Section 16 — needs content or an explicit decision to omit |
| Live-site inspection in this audit was via text-extraction fetches only, not full HTML/network/DevTools inspection | Flagged throughout (Sections 2, 6) as a verification gap; recommend a follow-up direct technical crawl before finalizing data-migration tooling |
| CAPTCHA/form backends (Suppliers, Careers) are not visible/inspectable from outside — unknown backend dependency | Needs direct business/IT input on what powers these forms today (Section 16) |

---

## 16. Questions or Blockers Requiring Business Input

1. **Governance/Policies page is empty** (`/investor-relations/governance` shows "No Record(s) Found!") — is this intentional, pending content, or a bug on the current site? Needs a decision before the new IR section launches.
2. **Legacy domain `rdcconcrete.com`** — is this still an active, business-owned domain? Should it 301-redirect fully to the new site, or is it deprecated/unused?
3. **`/feedback` route** — found only via the sitemap, not the main navigation. Is this still monitored/used, or safe to retire?
4. **Who owns/hosts the current site and its data** (plant list, GST numbers, CSR/event content, PDF brochures, investor documents)? Direct export access would remove the "text-extraction only" limitation noted throughout this report and let the redesign migrate exact source content rather than reconstructed summaries.
5. **What powers the Suppliers and Careers forms today** (email relay, a CRM, a Google Form as stated on the Careers page)? This determines whether the new site keeps the same backend integration or needs a new one built.
6. **Content ownership for new photography/illustration** — will the business commission real photography (plants, leadership, CSR, lab/QA) for the new site, or should the team plan around AI-generated/illustrated 2.5D scenes as the primary visual language? This materially changes the Section 7 production plan and timeline.
7. **Analytics requirements** — no analytics integration was detected on the live site from this audit. Does the business want Google Analytics/GA4, a privacy-focused alternative, or nothing, on the new site? This affects the performance/consent-banner architecture.
8. **Sound-on intro requirement** — the brief asks for a "sound on/off" cinematic intro; does the business have (or want to commission) an audio/sonic-branding element, or should sound-toggle be built but left silent/optional for now?
9. **Approval to proceed with hosting/domain access** — Phase 13 (production deployment) requires DNS and hosting credentials; who is the technical point of contact for that cutover?

---

## Files Inspected
- No local files existed to inspect (confirmed empty project directory via `ls`, `find`, and PowerShell `Get-ChildItem -Force`).

## Commands Executed
- `git status`, `git branch --show-current`, `git log --oneline -20` (all failed: not a git repository)
- `ls -la`, `find . -maxdepth 3` (confirmed empty directory)
- PowerShell `Get-ChildItem -Force` (confirmed empty directory, cross-checked)
- `git init` (initialized empty repository at project root, per user's chosen path)
- Live-site content fetches (read-only, text-extraction) against: rdc.in homepage, `/sitemap`, `/about`, `/ready-mixed-concrete`, `/operations`, `/quality`, `/digitization`, `/csr-activities`, `/careers`, `/contactus`, `/transport-pumbing`, `/technical-services`, `/people`, `/events`, `/service`, `/investor-relations/governance`, `/faqs`, `/suppliers`, and delassus.com/en/ for UX benchmarking

## Errors Found
- Local project directory was completely empty — no Git repository, no package.json, no source code existed prior to this session's `git init`.
- `/investor-relations/governance` on the live site returns "No Record(s) Found!" — an apparent content gap on the current production site (not something this audit caused).
- Legacy `.php?id=` query-string routes and a still-resolving legacy domain (`rdcconcrete.com`) indicate technical debt to resolve during migration, not new issues introduced here.

## Recommended Next Phase
Do not begin implementation yet. Recommended immediate next step: get answers to Section 16's blocking questions (especially #4, data/content ownership, and #6, photography/illustration direction), since those materially change Phase 1–2 scope. Once resolved, proceed to **Phase 1: Safe setup and foundation** (Section 14) — scaffolding Next.js + TypeScript + Tailwind with no animation dependencies yet, committed as the first real commit on a new branch (`feature/rdc-immersive-redesign`) off of an initial empty-baseline commit on `master`.
