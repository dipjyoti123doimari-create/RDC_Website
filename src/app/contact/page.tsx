import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { PlantLocations } from "@/components/PlantLocations";
import { companyContact } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "Contact & Plant Locations",
  description:
    "Reach RDC Concrete's head office in Thane, or find your nearest plant across our pan-India network spanning North, South, East, West and Central India.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Find your nearest RDC plant"
        lead="With 140+ plants across India, quality concrete is never far away. Reach our head office, or explore our network by region."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      {/* Head office + enquiries */}
      <Section surface bordered>
        <div className="grid gap-8 lg:grid-cols-3">
          <Reveal>
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-foreground/50">
                Head Office
              </h2>
              <address className="mt-4 not-italic leading-relaxed text-foreground/80">
                {companyContact.name}
                <br />
                {companyContact.address}
              </address>
              <p className="mt-4 text-sm text-foreground/60">
                CIN: {companyContact.cin}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-foreground/50">
                Call us
              </h2>
              <div className="mt-4 space-y-2 text-foreground/80">
                <a
                  href={`tel:${companyContact.phone.replace(/\s/g, "")}`}
                  className="block hover:text-accent"
                >
                  {companyContact.phone}
                </a>
                <a
                  href={`tel:${companyContact.mobile.replace(/\s/g, "")}`}
                  className="block hover:text-accent"
                >
                  {companyContact.mobile}
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-foreground/50">
                Email
              </h2>
              <div className="mt-4 space-y-2 text-foreground/80">
                <div>
                  <a
                    href={`mailto:${companyContact.emails.customerCare}`}
                    className="hover:text-accent"
                  >
                    {companyContact.emails.customerCare}
                  </a>
                  <span className="ml-2 text-xs text-foreground/40">
                    Product queries & complaints
                  </span>
                </div>
                <div>
                  <a
                    href={`mailto:${companyContact.emails.sales}`}
                    className="hover:text-accent"
                  >
                    {companyContact.emails.sales}
                  </a>
                  <span className="ml-2 text-xs text-foreground/40">
                    Sales & orders
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Plant network */}
      <Section>
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Our pan-India network
          </h2>
          <p className="mt-3 max-w-2xl text-foreground/70">
            Explore RDC&rsquo;s plant coverage by zone.
          </p>
        </Reveal>
        <div className="mt-10">
          <PlantLocations />
        </div>
      </Section>
    </>
  );
}
