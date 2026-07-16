import type { Metadata } from "next";
import { PendingPage } from "@/components/ui/PendingPage";

export const metadata: Metadata = {
  title: "Capital Market Disclosures",
  description: "Capital market disclosures for RDC Concrete (India) Limited.",
};

export default function Page() {
  return (
    <PendingPage
      eyebrow="Investor Relations"
      title="Capital Market Disclosures"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Investor Relations", href: "/investor-relations" },
        { label: "Capital Market Disclosures" },
      ]}
    />
  );
}
