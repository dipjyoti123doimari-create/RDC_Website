"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { products } from "@/content/products";
import { sceneForProduct } from "./families";
import type { CursorRef } from "@/immersive/useCursor";
import { ParallaxLayer } from "@/immersive/ParallaxLayer";

/**
 * Scene 3 — interactive solution explorer. All 18 products remain accessible
 * (real HTML titles/descriptions for SEO + screen readers). Selecting a product
 * transitions the scene colour, hero object, title and description. Drag on
 * desktop, swipe on mobile, arrow keys, prev/next, and deep-link via ?p=slug.
 *
 * Only the active + adjacent hero images are given priority; nothing renders 18
 * heavy scenes at once — one hero object shows at a time.
 */
export function SolutionExplorer({
  cursor,
  active,
  setActive,
  onDiscover,
  onPaletteChange,
}: {
  cursor: CursorRef;
  active: number;
  setActive: (i: number) => void;
  onDiscover: (slug: string) => void;
  onPaletteChange: (slug: string) => void;
}) {
  const product = products[active];
  const scene = sceneForProduct(product.slug);
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const startX = useRef(0);

  const go = useCallback(
    (dir: number) => setActive((active + dir + products.length) % products.length),
    [active, setActive],
  );

  // animate object + title on change; notify palette
  useEffect(() => {
    onPaletteChange(product.slug);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(heroRef.current, { opacity: 0, scale: 0.9, y: 30 }, { opacity: 1, scale: 1, y: 0, duration: 0.7, ease: "power3.out" });
      const lines = titleRef.current?.querySelectorAll("[data-tline]");
      if (lines) gsap.fromTo(lines, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.06, ease: "power3.out" });
    });
    // keep active rail chip in view
    railRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    return () => ctx.revert();
  }, [product.slug, onPaletteChange]);

  return (
    <section
      aria-label="Concrete solutions"
      className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden py-24"
    >
      {/* drag surface + hero object */}
      <div
        className="relative flex-1"
        role="group"
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest("button,a")) return;
          setDragging(true);
          startX.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (!dragging) return;
          setDragging(false);
          const dx = e.clientX - startX.current;
          if (Math.abs(dx) > 70) go(dx < 0 ? 1 : -1);
        }}
        style={{ cursor: dragging ? "grabbing" : "grab" }}
      >
        {/* support object */}
        {scene.support && (
          <ParallaxLayer cursor={cursor} depth={12} className="pointer-events-none absolute bottom-[8%] left-[2%] w-[28%] max-w-xs">
            <Image src={scene.support} alt="" width={1200} height={1000} className="h-auto w-full opacity-35" />
          </ParallaxLayer>
        )}

        {/* hero product object */}
        <ParallaxLayer cursor={cursor} depth={18} className="pointer-events-none absolute right-[3%] top-1/2 w-[52%] max-w-3xl" baseTransform="translateY(-50%)">
          <div ref={heroRef}>
            <Image
              src={scene.hero}
              alt={`${product.name} — ${product.tagline}`}
              width={1400}
              height={1050}
              className="h-auto w-full drop-shadow-[0_44px_44px_rgba(0,0,0,0.5)]"
            />
          </div>
        </ParallaxLayer>

        {/* title + description + CTA */}
        <div className="relative z-10 max-w-xl px-6 sm:px-12 lg:pl-20">
          <p className="rmc-eyebrow">{scene.label}</p>
          <div ref={titleRef} className="mt-3">
            <h2 className="rmc-display text-4xl sm:text-6xl" data-tline>{product.name}</h2>
            <p className="mt-2 text-lg font-medium" style={{ color: "var(--rmc-accent-bright)" }} data-tline>{product.tagline}</p>
          </div>
          <p className="mt-5 max-w-md text-sm leading-relaxed" style={{ color: "var(--rmc-muted)" }}>{product.description}</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button type="button" className="rmc-cta" onClick={() => onDiscover(product.slug)}>
              Discover {product.name.replace("RDC ", "")} <span aria-hidden>→</span>
            </button>
            <div className="flex items-center gap-2">
              <button type="button" aria-label="Previous solution" className="rmc-icon-btn" onClick={() => go(-1)}>
                <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden><path d="M11 4l-5 5 5 5" stroke="currentColor" strokeWidth="1.6" fill="none" /></svg>
              </button>
              <span className="font-mono text-xs" style={{ color: "var(--rmc-muted)" }}>
                {String(active + 1).padStart(2, "0")} / {products.length}
              </span>
              <button type="button" aria-label="Next solution" className="rmc-icon-btn" onClick={() => go(1)}>
                <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden><path d="M7 4l5 5-5 5" stroke="currentColor" strokeWidth="1.6" fill="none" /></svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* product rail */}
      <div ref={railRef} role="tablist" aria-label="Solutions" className="mt-8 flex items-center gap-6 overflow-x-auto px-6 pb-2 sm:px-12">
        {products.map((p, i) => (
          <button
            key={p.slug}
            role="tab"
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            className="rmc-prod-btn"
            onClick={() => setActive(i)}
          >
            {p.name.replace("RDC ", "")}
          </button>
        ))}
      </div>
    </section>
  );
}
