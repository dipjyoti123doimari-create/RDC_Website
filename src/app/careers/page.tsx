import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/ui/CTASection";
import { applyEmail, jobs } from "@/content/careers";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join RDC Concrete — a Great Place to Work certified organisation with a unique training system and strong culture of internal growth. Explore open roles.",
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build your career with RDC"
        lead="Join a Great Place to Work® certified organisation known for a unique, industry-leading training system and a culture where 75% of senior roles are filled through internal promotion."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Careers" }]}
      />

      <Section>
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Current openings
              </h2>
              <p className="mt-3 max-w-xl text-foreground/70">
                Ready to join our team? Send your updated resume to{" "}
                <a
                  href={`mailto:${applyEmail}`}
                  className="font-medium text-accent hover:underline"
                >
                  {applyEmail}
                </a>
                .
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 space-y-4">
          {jobs.map((job, i) => (
            <Reveal as="article" key={job.title} delay={(i % 3) * 0.05}>
              <div className="flex flex-col gap-4 rounded-xl border border-border bg-surface p-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-lg font-semibold">{job.title}</h3>
                  <p className="mt-1 text-sm text-foreground/60">
                    {job.qualification}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-foreground/70">
                    <span>
                      <span className="text-foreground/40">Location:</span>{" "}
                      {job.location}
                    </span>
                    <span>
                      <span className="text-foreground/40">Vacancies:</span>{" "}
                      {job.vacancies}
                    </span>
                    <span>
                      <span className="text-foreground/40">Experience:</span>{" "}
                      {job.experience}
                    </span>
                  </div>
                </div>
                <a
                  href={`mailto:${applyEmail}?subject=${encodeURIComponent(
                    `Application: ${job.title}`,
                  )}`}
                  className="inline-flex h-11 shrink-0 items-center justify-center rounded-full bg-accent px-5 text-sm font-semibold text-accent-contrast transition-transform hover:-translate-y-0.5"
                >
                  Apply Now
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTASection
        title="Don't see the right role?"
        body="We're always keen to meet talented people. Send us your resume and we'll be in touch when a suitable opportunity opens."
        primary={{ label: `Email ${applyEmail}`, href: `mailto:${applyEmail}` }}
        secondary={{ label: "Life at RDC — People", href: "/people" }}
      />
    </>
  );
}
