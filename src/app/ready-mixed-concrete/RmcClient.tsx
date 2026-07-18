"use client";

import dynamic from "next/dynamic";
import { Suspense, useEffect } from "react";

const RmcWorld = dynamic(() => import("@/rmc/RmcWorld").then((m) => m.RmcWorld), {
  ssr: false,
  loading: () => (
    <div className="rmc" aria-hidden>
      <div className="flex min-h-[100svh] items-center px-6 sm:px-12 lg:pl-20">
        <span className="rmc-eyebrow">Ready-Mixed Concrete</span>
      </div>
    </div>
  ),
});

/**
 * Hosts the immersive world and hides the global site chrome (header/footer)
 * for this route only, so the experience is full-viewport and continuous with
 * the homepage — restoring the chrome on unmount for every other route.
 */
export function RmcClient() {
  useEffect(() => {
    document.body.dataset.immersive = "true";
    return () => {
      delete document.body.dataset.immersive;
    };
  }, []);

  return (
    <Suspense fallback={null}>
      <RmcWorld />
    </Suspense>
  );
}
