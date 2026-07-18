"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { gsap } from "gsap";
import { products } from "@/content/products";
import { sceneForProduct } from "./families";
import { consumeRmcTransition } from "./transition";
import { useCursor } from "@/immersive/useCursor";
import { RmcNav } from "./RmcNav";
import { RmcHero } from "./RmcHero";
import { WhyRmc } from "./WhyRmc";
import { SolutionExplorer } from "./SolutionExplorer";
import { ProductDetail } from "./ProductDetail";
import { ImmersiveFooter } from "./ImmersiveFooter";

/**
 * Ready-Mixed Concrete immersive product world (client shell).
 *
 * - Palette on the root interpolates with the active solution.
 * - Deep-link: ?p=<slug> selects a product; &detail=1 opens its detail overlay.
 *   URL is kept in sync (history-safe: Back closes detail / restores selection).
 * - Entry: if arriving from the homepage Discover, plays the continuation.
 */
export function RmcWorld() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const cursor = useCursor();
  const rootRef = useRef<HTMLDivElement>(null);

  const slugIndex = useCallback((slug: string | null) => {
    if (!slug) return 0;
    const i = products.findIndex((p) => p.slug === slug);
    return i >= 0 ? i : 0;
  }, []);

  const [active, setActiveState] = useState(() => slugIndex(params.get("p")));
  const [detailOpen, setDetailOpen] = useState(() => params.get("detail") === "1");
  const [entering] = useState(() => consumeRmcTransition());

  // keep URL query in sync without full navigation (history-safe)
  const syncUrl = useCallback(
    (idx: number, detail: boolean, replace = false) => {
      const q = new URLSearchParams();
      q.set("p", products[idx].slug);
      if (detail) q.set("detail", "1");
      const url = `${pathname}?${q.toString()}`;
      if (replace) router.replace(url, { scroll: false });
      else router.push(url, { scroll: false });
    },
    [pathname, router],
  );

  const setActive = useCallback(
    (idx: number) => {
      const next = ((idx % products.length) + products.length) % products.length;
      setActiveState(next);
      syncUrl(next, false, true);
    },
    [syncUrl],
  );

  const openDetail = useCallback(
    (slug: string) => {
      const idx = slugIndex(slug);
      setActiveState(idx);
      setDetailOpen(true);
      syncUrl(idx, true, false); // pushes → Back closes the detail
    },
    [slugIndex, syncUrl],
  );

  const closeDetail = useCallback(() => {
    setDetailOpen(false);
    // prefer Back so history stays clean; fall back to replace
    if (window.history.length > 1) router.back();
    else syncUrl(active, false, true);
  }, [active, router, syncUrl]);

  // react to URL changes (Back/forward/deep-link). This intentionally
  // synchronises component state FROM the URL (an external system), which is a
  // valid effect use; the lint rule's cascading-render heuristic is a false
  // positive here.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    setActiveState(slugIndex(params.get("p")));
    setDetailOpen(params.get("detail") === "1");
  }, [params, slugIndex]);
  /* eslint-enable react-hooks/set-state-in-effect */

  // palette interpolation
  const applyPalette = useCallback((slug: string) => {
    const el = rootRef.current;
    if (!el) return;
    const p = sceneForProduct(slug).palette;
    const set = (k: string, v: string) => el.style.setProperty(k, v);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      set("--rmc-bg1", p.bg1); set("--rmc-bg2", p.bg2); set("--rmc-accent", p.accent); set("--rmc-accent-bright", p.accentBright); set("--rmc-fog", p.fog);
      return;
    }
    const cur = {
      bg1: getVar(el, "--rmc-bg1"), bg2: getVar(el, "--rmc-bg2"), accent: getVar(el, "--rmc-accent"),
      accentBright: getVar(el, "--rmc-accent-bright"), fog: getVar(el, "--rmc-fog"),
    };
    gsap.to(cur, {
      ...p, duration: 0.8, ease: "power2.inOut",
      onUpdate: () => { set("--rmc-bg1", cur.bg1); set("--rmc-bg2", cur.bg2); set("--rmc-accent", cur.accent); set("--rmc-accent-bright", cur.accentBright); set("--rmc-fog", cur.fog); },
    });
  }, []);

  return (
    <div ref={rootRef} className="rmc rmc-grain">
      <RmcNav />
      <RmcHero cursor={cursor} entering={entering} />
      <WhyRmc />
      <SolutionExplorer
        cursor={cursor}
        active={active}
        setActive={setActive}
        onDiscover={openDetail}
        onPaletteChange={applyPalette}
      />
      <ImmersiveFooter />

      {detailOpen && <ProductDetail product={products[active]} onClose={closeDetail} />}
    </div>
  );
}

function getVar(el: HTMLElement, name: string) {
  return getComputedStyle(el).getPropertyValue(name).trim();
}
