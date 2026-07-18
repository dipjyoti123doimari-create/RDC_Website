"use client";

import Link from "next/link";
import { companyContact, footerNav, legalNav, socialLinks } from "@/lib/navigation";

/**
 * Footer that belongs to the immersive design system — same green/concrete
 * background, compact company details, existing links, legal + social. Fades in
 * from the final product world rather than switching to the old white footer.
 */
export function ImmersiveFooter() {
  const year = new Date().getFullYear();
  return (
    <footer
      className="relative border-t"
      style={{
        borderColor: "color-mix(in srgb, var(--rmc-fg) 12%, transparent)",
        background: "linear-gradient(180deg, transparent, color-mix(in srgb, var(--rmc-bg2) 92%, #000))",
      }}
    >
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10">
        <div className="grid gap-10 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center text-[10px] font-bold text-white" style={{ background: "var(--rmc-accent)", clipPath: "polygon(50% 0,93% 25%,93% 75%,50% 100%,7% 75%,7% 25%)" }}>RDC</span>
              <span className="text-sm font-semibold">RDC Concrete</span>
            </div>
            <address className="not-italic text-xs leading-relaxed" style={{ color: "var(--rmc-muted)" }}>
              {companyContact.name}<br />{companyContact.address}
            </address>
            <div className="text-xs" style={{ color: "var(--rmc-muted)" }}>
              <a href={`tel:${companyContact.phone.replace(/\s/g, "")}`} className="hover:text-white">{companyContact.phone}</a><br />
              <a href={`mailto:${companyContact.emails.customerCare}`} className="hover:text-white">{companyContact.emails.customerCare}</a>
            </div>
          </div>

          {footerNav.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <h2 className="mb-4 text-[0.7rem] font-semibold uppercase tracking-wider" style={{ color: "var(--rmc-muted)" }}>{col.heading}</h2>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-xs transition-colors hover:text-white" style={{ color: "var(--rmc-muted)" }}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t pt-6 text-[0.7rem] sm:flex-row sm:items-center sm:justify-between" style={{ borderColor: "color-mix(in srgb, var(--rmc-fg) 10%, transparent)", color: "var(--rmc-muted)" }}>
          <p>© {year} {companyContact.name}. CIN: {companyContact.cin}.</p>
          <div className="flex flex-wrap items-center gap-4">
            {legalNav.map((l) => <Link key={l.href} href={l.href} className="hover:text-white">{l.label}</Link>)}
            <span className="opacity-40">|</span>
            {socialLinks.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="hover:text-white">{l.label}</a>)}
          </div>
        </div>
      </div>
    </footer>
  );
}
