"use client";

/*
 * Site-wide scroll reveals. Finds every element marked `.reveal` and
 * animates it in with ScrollTrigger.batch — elements that enter the
 * viewport together cascade with a stagger instead of popping as a block.
 *
 * This replaces the old CSS scroll-timeline reveals, which only worked in
 * Chromium; GSAP runs everywhere (Safari/iOS included). Also draws in
 * `.gold-rule` hairlines (scaleX) as they enter.
 *
 * Mount once in the root layout. Reduced-motion users get instant,
 * static content.
 */

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, MOTION_TIERS } from "@/lib/motion";

export function ScrollReveals() {
  const pathname = usePathname();

  useEffect(() => {
    const reveals = gsap.utils.toArray<HTMLElement>(".reveal");
    const rules = gsap.utils.toArray<HTMLElement>(".gold-rule");
    if (!reveals.length && !rules.length) return;

    const mm = gsap.matchMedia();

    mm.add(MOTION_TIERS, (ctx) => {
      const { reduce, mobile } = ctx.conditions as {
        reduce: boolean;
        mobile: boolean;
      };

      if (reduce) return; // untouched DOM = fully visible, zero motion

      gsap.set(reveals, { autoAlpha: 0, y: mobile ? 18 : 30 });
      ScrollTrigger.batch(reveals, {
        start: "top 88%",
        once: true,
        batchMax: 6,
        onEnter: (batch) =>
          gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            duration: mobile ? 0.55 : 0.8,
            stagger: 0.08,
          }),
      });
      // Anything already above the fold on load shows immediately.
      ScrollTrigger.refresh();

      gsap.set(rules, { scaleX: 0, transformOrigin: "left center" });
      rules.forEach((rule) => {
        gsap.to(rule, {
          scaleX: 1,
          duration: mobile ? 0.6 : 0.9,
          scrollTrigger: { trigger: rule, start: "top 92%", once: true },
        });
      });
    });

    return () => mm.revert();
  }, [pathname]);

  return null;
}
