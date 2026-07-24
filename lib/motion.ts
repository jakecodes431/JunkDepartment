"use client";

/*
 * Single motion authority for the site. Import gsap/ScrollTrigger from here
 * (never from "gsap" directly) so the plugin is registered exactly once and
 * every animation shares the brand's motion language.
 *
 * Brand motion: power3.out ≈ the 480ms ease-out-quint the CSS system used —
 * fast start, gentle landing.
 */

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: "power3.out", duration: 0.8 });
}

/* Shared matchMedia conditions — use with gsap.matchMedia().add(MOTION_TIERS, cb).
   In the callback: reduce → no animation (set end states instantly);
   mobile → shorter distances/durations; desktop → full motion. */
export const MOTION_TIERS = {
  reduce: "(prefers-reduced-motion: reduce)",
  mobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
  desktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
};

export { gsap, ScrollTrigger };
