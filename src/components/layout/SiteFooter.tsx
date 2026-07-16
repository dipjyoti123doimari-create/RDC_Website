import Link from "next/link";
import {
  companyContact,
  footerNav,
  legalNav,
  socialLinks,
} from "@/lib/navigation";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <div
        className="mx-auto grid gap-10 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8"
        style={{ maxWidth: "var(--content-max)" }}
      >
        {/* Brand + contact */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 font-semibold tracking-tight">
            <span className="grid h-8 w-8 place-items-center rounded bg-accent text-sm font-bold text-accent-contrast">
              R
            </span>
            <span className="text-lg">RDC&nbsp;Concrete</span>
          </div>
          <address className="not-italic text-sm leading-relaxed text-foreground/70">
            {companyContact.name}
            <br />
            {companyContact.address}
          </address>
          <div className="text-sm text-foreground/70">
            <a href={`tel:${companyContact.phone.replace(/\s/g, "")}`} className="hover:text-accent">
              {companyContact.phone}
            </a>
            <br />
            <a href={`mailto:${companyContact.emails.customerCare}`} className="hover:text-accent">
              {companyContact.emails.customerCare}
            </a>
          </div>
        </div>

        {/* Link columns */}
        {footerNav.map((column) => (
          <nav key={column.heading} aria-label={column.heading}>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-foreground/50">
              {column.heading}
            </h2>
            <ul className="space-y-2">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground/70 transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div
          className="mx-auto flex flex-col gap-4 px-4 py-6 text-xs text-foreground/60 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8"
          style={{ maxWidth: "var(--content-max)" }}
        >
          <p>
            © {year} {companyContact.name}. CIN: {companyContact.cin}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {legalNav.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-accent">
                {link.label}
              </Link>
            ))}
            <span className="hidden sm:inline text-border">|</span>
            {socialLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
