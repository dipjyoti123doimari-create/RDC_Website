import type { Metadata } from "next";
import { CapabilityPage } from "@/components/CapabilityPage";

export const metadata: Metadata = {
  title: "Quality Assurance / Control",
  description:
    "Concrete mixes designed to Indian Standards in well-equipped laboratories, with most RDC plants Quality Council of India (QCI) certified.",
};

export default function Page() {
  return <CapabilityPage slug="quality" />;
}
