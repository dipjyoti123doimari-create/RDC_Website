"use client";

import { useExperience } from "../store";

/** Dev-only debug controls (never rendered in production build). */
export function DebugPanel({ fps }: { fps: number }) {
  const {
    stage,
    setStage,
    lowPower,
    toggleLowPower,
    forcedReducedMotion,
    toggleForcedReducedMotion,
    showFps,
    toggleFps,
    replayIntro,
  } = useExperience();

  return (
    <div className="fixed bottom-4 left-4 z-40 w-56 rounded-lg border border-white/15 bg-black/70 p-3 font-mono text-[11px] text-white/80 backdrop-blur">
      <div className="mb-2 flex items-center justify-between">
        <span className="font-semibold text-[var(--xp-green-bright)]">DEBUG</span>
        {showFps && <span>{fps} fps</span>}
      </div>

      <div className="mb-2">
        <div className="mb-1 text-white/40">stage: {stage}</div>
        <div className="flex flex-wrap gap-1">
          {(["loading", "intro", "hero", "supercrete"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStage(s)}
              className={
                "rounded px-1.5 py-0.5 " +
                (stage === s ? "bg-[var(--xp-green)] text-black" : "bg-white/10")
              }
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <button onClick={replayIntro} className="rounded bg-white/10 px-1.5 py-0.5 text-left">
          replay intro
        </button>
        <button
          onClick={toggleLowPower}
          className={"rounded px-1.5 py-0.5 text-left " + (lowPower ? "bg-amber-500/40" : "bg-white/10")}
        >
          low-power: {lowPower ? "on" : "off"}
        </button>
        <button
          onClick={toggleForcedReducedMotion}
          className={"rounded px-1.5 py-0.5 text-left " + (forcedReducedMotion ? "bg-amber-500/40" : "bg-white/10")}
        >
          reduced-motion: {forcedReducedMotion ? "on" : "off"}
        </button>
        <button
          onClick={toggleFps}
          className={"rounded px-1.5 py-0.5 text-left " + (showFps ? "bg-[var(--xp-green)]/40" : "bg-white/10")}
        >
          show fps: {showFps ? "on" : "off"}
        </button>
      </div>
    </div>
  );
}
