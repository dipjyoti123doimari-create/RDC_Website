import Link from "next/link";
import { Container } from "./Container";
import { Reveal } from "./Reveal";

type Crumb = { label: string; href?: string };

/** Standard inner-page hero: eyebrow, title, lead paragraph, breadcrumb. */
export function PageHero({
  eyebrow,
  title,
  lead,
  breadcrumbs,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  breadcrumbs?: Crumb[];
}) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(110% 90% at 15% 0%, var(--surface-muted) 0%, var(--background) 55%)",
        }}
      />
      <Container>
        <div className="max-w-3xl py-16 sm:py-20 lg:py-28">
          {breadcrumbs && breadcrumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-2 text-xs text-foreground/50">
                {breadcrumbs.map((crumb, i) => (
                  <li key={crumb.label} className="flex items-center gap-2">
                    {crumb.href ? (
                      <Link href={crumb.href} className="hover:text-accent">
                        {crumb.label}
                      </Link>
                    ) : (
                      <span className="text-foreground/70">{crumb.label}</span>
                    )}
                    {i < breadcrumbs.length - 1 && (
                      <span className="text-border">/</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <Reveal>
            {eyebrow && (
              <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium uppercase tracking-wider text-foreground/60">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                {eyebrow}
              </span>
            )}
            <h1 className="text-balance text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            {lead && (
              <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-foreground/70">
                {lead}
              </p>
            )}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
