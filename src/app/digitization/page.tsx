import type { Metadata } from "next";
import { CapabilityPage } from "@/components/CapabilityPage";

export const metadata: Metadata = {
  title: "Digitization",
  description:
    "RDC runs on in-house digital systems — RDCTRAK real-time tracking, ERP-integrated plants, online weighbridges, GPRS energy metering and a full HRIS.",
};

export default function Page() {
  return <CapabilityPage slug="digitization" />;
}
