import type { Metadata } from "next";
import "./immersive.css";
import { ImmersiveClient } from "./ImmersiveClient";

export const metadata: Metadata = {
  title: "RDC Concrete — Engineered to Move India",
  description:
    "India's independent ready-mixed concrete specialist. Explore RDC's concrete, plants, quality and solutions.",
  robots: { index: false, follow: false },
};

/**
 * Immersive homepage V2 (Phase 5A review route). Full-viewport visitor-facing
 * experience. Live homepage remains at "/"; this is isolated for approval.
 * Dev controls only behind ?debug=true.
 */
export default async function ImmersiveHomepageV2({
  searchParams,
}: {
  searchParams: Promise<{ debug?: string }>;
}) {
  const params = await searchParams;
  const debug = params?.debug === "true";
  return <ImmersiveClient debug={debug} />;
}
