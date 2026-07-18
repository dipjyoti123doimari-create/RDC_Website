"use client";

import { useImmersive } from "../store";
import { worlds } from "../worlds";

/** Bottom scene-integrated world selector. Keyboard arrows handled globally. */
export function WorldSelector() {
  const active = useImmersive((s) => s.activeWorld);
  const setWorld = useImmersive((s) => s.setWorld);

  return (
    <div
      role="tablist"
      aria-label="Product worlds"
      className="pointer-events-auto flex items-center gap-5 overflow-x-auto pb-1"
    >
      {worlds.map((w, i) => (
        <button
          key={w.id}
          role="tab"
          aria-selected={i === active}
          tabIndex={i === active ? 0 : -1}
          className="im-world-btn"
          onClick={() => setWorld(i)}
        >
          <span className="mr-2 font-mono text-[0.65rem] opacity-50">
            {String(i + 1).padStart(2, "0")}
          </span>
          {w.nav}
        </button>
      ))}
    </div>
  );
}
