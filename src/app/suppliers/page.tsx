import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { SupplierForm } from "@/components/SupplierForm";

export const metadata: Metadata = {
  title: "Suppliers",
  description:
    "Interested in supplying to RDC Concrete? Share your details and our purchase team will get in touch based on the information you provide.",
};

export default function SuppliersPage() {
  return (
    <>
      <PageHero
        eyebrow="Suppliers"
        title="Partner with RDC"
        lead="We work with reliable suppliers of raw materials, equipment, services and more across India. Share your details and our purchase team will reach out."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Suppliers" }]}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-3">
          <Reveal>
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">
                Register your interest
              </h2>
              <p className="mt-4 text-foreground/70">
                Our purchase department will get in touch based on the
                information you provide. Suppliers who serve multiple locations
                should select &ldquo;All India&rdquo;.
              </p>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-2" delay={0.1}>
            <SupplierForm />
          </Reveal>
        </div>
      </Section>
    </>
  );
}
