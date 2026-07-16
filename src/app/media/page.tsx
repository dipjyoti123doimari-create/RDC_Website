import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/ui/CTASection";
import { news } from "@/content/news";

export const metadata: Metadata = {
  title: "Company News",
  description:
    "The latest news, awards, milestones and events from RDC Concrete — from national competitions and industry awards to plant openings across India.",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
  });
}

export default function MediaPage() {
  return (
    <>
      <PageHero
        eyebrow="Media"
        title="Company news & milestones"
        lead="Awards, partnerships, plant openings and the moments that mark RDC's journey shaping India's infrastructure."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Company News" }]}
      />

      <Section>
        <ol className="mx-auto max-w-3xl space-y-4">
          {news.map((item, i) => (
            <Reveal as="li" key={item.title} delay={Math.min(i * 0.04, 0.2)}>
              <article className="rounded-xl border border-border bg-surface p-6">
                <time className="text-xs font-medium uppercase tracking-wider text-accent">
                  {formatDate(item.date)}
                </time>
                <h2 className="mt-2 text-lg font-semibold">{item.title}</h2>
                <p className="mt-2 text-foreground/70">{item.summary}</p>
              </article>
            </Reveal>
          ))}
        </ol>
      </Section>

      <CTASection
        title="Working on a story about RDC?"
        body="For media enquiries and further information, get in touch with our team."
        primary={{ label: "Contact Us", href: "/contact" }}
        secondary={{ label: "About RDC", href: "/about" }}
      />
    </>
  );
}
