"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const A = "/assets/rdc-immersive";

/**
 * Scene 2 — "Why ready-mixed concrete". A scroll-controlled production story:
 * as the user scrolls, materials → plant → test cube → dispatch, and each of
 * the four verified benefits reveals beside the relevant stage. Content stays
 * real HTML (SEO/screen-reader accessible). Reduced-motion: everything visible,
 * no pin/scrub.
 */
const stages = [
  {
    key: "diversity",
    title: "Solution diversity",
    body: "A specialty solution for nearly every application — from self-compacting to acid-resistant concrete.",
    img: `${A}/materials/materials-cluster.webp`,
  },
  {
    key: "cost",
    title: "Cost & pollution savings",
    body: "Off-site batching reduces waste, on-site dust and pollution while controlling cost.",
    img: `${A}/plants/plant-primary.webp`,
  },
  {
    key: "quality",
    title: "Assured quality",
    body: "Mixes designed to Indian Standards and produced in fully computerised, QCI-certified plants.",
    img: `${A}/quality/cubes-primary.webp`,
  },
  {
    key: "service",
    title: "Superior service",
    body: "Timely delivery, site surveys, trained pumping crews and end-to-end technical support.",
    img: `${A}/mixers/mixer-primary.webp`,
  },
];

export function WhyRmc() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = rootRef.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-stage]").forEach((el) => {
        const img = el.querySelector("[data-stage-img]");
        const copy = el.querySelector("[data-stage-copy]");
        gsap.fromTo(img, { opacity: 0, scale: 0.9, y: 40 }, {
          opacity: 1, scale: 1, y: 0, duration: 1, ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 75%", end: "bottom 60%", toggleActions: "play none none reverse" },
        });
        gsap.fromTo(copy, { opacity: 0, x: -30 }, {
          opacity: 1, x: 0, duration: 0.9, ease: "power2.out", delay: 0.1,
          scrollTrigger: { trigger: el, start: "top 75%", toggleActions: "play none none reverse" },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className="relative mx-auto max-w-6xl px-6 py-24 sm:px-10">
      <div className="mb-16 max-w-xl">
        <p className="rmc-eyebrow">Why ready-mixed concrete</p>
        <h2 className="rmc-display mt-4 text-3xl sm:text-5xl">
          From raw material to <span style={{ color: "var(--rmc-accent-bright)" }}>precision pour.</span>
        </h2>
      </div>

      <div className="space-y-28">
        {stages.map((s, i) => (
          <div
            key={s.key}
            data-stage
            className={"grid items-center gap-8 sm:grid-cols-2 " + (i % 2 ? "sm:[&>*:first-child]:order-2" : "")}
          >
            <div data-stage-img className="relative">
              <span className="rmc-eyebrow font-mono">{String(i + 1).padStart(2, "0")}</span>
              <Image src={s.img} alt="" width={1200} height={1000} className="mt-3 h-auto w-full drop-shadow-[0_30px_30px_rgba(0,0,0,0.4)]" style={{ maxHeight: 340, objectFit: "contain" }} />
            </div>
            <div data-stage-copy>
              <h3 className="rmc-display text-2xl sm:text-3xl">{s.title}</h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed" style={{ color: "var(--rmc-muted)" }}>{s.body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
