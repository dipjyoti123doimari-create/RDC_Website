"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const links = [
  { label: "About", href: "/about" },
  { label: "Products & Services", href: "/ready-mixed-concrete" },
  { label: "Capabilities", href: "/operations" },
  { label: "Quality", href: "/quality" },
  { label: "CSR", href: "/csr-activities" },
  { label: "Careers", href: "/careers" },
  { label: "Suppliers", href: "/suppliers" },
  { label: "Media", href: "/media" },
  { label: "Investors", href: "/investor-relations" },
  { label: "Contact", href: "/contact" },
];

/** Immersive top nav: logo + hamburger + full-screen menu. No white navbar. */
export function RmcNav() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const prevFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    prevFocus.current = document.activeElement as HTMLElement;
    closeRef.current?.focus();
    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo("[data-rmc-menu-item]", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, ease: "power3.out", delay: 0.08 });
    }, menuRef);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); return; }
      if (e.key === "Tab" && menuRef.current) {
        const f = menuRef.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled])');
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); ctx.revert(); prevFocus.current?.focus(); };
  }, [open]);

  return (
    <>
      <div className="pointer-events-none absolute inset-x-0 top-0 z-40 flex items-center justify-between px-6 py-5 sm:px-10">
        <Link href="/" className="pointer-events-auto flex items-center gap-2" aria-label="RDC Concrete home">
          <span className="grid h-8 w-8 place-items-center text-[10px] font-bold text-white" style={{ background: "var(--rmc-accent)", clipPath: "polygon(50% 0,93% 25%,93% 75%,50% 100%,7% 75%,7% 25%)" }}>RDC</span>
          <span className="text-sm font-semibold tracking-tight">RDC Concrete</span>
        </Link>
        <button type="button" aria-label="Open menu" className="rmc-icon-btn pointer-events-auto" onClick={() => setOpen(true)}>
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden><path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.6" /></svg>
        </button>
      </div>

      {open && (
        <div
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[80] flex flex-col"
          style={{ background: "radial-gradient(120% 90% at 80% 10%, color-mix(in srgb, var(--rmc-fog) 70%, transparent), transparent 55%), color-mix(in srgb, var(--rmc-bg2) 94%, #000)", backdropFilter: "blur(6px)" }}
        >
          <div className="flex items-center justify-between px-6 py-5 sm:px-10">
            <span className="text-sm font-semibold">RDC Concrete</span>
            <button ref={closeRef} type="button" aria-label="Close menu" className="rmc-icon-btn" onClick={() => setOpen(false)}>
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.6" /></svg>
            </button>
          </div>
          <nav aria-label="Main" className="flex flex-1 flex-col justify-center px-6 sm:px-16">
            <ul className="space-y-1 sm:space-y-2">
              {links.map((l) => (
                <li key={l.href} data-rmc-menu-item>
                  <Link href={l.href} className="inline-block text-3xl font-bold tracking-tight transition-colors hover:text-[var(--rmc-accent-bright)] sm:text-5xl" onClick={() => setOpen(false)}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="px-6 py-6 text-xs sm:px-16" style={{ color: "var(--rmc-muted)" }}>We Promise, We Deliver</div>
        </div>
      )}
    </>
  );
}
