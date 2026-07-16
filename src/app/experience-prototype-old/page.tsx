import type { Metadata } from "next";
import "./experience.css";
import { ExperienceRoot } from "@/experience/ExperienceRoot";
import { PrototypeChrome } from "@/experience/ui/PrototypeChrome";

export const metadata: Metadata = {
  title: "Experience Prototype (archived)",
  description:
    "Archived Phase 4.5 prototype — superseded by the Phase 4.6 art-direction review.",
  robots: { index: false, follow: false },
};

/**
 * ARCHIVED Phase 4.5 prototype (rejected neon-green direction), kept
 * temporarily for reference. The active review is at /visual-direction-review.
 */
export default function ExperiencePrototypeOldPage() {
  return (
    <>
      <PrototypeChrome />
      <div className="fixed inset-0 z-50">
        <ExperienceRoot />
      </div>
    </>
  );
}
