import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/ui/CTASection";

type Crumb = { label: string; href?: string };

/**
 * Placeholder for pages whose authoritative content is business-owned and
 * pending (e.g. investor-relations documents, legal policies). Keeps the route
 * in the site structure with correct nav/SEO so nothing 404s, while being
 * honest that final content is to be supplied.
 */
export function PendingPage({
  eyebrow,
  title,
  lead,
  breadcrumbs,
  note,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  breadcrumbs?: Crumb[];
  note?: string;
}) {
  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        lead={lead}
        breadcrumbs={breadcrumbs}
      />
      <Section>
        <Reveal className="mx-auto max-w-3xl">
          <div className="rounded-xl border border-dashed border-border bg-surface-muted/40 p-6 text-sm text-foreground/60">
            {note ??
              "The authoritative content for this section is provided by RDC and will be published here. This page preserves the section in the site structure."}
          </div>
        </Reveal>
      </Section>
      <CTASection />
    </>
  );
}
