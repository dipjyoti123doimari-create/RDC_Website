"use client";

import Link from "next/link";
import { useState } from "react";
import { primaryNav } from "@/lib/navigation";

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <div
        className="mx-auto flex h-16 items-center justify-between gap-6 px-4 sm:px-6 lg:px-8"
        style={{ maxWidth: "var(--content-max)" }}
      >
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-2 font-semibold tracking-tight"
          aria-label="RDC Concrete — home"
        >
          <span className="grid h-8 w-8 place-items-center rounded bg-accent text-sm font-bold text-accent-contrast">
            R
          </span>
          <span className="text-lg">RDC&nbsp;Concrete</span>
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {primaryNav.map((item) => (
              <li
                key={item.label}
                className="relative"
                onMouseEnter={() => item.children && setOpenSection(item.label)}
                onMouseLeave={() => item.children && setOpenSection(null)}
              >
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1 rounded px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-accent"
                  aria-haspopup={item.children ? "menu" : undefined}
                  aria-expanded={
                    item.children ? openSection === item.label : undefined
                  }
                >
                  {item.label}
                  {item.children && (
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 10 10"
                      aria-hidden="true"
                      className="opacity-60"
                    >
                      <path
                        d="M1 3l4 4 4-4"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        fill="none"
                      />
                    </svg>
                  )}
                </Link>

                {item.children && openSection === item.label && (
                  <ul
                    role="menu"
                    className="absolute left-0 top-full min-w-56 rounded-md border border-border bg-surface p-1 shadow-lg"
                  >
                    {item.children.map((child) => (
                      <li key={child.href} role="none">
                        <Link
                          role="menuitem"
                          href={child.href}
                          className="block rounded px-3 py-2 text-sm text-foreground/80 transition-colors hover:bg-surface-muted hover:text-accent"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded p-2 lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((v) => !v)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            {mobileOpen ? (
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
              />
            ) : (
              <path
                d="M3 6h18M3 12h18M3 18h18"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Primary mobile"
          className="border-t border-border bg-surface lg:hidden"
        >
          <ul className="mx-auto max-w-full px-4 py-2">
            {primaryNav.map((item) => (
              <li key={item.label} className="border-b border-border/60 last:border-0">
                <div className="flex items-center justify-between">
                  <Link
                    href={item.href}
                    className="block flex-1 py-3 text-sm font-medium"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <button
                      type="button"
                      className="p-3"
                      aria-expanded={openSection === item.label}
                      aria-label={`Toggle ${item.label} submenu`}
                      onClick={() =>
                        setOpenSection((s) =>
                          s === item.label ? null : item.label,
                        )
                      }
                    >
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 10 10"
                        aria-hidden="true"
                        style={{
                          transform:
                            openSection === item.label
                              ? "rotate(180deg)"
                              : "none",
                        }}
                      >
                        <path
                          d="M1 3l4 4 4-4"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          fill="none"
                        />
                      </svg>
                    </button>
                  )}
                </div>
                {item.children && openSection === item.label && (
                  <ul className="pb-2 pl-4">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          className="block py-2 text-sm text-foreground/70"
                          onClick={() => setMobileOpen(false)}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
