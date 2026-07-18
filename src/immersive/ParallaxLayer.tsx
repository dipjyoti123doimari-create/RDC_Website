"use client";

import { useEffect, useRef } from "react";
import type { CursorRef } from "./useCursor";

/**
 * A depth layer that translates with the lerped cursor. Depth is the max px of
 * movement (per brief §16 budget: bg 4–8, plant 8–14, object 12–20, foreground
 * 20–34, text 3–6). Applies transforms imperatively via rAF — no per-frame
 * React renders. Adds a base transform (e.g. centering) that parallax composes
 * onto.
 */
export function ParallaxLayer({
  cursor,
  depth,
  baseTransform = "",
  className,
  style,
  children,
  as: Tag = "div",
}: {
  cursor: CursorRef;
  depth: number;
  baseTransform?: string;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
  as?: "div" | "figure";
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const loop = () => {
      const dx = cursor.current.x * depth;
      const dy = cursor.current.y * depth;
      el.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) ${baseTransform}`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [cursor, depth, baseTransform]);

  const Comp = Tag as "div";
  return (
    <Comp
      ref={ref}
      className={className}
      style={{ ...style, transform: baseTransform, willChange: "transform" }}
    >
      {children}
    </Comp>
  );
}
