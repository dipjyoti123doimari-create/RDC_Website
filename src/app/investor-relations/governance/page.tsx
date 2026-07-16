import type { Metadata } from "next";
import { PendingPage } from "@/components/ui/PendingPage";

export const metadata: Metadata = {
  title: "Governance & Policies",
  description: "Governance & Policies for RDC Concrete (India) Limited.",
};

export default function Page() {
  return (
    <PendingPage
      eyebrow="Investor Relations"
      title="Governance & Policies"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Investor Relations", href: "/investor-relations" },
        { label: "Governance & Policies" },
      ]}
    />
  );
}
