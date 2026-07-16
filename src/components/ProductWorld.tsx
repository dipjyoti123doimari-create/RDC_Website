"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { productWorlds } from "@/content/productWorlds";

/**
 * Interactive "product world" selector.
 *
 * Selecting a solution transitions the scene tint and swaps the featured copy.
 * Fully keyboard accessible (roving tablist pattern) and degrades to instant
 * swaps under reduced motion. Content is real DOM text, so it stays
 * SEO-readable and screen-reader friendly.
 */
export function ProductWorld() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const current = productWorlds[active];

  return (
    <div className="relative isolate overflow-hidden rounded-3xl border border-border">
      {/* Scene backdrop */}
      <AnimatePresence mode="sync">
        <motion.div
          key={current.slug}
          aria-hidden="true"
          className="absolute inset-0 -z-10"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            background: `radial-gradient(120% 120% at 80% 0%, ${current.color} 0%, color-mix(in srgb, ${current.color} 55%, #0e0d0c) 55%, #0e0d0c 100%)`,
          }}
        />
      </AnimatePresence>

      <div className="grid gap-8 p-8 sm:p-12 lg:grid-cols-2 lg:gap-12">
        {/* Featured copy */}
        <div className="flex min-h-64 flex-col justify-center text-white">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.slug}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -16 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-sm font-medium uppercase tracking-wider text-white/70">
                {current.tagline}
              </p>
              <h3 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
                RDC {current.name}
              </h3>
              <p className="mt-4 max-w-md text-pretty text-white/80">
                {current.blurb}
              </p>
              <Link
                href="/ready-mixed-concrete"
                className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-white px-5 text-sm font-semibold text-concrete-900 transition-transform hover:-translate-y-0.5"
              >
                Explore solutions
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Selector */}
        <div
          role="tablist"
          aria-label="Featured concrete solutions"
          aria-orientation="vertical"
          className="flex flex-col justify-center gap-2"
        >
          {productWorlds.map((world, i) => {
            const selected = i === active;
            return (
              <button
                key={world.slug}
                role="tab"
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown" || e.key === "ArrowRight") {
                    e.preventDefault();
                    setActive((a) => (a + 1) % productWorlds.length);
                  } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
                    e.preventDefault();
                    setActive(
                      (a) => (a - 1 + productWorlds.length) % productWorlds.length,
                    );
                  }
                }}
                className={[
                  "group flex items-center justify-between rounded-xl border px-5 py-4 text-left transition-colors",
                  selected
                    ? "border-white/60 bg-white/10 text-white"
                    : "border-white/15 text-white/70 hover:border-white/40 hover:text-white",
                ].join(" ")}
              >
                <span className="font-semibold">RDC {world.name}</span>
                <span
                  aria-hidden="true"
                  className={[
                    "transition-transform",
                    selected ? "translate-x-0" : "-translate-x-1 opacity-0 group-hover:opacity-100",
                  ].join(" ")}
                >
                  →
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
