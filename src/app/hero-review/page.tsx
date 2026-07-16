import type { Metadata } from "next";
import "./hero.css";
import { HeroReviewApp } from "@/hero/HeroReviewApp";

export const metadata: Metadata = {
  title: "Static Hero Review",
  description:
    "Phase 4.7 — premium static RDC homepage hero (Mixer World) for approval before animation.",
  robots: { index: false, follow: false },
};

/**
 * Phase 4.7 static hero review route. Full desktop + mobile hero compositions
 * and an inner-page continuity preview. The live homepage is untouched.
 */
export default function HeroReviewPage() {
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <HeroReviewApp />
    </div>
  );
}
