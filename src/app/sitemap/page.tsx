import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import {
  footerNav,
  investorRelationsNav,
  legalNav,
  primaryNav,
} from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Sitemap",
  description: "A complete map of all pages on the RDC Concrete website.",
};

export default function SitemapPage() {
  const groups: { heading: string; links: { label: string; href: string }[] }[] =
    [
      {
        heading: "Main",
        links: primaryNav.map((n) => ({ label: n.label, href: n.href })),
      },
      ...footerNav,
      { heading: "Investor Relations", links: investorRelationsNav },
      { heading: "Legal & Resources", links: legalNav },
    ];

  return (
    <>
      <PageHero
        eyebrow="Sitemap"
        title="Sitemap"
        lead="Every page on the RDC Concrete website, in one place."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Sitemap" }]}
      />
      <Section>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((group) => (
            <nav key={group.heading} aria-label={group.heading}>
              <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-foreground/50">
                {group.heading}
              </h2>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={`${group.heading}-${link.href}`}>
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
      </Section>
    </>
  );
}
