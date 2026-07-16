import type { Metadata } from "next";
import { PendingPage } from "@/components/ui/PendingPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for RDC Concrete (India) Limited.",
};

export default function Page() {
  return (
    <PendingPage
      eyebrow="Legal"
      title="Privacy Policy"
      lead="How RDC Concrete collects, uses and protects your information."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      note="RDC's authoritative privacy policy text will be published here. This page preserves the legal section in the site structure; the final policy is to be supplied by the business and reviewed for compliance before launch."
    />
  );
}
