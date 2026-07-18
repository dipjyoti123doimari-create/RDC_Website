"use client";

import dynamic from "next/dynamic";

// Client-only: the experience touches window/matchMedia and drives rAF loops.
const ImmersiveRoot = dynamic(
  () => import("@/immersive/ImmersiveRoot").then((m) => m.ImmersiveRoot),
  {
    ssr: false,
    loading: () => (
      <div className="rdc-im" aria-hidden>
        <div className="absolute inset-0 grid place-items-center">
          <span className="im-eyebrow">RDC Concrete</span>
        </div>
      </div>
    ),
  },
);

export function ImmersiveClient({ debug }: { debug: boolean }) {
  return <ImmersiveRoot debug={debug} />;
}
