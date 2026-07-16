import type { Metadata } from "next";
import { PendingPage } from "@/components/ui/PendingPage";

export const metadata: Metadata = {
  title: "Material Contracts",
  description: "Material Contracts for RDC Concrete (India) Limited.",
};

export default function Page() {
  return (
    <PendingPage
      eyebrow="Investor Relations"
      title="Material Contracts"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Investor Relations", href: "/investor-relations" },
        { label: "Material Contracts" },
      ]}
    />
  );
}
