import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/ui/CTASection";

export const metadata: Metadata = {
  title: "Transport & Pumping",
  description:
    "RDC plans safe site access with pre-delivery surveys and pumps concrete efficiently — the preferred method for high-rise and hard-to-reach pours.",
};

export default function TransportPumpingPage() {
  return (
    <>
      <PageHero
        eyebrow="Products & Services"
        title="Transport & Pumping"
        lead="Getting the right concrete to the point of placement, safely and on time — from pre-delivery site surveys to high-reach pumping for demanding pours."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products & Services" },
          { label: "Transport & Pumping" },
        ]}
      />

      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-xl border border-border bg-surface p-8">
              <h2 className="text-2xl font-semibold tracking-tight">Transport</h2>
              <p className="mt-4 text-foreground/70">
                Before every delivery, RDC conducts a site survey to ensure safe
                access for transit mixers. We evaluate road conditions, the
                available turning radius and clearance heights so that concrete
                reaches your site without delay or risk.
              </p>
              <p className="mt-4 text-foreground/70">
                Transit mixers keep the concrete agitated throughout the journey,
                preserving its properties until it arrives at the point of
                placement.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="h-full rounded-xl border border-border bg-surface p-8">
              <h2 className="text-2xl font-semibold tracking-tight">
                Pumping Concrete
              </h2>
              <p className="mt-4 text-foreground/70">
                Pumping is one of the most efficient means of placing concrete.
                It is especially valuable for high-rise construction and
                locations that are difficult to reach by other methods.
              </p>
              <p className="mt-4 text-foreground/70">
                RDC&rsquo;s trained pumping crews plan the placement, position
                equipment correctly, and maintain a steady, controlled pour to
                protect quality and site safety.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      <CTASection
        title="Planning a complex or high-rise pour?"
        body="Talk to us early — a pre-delivery survey helps us plan safe access and the right pumping approach for your site."
        primary={{ label: "Contact Us", href: "/contact" }}
        secondary={{ label: "Technical Services", href: "/technical-services" }}
      />
    </>
  );
}
