"use client";

import Image from "next/image";
import { useRef } from "react";
import { SiloSilhouette, MaterialGrit } from "./parts";
import { useParallax } from "./useParallax";

/**
 * CONCEPT A — MIXER WORLD.
 * Depth layers (back → front):
 *  1. atmospheric sky/dust gradient
 *  2. batching-plant silo silhouette
 *  3. haze band
 *  4. RDC mixer (real asset) with contact shadow
 *  5. foreground aggregate/cement grit
 * Copy is secondary to the mixer (≈35% weight).
 */
export function ConceptMixer({ variant = "desktop" }: { variant?: "desktop" | "mobile" }) {
  const root = useRef<HTMLDivElement>(null);
  const p = useParallax(root);
  const mobile = variant === "mobile";

  return (
    <div
      ref={root}
      className="ad-grain ad-vignette relative h-full w-full overflow-hidden"
      style={{ background: "linear-gradient(180deg, var(--ad-charcoal-800) 0%, var(--ad-black) 100%)" }}
    >
      {/* 1. warm directional light wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(70% 55% at 68% 22%, rgba(255,236,206,0.14), transparent 60%)" }}
      />

      {/* 2. plant silo silhouette (deep) */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-0 right-0"
        style={{ transform: `translateX(${p.x * -14}px)`, opacity: 0.55 }}
      >
        <SiloSilhouette className={mobile ? "h-40 w-full" : "h-64 w-full"} color="var(--ad-charcoal-700)" />
      </div>

      {/* 3. haze */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-1/4 h-40"
        style={{ background: "linear-gradient(180deg, transparent, color-mix(in srgb, var(--ad-mineral-brown) 22%, transparent))", filter: "blur(8px)" }}
      />

      {/* 4. mixer + contact shadow */}
      <div
        className={"absolute " + (mobile ? "left-1/2 top-[46%] w-[92%] -translate-x-1/2 -translate-y-1/2" : "right-[3%] top-1/2 w-[62%] -translate-y-1/2")}
        style={{ transform: `translate(${p.x * 26}px, ${p.y * 14}px)${mobile ? " translateX(-50%) translateY(-50%)" : " translateY(-50%)"}` }}
      >
        <div className="relative">
          <Image
            src="/assets/rdc/mixer-hero.webp"
            alt="RDC transit mixer"
            width={1400}
            height={737}
            priority
            className="h-auto w-full drop-shadow-[0_40px_40px_rgba(0,0,0,0.55)]"
          />
          {/* ground contact shadow */}
          <div
            aria-hidden
            className="absolute left-[8%] right-[8%] -bottom-4 h-8 rounded-[50%]"
            style={{ background: "radial-gradient(closest-side, rgba(0,0,0,0.6), transparent)" }}
          />
        </div>
      </div>

      {/* 5. foreground grit */}
      <MaterialGrit tone="aggregate" />

      {/* Copy (secondary) */}
      <div className={"absolute z-10 " + (mobile ? "left-6 right-6 top-10" : "left-[6%] top-1/2 max-w-md -translate-y-1/2")}>
        <p className="ad-eyebrow">RDC Concrete</p>
        <h1 className={"ad-display mt-3 " + (mobile ? "text-3xl" : "text-5xl lg:text-6xl")}>
          CONCRETE,
          <br />
          ENGINEERED TO
          <br />
          <span style={{ color: "var(--ad-red-bright)" }}>MOVE INDIA.</span>
        </h1>
        {!mobile && (
          <p className="mt-5 max-w-sm text-sm leading-relaxed" style={{ color: "var(--ad-concrete-300)" }}>
            India&rsquo;s largest independent ready-mixed concrete manufacturer —
            140+ plants, delivered with precision.
          </p>
        )}
        <div className="mt-6 flex flex-wrap gap-3">
          <span className="ad-cta">Explore concrete</span>
          <span className="ad-cta-ghost">Find a plant</span>
        </div>
      </div>
    </div>
  );
}
