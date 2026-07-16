import type { Metadata } from "next";
import { CapabilityPage } from "@/components/CapabilityPage";

export const metadata: Metadata = {
  title: "People",
  description:
    "A unique, head-office-controlled training system, the 'Deeksha' e-learning platform, and a culture where 75% of senior vacancies are filled internally.",
};

export default function Page() {
  return <CapabilityPage slug="people" />;
}
