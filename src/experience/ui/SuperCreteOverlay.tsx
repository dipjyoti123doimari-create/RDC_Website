"use client";

import { useEffect } from "react";
import { useExperience } from "../store";

/**
 * SuperCrete product-world DOM layer. The compressed concrete monolith lives in
 * the WebGL stage; this adds product identity, supporting copy, an Explore CTA,
 * and prev/next indicators. Keyboard: Esc / ArrowLeft returns to hero.
 */
export function SuperCreteOverlay() {
  const setStage = useExperience((s) => s.setStage);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "ArrowLeft") setStage("hero");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setStage]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 flex flex-col"
      style={{ animation: "xpSceneIn 0.9s ease both" }}
    >
      <div className="flex flex-1 flex-col justify-center px-8 sm:px-12 lg:px-20">
        <div className="max-w-xl">
          <p className="xp-eyebrow">Flagship solution · High-strength concrete</p>
          <h2 className="xp-display mt-5 text-5xl sm:text-7xl">
            RDC
            <br />
            <span style={{ color: "var(--xp-green-bright)" }}>SuperCrete</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-white/65">
            Engineered compressive strength for tall towers and heavily loaded
            structures — vertical load, resolved. Watch the mass compress and
            hold its line.
          </p>

          <div className="pointer-events-auto mt-8 flex flex-wrap items-center gap-4">
            <a className="xp-cta" href="/ready-mixed-concrete">
              Explore SuperCrete
            </a>
            <button
              type="button"
              className="xp-cta-ghost"
              onClick={() => setStage("hero")}
            >
              ← Back to hero
            </button>
          </div>
        </div>
      </div>

      {/* Prev / next product indicators (SuperCrete is the flagship template) */}
      <div className="pointer-events-auto flex items-center justify-between px-8 pb-10 sm:px-12">
        <button
          type="button"
          className="xp-chip"
          onClick={() => setStage("hero")}
          aria-label="Previous — back to hero"
        >
          ← Hero
        </button>
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="h-1.5 w-6 rounded-full" style={{ background: "var(--xp-green-bright)" }} />
          <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
        </div>
        <button
          type="button"
          className="xp-chip opacity-50"
          disabled
          aria-label="Next product — coming soon"
        >
          Next →
        </button>
      </div>

      <style>{`
        @keyframes xpSceneIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          @keyframes xpSceneIn { from {opacity:1; transform:none;} to {opacity:1;} }
        }
      `}</style>
    </div>
  );
}
