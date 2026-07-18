"use client";

import { useEffect, useState } from "react";
import { useImmersive } from "../store";

/**
 * Scene 0 — branded loader. Aggregate dots settle into an RDC hexagon mark as
 * real progress advances. Skip appears after 1.5s; hard fallback at 5s so the
 * user is never trapped.
 */
export function Loader({ onDone }: { onDone: () => void }) {
  const progress = useImmersive((s) => s.progress);
  const [skippable, setSkippable] = useState(false);
  const pct = Math.round(progress * 100);

  useEffect(() => {
    const t = setTimeout(() => setSkippable(true), 1500);
    const hard = setTimeout(onDone, 5000);
    return () => {
      clearTimeout(t);
      clearTimeout(hard);
    };
  }, [onDone]);

  useEffect(() => {
    if (progress >= 1) {
      const t = setTimeout(onDone, 250);
      return () => clearTimeout(t);
    }
  }, [progress, onDone]);

  return (
    <div className="absolute inset-0 z-50 flex flex-col items-center justify-center">
      <div className="relative h-24 w-24">
        {/* aggregate dots settling toward the mark */}
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i / 12) * Math.PI * 2;
          const settle = progress; // 1 = settled to ring
          const r = 46 * (1 - settle) + 30 * settle;
          const x = 48 + Math.cos(angle) * r;
          const y = 48 + Math.sin(angle) * r;
          return (
            <span
              key={i}
              className="absolute rounded-sm"
              style={{
                left: x,
                top: y,
                width: 5,
                height: 5,
                background: i % 3 === 0 ? "var(--im-accent-bright)" : "var(--im-muted)",
                opacity: 0.4 + settle * 0.6,
                transform: `rotate(${settle * 180}deg)`,
                transition: "opacity 0.3s",
              }}
            />
          );
        })}
        {/* RDC hexagon mark, revealed as progress completes */}
        <div
          className="absolute inset-0 grid place-items-center"
          style={{ opacity: Math.max(0, progress - 0.4) / 0.6 }}
        >
          <div
            className="grid h-12 w-12 place-items-center text-sm font-bold text-white"
            style={{
              background: "var(--im-accent)",
              clipPath: "polygon(50% 0, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)",
            }}
          >
            RDC
          </div>
        </div>
      </div>

      <p className="im-eyebrow mt-8">Preparing the concrete world</p>
      <p className="mt-2 font-mono text-xs text-white/50">{pct}%</p>

      {skippable && (
        <button
          type="button"
          onClick={onDone}
          className="mt-6 text-xs text-white/60 underline-offset-4 hover:text-white hover:underline"
        >
          Skip
        </button>
      )}
    </div>
  );
}
