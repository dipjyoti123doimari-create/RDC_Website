"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * Page-continuity preview. Demonstrates how the retained hero object carries
 * into an inner page: it reduces and moves aside, the background stays in the
 * same charcoal identity (no white flash / no theme switch), and inner content
 * appears around it. Toggle simulates the transition end-states.
 */
export function ContinuityPreview() {
  const [inner, setInner] = useState(false);

  return (
    <div>
      <div role="tablist" aria-label="Continuity state" className="mb-4 flex items-center gap-3">
        <button
          type="button"
          role="tab"
          onClick={() => setInner(false)}
          className="ad-tab"
          aria-selected={!inner}
        >
          Hero
        </button>
        <button
          type="button"
          role="tab"
          onClick={() => setInner(true)}
          className="ad-tab"
          aria-selected={inner}
        >
          Inner page (Ready Mixed Concrete)
        </button>
        <span className="text-xs" style={{ color: "var(--ad-concrete-400)" }}>
          same background · shared object · no white flash
        </span>
      </div>

      <div
        className="relative aspect-[16/9] overflow-hidden rounded-lg border"
        style={{ borderColor: "var(--ad-charcoal-700)", background: "linear-gradient(180deg, var(--ad-charcoal-800), var(--ad-black))" }}
      >
        {/* persistent header identity */}
        <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-3">
          <div className="flex items-center gap-2">
            <span className="grid h-6 w-6 place-items-center rounded text-[11px] font-bold" style={{ background: "var(--ad-red)", color: "var(--ad-off-white)" }}>R</span>
            <span className="text-sm font-semibold" style={{ color: "var(--ad-off-white)" }}>RDC Concrete</span>
          </div>
          <span className="text-[11px]" style={{ color: "var(--ad-concrete-400)" }}>Products · Capabilities · Contact</span>
        </div>

        {/* shared mixer object — transforms position/scale between states */}
        <div
          className="absolute transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={
            inner
              ? { right: "4%", top: "22%", width: "34%" }
              : { right: "6%", top: "50%", width: "56%", transform: "translateY(-50%)" }
          }
        >
          <Image src="/assets/rdc/mixer-hero.webp" alt="RDC mixer (retained across pages)" width={1400} height={737} className="h-auto w-full drop-shadow-[0_24px_24px_rgba(0,0,0,0.5)]" />
        </div>

        {/* hero copy (fades out) */}
        <div
          className="absolute left-[6%] top-1/2 max-w-xs -translate-y-1/2 transition-opacity duration-500"
          style={{ opacity: inner ? 0 : 1 }}
        >
          <p className="ad-eyebrow">RDC Concrete</p>
          <h3 className="ad-display mt-2 text-3xl" style={{ color: "var(--ad-off-white)" }}>
            CONCRETE, ENGINEERED TO <span style={{ color: "var(--ad-red-bright)" }}>MOVE INDIA.</span>
          </h3>
        </div>

        {/* inner-page content (fades in around the retained object) */}
        <div
          className="absolute left-[6%] top-[26%] max-w-md transition-opacity duration-500"
          style={{ opacity: inner ? 1 : 0 }}
        >
          <p className="ad-eyebrow">Products & Services</p>
          <h3 className="ad-display mt-2 text-2xl" style={{ color: "var(--ad-off-white)" }}>Ready Mixed Concrete</h3>
          <p className="mt-3 text-xs leading-relaxed" style={{ color: "var(--ad-concrete-300)" }}>
            18+ specialty solutions engineered to Indian Standards. The mixer you
            saw on the homepage stays with you — the page rebuilds around it, in
            the same world, with no jarring white reload.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {["SuperCrete", "GreenCrete", "SelfCrete"].map((t) => (
              <span key={t} className="rounded border px-2 py-1 text-[11px]" style={{ borderColor: "var(--ad-charcoal-700)", color: "var(--ad-concrete-300)" }}>{t}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
