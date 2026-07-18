"use client";

import { useEffect, useRef } from "react";

export type CursorRef = React.MutableRefObject<{ x: number; y: number }>;

/**
 * Global lerped cursor tracker for parallax. Returns a ref holding smoothed
 * -0.5..0.5 offsets. One rAF loop for the whole scene. Disabled for
 * reduced-motion and coarse pointers; paused when the tab is hidden.
 */
export function useCursor(): CursorRef {
  const cursor = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let raf = 0;
    let visible = true;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      target.current.x = e.clientX / window.innerWidth - 0.5;
      target.current.y = e.clientY / window.innerHeight - 0.5;
    };
    const onVis = () => {
      visible = document.visibilityState === "visible";
      if (visible && !raf) raf = requestAnimationFrame(loop);
    };
    const loop = () => {
      cursor.current.x += (target.current.x - cursor.current.x) * 0.06;
      cursor.current.y += (target.current.y - cursor.current.y) * 0.06;
      raf = visible ? requestAnimationFrame(loop) : 0;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
      cancelAnimationFrame(raf);
    };
  }, []);

  return cursor;
}
