"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Route-transition wrapper. In the App Router, template.tsx remounts on every
 * navigation, so this animates each new page into view. Falls back to no
 * animation for users who prefer reduced motion.
 *
 * Deliberately a lightweight fade/lift (not a mask/shared-element system yet) —
 * the richer shared-element transitions come with the product-scene work in a
 * later phase, and this keeps back/forward navigation and deep-links robust.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();

  if (reduce) return <>{children}</>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
