import type { Metadata } from "next";
import "./review.css";
import { ReviewApp } from "@/review/ReviewApp";

export const metadata: Metadata = {
  title: "Visual Direction Review",
  description:
    "Phase 4.6 RDC art-direction review — three static hero directions using real RDC identity and assets.",
  robots: { index: false, follow: false },
};

/**
 * Phase 4.6 art-direction review route. Static compositions (very subtle
 * parallax only) for choosing one direction before any final animation.
 * Rendered full-viewport over the site chrome; live routes are untouched.
 */
export default function VisualDirectionReviewPage() {
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <ReviewApp />
    </div>
  );
}
