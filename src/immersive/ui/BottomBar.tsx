"use client";

import { useImmersive } from "../store";
import { worlds } from "../worlds";
import { WorldSelector } from "./WorldSelector";
import { DiscoverCTA } from "./DiscoverCTA";

/** Bottom overlay: world selector (left), Discover CTA (right), controls. */
export function BottomBar({ onDiscover }: { onDiscover: () => void }) {
  const active = useImmersive((s) => s.activeWorld);
  const replayIntro = useImmersive((s) => s.replayIntro);
  const soundOn = useImmersive((s) => s.soundOn);
  const toggleSound = useImmersive((s) => s.toggleSound);
  const world = worlds[active];

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30">
      <div className="flex flex-col gap-4 px-6 pb-6 sm:px-10 sm:pb-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <WorldSelector />
          <DiscoverCTA label={world.cta.label} onActivate={onDiscover} />
        </div>

        {/* subtle controls row */}
        <div className="flex items-center gap-4 text-[0.7rem]" style={{ color: "var(--im-muted)" }}>
          <button type="button" className="pointer-events-auto hover:text-white" onClick={replayIntro}>
            Replay intro
          </button>
          <button
            type="button"
            className="pointer-events-auto hover:text-white"
            aria-pressed={soundOn}
            onClick={toggleSound}
          >
            {soundOn ? "Sound on" : "Sound off"}
          </button>
          <span className="opacity-40">EN</span>
          <span className="ml-auto flex items-center gap-2">
            <span className="im-pulse" aria-hidden />
            <span className="hidden sm:inline">Use ← → or swipe to explore</span>
          </span>
        </div>
      </div>
    </div>
  );
}
