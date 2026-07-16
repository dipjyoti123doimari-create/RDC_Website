import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/ui/CTASection";
import { products } from "@/content/products";

export const metadata: Metadata = {
  title: "Ready Mixed Concrete",
  description:
    "RDC manufactures and supplies concrete mixes designed in well-equipped laboratories to comply with Indian Standards — including 18+ specialty concrete solutions.",
};

const benefits = [
  {
    title: "Assured quality",
    body: "Mixes designed to Indian Standards and produced in fully computerised, QCI-certified plants.",
  },
  {
    title: "Solution diversity",
    body: "A specialty solution for nearly every application — from self-compacting to acid-resistant concrete.",
  },
  {
    title: "Superior service",
    body: "Timely delivery, site surveys, trained pumping crews and end-to-end technical support.",
  },
  {
    title: "Cost & pollution savings",
    body: "Off-site batching reduces waste, on-site dust and pollution while controlling cost.",
  },
];

export default function ReadyMixedConcretePage() {
  return (
    <>
      <PageHero
        eyebrow="Products & Services"
        title="Ready Mixed Concrete, engineered for every application"
        lead="RDC manufactures and supplies concrete designed in well-equipped laboratories, in compliance with Indian Standards — backed by a portfolio of specialty solutions for the most demanding projects."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products & Services" },
          { label: "Ready Mixed Concrete" },
        ]}
      />

      {/* Benefits */}
      <Section surface bordered>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.05}>
              <div className="h-full">
                <h3 className="font-semibold text-accent">{b.title}</h3>
                <p className="mt-2 text-sm text-foreground/70">{b.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Product grid */}
      <Section>
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Our special concrete solutions
          </h2>
          <p className="mt-3 max-w-2xl text-foreground/70">
            {products.length} engineered concrete products, each formulated for a
            specific performance need.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, i) => (
            <Reveal as="article" key={product.slug} delay={(i % 3) * 0.05}>
              <div className="group flex h-full flex-col rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent">
                <div className="mb-4 h-1 w-10 rounded-full bg-accent transition-all group-hover:w-16" />
                <h3 className="text-lg font-semibold">{product.name}</h3>
                <p className="text-sm font-medium text-accent">
                  {product.tagline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-foreground/70">
                  {product.description}
                </p>
                {product.brochure && (
                  <a
                    href={product.brochure}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
                  >
                    Download spec sheet
                    <span aria-hidden="true">→</span>
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTASection
        title="Not sure which mix your project needs?"
        body="Our technical team helps you specify the right concrete solution for your structure, environment and schedule."
        primary={{ label: "Talk to our team", href: "/contact" }}
        secondary={{ label: "Technical Services", href: "/technical-services" }}
      />
    </>
  );
}
