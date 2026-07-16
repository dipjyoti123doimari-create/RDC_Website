import type { Metadata } from "next";
import { PendingPage } from "@/components/ui/PendingPage";

export const metadata: Metadata = {
  title: "Useful Links",
  description: "A curated set of useful links from RDC Concrete.",
};

export default function Page() {
  return (
    <PendingPage
      eyebrow="Resources"
      title="Useful Links"
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Useful Links" }]}
      note="A curated list of useful external and internal links will be published here, supplied by the business."
    />
  );
}
