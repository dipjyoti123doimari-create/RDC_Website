"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ParticleField } from "./ParticleField";

/**
 * Cinematic 2.5D homepage hero.
 *
 * Depth is built from independently-parallaxing layers that respond to pointer
 * movement (desktop) and device tilt is intentionally omitted to avoid motion
 * sickness. On touch / reduced-motion, layers are static — the copy and CTAs
 * remain fully visible and interactive in every case (progressive enhancement).
 */
export function CinematicHero() {
  const reduce = useReducedMotion();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const layersRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reduce) return;
    const root: HTMLDivElement | null = rootRef.current;
    const layers: HTMLDivElement | null = layersRef.current;
    if (!root || !layers) return;
    // Non-null locals for use inside nested closures.
    const rootEl = root;
    const layersEl = layers;
    // Only enable pointer parallax for fine pointers (mouse), not touch.
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let frame = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    function onMove(e: PointerEvent) {
      const rect = rootEl.getBoundingClientRect();
      // -0.5..0.5 relative to hero center
      tx = (e.clientX - rect.left) / rect.width - 0.5;
      ty = (e.clientY - rect.top) / rect.height - 0.5;
    }

    function render() {
      // Ease toward target for smooth motion.
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      const nodes = layersEl.querySelectorAll<HTMLElement>("[data-depth]");
      nodes.forEach((node) => {
        const depth = parseFloat(node.dataset.depth || "0");
        node.style.transform = `translate3d(${cx * depth * 40}px, ${
          cy * depth * 40
        }px, 0)`;
      });
      frame = requestAnimationFrame(render);
    }

    window.addEventListener("pointermove", onMove);
    frame = requestAnimationFrame(render);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, [reduce]);

  return (
    <section
      ref={rootRef}
      className="relative isolate overflow-hidden border-b border-border"
    >
      {/* Depth layers */}
      <div ref={layersRef} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {/* Base wash */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 90% at 50% -10%, var(--surface-muted) 0%, var(--background) 62%)",
          }}
        />
        {/* Particle backdrop (deepest) */}
        <div data-depth="0.2" className="absolute inset-0">
          <ParticleField className="h-full w-full opacity-70" />
        </div>
        {/* Soft accent glow (mid) */}
        <div
          data-depth="0.5"
          className="absolute -right-24 top-10 h-96 w-96 rounded-full blur-3xl"
          style={{ background: "var(--accent)", opacity: 0.12 }}
        />
        <div
          data-depth="0.8"
          className="absolute -left-16 bottom-0 h-72 w-72 rounded-full blur-3xl"
          style={{ background: "var(--concrete-400)", opacity: 0.15 }}
        />
      </div>

      {/* Content */}
      <div
        className="mx-auto px-4 sm:px-6 lg:px-8"
        style={{ maxWidth: "var(--content-max)" }}
      >
        <div className="flex flex-col items-start gap-8 py-24 sm:py-32 lg:py-44">
          <HeroReveal reduce={reduce} delay={0}>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3 py-1 text-xs font-medium uppercase tracking-wider text-foreground/60 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              We Promise, We Deliver
            </span>
          </HeroReveal>

          <HeroReveal reduce={reduce} delay={0.08}>
            <h1 className="max-w-4xl text-balance text-4xl font-semibold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
              Shaping India&rsquo;s Infrastructure with{" "}
              <span className="text-accent">Digital Precision</span>
            </h1>
          </HeroReveal>

          <HeroReveal reduce={reduce} delay={0.16}>
            <p className="max-w-2xl text-pretty text-lg leading-relaxed text-foreground/70">
              India&rsquo;s largest independent, non-cement backed ready-mixed
              concrete manufacturer — engineering high-performance concrete
              delivered across the nation with real-time tracking and
              uncompromising quality.
            </p>
          </HeroReveal>

          <HeroReveal reduce={reduce} delay={0.24}>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/ready-mixed-concrete"
                className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-6 text-sm font-semibold text-accent-contrast transition-transform hover:-translate-y-0.5"
              >
                Explore Our Concrete
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-12 items-center justify-center rounded-full border border-border bg-surface/50 px-6 text-sm font-semibold backdrop-blur transition-colors hover:border-accent hover:text-accent"
              >
                Find a Plant
              </Link>
            </div>
          </HeroReveal>
        </div>
      </div>
    </section>
  );
}

function HeroReveal({
  children,
  reduce,
  delay,
}: {
  children: React.ReactNode;
  reduce: boolean | null;
  delay: number;
}) {
  if (reduce) return <>{children}</>;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
