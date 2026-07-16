import type { Metadata } from "next";
import { CapabilityPage } from "@/components/CapabilityPage";

export const metadata: Metadata = {
  title: "Operations",
  description:
    "Fully automated, computerised batching plants (30–120 m³/hour) with real-time GPS-tracked logistics across RDC's pan-India network of 140+ plants.",
};

export default function Page() {
  return <CapabilityPage slug="operations" />;
}
