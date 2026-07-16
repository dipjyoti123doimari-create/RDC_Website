"use client";

import { useState } from "react";
import Link from "next/link";
import { ConceptMixer } from "./ConceptMixer";
import { ConceptMaterial } from "./ConceptMaterial";
import { ConceptPlant } from "./ConceptPlant";
import { ConceptSuperCrete } from "./ConceptSuperCrete";
import { Storyboard } from "./Storyboard";
import { ContinuityPreview } from "./ContinuityPreview";
import { AssetRequired } from "./parts";

type Concept = "mixer" | "material" | "plant";

const tabs: { id: Concept; label: string; blurb: string }[] = [
  { id: "mixer", label: "A · Mixer World", blurb: "Real RDC mixer as hero object in a layered industrial scene." },
  { id: "material", label: "B · Material World", blurb: "The six distinct ingredients converge into the RDC mixer." },
  { id: "plant", label: "C · Plant World", blurb: "Cinematic real batching-plant environment." },
];

function DeviceFrame({
  kind,
  children,
}: {
  kind: "desktop" | "mobile";
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--ad-concrete-400)" }}>
        {kind}
      </div>
      <div
        className="overflow-hidden rounded-lg border"
        style={{
          borderColor: "var(--ad-charcoal-700)",
          aspectRatio: kind === "desktop" ? "16 / 9" : "9 / 16",
          maxWidth: kind === "mobile" ? 260 : undefined,
        }}
      >
        {children}
      </div>
    </div>
  );
}

function Section({ title, children, id }: { title: string; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-5 py-14">
      <h2 className="ad-display mb-6 text-2xl" style={{ color: "var(--ad-off-white)" }}>{title}</h2>
      {children}
    </section>
  );
}

export function ReviewApp() {
  const [active, setActive] = useState<Concept>("mixer");

  const Concept =
    active === "mixer" ? ConceptMixer : active === "material" ? ConceptMaterial : ConceptPlant;

  return (
    <div className="rdc-ad min-h-screen">
      {/* header */}
      <header className="sticky top-0 z-40 border-b backdrop-blur" style={{ borderColor: "var(--ad-charcoal-700)", background: "color-mix(in srgb, var(--ad-black) 70%, transparent)" }}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <div className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded text-xs font-bold" style={{ background: "var(--ad-red)", color: "var(--ad-off-white)" }}>R</span>
            <span className="text-sm font-semibold">RDC · Visual Direction Review</span>
            <span className="ml-2 rounded px-2 py-0.5 text-[10px] font-semibold uppercase" style={{ background: "color-mix(in srgb, var(--ad-red) 20%, transparent)", color: "var(--ad-red-bright)" }}>Phase 4.6</span>
          </div>
          <Link href="/" className="text-xs" style={{ color: "var(--ad-concrete-300)" }}>Exit ↗</Link>
        </div>
      </header>

      {/* intro */}
      <div className="mx-auto max-w-6xl px-5 pt-10">
        <p className="ad-eyebrow">Art-direction reset</p>
        <h1 className="ad-display mt-3 text-4xl sm:text-5xl" style={{ color: "var(--ad-off-white)" }}>
          Three RDC visual directions
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed" style={{ color: "var(--ad-concrete-300)" }}>
          Static compositions using RDC&rsquo;s real identity — red, charcoal, concrete
          grey, cement white — and real RDC assets. Each is strong without animation.
          Pick one direction to take forward.
        </p>
      </div>

      {/* tabs */}
      <div className="mx-auto mt-8 max-w-6xl px-5">
        <div role="tablist" aria-label="Concepts" className="flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={active === t.id}
              className="ad-tab"
              onClick={() => setActive(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
        <p className="mt-3 text-sm" style={{ color: "var(--ad-concrete-400)" }}>
          {tabs.find((t) => t.id === active)?.blurb}
        </p>
      </div>

      {/* concept previews: desktop + mobile */}
      <Section title="Hero composition">
        <div className="flex flex-col items-start gap-8 lg:flex-row">
          <div className="w-full lg:flex-1">
            <DeviceFrame kind="desktop">
              <Concept variant="desktop" />
            </DeviceFrame>
          </div>
          <DeviceFrame kind="mobile">
            <Concept variant="mobile" />
          </DeviceFrame>
        </div>
      </Section>

      {/* intro storyboard for the active direction */}
      <Section title="Intro continuity — four-frame storyboard">
        <p className="mb-5 max-w-2xl text-sm" style={{ color: "var(--ad-concrete-400)" }}>
          The object in frame 4 is the exact hero object above — the intro
          resolves into the homepage, not an unrelated reveal.
        </p>
        <Storyboard concept={active} />
      </Section>

      {/* SuperCrete revised */}
      <Section title="SuperCrete — revised (real concrete engineering)">
        <div className="flex flex-col items-start gap-8 lg:flex-row">
          <div className="w-full lg:flex-1">
            <DeviceFrame kind="desktop">
              <ConceptSuperCrete variant="desktop" />
            </DeviceFrame>
          </div>
          <DeviceFrame kind="mobile">
            <ConceptSuperCrete variant="mobile" />
          </DeviceFrame>
        </div>
        <p className="mt-4 max-w-2xl text-sm" style={{ color: "var(--ad-concrete-400)" }}>
          Structural core rising from a dense foundation, load-bearing columns,
          controlled red stress/compression accents — high-strength concrete in a
          building context, not abstract green geometry.
        </p>
      </Section>

      {/* page continuity */}
      <Section title="Inner-page continuity">
        <ContinuityPreview />
      </Section>

      {/* asset ledger */}
      <Section title="Assets used & required">
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="mb-3 text-sm font-semibold" style={{ color: "var(--ad-off-white)" }}>RDC assets used (real)</h3>
            <ul className="space-y-2 text-sm" style={{ color: "var(--ad-concrete-300)" }}>
              <li>• Transit mixer — transparent WebP (from rdc.in), hero object</li>
              <li>• Batching plant — graded WebP (from rdc.in), Concept C background</li>
              <li>• RDC logo — header identity</li>
            </ul>
          </div>
          <div>
            <h3 className="mb-3 text-sm font-semibold" style={{ color: "var(--ad-off-white)" }}>Assets required</h3>
            <div className="space-y-2">
              <AssetRequired label="Official RDC rebrand red logo + brand hex" />
              <AssetRequired label="High-res / photographic RDC mixer (or GLB)" />
              <AssetRequired label="Aggregate / cement / sand macro photography" />
              <AssetRequired label="Concrete application photography (high-rise, road)" />
            </div>
          </div>
        </div>
        <p className="mt-6 text-xs" style={{ color: "var(--ad-concrete-500)" }}>
          Note: the only real RDC vehicle asset is line-art (green drum = authentic
          logo identity, not the rejected neon theme). Red is a considered value
          pending RDC&rsquo;s official rebrand guide. Full detail in
          docs/PHASE_4_6_ASSET_USAGE.md.
        </p>
      </Section>

      <footer className="border-t px-5 py-8 text-center text-xs" style={{ borderColor: "var(--ad-charcoal-700)", color: "var(--ad-concrete-500)" }}>
        RDC Concrete — Phase 4.6 art-direction review · static compositions for approval
      </footer>
    </div>
  );
}
