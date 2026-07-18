"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Cinematic video support layer with graceful absence.
 *
 * - autoplay + muted + playsInline + loop, preload="metadata", poster fallback
 * - IntersectionObserver pause/resume; pauses when tab hidden
 * - reduced-motion: never plays, shows poster only
 * - if the video file is missing/errors (the .mp4 pack isn't in the repo yet),
 *   it silently falls back to the poster — nothing breaks, no broken control.
 * - masked/blended as a support layer, never a bare rectangle.
 */
export function VideoLayer({
  src,
  poster,
  className,
  style,
}: {
  src?: string;
  poster: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [ok, setOk] = useState(Boolean(src));
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const v = ref.current;
    if (!v || !src || reduced) return;

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && document.visibilityState === "visible") {
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { threshold: 0.05 },
    );
    io.observe(v);
    const onVis = () => {
      if (document.visibilityState !== "visible") v.pause();
      else v.play().catch(() => {});
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [src, reduced]);

  const maskStyle: React.CSSProperties = {
    WebkitMaskImage:
      "radial-gradient(120% 100% at 50% 40%, #000 45%, transparent 78%)",
    maskImage:
      "radial-gradient(120% 100% at 50% 40%, #000 45%, transparent 78%)",
    ...style,
  };

  // Reduced motion or no/failed source → poster image as the support layer.
  if (reduced || !src || !ok) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={poster}
        alt=""
        aria-hidden="true"
        className={className}
        style={{ objectFit: "cover", ...maskStyle }}
      />
    );
  }

  return (
    <video
      ref={ref}
      className={className}
      style={maskStyle}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      poster={poster}
      aria-hidden="true"
      onError={() => setOk(false)}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
