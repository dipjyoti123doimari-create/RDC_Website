"use client";

import Image from "next/image";

/**
 * No-WebGL / progressive-enhancement fallback. Keeps the brand atmosphere and
 * the real content, using the transparent mixer asset as a static hero object.
 * No experience is "broken" — it degrades to a strong static hero.
 */
export function StaticFallback() {
  return (
    <div className="rdc-xp xp-grain xp-vignette relative flex min-h-screen flex-col justify-center overflow-hidden px-8 sm:px-12 lg:px-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(120% 90% at 70% 20%, var(--xp-green-deep) 0%, var(--xp-mineral-900) 60%)",
        }}
      />
      <div className="pointer-events-none absolute right-0 top-1/2 -z-10 w-[60%] max-w-3xl -translate-y-1/2 opacity-90">
        <Image
          src="/assets/rdc/transit-mixer.webp"
          alt="RDC transit mixer"
          width={900}
          height={474}
          priority
          className="h-auto w-full"
        />
      </div>

      <div className="max-w-2xl">
        <p className="xp-eyebrow">RDC Concrete · We Promise, We Deliver</p>
        <h1 className="xp-display mt-5 text-5xl sm:text-7xl">
          Concrete,{" "}
          <span style={{ color: "var(--xp-green-bright)" }}>engineered</span>.
        </h1>
        <p className="mt-6 max-w-md text-white/60">
          India&rsquo;s largest independent ready-mixed concrete manufacturer.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a className="xp-cta" href="/ready-mixed-concrete">
            Explore our concrete
          </a>
          <a className="xp-cta-ghost" href="/contact">
            Find a plant
          </a>
        </div>
      </div>
    </div>
  );
}
