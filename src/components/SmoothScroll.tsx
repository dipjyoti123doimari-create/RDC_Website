"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Global smooth-scroll provider (Lenis).
 *
 * Guards, per the audit's responsive/accessibility strategy:
 * - Disabled entirely for reduced-motion users and for touch/coarse pointers
 *   (native scroll is more reliable and less nausea-inducing on mobile).
 * - Syncs GSAP ScrollTrigger to Lenis's scroll position when GSAP is present,
 *   so scroll-driven animations stay in step.
 * - Fully torn down on unmount.
 *
 * Renders nothing — it only manages the scroll behavior.
 */
export function SmoothScroll() {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReduced || coarse) return;

    const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    let frame = 0;

    function raf(time: number) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    }
    frame = requestAnimationFrame(raf);

    // Keep GSAP ScrollTrigger in sync if it's loaded on the page.
    let onScroll: (() => void) | undefined;
    const w = window as unknown as {
      ScrollTrigger?: { update: () => void };
    };
    if (w.ScrollTrigger) {
      onScroll = () => w.ScrollTrigger?.update();
      lenis.on("scroll", onScroll);
    }

    return () => {
      cancelAnimationFrame(frame);
      if (onScroll) lenis.off("scroll", onScroll);
      lenis.destroy();
    };
  }, []);

  return null;
}
