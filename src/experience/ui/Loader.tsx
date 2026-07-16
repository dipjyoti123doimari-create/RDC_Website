"use client";

import { useExperience } from "../store";

export function Loader() {
  const progress = useExperience((s) => s.progress);
  const pct = Math.round(progress * 100);

  return (
    <div className="fixed inset-0 z-20 flex flex-col items-center justify-center">
      <div className="flex flex-col items-center gap-6">
        {/* Mark */}
        <div className="relative grid h-16 w-16 place-items-center">
          <span
            className="absolute inset-0 rounded-full"
            style={{
              background:
                "conic-gradient(var(--xp-green-bright) " +
                pct +
                "%, color-mix(in srgb, var(--xp-bone) 12%, transparent) 0)",
              mask: "radial-gradient(farthest-side, transparent 60%, #000 62%)",
              WebkitMask:
                "radial-gradient(farthest-side, transparent 60%, #000 62%)",
            }}
          />
          <span className="text-lg font-bold" style={{ color: "var(--xp-green-bright)" }}>
            R
          </span>
        </div>

        <div className="text-center">
          <p className="xp-eyebrow">Preparing the concrete world</p>
          <p className="mt-2 font-mono text-sm text-white/50">{pct}%</p>
        </div>
      </div>
    </div>
  );
}
