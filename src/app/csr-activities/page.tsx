import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/ui/CTASection";

export const metadata: Metadata = {
  title: "CSR Activities",
  description:
    "RDC Concrete's corporate social responsibility programme spans education, water, health and the environment in communities across India.",
};

const themes = [
  {
    title: "Education",
    body: "Renovating school infrastructure and distributing bags, uniforms, books, sweaters and computers to students in Pune, Kolkata, Bengaluru, Chennai and beyond.",
  },
  {
    title: "Clean water",
    body: "Installing water purification systems across Telangana, Kerala and Tamil Nadu to bring safe drinking water to communities.",
  },
  {
    title: "Health & safety",
    body: "Providing thermal guns, sanitisers and masks during the COVID-19 period, and supporting community health initiatives.",
  },
  {
    title: "Environment",
    body: "Tree-planting campaigns and sustainability drives that give back to the local environment.",
  },
  {
    title: "Inclusion",
    body: "Supporting institutions for visually challenged children and other community upliftment programmes.",
  },
  {
    title: "Youth engagement",
    body: "Quiz competitions, cultural activities and skill-building initiatives for students.",
  },
];

export default function CsrActivitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="CSR"
        title="Giving back to the communities we build in"
        lead="RDC's corporate social responsibility programme focuses on education, clean water, health and the environment — with initiatives running across India."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "CSR" },
          { label: "CSR Activities" },
        ]}
      />

      <Section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {themes.map((theme, i) => (
            <Reveal as="article" key={theme.title} delay={(i % 3) * 0.05}>
              <div className="h-full rounded-xl border border-border bg-surface p-6">
                <div className="mb-4 h-1 w-10 rounded-full bg-accent" />
                <h2 className="text-lg font-semibold">{theme.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                  {theme.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="mt-8 text-sm text-foreground/50">
            Detailed write-ups of individual CSR initiatives will be published
            here as a story gallery.
          </p>
        </Reveal>
      </Section>

      <CTASection
        title="Learn more about our commitment"
        body="Read our CSR policy to understand how RDC approaches its social responsibilities."
        primary={{ label: "CSR Policy", href: "/csr-policy" }}
        secondary={{ label: "Company News", href: "/media" }}
      />
    </>
  );
}
