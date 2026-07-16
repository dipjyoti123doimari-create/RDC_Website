"use client";

import { useExperience } from "../store";

/**
 * Hero DOM layer: minimal copy over the formed WebGL object. The mixer/particle
 * object lives in the WebGL stage behind this; here we add only the wordmark,
 * one line, CTAs and the scroll indicator. Large negative space by design.
 */
export function HeroOverlay() {
  const setStage = useExperience((s) => s.setStage);

  return (
    <div className="pointer-events-none fixed inset-0 z-10 flex flex-col">
      <div className="flex flex-1 flex-col justify-center px-8 sm:px-12 lg:px-20">
        <div className="max-w-2xl" style={{ animation: "xpHeroIn 1s ease 0.1s both" }}>
          <p className="xp-eyebrow">RDC Concrete · We Promise, We Deliver</p>
          <h1 className="xp-display mt-5 text-5xl sm:text-7xl lg:text-8xl">
            Concrete,
            <br />
            <span style={{ color: "var(--xp-green-bright)" }}>engineered</span>
            <br />
            in motion.
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-white/60">
            India&rsquo;s largest independent ready-mixed concrete manufacturer —
            an interactive world of precision materials.
          </p>

          <div className="pointer-events-auto mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              className="xp-cta"
              onClick={() => setStage("supercrete")}
            >
              Enter the SuperCrete world
            </button>
            <a className="xp-cta-ghost" href="#materials">
              Explore materials
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="flex items-center justify-center pb-10">
        <div className="flex flex-col items-center gap-3">
          <div className="xp-scroll-hint" aria-hidden="true" />
          <span className="text-[0.7rem] uppercase tracking-[0.24em] text-white/40">
            Scroll
          </span>
        </div>
      </div>

      <style>{`
        @keyframes xpHeroIn {
          from { opacity: 0; transform: translateY(24px); filter: blur(6px); }
          to { opacity: 1; transform: translateY(0); filter: blur(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          @keyframes xpHeroIn { from {opacity:1; transform:none; filter:none;} to {opacity:1;} }
        }
      `}</style>
    </div>
  );
}
