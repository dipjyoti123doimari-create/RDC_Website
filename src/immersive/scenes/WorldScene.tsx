"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useImmersive } from "../store";
import { worlds } from "../worlds";
import type { CursorRef } from "../useCursor";
import { ParallaxLayer } from "../ParallaxLayer";
import { VideoLayer } from "../VideoLayer";

/**
 * The main world stage. One persistent scene; switching worlds animates the
 * hero object out/in, interpolates the background palette (via CSS vars on the
 * root, set by the orchestrator), and re-reveals the headline — no DOM reload,
 * no white flash. Layered parallax gives depth.
 */
export function WorldScene({ cursor }: { cursor: CursorRef }) {
  const active = useImmersive((s) => s.activeWorld);
  const world = worlds[active];
  const heroWrap = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const supportRef = useRef<HTMLDivElement>(null);
  const prev = useRef(active);

  // Animate hero + headline on world change.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      prev.current = active;
      return;
    }
    const dir = active >= prev.current ? 1 : -1;
    prev.current = active;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        heroWrap.current,
        { opacity: 0, x: 60 * dir, scale: 0.94 },
        { opacity: 1, x: 0, scale: 1, duration: 0.9, ease: "power3.out" },
      );
      gsap.fromTo(
        supportRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.9, ease: "power2.out", delay: 0.05 },
      );
      const lines = headlineRef.current?.querySelectorAll("[data-line]");
      if (lines) {
        gsap.fromTo(
          lines,
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: "power3.out", delay: 0.1 },
        );
      }
    });
    return () => ctx.revert();
  }, [active]);

  return (
    <div className="absolute inset-0">
      {/* far background: cinematic video support (masked, blended) */}
      <ParallaxLayer
        cursor={cursor}
        depth={7}
        className="pointer-events-none absolute inset-0 -z-0"
      >
        <div className="absolute right-0 top-0 h-full w-[70%] opacity-40">
          <VideoLayer
            src={world.video}
            poster={world.poster}
            className="h-full w-full"
          />
        </div>
      </ParallaxLayer>

      {/* support object (plant / materials) — mid depth, low-left */}
      {world.support && (
        <ParallaxLayer
          cursor={cursor}
          depth={13}
          className="pointer-events-none absolute bottom-[6%] left-[2%] w-[34%] max-w-md"
        >
          <div ref={supportRef}>
            <Image
              src={world.support}
              alt=""
              width={1200}
              height={1050}
              className="h-auto w-full opacity-45"
              style={{ filter: "saturate(0.85)" }}
            />
          </div>
        </ParallaxLayer>
      )}

      {/* HERO object — dominant, right side */}
      <ParallaxLayer
        cursor={cursor}
        depth={18}
        className="pointer-events-none absolute right-[1%] top-1/2 w-[60%] max-w-4xl"
        baseTransform="translateY(-50%)"
      >
        <div ref={heroWrap}>
          <Image
            src={world.hero}
            alt={world.nav}
            width={1536}
            height={1024}
            priority
            className="h-auto w-full drop-shadow-[0_50px_50px_rgba(0,0,0,0.55)]"
          />
        </div>
      </ParallaxLayer>

      {/* foreground material motes */}
      <ParallaxLayer cursor={cursor} depth={30} className="pointer-events-none absolute inset-0">
        {Array.from({ length: 16 }).map((_, i) => {
          const seed = (i * 71) % 100;
          return (
            <span
              key={i}
              className="absolute rounded-sm"
              style={{
                left: `${(i * 6.1) % 96}%`,
                top: `${30 + (seed % 60)}%`,
                width: 3 + (seed % 5),
                height: 3 + (seed % 5),
                background: i % 4 === 0 ? "var(--im-accent-bright)" : "var(--im-muted)",
                opacity: 0.1 + (seed % 25) / 100,
              }}
            />
          );
        })}
      </ParallaxLayer>

      {/* Headline + copy — left, minimal, moves least */}
      <ParallaxLayer
        cursor={cursor}
        depth={5}
        className="absolute left-[6%] top-1/2 z-10 max-w-xl -translate-y-1/2"
        baseTransform="translateY(-50%)"
      >
        <p className="im-eyebrow">{world.eyebrow}</p>
        <h1 ref={headlineRef} className="im-display mt-4 text-5xl sm:text-6xl lg:text-7xl">
          {world.headline.map((line, i) => (
            <span key={i} data-line className="block">
              {i === 2 ? <span style={{ color: "var(--im-accent-bright)" }}>{line}</span> : line}
            </span>
          ))}
        </h1>
        <p className="mt-6 max-w-sm text-sm leading-relaxed" style={{ color: "var(--im-muted)" }}>
          {world.copy}
        </p>
      </ParallaxLayer>
    </div>
  );
}
