import Link from "next/link";
import { Container } from "./Container";
import { Reveal } from "./Reveal";

/** Reusable call-to-action band used at the foot of most inner pages. */
export function CTASection({
  title = "Ready to build with RDC?",
  body = "Talk to our team about the right concrete solution for your project, or find your nearest plant across our pan-India network.",
  primary = { label: "Contact Us", href: "/contact" },
  secondary = { label: "Explore Products", href: "/ready-mixed-concrete" },
}: {
  title?: string;
  body?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="border-t border-border bg-surface">
      <Container>
        <div className="py-16 sm:py-20">
          <Reveal className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-pretty text-foreground/70">{body}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={primary.href}
                className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-6 text-sm font-semibold text-accent-contrast transition-transform hover:-translate-y-0.5"
              >
                {primary.label}
              </Link>
              <Link
                href={secondary.href}
                className="inline-flex h-12 items-center justify-center rounded-full border border-border px-6 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
              >
                {secondary.label}
              </Link>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
