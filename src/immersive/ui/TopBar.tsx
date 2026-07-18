"use client";

import Link from "next/link";
import { useImmersive } from "../store";

/** Minimal top overlay: RDC logo (left), hamburger (right). No white navbar. */
export function TopBar() {
  const toggleMenu = useImmersive((s) => s.toggleMenu);

  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between px-6 py-5 sm:px-10">
      <Link href="/" className="pointer-events-auto flex items-center gap-2" aria-label="RDC Concrete home">
        <span
          className="grid h-8 w-8 place-items-center text-[10px] font-bold text-white"
          style={{ background: "var(--im-accent)", clipPath: "polygon(50% 0,93% 25%,93% 75%,50% 100%,7% 75%,7% 25%)" }}
        >
          RDC
        </span>
        <span className="text-sm font-semibold tracking-tight">RDC Concrete</span>
      </Link>

      <button
        type="button"
        aria-label="Open menu"
        className="im-icon-btn pointer-events-auto"
        onClick={() => toggleMenu(true)}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </button>
    </div>
  );
}
