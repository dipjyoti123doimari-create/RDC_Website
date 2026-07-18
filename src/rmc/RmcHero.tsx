"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import type { CursorRef } from "@/immersive/useCursor";
import { ParallaxLayer } from "@/immersive/ParallaxLayer";
import { VideoLayer } from "@/immersive/VideoLayer";

const A = "/assets/rdc-immersive";

/**
 * Scene 1 — Ready-Mixed Concrete introduction hero. Full-viewport, scene-based,
 * shared visual continuity with the homepage (same mixer, same palette family).
 * `entering` plays the continuation timeline when arriving via Discover.
 */
export function RmcHero({ cursor, entering }: { cursor: CursorRef; entering: boolean }) {
  const mixerRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      // Mixer arrives from lower-left foreground (continues homepage exit) →
      // settles into the hero position. On a cold load, a gentler rise-in.
      gsap.fromTo(
        mixerRef.current,
        entering
          ? { x: -140, y: 60, scale: 1.06, opacity: 0 }
          : { x: 40, y: 20, scale: 0.96, opacity: 0 },
        { x: 0, y: 0, scale: 1, opacity: 1, duration: entering ? 1.1 : 0.9, ease: "power3.out" },
      );
      const lines = copyRef.current?.querySelectorAll("[data-line]");
      if (lines) {
        gsap.fromTo(lines, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.09, ease: "power3.out", delay: 0.25 });
      }
    });
    return () => ctx.revert();
  }, [entering]);

  return (
    <section className="relative flex h-[100svh] w-full items-center overflow-hidden">
      {/* far video/plant support */}
      <ParallaxLayer cursor={cursor} depth={7} className="pointer-events-none absolute inset-0 -z-0">
        <div className="absolute right-0 top-0 h-full w-[68%] opacity-35">
          <VideoLayer src={`${A}/videos/rdc_hero_mixer_plant_loop.mp4`} poster={`${A}/posters/hero-poster.webp`} className="h-full w-full" />
        </div>
      </ParallaxLayer>

      {/* plant midground */}
      <ParallaxLayer cursor={cursor} depth={13} className="pointer-events-none absolute bottom-[6%] left-[1%] w-[32%] max-w-md">
        <Image src={`${A}/plants/plant-geo.webp`} alt="" width={1400} height={1050} className="h-auto w-full opacity-40" style={{ filter: "saturate(0.85)" }} />
      </ParallaxLayer>

      {/* mixer hero */}
      <ParallaxLayer cursor={cursor} depth={18} className="pointer-events-none absolute right-[1%] top-1/2 w-[58%] max-w-4xl" baseTransform="translateY(-50%)">
        <div ref={mixerRef}>
          <Image src={`${A}/mixers/mixer-primary.webp`} alt="RDC transit mixer" width={1536} height={1024} priority className="h-auto w-full drop-shadow-[0_50px_50px_rgba(0,0,0,0.55)]" />
        </div>
      </ParallaxLayer>

      {/* foreground material motes */}
      <ParallaxLayer cursor={cursor} depth={30} className="pointer-events-none absolute inset-0">
        {Array.from({ length: 14 }).map((_, i) => {
          const s = (i * 71) % 100;
          return <span key={i} className="absolute rounded-sm" style={{ left: `${(i * 7) % 96}%`, top: `${34 + (s % 55)}%`, width: 3 + (s % 5), height: 3 + (s % 5), background: i % 4 === 0 ? "var(--rmc-accent-bright)" : "var(--rmc-muted)", opacity: 0.1 + (s % 22) / 100 }} />;
        })}
      </ParallaxLayer>

      {/* copy */}
      <ParallaxLayer cursor={cursor} depth={5} className="relative z-10 max-w-xl px-6 sm:px-12 lg:pl-20">
        <div ref={copyRef}>
          <p className="rmc-eyebrow" data-line>Products & Services · Ready-Mixed Concrete</p>
          <h1 className="rmc-display mt-4 text-4xl sm:text-6xl lg:text-7xl">
            <span data-line className="block">READY-MIXED CONCRETE,</span>
            <span data-line className="block">ENGINEERED FOR</span>
            <span data-line className="block" style={{ color: "var(--rmc-accent-bright)" }}>EVERY APPLICATION.</span>
          </h1>
          <p data-line className="mt-6 max-w-md text-sm leading-relaxed" style={{ color: "var(--rmc-muted)" }}>
            RDC manufactures and supplies concrete designed in well-equipped
            laboratories, in compliance with Indian Standards — a portfolio of
            specialty solutions for the most demanding projects.
          </p>
        </div>
      </ParallaxLayer>

      {/* scroll cue */}
      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2">
        <span className="rmc-pulse" aria-hidden />
        <span className="text-[0.65rem] uppercase tracking-[0.22em]" style={{ color: "var(--rmc-muted)" }}>Scroll</span>
      </div>
    </section>
  );
}
