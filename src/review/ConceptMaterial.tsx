"use client";

import Image from "next/image";
import { useRef } from "react";
import { useParallax } from "./useParallax";

/**
 * CONCEPT B — MATERIAL WORLD.
 * The six ingredients of concrete, each visually DISTINCT (colour, particle
 * size, weight), converging toward the recognisable RDC mixer silhouette.
 * Directly answers the rejected "undefined white glowing mass": every material
 * is discrete and labelled, and the convergence target is a real object.
 */

const materials = [
  { name: "Cement", note: "fine grey dust", color: "var(--ad-concrete-400)", size: 2, density: 40 },
  { name: "Sand", note: "fine mineral", color: "var(--ad-mineral-brown-light)", size: 3, density: 32 },
  { name: "10mm aggregate", note: "small stone", color: "var(--ad-concrete-500)", size: 6, density: 16 },
  { name: "20mm aggregate", note: "coarse stone", color: "var(--ad-concrete-600)", size: 9, density: 10 },
  { name: "Water", note: "admixture stream", color: "#5a7d8c", size: 3, density: 20 },
  { name: "Admixture", note: "performance dose", color: "var(--ad-red)", size: 3, density: 8 },
];

function MaterialColumn({
  m,
  index,
  total,
  px,
}: {
  m: (typeof materials)[number];
  index: number;
  total: number;
  px: number;
}) {
  const dots = Array.from({ length: m.density });
  const lane = (index + 0.5) / total; // 0..1 horizontal position
  return (
    <div
      className="pointer-events-none absolute top-0 h-full"
      style={{ left: `${lane * 100}%`, transform: `translateX(${px * (index - total / 2) * 4}px)` }}
    >
      {dots.map((_, i) => {
        const seed = (i * 53 + index * 17) % 100;
        return (
          <span
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${-8 + (seed % 16)}px`,
              top: `${(seed * 1.4) % 62}%`,
              width: m.size,
              height: m.size,
              background: m.color,
              opacity: 0.25 + (seed % 50) / 100,
            }}
          />
        );
      })}
      {/* convergence trail toward center-bottom object */}
      <div
        className="absolute left-0 top-[62%] h-[30%] w-px"
        style={{ background: `linear-gradient(180deg, ${m.color}, transparent)`, opacity: 0.4 }}
      />
    </div>
  );
}

export function ConceptMaterial({ variant = "desktop" }: { variant?: "desktop" | "mobile" }) {
  const root = useRef<HTMLDivElement>(null);
  const p = useParallax(root);
  const mobile = variant === "mobile";

  return (
    <div
      ref={root}
      className="ad-grain ad-vignette relative h-full w-full overflow-hidden"
      style={{ background: "radial-gradient(120% 80% at 50% 0%, var(--ad-charcoal-800), var(--ad-black) 70%)" }}
    >
      {/* material columns falling from top */}
      <div className="absolute inset-0">
        {materials.map((m, i) => (
          <MaterialColumn key={m.name} m={m} index={i} total={materials.length} px={p.x} />
        ))}
      </div>

      {/* convergence target: RDC mixer silhouette (recognisable object) */}
      <div
        className={"absolute left-1/2 -translate-x-1/2 " + (mobile ? "bottom-[16%] w-[80%]" : "bottom-[10%] w-[42%]")}
        style={{ transform: `translateX(-50%) translate(${p.x * 12}px, ${p.y * 6}px)` }}
      >
        <div
          aria-hidden
          className="absolute -inset-6 rounded-[50%]"
          style={{ background: "radial-gradient(closest-side, rgba(200,54,42,0.18), transparent)" }}
        />
        <Image
          src="/assets/rdc/mixer-hero.webp"
          alt="RDC mixer — the materials combine"
          width={1400}
          height={737}
          className="relative h-auto w-full drop-shadow-[0_30px_30px_rgba(0,0,0,0.5)]"
        />
      </div>

      {/* material legend (proves each is distinct) */}
      <div className={"absolute z-10 flex flex-wrap gap-x-4 gap-y-1 " + (mobile ? "left-6 right-6 top-6" : "left-[6%] top-8 max-w-md")}>
        {materials.map((m) => (
          <span key={m.name} className="inline-flex items-center gap-1.5 text-[11px]" style={{ color: "var(--ad-concrete-300)" }}>
            <span className="inline-block rounded-full" style={{ width: Math.max(6, m.size), height: Math.max(6, m.size), background: m.color }} />
            {m.name}
          </span>
        ))}
      </div>

      {/* headline */}
      <div className={"absolute z-10 " + (mobile ? "left-6 right-6 bottom-8" : "left-[6%] top-1/2 max-w-sm -translate-y-1/2")}>
        <p className="ad-eyebrow">Six materials · One promise</p>
        <h1 className={"ad-display mt-3 " + (mobile ? "text-3xl" : "text-5xl")}>
          THE SCIENCE OF
          <br />
          <span style={{ color: "var(--ad-red-bright)" }}>EVERY POUR.</span>
        </h1>
      </div>
    </div>
  );
}
