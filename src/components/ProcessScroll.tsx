"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const stages = [
  {
    n: "01",
    title: "Raw materials",
    body: "Cement, sand, aggregate, fly ash, water and admixtures — precisely proportioned to an engineered mix design.",
  },
  {
    n: "02",
    title: "Automated batching",
    body: "Fully computerised plants batch each load to Indian Standards, with capacities from 30 to 120 m³ per hour.",
  },
  {
    n: "03",
    title: "Mixing & quality check",
    body: "Mixes are validated in well-equipped, QCI-certified laboratories before dispatch.",
  },
  {
    n: "04",
    title: "Tracked transit",
    body: "Transit mixers keep concrete workable en route, tracked in real time through RDCTRAK.",
  },
  {
    n: "05",
    title: "Precision placement",
    body: "Trained crews pump and place the concrete — on time, to spec, at the point of pour.",
  },
];

/**
 * Scroll-driven production-process narrative.
 *
 * GSAP ScrollTrigger reveals each stage and advances a progress rail as the
 * section scrolls. Guards: skipped entirely under reduced motion (content
 * renders statically), and all triggers are reverted on unmount.
 */
export function ProcessScroll() {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>("[data-stage]");
      items.forEach((item) => {
        gsap.from(item, {
          opacity: 0,
          y: 40,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });
      });

      // Progress rail scales with scroll through the section.
      gsap.to("[data-rail]", {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top 60%",
          end: "bottom 70%",
          scrub: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="relative">
      {/* Progress rail */}
      <div
        aria-hidden="true"
        className="absolute left-4 top-0 hidden h-full w-px bg-border sm:block"
      >
        <div
          data-rail
          className="h-full w-full origin-top scale-y-0 bg-accent"
        />
      </div>

      <ol className="space-y-10 sm:pl-16">
        {stages.map((stage) => (
          <li key={stage.n} data-stage className="relative">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-6">
              <span className="font-mono text-sm text-accent">{stage.n}</span>
              <div>
                <h3 className="text-2xl font-semibold tracking-tight">
                  {stage.title}
                </h3>
                <p className="mt-2 max-w-xl text-foreground/70">{stage.body}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
