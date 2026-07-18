"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useImmersive } from "../store";
import { worlds } from "../worlds";

/**
 * Scene 1 — cinematic intro. Material dots (cement/sand/aggregate) converge as
 * the RDC mixer forms and settles into the exact hero position/scale used by
 * the first world. 5–7s, skippable, session-gated, reduced-motion safe.
 */
export function Intro({ onDone }: { onDone: () => void }) {
  const markIntroSeen = useImmersive((s) => s.markIntroSeen);
  const rootRef = useRef<HTMLDivElement>(null);
  const mixerRef = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const [caption, setCaption] = useState(0);
  const captions = ["Cement", "Sand & aggregate", "Water & admixture", "RDC"];
  const world = worlds[0];

  const finish = () => {
    tl.current?.kill();
    markIntroSeen();
    onDone();
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // reduced motion: skip animation, land on hero immediately
      markIntroSeen();
      onDone();
      return;
    }

    const ctx = gsap.context(() => {
      const dots = gsap.utils.toArray<HTMLElement>("[data-mote]");
      tl.current = gsap
        .timeline({ onComplete: finish })
        // materials drift in with different weights
        .fromTo(
          dots,
          { opacity: 0, scale: 0 },
          { opacity: 1, scale: 1, duration: 0.8, stagger: { each: 0.02, from: "random" }, ease: "power2.out" },
          0,
        )
        // converge toward centre
        .to(dots, { x: 0, y: 0, duration: 1.6, stagger: { each: 0.01, from: "random" }, ease: "power2.inOut" }, 1.0)
        .to(dots, { opacity: 0, scale: 0.4, duration: 0.7, ease: "power2.in" }, 2.4)
        // mixer forms and settles
        .fromTo(
          mixerRef.current,
          { opacity: 0, scale: 0.72, filter: "blur(14px)" },
          { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1.5, ease: "power3.out" },
          2.2,
        )
        .to({}, { duration: 0.6 }); // settle beat
    }, rootRef);

    const caps = [0, 900, 1800, 2700].map((t, i) => setTimeout(() => setCaption(i), t));
    return () => {
      ctx.revert();
      caps.forEach(clearTimeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={rootRef} className="absolute inset-0 z-40 overflow-hidden">
      {/* converging material motes */}
      {Array.from({ length: 46 }).map((_, i) => {
        const seed = (i * 61) % 100;
        const ang = (i / 46) * Math.PI * 2;
        const rad = 220 + (seed % 260);
        const kind = i % 3;
        const size = kind === 2 ? 9 : kind === 1 ? 5 : 3;
        const color = kind === 2 ? "var(--im-muted)" : kind === 1 ? "#c9b79a" : "var(--im-fg)";
        return (
          <span
            key={i}
            data-mote
            className="absolute left-1/2 top-1/2 rounded-sm"
            style={{
              width: size,
              height: size,
              background: color,
              opacity: 0,
              transform: `translate(${Math.cos(ang) * rad}px, ${Math.sin(ang) * rad}px)`,
            }}
          />
        );
      })}

      {/* mixer forming — same placement as world 0 hero (right, dominant) */}
      <div
        ref={mixerRef}
        className="absolute right-[2%] top-1/2 w-[62%] max-w-4xl -translate-y-1/2 opacity-0"
      >
        <Image src={world.hero} alt="RDC mixer" width={1536} height={1024} priority className="h-auto w-full" />
      </div>

      {/* caption */}
      <div className="absolute bottom-24 left-8 sm:left-12">
        <p className="im-eyebrow">{captions[caption]}</p>
      </div>

      {/* controls */}
      <div className="absolute bottom-8 right-8 flex gap-3">
        <button type="button" onClick={finish} className="im-icon-btn !h-auto !w-auto !rounded-full px-4 py-2 text-xs">
          Skip intro →
        </button>
      </div>
    </div>
  );
}
