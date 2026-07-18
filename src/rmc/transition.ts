"use client";

/**
 * Shared homepage → product-world transition handoff.
 *
 * The immersive homepage sets a short-lived flag (sessionStorage) right before
 * navigating to /ready-mixed-concrete. The product world reads it on mount: if
 * present, it plays an ENTRY timeline that continues the mixer from the
 * homepage position (no white flash, shared-object feel) instead of a cold
 * load. The flag self-expires so a direct/deep-link visit gets a clean entrance.
 */

const KEY = "rdc-rmc-transition";
const TTL_MS = 1500;

export function armRmcTransition() {
  try {
    sessionStorage.setItem(KEY, String(Date.now()));
  } catch {
    /* ignore */
  }
}

/** Returns true once if a fresh transition was armed, then clears it. */
export function consumeRmcTransition(): boolean {
  try {
    const raw = sessionStorage.getItem(KEY);
    sessionStorage.removeItem(KEY);
    if (!raw) return false;
    return Date.now() - Number(raw) < TTL_MS;
  } catch {
    return false;
  }
}
