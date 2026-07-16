import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/ui/CTASection";
import { CinematicHero } from "@/components/hero/CinematicHero";
import { ProductWorld } from "@/components/ProductWorld";
import { ProcessScroll } from "@/components/ProcessScroll";
import { companyFacts, capabilities } from "@/content/company";
import { products } from "@/content/products";

export default function Home() {
  return (
    <>
      <CinematicHero />

      {/* Stats band */}
      <section className="border-b border-border bg-surface">
        <Container>
          <div className="grid grid-cols-2 gap-8 py-14 lg:grid-cols-4">
            {companyFacts.map((stat) => (
              <Reveal key={stat.label}>
                <div className="text-4xl font-semibold tracking-tight text-accent">
                  {stat.value}
                </div>
                <div className="mt-2 text-sm text-foreground/60">
                  {stat.label}
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Product world selector */}
      <Section>
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            A solution for every pour
          </h2>
          <p className="mt-3 max-w-xl text-foreground/70">
            Explore a few of our flagship solutions — each engineered for a
            specific performance need.
          </p>
        </Reveal>
        <div className="mt-10">
          <ProductWorld />
        </div>
      </Section>

      {/* Production process — scroll storytelling */}
      <Section surface bordered>
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            From raw material to precision pour
          </h2>
          <p className="mt-3 max-w-xl text-foreground/70">
            Every load follows the same disciplined, digitally-tracked journey.
          </p>
        </Reveal>
        <div className="mt-12">
          <ProcessScroll />
        </div>
      </Section>

      {/* Capabilities preview */}
      <Section>
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Built on capability
              </h2>
              <p className="mt-3 max-w-xl text-foreground/70">
                From automated plants to in-house digital systems, our
                capabilities set the standard for the industry.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((cap, i) => (
            <Reveal key={cap.slug} delay={(i % 3) * 0.05}>
              <Link
                href={`/${cap.slug}`}
                className="group flex h-full flex-col rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent"
              >
                <div className="mb-4 h-1 w-10 rounded-full bg-accent transition-all group-hover:w-16" />
                <h3 className="text-lg font-semibold">{cap.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                  {cap.summary}
                </p>
                <span className="mt-4 text-sm font-medium text-accent">
                  Learn more <span aria-hidden="true">→</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Products teaser */}
      <Section surface bordered>
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                {products.length}+ specialty concrete solutions
              </h2>
              <p className="mt-3 max-w-xl text-foreground/70">
                Engineered to Indian Standards for the most demanding
                applications.
              </p>
            </div>
            <Link
              href="/ready-mixed-concrete"
              className="text-sm font-medium text-accent hover:underline"
            >
              View all solutions <span aria-hidden="true">→</span>
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 flex flex-wrap gap-3">
          {products.slice(0, 10).map((p) => (
            <span
              key={p.slug}
              className="rounded-full border border-border bg-background px-4 py-2 text-sm text-foreground/80"
            >
              {p.name}
            </span>
          ))}
          <Link
            href="/ready-mixed-concrete"
            className="rounded-full border border-accent px-4 py-2 text-sm font-medium text-accent"
          >
            +{products.length - 10} more
          </Link>
        </div>
      </Section>

      <CTASection />
    </>
  );
}
