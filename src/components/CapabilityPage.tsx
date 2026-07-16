import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/ui/CTASection";
import { capabilities } from "@/content/company";

/** Renders a single capability page from shared content by slug. */
export function CapabilityPage({ slug }: { slug: string }) {
  const capability = capabilities.find((c) => c.slug === slug);
  if (!capability) notFound();

  return (
    <>
      <PageHero
        eyebrow="Capabilities"
        title={capability.title}
        lead={capability.summary}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Capabilities" },
          { label: capability.title },
        ]}
      />

      <Section>
        <div className="grid gap-4 sm:grid-cols-2">
          {capability.points.map((point, i) => (
            <Reveal key={point} delay={i * 0.06}>
              <div className="flex h-full items-start gap-4 rounded-xl border border-border bg-surface p-6">
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent/10 text-sm font-semibold text-accent">
                  {i + 1}
                </span>
                <p className="text-foreground/80">{point}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Other capabilities */}
      <Section surface bordered>
        <Reveal>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-foreground/50">
            Explore other capabilities
          </h2>
        </Reveal>
        <div className="mt-6 flex flex-wrap gap-3">
          {capabilities
            .filter((c) => c.slug !== slug)
            .map((c) => (
              <a
                key={c.slug}
                href={`/${c.slug}`}
                className="rounded-full border border-border px-4 py-2 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
              >
                {c.title}
              </a>
            ))}
        </div>
      </Section>

      <CTASection />
    </>
  );
}
