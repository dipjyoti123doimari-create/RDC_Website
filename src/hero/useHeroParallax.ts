"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Very subtle pointer parallax for the static hero preview. Smoothed -0.5..0.5.
 * Disabled for reduced-motion and coarse pointers (touch). Cleans up on unmount.
 */
export function useHeroParallax(ref: React.RefObject<HTMLElement | null>) {
  const [p, setP] = useState({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let raf = 0;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target.current.x = (e.clientX - r.left) / r.width - 0.5;
      target.current.y = (e.clientY - r.top) / r.height - 0.5;
    };
    const loop = () => {
      setP((prev) => ({
        x: prev.x + (target.current.x - prev.x) * 0.07,
        y: prev.y + (target.current.y - prev.y) * 0.07,
      }));
      raf = requestAnimationFrame(loop);
    };
    el.addEventListener("pointermove", onMove);
    raf = requestAnimationFrame(loop);
    return () => {
      el.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [ref]);

  return p;
}
