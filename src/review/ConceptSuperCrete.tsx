"use client";

import { useRef } from "react";
import { MaterialGrit } from "./parts";
import { useParallax } from "./useParallax";

/**
 * SUPERCRETE — revised concept.
 * Replaces the rejected neon floating-slab with a real concrete-engineering
 * composition: a high-rise structural core rising from a dense foundation mass,
 * load-bearing columns, controlled RED structural accents (stress/load lines),
 * warm concrete tones. Reads as high-strength concrete in a building context.
 */
export function ConceptSuperCrete({ variant = "desktop" }: { variant?: "desktop" | "mobile" }) {
  const root = useRef<HTMLDivElement>(null);
  const p = useParallax(root);
  const mobile = variant === "mobile";

  return (
    <div
      ref={root}
      className="ad-grain ad-vignette relative h-full w-full overflow-hidden"
      style={{ background: "linear-gradient(180deg, var(--ad-charcoal-800), var(--ad-black))" }}
    >
      {/* directional key light from upper right */}
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(60% 60% at 72% 12%, rgba(255,238,214,0.12), transparent 55%)" }} />

      {/* Structural composition (SVG) */}
      <div
        className={"absolute bottom-0 " + (mobile ? "left-1/2 h-[70%] w-[90%] -translate-x-1/2" : "right-[8%] h-[86%] w-[46%]")}
        style={{ transform: mobile ? `translateX(-50%) translate(${p.x * 10}px,0)` : `translate(${p.x * 16}px, ${p.y * 6}px)` }}
      >
        <svg viewBox="0 0 400 620" className="h-full w-full" aria-label="High-strength structural concrete core">
          <defs>
            <linearGradient id="conc" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#3f3b34" />
              <stop offset="0.5" stopColor="#57524889" />
              <stop offset="0.5" stopColor="#575248" />
              <stop offset="1" stopColor="#302c26" />
            </linearGradient>
            <linearGradient id="core" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#4a463f" />
              <stop offset="1" stopColor="#2a2721" />
            </linearGradient>
          </defs>

          {/* contact shadow */}
          <ellipse cx="200" cy="600" rx="180" ry="18" fill="rgba(0,0,0,0.55)" />

          {/* dense foundation mass */}
          <path d="M40 600 L360 600 L340 520 L60 520 Z" fill="url(#conc)" />
          <rect x="60" y="500" width="280" height="24" fill="#4a463f" />

          {/* load-bearing columns */}
          {[90, 160, 240, 310].map((x) => (
            <rect key={x} x={x} y="150" width="28" height="352" fill="url(#core)" />
          ))}

          {/* rising structural core */}
          <rect x="150" y="40" width="100" height="470" fill="url(#core)" />
          {/* floor slabs */}
          {Array.from({ length: 9 }).map((_, i) => (
            <rect key={i} x="70" y={160 + i * 40} width="260" height="8" fill="#5a5449" />
          ))}

          {/* controlled RED structural stress / load accents */}
          <rect x="150" y="40" width="100" height="470" fill="none" stroke="#c8362a" strokeWidth="2.5" opacity="0.9" />
          <line x1="200" y1="40" x2="200" y2="510" stroke="#e24a34" strokeWidth="2" opacity="0.6" />
          {/* compression arrows at base */}
          <path d="M180 470 L200 500 L220 470" fill="none" stroke="#e24a34" strokeWidth="2.5" />
          <path d="M180 440 L200 470 L220 440" fill="none" stroke="#c8362a" strokeWidth="2" opacity="0.6" />
        </svg>
      </div>

      <MaterialGrit tone="cement" />

      {/* copy */}
      <div className={"absolute z-10 " + (mobile ? "left-6 right-6 top-8" : "left-[7%] top-1/2 max-w-md -translate-y-1/2")}>
        <p className="ad-eyebrow">Flagship solution</p>
        <h1 className={"ad-display mt-3 " + (mobile ? "text-4xl" : "text-6xl")}>
          RDC
          <br />
          <span style={{ color: "var(--ad-red-bright)" }}>SUPERCRETE</span>
        </h1>
        <p className="mt-5 max-w-sm text-sm leading-relaxed" style={{ color: "var(--ad-concrete-300)" }}>
          High-strength concrete engineered for vertical load — the structural
          core of towers and heavily loaded frames. Strength you build on.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <span className="ad-cta">Explore SuperCrete</span>
        </div>
      </div>
    </div>
  );
}
