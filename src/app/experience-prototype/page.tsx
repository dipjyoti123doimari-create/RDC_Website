import type { Metadata } from "next";
import "./experience.css";
import { ExperienceRoot } from "@/experience/ExperienceRoot";
import { PrototypeChrome } from "@/experience/ui/PrototypeChrome";

export const metadata: Metadata = {
  title: "Experience Prototype",
  description:
    "Phase 4.5 high-fidelity homepage experience prototype for RDC Concrete.",
  robots: { index: false, follow: false },
};

/**
 * Isolated high-fidelity prototype route (Phase 4.5).
 *
 * Rendered full-viewport over the site chrome. The live homepage is untouched;
 * this exists purely for visual review until approved.
 */
export default function ExperiencePrototypePage() {
  return (
    <>
      <PrototypeChrome />
      <div className="fixed inset-0 z-50">
        <ExperienceRoot />
      </div>
    </>
  );
}
