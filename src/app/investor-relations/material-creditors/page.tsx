import type { Metadata } from "next";
import { PendingPage } from "@/components/ui/PendingPage";

export const metadata: Metadata = {
  title: "Material Creditors",
  description: "Material Creditors for RDC Concrete (India) Limited.",
};

export default function Page() {
  return (
    <PendingPage
      eyebrow="Investor Relations"
      title="Material Creditors"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Investor Relations", href: "/investor-relations" },
        { label: "Material Creditors" },
      ]}
    />
  );
}
