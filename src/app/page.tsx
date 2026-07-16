import Link from "next/link";

const stats = [
  { value: "140+", label: "RMC plants across India" },
  { value: "1993", label: "Pioneering RMC since" },
  { value: "#2", label: "RMC company by revenue (FY25)" },
  { value: "18+", label: "Specialty concrete solutions" },
];

export default function Home() {
  return (
    <>
      {/* Hero — placeholder for the Phase 4 cinematic scene system */}
      <section className="relative overflow-hidden">
        {/* Layered concrete-tone backdrop (stand-in for the future 2.5D hero) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(120% 80% at 50% 0%, var(--surface-muted) 0%, var(--background) 60%)",
          }}
        />
        <div
          className="mx-auto px-4 sm:px-6 lg:px-8"
          style={{ maxWidth: "var(--content-max)" }}
        >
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
        </div>
      </section>

      {/* Stats band */}
      <section className="border-y border-border bg-surface">
        <div
          className="mx-auto grid grid-cols-2 gap-8 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8"
          style={{ maxWidth: "var(--content-max)" }}
        >
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-4xl font-semibold tracking-tight text-accent">
                {stat.value}
              </div>
              <div className="mt-2 text-sm text-foreground/60">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Foundation notice — internal marker, removed once real sections land */}
      <section
        className="mx-auto px-4 py-20 sm:px-6 lg:px-8"
        style={{ maxWidth: "var(--content-max)" }}
      >
        <div className="rounded-xl border border-dashed border-border bg-surface-muted/40 p-8">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-foreground/50">
            Phase 1 · Foundation
          </h2>
          <p className="mt-3 max-w-2xl text-pretty text-foreground/70">
            This is the design-token and layout foundation for the immersive RDC
            redesign — brand palette, typography, navigation shell, and a
            responsive, accessible baseline are in place. The cinematic hero,
            product-world scenes, and page-transition system arrive in later
            phases per the audit plan.
          </p>
        </div>
      </section>
    </>
  );
}
