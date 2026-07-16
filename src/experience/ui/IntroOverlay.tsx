"use client";

import { useEffect, useState } from "react";

const captions = [
  "Cement dust",
  "Sand and aggregate",
  "Water and admixture",
  "Precision, combined",
];

/**
 * DOM layer over the intro: minimal narrative captions timed to the material
 * formation, plus an always-available Skip. The WebGL formation itself carries
 * the visual; captions are sparse and low.
 */
export function IntroOverlay({ onSkip }: { onSkip: () => void }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timings = [200, 1900, 3600, 5200];
    const timers = timings.map((t, i) =>
      window.setTimeout(() => setIndex(i), t),
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-end p-8 sm:p-12">
      <div className="pointer-events-none mb-24 sm:mb-28">
        <p
          key={index}
          className="xp-eyebrow"
          style={{ animation: "xpFadeUp 0.6s ease both" }}
        >
          {captions[index]}
        </p>
      </div>

      {/* Skip — always reachable */}
      <button
        type="button"
        onClick={onSkip}
        className="xp-chip pointer-events-auto fixed bottom-8 right-8"
      >
        Skip intro
        <span aria-hidden="true">→</span>
      </button>

      <style>{`
        @keyframes xpFadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          @keyframes xpFadeUp { from {opacity:1;} to {opacity:1;} }
        }
      `}</style>
    </div>
  );
}
