"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import type { Product } from "@/content/products";
import { sceneForProduct } from "./families";

/**
 * Focused product-detail overlay. Preserves the selected visual + background
 * family (no disconnected white page). Full verified description, Technical
 * Services + Contact CTAs. Deep-linkable (?p=slug&detail=1), Esc closes,
 * Back-safe (the parent syncs URL). Focus trapped.
 */
export function ProductDetail({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const scene = sceneForProduct(product.slug);
  const ref = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(ref.current, { opacity: 0 }, { opacity: 1, duration: 0.4 });
      gsap.fromTo("[data-detail-panel]", { x: 60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6, ease: "power3.out" });
    }, ref);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && ref.current) {
        const f = ref.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled])');
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); ctx.revert(); };
  }, [onClose, product.slug]);

  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={`${product.name} details`}
      className="fixed inset-0 z-[70] flex"
      style={{
        background: `radial-gradient(120% 90% at 78% 8%, color-mix(in srgb, ${scene.palette.fog} 70%, transparent), transparent 55%), linear-gradient(180deg, ${scene.palette.bg1}, ${scene.palette.bg2})`,
      }}
    >
      {/* retained visual (left) */}
      <div className="relative hidden flex-1 items-center justify-center lg:flex">
        <Image src={scene.hero} alt="" width={1400} height={1050} className="w-[80%] drop-shadow-[0_44px_44px_rgba(0,0,0,0.5)]" />
      </div>

      {/* detail panel (right) */}
      <div
        data-detail-panel
        className="flex w-full flex-col overflow-y-auto p-8 sm:p-12 lg:max-w-xl"
        style={{ background: "color-mix(in srgb, #000 22%, transparent)" }}
      >
        <div className="flex justify-end">
          <button ref={closeRef} type="button" aria-label="Close" className="rmc-icon-btn" onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.6" /></svg>
          </button>
        </div>

        {/* mobile visual */}
        <div className="mt-2 lg:hidden">
          <Image src={scene.hero} alt="" width={1400} height={1050} className="mx-auto w-[70%]" />
        </div>

        <div className="mt-6 flex-1">
          <p className="rmc-eyebrow">{scene.label}</p>
          <h2 className="rmc-display mt-3 text-4xl sm:text-5xl" style={{ color: "var(--rmc-fg)" }}>{product.name}</h2>
          <p className="mt-2 text-lg font-medium" style={{ color: scene.palette.accentBright }}>{product.tagline}</p>
          <p className="mt-6 leading-relaxed" style={{ color: "var(--rmc-muted)" }}>{product.description}</p>
          <p className="mt-4 text-sm" style={{ color: "var(--rmc-muted)" }}>{scene.metaphor}</p>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/technical-services" className="rmc-cta">Technical Services</Link>
          <Link href="/contact" className="rmc-cta-ghost">Contact our team</Link>
        </div>
      </div>
    </div>
  );
}
