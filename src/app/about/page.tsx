import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/ui/CTASection";
import {
  accolades,
  companyFacts,
  fleet,
  leadership,
  values,
  vision,
} from "@/content/company";

export const metadata: Metadata = {
  title: "Company Profile",
  description:
    "RDC Concrete (India) Limited — a pioneering force in India's ready-mixed concrete sector since 1993, and the largest non-cement backed RMC manufacturer.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Pioneering ready-mixed concrete in India since 1993"
        lead="RDC Concrete established India's first commercial RMC plant and today is the country's largest independent, non-cement backed ready-mixed concrete manufacturer — and the second largest RMC company by revenue (FY2025)."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      {/* Company facts */}
      <Section surface bordered>
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {companyFacts.map((f) => (
            <Reveal key={f.label}>
              <div className="text-4xl font-semibold tracking-tight text-accent">
                {f.value}
              </div>
              <div className="mt-2 text-sm text-foreground/60">{f.label}</div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Vision */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-3">
          <Reveal>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-foreground/50">
              Our Vision
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-2" delay={0.1}>
            <p className="text-pretty text-2xl font-medium leading-snug sm:text-3xl">
              &ldquo;{vision}&rdquo;
            </p>
          </Reveal>
        </div>
      </Section>

      {/* Values — IDEPOST */}
      <Section surface bordered>
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Our Values
          </h2>
          <p className="mt-3 max-w-2xl text-foreground/70">
            Everything we do is guided by the IDEPOST framework.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.05}>
              <div className="flex h-full gap-4 rounded-xl border border-border bg-background p-6">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent text-lg font-bold text-accent-contrast">
                  {v.letter}
                </span>
                <div>
                  <h3 className="font-semibold">{v.title}</h3>
                  <p className="mt-1 text-sm text-foreground/60">{v.note}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Leadership */}
      <Section>
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Leadership
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {leadership.map((person, i) => (
            <Reveal key={person.name} delay={i * 0.1}>
              <div className="flex gap-5 rounded-xl border border-border bg-surface p-6">
                <div
                  aria-hidden="true"
                  className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-surface-muted text-xl font-semibold text-foreground/40"
                >
                  {person.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{person.name}</h3>
                  <p className="text-sm font-medium text-accent">{person.role}</p>
                  <p className="mt-2 text-sm text-foreground/70">{person.bio}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Fleet + accolades */}
      <Section surface bordered>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Reveal>
              <h2 className="text-2xl font-semibold tracking-tight">
                Our fleet
              </h2>
            </Reveal>
            <div className="mt-6 grid grid-cols-2 gap-6">
              {fleet.map((f) => (
                <Reveal key={f.label}>
                  <div className="text-3xl font-semibold text-accent">
                    {f.value}
                  </div>
                  <div className="mt-1 text-sm text-foreground/60">{f.label}</div>
                </Reveal>
              ))}
            </div>
          </div>
          <div>
            <Reveal>
              <h2 className="text-2xl font-semibold tracking-tight">
                Recognition
              </h2>
            </Reveal>
            <ul className="mt-6 space-y-3">
              {accolades.map((a, i) => (
                <Reveal as="li" key={a} delay={i * 0.05}>
                  <div className="flex items-start gap-3 text-sm text-foreground/80">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {a}
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <CTASection />
    </>
  );
}
