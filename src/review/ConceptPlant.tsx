"use client";

import Image from "next/image";
import { useRef } from "react";
import { MaterialGrit } from "./parts";
import { useParallax } from "./useParallax";

/**
 * CONCEPT C — PLANT WORLD.
 * Real graded RDC batching-plant photo as the industrial background structure,
 * darkened for cinema, with an RDC mixer leaving the plant in the foreground and
 * material grit at the base. Feels like entering an RDC production world.
 */
export function ConceptPlant({ variant = "desktop" }: { variant?: "desktop" | "mobile" }) {
  const root = useRef<HTMLDivElement>(null);
  const p = useParallax(root);
  const mobile = variant === "mobile";

  return (
    <div ref={root} className="ad-grain relative h-full w-full overflow-hidden bg-black">
      {/* background: real graded plant */}
      <div
        className="absolute inset-0"
        style={{ transform: `scale(1.08) translate(${p.x * -10}px, ${p.y * -6}px)` }}
      >
        <Image
          src="/assets/rdc/plant-graded.webp"
          alt="RDC batching plant"
          fill
          priority
          className="object-cover"
          style={{ objectPosition: "center" }}
        />
      </div>

      {/* cinematic darkening + red key light */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(12,11,10,0.92) 0%, rgba(12,11,10,0.5) 45%, rgba(12,11,10,0.2) 100%), radial-gradient(60% 60% at 78% 30%, rgba(200,54,42,0.14), transparent 60%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: "linear-gradient(180deg, transparent 40%, rgba(12,11,10,0.85) 100%)" }}
      />

      {/* foreground: mixer leaving the plant */}
      <div
        className={"absolute " + (mobile ? "-right-6 bottom-[14%] w-[78%]" : "right-[2%] bottom-[8%] w-[46%]")}
        style={{ transform: `translate(${p.x * 22}px, ${p.y * 10}px)` }}
      >
        <Image
          src="/assets/rdc/mixer-hero.webp"
          alt="RDC mixer leaving the plant"
          width={1400}
          height={737}
          className="h-auto w-full drop-shadow-[0_36px_36px_rgba(0,0,0,0.6)]"
        />
      </div>

      <MaterialGrit tone="brown" />

      {/* copy */}
      <div className={"absolute z-10 " + (mobile ? "left-6 right-6 top-10" : "left-[6%] top-1/2 max-w-md -translate-y-1/2")}>
        <p className="ad-eyebrow">Inside the production world</p>
        <h1 className={"ad-display mt-3 " + (mobile ? "text-3xl" : "text-5xl lg:text-6xl")}>
          140+ PLANTS.
          <br />
          ONE STANDARD OF
          <br />
          <span style={{ color: "var(--ad-red-bright)" }}>PRECISION.</span>
        </h1>
        <div className="mt-6 flex flex-wrap gap-3">
          <span className="ad-cta">Explore operations</span>
          <span className="ad-cta-ghost">Our network</span>
        </div>
      </div>
    </div>
  );
}
