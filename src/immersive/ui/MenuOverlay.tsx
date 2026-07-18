"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useImmersive } from "../store";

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

/** Full-screen menu overlay with focus trap + Esc-to-close. */
export function MenuOverlay() {
  const open = useImmersive((s) => s.menuOpen);
  const toggleMenu = useImmersive((s) => s.toggleMenu);
  const ref = useRef<HTMLDivElement>(null);
  const firstRef = useRef<HTMLButtonElement>(null);
  const prevFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    prevFocus.current = document.activeElement as HTMLElement;
    firstRef.current?.focus();

    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(
        "[data-menu-item]",
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, ease: "power3.out", delay: 0.1 },
      );
    }, ref);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        toggleMenu(false);
        return;
      }
      if (e.key === "Tab" && ref.current) {
        const items = ref.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        );
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      ctx.revert();
      prevFocus.current?.focus();
    };
  }, [open, toggleMenu]);

  if (!open) return null;

  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="absolute inset-0 z-[60] flex flex-col"
      style={{
        background:
          "radial-gradient(120% 90% at 80% 10%, color-mix(in srgb, var(--im-fog) 70%, transparent), transparent 55%), color-mix(in srgb, var(--im-bg2) 92%, transparent)",
        backdropFilter: "blur(6px)",
      }}
    >
      <div className="flex items-center justify-between px-6 py-5 sm:px-10">
        <span className="text-sm font-semibold">RDC Concrete</span>
        <button
          ref={firstRef}
          type="button"
          aria-label="Close menu"
          className="im-icon-btn"
          onClick={() => toggleMenu(false)}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
            <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </button>
      </div>

      <nav aria-label="Main" className="flex flex-1 flex-col justify-center px-6 sm:px-16">
        <ul className="space-y-1 sm:space-y-2">
          {links.map((l) => (
            <li key={l.href} data-menu-item>
              <Link
                href={l.href}
                className="im-menu-link text-3xl sm:text-5xl"
                onClick={() => toggleMenu(false)}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="px-6 py-6 text-xs sm:px-16" style={{ color: "var(--im-muted)" }}>
        We Promise, We Deliver
      </div>
    </div>
  );
}
