"use client";

import { useRef } from "react";

/**
 * Magnetic Discover CTA. The button eases toward the cursor within a small
 * radius on hover (premium feel), snapping back on leave. Disabled for
 * coarse pointers / reduced motion. Keyboard-activatable.
 */
export function DiscoverCTA({
  label,
  onActivate,
}: {
  label: string;
  onActivate: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);

  const magnetic = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) * 0.25;
    const dy = (e.clientY - (r.top + r.height / 2)) * 0.35;
    el.style.transform = `translate(${dx}px, ${dy}px)`;
  };
  const reset = () => {
    const el = ref.current;
    if (el) el.style.transform = "translate(0,0)";
  };

  return (
    <button
      ref={ref}
      type="button"
      className="im-cta pointer-events-auto"
      onPointerMove={magnetic}
      onPointerLeave={reset}
      onClick={onActivate}
    >
      {label}
      <span aria-hidden="true">→</span>
    </button>
  );
}
