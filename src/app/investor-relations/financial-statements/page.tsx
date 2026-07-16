import type { Metadata } from "next";
import { PendingPage } from "@/components/ui/PendingPage";

export const metadata: Metadata = {
  title: "Financial Statements of Subsidiaries",
  description: "Financial Statements of Subsidiaries for RDC Concrete (India) Limited.",
};

export default function Page() {
  return (
    <PendingPage
      eyebrow="Investor Relations"
      title="Financial Statements of Subsidiaries"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Investor Relations", href: "/investor-relations" },
        { label: "Financial Statements of Subsidiaries" },
      ]}
    />
  );
}
