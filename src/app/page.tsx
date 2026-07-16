import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/ui/CTASection";
import { companyFacts, capabilities } from "@/content/company";
import { products } from "@/content/products";

export default function Home() {
  return (
    <>
      {/* Hero — placeholder for the Phase 4 cinematic scene system */}
      <section className="relative overflow-hidden border-b border-border">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(120% 80% at 50% 0%, var(--surface-muted) 0%, var(--background) 60%)",
          }}
        />
        <Container>
          <div className="flex flex-col items-start gap-8 py-24 sm:py-32 lg:py-40">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium uppercase tracking-wider text-foreground/60">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              We Promise, We Deliver
            </span>

            <h1 className="max-w-4xl text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Shaping India&rsquo;s Infrastructure with{" "}
              <span className="text-accent">Digital Precision</span>
            </h1>

            <p className="max-w-2xl text-pretty text-lg leading-relaxed text-foreground/70">
              RDC Concrete is India&rsquo;s largest independent, non-cement backed
              ready-mixed concrete manufacturer — engineering high-performance
              concrete solutions delivered across the nation with real-time
              tracking and uncompromising quality.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/ready-mixed-concrete"
                className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-6 text-sm font-semibold text-accent-contrast transition-transform hover:-translate-y-0.5"
              >
                Explore Our Concrete
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-12 items-center justify-center rounded-full border border-border px-6 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
              >
                Find a Plant
              </Link>
            </div>
          </div>
        </Container>
      </section>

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
                A solution for every pour
              </h2>
              <p className="mt-3 max-w-xl text-foreground/70">
                {products.length}+ specialty concrete solutions, engineered to
                Indian Standards for the most demanding applications.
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
