import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/ui/CTASection";

export const metadata: Metadata = {
  title: "CSR Policy",
  description:
    "RDC Concrete's Corporate Social Responsibility policy, guiding the company's contribution to education, health, water and the environment.",
};

export default function CsrPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="CSR"
        title="Corporate Social Responsibility Policy"
        lead="RDC Concrete is committed to contributing responsibly to society and the environment through structured, focused CSR initiatives."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "CSR" },
          { label: "CSR Policy" },
        ]}
      />

      <Section>
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <div className="rounded-xl border border-dashed border-border bg-surface-muted/40 p-6 text-sm text-foreground/60">
              The full CSR policy document from RDC will be published here. This
              page preserves the section in the site structure; the authoritative
              policy text and any downloadable PDF are to be supplied by the
              business.
            </div>
          </Reveal>

          <Reveal>
            <div className="prose-rdc mt-8 space-y-4 text-foreground/80">
              <p>
                RDC&rsquo;s CSR programme focuses on the areas where it can make
                the most meaningful difference to the communities in which it
                operates — education, clean water, health and safety, environment
                and inclusion.
              </p>
              <p>
                Activities are selected and governed in line with applicable law
                and the company&rsquo;s values, with a focus on sustainable,
                measurable impact.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      <CTASection
        title="See our work in action"
        body="Explore the initiatives RDC has delivered across India."
        primary={{ label: "CSR Activities", href: "/csr-activities" }}
        secondary={{ label: "About RDC", href: "/about" }}
      />
    </>
  );
}
