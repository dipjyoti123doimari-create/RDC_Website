"use client";

import Link from "next/link";

/** Small marker so the prototype is never mistaken for the live homepage. */
export function PrototypeChrome() {
  return (
    <div className="fixed right-8 top-8 z-[60] flex items-center gap-2">
      <span className="xp-chip" style={{ pointerEvents: "none" }}>
        Prototype · Phase 4.5
      </span>
      <Link href="/" className="xp-chip">
        Exit ↗
      </Link>
    </div>
  );
}
