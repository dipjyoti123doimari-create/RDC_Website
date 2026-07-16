"use client";

import Image from "next/image";
import { useRef } from "react";
import { useHeroParallax } from "./useHeroParallax";
import { DustLayer } from "./DustLayer";

/**
 * Phase 4.7 — premium STATIC desktop hero (Mixer World).
 *
 * Depth stack (back → front):
 *  1. atmospheric charcoal sky + directional light
 *  2. plant silo midground (real asset, softened, low)
 *  3. haze band separating mixer from plant
 *  4. RDC mixer — dominant focal object, with contact shadow
 *  5. cement/aggregate dust foreground
 *
 * Copy occupies ~35% (left), the mixer ~65% (right). Very subtle pointer
 * parallax only — the composition must read as a strong still.
 */
export function HeroComposition() {
  const root = useRef<HTMLDivElement>(null);
  const p = useHeroParallax(root);

  return (
    <div
      ref={root}
      className="h-grain relative h-full w-full overflow-hidden"
      style={{ background: "linear-gradient(175deg, var(--h-charcoal-800) 0%, var(--h-black) 78%)" }}
    >
      {/* 1. directional key light (upper right, warm-cool) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 55% at 74% 16%, rgba(210,235,220,0.14), transparent 58%), radial-gradient(50% 40% at 20% 90%, rgba(31,122,68,0.10), transparent 60%)",
        }}
      />

      {/* 2. plant silos midground */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-0 w-[46%] max-w-2xl"
        style={{ transform: `translateX(${p.x * -12}px)`, opacity: 0.42 }}
      >
        <div className="relative">
          <Image
            src="/assets/hero/silos.webp"
            alt=""
            width={560}
            height={721}
            className="h-auto w-full"
            style={{ maskImage: "linear-gradient(180deg, #000 55%, transparent 92%)", WebkitMaskImage: "linear-gradient(180deg, #000 55%, transparent 92%)" }}
          />
          {/* charcoal wash to sink it into the background */}
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, color-mix(in srgb, var(--h-charcoal-900) 45%, transparent), var(--h-charcoal-900))", mixBlendMode: "multiply" }} />
        </div>
      </div>

      {/* 3. haze */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[42%] h-48"
        style={{ background: "linear-gradient(180deg, transparent, color-mix(in srgb, var(--h-concrete-400) 14%, transparent), transparent)", filter: "blur(10px)" }}
      />

      {/* 4. mixer — dominant */}
      <div
        className="absolute right-[1%] top-1/2 w-[64%] max-w-4xl -translate-y-1/2"
        style={{ transform: `translateY(-50%) translate(${p.x * 22}px, ${p.y * 10}px)` }}
      >
        <div className="relative">
          <Image
            src="/assets/hero/mixer-desktop.webp"
            alt="RDC transit mixer"
            width={1600}
            height={843}
            priority
            className="h-auto w-full drop-shadow-[0_50px_50px_rgba(0,0,0,0.6)]"
          />
          {/* contact shadow */}
          <div
            aria-hidden
            className="absolute left-[10%] right-[6%] -bottom-3 h-10 rounded-[50%]"
            style={{ background: "radial-gradient(closest-side, rgba(0,0,0,0.7), transparent 78%)", filter: "blur(3px)" }}
          />
        </div>
      </div>

      {/* 5. dust foreground */}
      <DustLayer parallaxX={p.x} />

      {/* Copy (left, ~35%) */}
      <div className="absolute left-[6%] top-1/2 z-10 max-w-lg -translate-y-1/2">
        <p className="h-eyebrow">RDC Concrete · Since 1993</p>
        <h1 className="h-display mt-4 text-5xl lg:text-7xl">
          CONCRETE,
          <br />
          ENGINEERED TO
          <br />
          <span style={{ color: "var(--h-green-bright)" }}>MOVE INDIA.</span>
        </h1>
        <p className="mt-6 max-w-sm text-sm leading-relaxed" style={{ color: "var(--h-concrete-300)" }}>
          India&rsquo;s largest independent ready-mixed concrete manufacturer.
          Engineered quality, delivered from 140+ plants nationwide.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <span className="h-cta">Explore Products</span>
          <span className="h-cta-ghost">See Plant Network</span>
        </div>
      </div>

      {/* Stats strip (bottom) */}
      <div className="absolute inset-x-0 bottom-0 z-10 border-t px-[6%] py-5" style={{ borderColor: "color-mix(in srgb, var(--h-cement) 12%, transparent)", background: "linear-gradient(0deg, color-mix(in srgb, var(--h-black) 70%, transparent), transparent)" }}>
        <div className="flex flex-wrap items-end gap-x-12 gap-y-3">
          {[
            { v: "140+", l: "RMC plants" },
            { v: "#2", l: "in India by revenue" },
            { v: "18+", l: "specialty solutions" },
            { v: "30 yrs", l: "engineering trust" },
          ].map((s) => (
            <div key={s.l}>
              <div className="h-stat-value text-2xl">{s.v}</div>
              <div className="h-stat-label mt-0.5">{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-24 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex">
        <div className="h-scroll" aria-hidden />
      </div>
    </div>
  );
}
