"use client";

import Link from "next/link";
import { HeroComposition } from "./HeroComposition";
import { HeroCompositionMobile } from "./HeroCompositionMobile";
import { HeroContinuity } from "./HeroContinuity";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-12">
      <h2 className="h-display mb-6 text-2xl">{title}</h2>
      {children}
    </section>
  );
}

export function HeroReviewApp() {
  return (
    <div className="rdc-hero min-h-screen">
      {/* header */}
      <header className="sticky top-0 z-40 border-b backdrop-blur" style={{ borderColor: "var(--h-charcoal-700)", background: "color-mix(in srgb, var(--h-black) 72%, transparent)" }}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <div className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded text-xs font-bold" style={{ background: "var(--h-green)", color: "var(--h-off-white)" }}>R</span>
            <span className="text-sm font-semibold">RDC · Static Hero Review</span>
            <span className="ml-2 rounded px-2 py-0.5 text-[10px] font-semibold uppercase" style={{ background: "color-mix(in srgb, var(--h-green) 22%, transparent)", color: "var(--h-green-bright)" }}>Phase 4.7</span>
          </div>
          <Link href="/" className="text-xs" style={{ color: "var(--h-concrete-300)" }}>Exit ↗</Link>
        </div>
      </header>

      {/* 1. FULL desktop hero — full viewport height */}
      <div className="relative h-[100svh] w-full">
        <div className="hidden h-full w-full lg:block">
          <HeroComposition />
        </div>
        {/* on small screens show the mobile hero full-bleed here too */}
        <div className="h-full w-full lg:hidden">
          <HeroCompositionMobile />
        </div>
      </div>

      {/* 2. Desktop preview (framed) + rationale */}
      <Section title="Desktop composition">
        <div className="overflow-hidden rounded-lg border" style={{ borderColor: "var(--h-charcoal-700)", aspectRatio: "16/9" }}>
          <HeroComposition />
        </div>
        <p className="mt-4 max-w-2xl text-sm" style={{ color: "var(--h-concrete-300)" }}>
          Five depth layers: charcoal sky, softened plant silos, haze band, the
          RDC mixer as the dominant focal object with a contact shadow, and a
          restrained cement/aggregate dust foreground. Copy sits left (~35%);
          the mixer commands the right (~65%). Very subtle pointer parallax only.
        </p>
      </Section>

      {/* 3. Mobile preview (device frame) + rationale */}
      <Section title="Mobile composition (separate, not a shrink)">
        <div className="flex flex-col items-start gap-6 sm:flex-row">
          <div className="overflow-hidden rounded-[1.5rem] border-4" style={{ borderColor: "var(--h-charcoal-700)", width: 300, aspectRatio: "9/19" }}>
            <HeroCompositionMobile />
          </div>
          <p className="max-w-md text-sm" style={{ color: "var(--h-concrete-300)" }}>
            A distinct vertical composition: eyebrow + headline at the top, the
            mixer as a large centred focal object over a soft silo base band, then
            compact CTAs and a 2-up stat row. The mixer stays recognisable and
            dominant; the copy stays legible and premium.
          </p>
        </div>
      </Section>

      {/* 4. Continuity */}
      <Section title="Inner-page continuity preview">
        <HeroContinuity />
      </Section>

      {/* 5. Notes */}
      <Section title="Assets & gaps">
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="mb-3 text-sm font-semibold">RDC assets used (real)</h3>
            <ul className="space-y-2 text-sm" style={{ color: "var(--h-concrete-300)" }}>
              <li>• Transit mixer — transparent WebP (desktop + mobile), hero object</li>
              <li>• Batching-plant silos — cropped/graded WebP, midground</li>
              <li>• RDC logo — header identity + continuity</li>
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-semibold">Still required</h3>
            <ul className="space-y-2 text-sm" style={{ color: "var(--h-concrete-300)" }}>
              <li>• High-res / photographic RDC mixer (current is line-art)</li>
              <li>• Clean plant render without site signage in frame</li>
              <li>• Optional real cement/aggregate macro textures</li>
            </ul>
          </div>
        </div>
        <p className="mt-6 text-xs" style={{ color: "var(--h-concrete-500)" }}>
          Full detail in docs/PHASE_4_7_STATIC_HERO.md. Palette: industrial RDC
          green, white, charcoal/black, concrete grey — green used in a restrained
          premium way (silo tops + mixer drum are the real brand green).
        </p>
      </Section>

      <footer className="border-t px-5 py-8 text-center text-xs" style={{ borderColor: "var(--h-charcoal-700)", color: "var(--h-concrete-500)" }}>
        RDC Concrete — Phase 4.7 static hero review · for approval before animation
      </footer>
    </div>
  );
}
