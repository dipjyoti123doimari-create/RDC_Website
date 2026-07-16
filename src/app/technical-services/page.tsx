import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/ui/CTASection";

export const metadata: Metadata = {
  title: "Technical Services",
  description:
    "RDC's technical experts guide customers through the concrete lifecycle — from ordering and formwork to placement, compaction and curing — to make concrete last longer.",
};

const stages = [
  {
    title: "Ordering ready mixed concrete",
    body: "Share your grade, quantity, placement method and schedule so the right mix is designed and delivered on time.",
  },
  {
    title: "Formwork (shuttering & centering)",
    body: "Use adequately propped, clean and oiled formwork. Follow removal timelines per IS 456:2000 to avoid damage and deflection.",
  },
  {
    title: "Reinforcement",
    body: "Keep reinforcement free of loose rust, correctly spaced, and with the specified minimum cover to protect against corrosion.",
  },
  {
    title: "Placing of concrete",
    body: "Place in layers, avoid segregation, and complete each pour before the previous layer sets to prevent cold joints.",
  },
  {
    title: "Compaction of concrete",
    body: "Compact thoroughly with the correct vibrator, avoiding over-vibration, to eliminate voids and achieve full density.",
  },
  {
    title: "Curing of concrete",
    body: "Fresh concrete needs protection until it gains strength. Cure for at least 10 days using ponding, wet covering or approved methods.",
  },
];

export default function TechnicalServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Products & Services"
        title="Make your concrete last longer"
        lead="RDC's technical experts support customers through the entire concrete lifecycle — from planning and ordering through to placement, compaction and curing."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products & Services" },
          { label: "Technical Services" },
        ]}
      />

      <Section>
        <ol className="relative space-y-4">
          {stages.map((stage, i) => (
            <Reveal as="li" key={stage.title} delay={(i % 3) * 0.05}>
              <div className="flex gap-5 rounded-xl border border-border bg-surface p-6">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-sm font-bold text-accent-contrast">
                  {i + 1}
                </span>
                <div>
                  <h2 className="text-lg font-semibold">{stage.title}</h2>
                  <p className="mt-2 text-foreground/70">{stage.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
        <Reveal>
          <p className="mt-8 rounded-lg border border-dashed border-border bg-surface-muted/40 p-4 text-sm text-foreground/60">
            This is general guidance. For project-specific advice, RDC&rsquo;s
            technical team is available to support your site from planning through
            to maintenance.
          </p>
        </Reveal>
      </Section>

      <CTASection
        title="Need project-specific technical support?"
        body="Our engineers help you get the details right — mix selection, placement planning, and durability."
        primary={{ label: "Contact Us", href: "/contact" }}
        secondary={{ label: "View FAQs", href: "/faqs" }}
      />
    </>
  );
}
