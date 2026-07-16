import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/ui/CTASection";
import { investorRelationsNav } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Investor Relations",
  description:
    "RDC Concrete investor relations — capital market disclosures, material creditors, financial statements, material contracts, industry reports and governance.",
};

export default function InvestorRelationsPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Investor Relations"
        lead="Disclosures, financial information and governance for RDC Concrete (India) Limited."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about" },
          { label: "Investor Relations" },
        ]}
      />

      <Section>
        <div className="grid gap-4 sm:grid-cols-2">
          {investorRelationsNav.map((item, i) => (
            <Reveal key={item.href} delay={(i % 2) * 0.05}>
              <Link
                href={item.href}
                className="group flex items-center justify-between rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent"
              >
                <span className="font-medium">{item.label}</span>
                <span
                  aria-hidden="true"
                  className="text-accent transition-transform group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTASection />
    </>
  );
}
