import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/ui/CTASection";
import { faqs } from "@/content/faqs";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Answers to common questions about ready-mixed concrete quality, delivery, placement, and RDC's specialty concrete solutions.",
};

export default function FaqsPage() {
  // FAQ structured data for SEO-rich results.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        eyebrow="Products & Services"
        title="Frequently asked questions"
        lead="Common questions about ready-mixed concrete, our specialty solutions, and how we deliver quality to your site."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products & Services" },
          { label: "FAQs" },
        ]}
      />

      <Section>
        <div className="mx-auto max-w-3xl divide-y divide-border">
          {faqs.map((faq, i) => (
            <Reveal key={faq.question} delay={Math.min(i * 0.03, 0.2)}>
              <details className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-medium">
                  <span>{faq.question}</span>
                  <span
                    aria-hidden="true"
                    className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-border text-foreground/60 transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-foreground/70">{faq.answer}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTASection
        title="Still have a question?"
        body="If your question isn't answered here, our team is glad to help."
        primary={{ label: "Contact Us", href: "/contact" }}
        secondary={{ label: "Technical Services", href: "/technical-services" }}
      />
    </>
  );
}
