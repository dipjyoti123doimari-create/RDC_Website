"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * Page-continuity preview: the hero mixer persists into an inner page — it
 * reduces and shifts, the plant background softens, content opens around it,
 * the header identity stays, and there is no white flash / theme switch.
 */
export function HeroContinuity() {
  const [inner, setInner] = useState(false);

  return (
    <div>
      <div role="tablist" aria-label="Continuity" className="mb-4 flex flex-wrap items-center gap-3">
        <button type="button" role="tab" aria-selected={!inner} onClick={() => setInner(false)} className="h-cta-ghost !h-9 !px-4 !text-xs">
          Homepage hero
        </button>
        <button type="button" role="tab" aria-selected={inner} onClick={() => setInner(true)} className="h-cta-ghost !h-9 !px-4 !text-xs">
          Inner page
        </button>
        <span className="text-xs" style={{ color: "var(--h-concrete-400)" }}>
          shared mixer · same green world · no white flash
        </span>
      </div>

      <div className="relative aspect-[16/9] overflow-hidden rounded-lg border" style={{ borderColor: "var(--h-charcoal-700)", background: "linear-gradient(175deg, var(--h-charcoal-800), var(--h-black))" }}>
        {/* header identity (persists) */}
        <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-3">
          <div className="flex items-center gap-2">
            <Image src="/assets/rdc/logo.webp" alt="RDC" width={40} height={24} className="h-5 w-auto" />
            <span className="text-sm font-semibold">RDC Concrete</span>
          </div>
          <span className="text-[11px]" style={{ color: "var(--h-concrete-400)" }}>Products · Capabilities · Contact</span>
        </div>

        {/* soft plant bg (persists, softens on inner) */}
        <div
          aria-hidden
          className="absolute bottom-0 left-0 w-[42%] transition-all duration-700"
          style={{ opacity: inner ? 0.14 : 0.34 }}
        >
          <Image src="/assets/hero/silos.webp" alt="" width={560} height={721} className="h-auto w-full" style={{ maskImage: "linear-gradient(180deg,#000 55%,transparent)", WebkitMaskImage: "linear-gradient(180deg,#000 55%,transparent)" }} />
        </div>

        {/* shared mixer — transforms */}
        <div
          className="absolute transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={inner ? { right: "5%", top: "24%", width: "34%" } : { right: "1%", top: "50%", width: "60%", transform: "translateY(-50%)" }}
        >
          <Image src="/assets/hero/mixer-desktop.webp" alt="RDC mixer (retained)" width={1600} height={843} className="h-auto w-full drop-shadow-[0_28px_28px_rgba(0,0,0,0.55)]" />
        </div>

        {/* hero copy (fades out) */}
        <div className="absolute left-[6%] top-1/2 max-w-xs -translate-y-1/2 transition-opacity duration-500" style={{ opacity: inner ? 0 : 1 }}>
          <p className="h-eyebrow">RDC Concrete</p>
          <h3 className="h-display mt-2 text-3xl">
            ENGINEERED TO <span style={{ color: "var(--h-green-bright)" }}>MOVE INDIA.</span>
          </h3>
        </div>

        {/* inner content (fades in around retained object) */}
        <div className="absolute left-[6%] top-[26%] max-w-md transition-opacity duration-500" style={{ opacity: inner ? 1 : 0 }}>
          <p className="h-eyebrow">Products & Services</p>
          <h3 className="h-display mt-2 text-2xl">Ready Mixed Concrete</h3>
          <p className="mt-3 text-xs leading-relaxed" style={{ color: "var(--h-concrete-300)" }}>
            18+ specialty solutions engineered to Indian Standards. The mixer stays
            with you — the page rebuilds around it in the same world, no jarring
            white reload.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {["SuperCrete", "GreenCrete", "SelfCrete"].map((t) => (
              <span key={t} className="rounded border px-2 py-1 text-[11px]" style={{ borderColor: "var(--h-charcoal-700)", color: "var(--h-concrete-300)" }}>{t}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
