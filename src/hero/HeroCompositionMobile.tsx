"use client";

import Image from "next/image";
import { DustLayer } from "./DustLayer";

/**
 * Phase 4.7 — premium STATIC mobile hero (Mixer World).
 *
 * A deliberately different composition from desktop (not a shrink): vertical
 * rhythm — eyebrow + headline at top, the mixer as a large centred focal
 * object over a soft silo base band, compact CTAs and a 2-up stat row. The
 * mixer stays recognisable and dominant; copy stays legible.
 */
export function HeroCompositionMobile() {
  return (
    <div
      className="h-grain relative flex h-full w-full flex-col overflow-hidden"
      style={{ background: "linear-gradient(180deg, var(--h-charcoal-800) 0%, var(--h-black) 82%)" }}
    >
      {/* directional light */}
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(70% 40% at 60% 8%, rgba(210,235,220,0.14), transparent 60%)" }} />

      {/* silo base band */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 opacity-30">
        <Image
          src="/assets/hero/silos.webp"
          alt=""
          width={560}
          height={721}
          className="h-56 w-full object-cover object-top"
          style={{ maskImage: "linear-gradient(180deg, transparent, #000 40%, transparent)", WebkitMaskImage: "linear-gradient(180deg, transparent, #000 40%, transparent)" }}
        />
      </div>

      {/* copy top */}
      <div className="relative z-10 px-6 pt-10">
        <p className="h-eyebrow">RDC Concrete</p>
        <h1 className="h-display mt-3 text-4xl">
          CONCRETE,
          <br />
          ENGINEERED TO
          <br />
          <span style={{ color: "var(--h-green-bright)" }}>MOVE INDIA.</span>
        </h1>
      </div>

      {/* mixer centrepiece */}
      <div className="relative z-10 mt-2 flex flex-1 items-center px-2">
        <div className="relative w-full">
          <Image
            src="/assets/hero/mixer-mobile.webp"
            alt="RDC transit mixer"
            width={760}
            height={400}
            priority
            className="h-auto w-full drop-shadow-[0_30px_30px_rgba(0,0,0,0.6)]"
          />
          <div aria-hidden className="absolute left-[12%] right-[10%] -bottom-1 h-6 rounded-[50%]" style={{ background: "radial-gradient(closest-side, rgba(0,0,0,0.7), transparent)", filter: "blur(2px)" }} />
        </div>
      </div>

      {/* CTAs + stats */}
      <div className="relative z-10 px-6 pb-8">
        <div className="flex gap-3">
          <span className="h-cta flex-1">Explore Products</span>
          <span className="h-cta-ghost flex-1">Network</span>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4">
          {[
            { v: "140+", l: "RMC plants" },
            { v: "#2", l: "in India by revenue" },
          ].map((s) => (
            <div key={s.l}>
              <div className="h-stat-value text-xl">{s.v}</div>
              <div className="h-stat-label mt-0.5">{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      <DustLayer />
    </div>
  );
}
