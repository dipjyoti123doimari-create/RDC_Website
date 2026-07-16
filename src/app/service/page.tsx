import type { Metadata } from "next";
import { CapabilityPage } from "@/components/CapabilityPage";

export const metadata: Metadata = {
  title: "Service",
  description:
    "Hands-on teams with international RMC and precast experience, strategically located plants, trained pumping crews, and end-to-end customer support.",
};

export default function Page() {
  return <CapabilityPage slug="service" />;
}
