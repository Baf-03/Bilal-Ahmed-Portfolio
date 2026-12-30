"use client";

import { useReducedMotion, type Variants } from "framer-motion";
import { usePerformance } from "@/contexts/PerformanceContext";

/** Shared easing for entrances: fast start, long soft landing. */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/**
 * True when motion should be kept to a minimum: the user asked the OS to
 * reduce motion, or the performance monitor flagged this device as slow.
 */
export function useCalmMotion(): boolean {
  const prefersReduced = useReducedMotion();
  const { isLowPerformance } = usePerformance();
  return Boolean(prefersReduced) || isLowPerformance;
}

export const staggerContainer = (calm: boolean, delayChildren = 0, staggerChildren = 0.09): Variants => ({
  hidden: {},
  show: {
    transition: { delayChildren: calm ? 0 : delayChildren, staggerChildren: calm ? 0 : staggerChildren },
  },
});

/** Fade + rise + un-blur. Falls back to a plain fade when motion is calm. */
export const riseIn = (calm: boolean, distance = 24): Variants =>
  calm
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.3 } } }
    : {
        hidden: { opacity: 0, y: distance, filter: "blur(8px)" },
        show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.75, ease: EASE_OUT } },
      };

/** Smooth-scrolls to a section, leaving room for the fixed navbar. Returns false if the target is missing. */
export function scrollToSection(id: string, calm: boolean, offset = 88): boolean {
  const el = document.getElementById(id);
  if (!el) return false;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top: Math.max(0, top), behavior: calm ? "auto" : "smooth" });
  return true;
}
