"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RefObject } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type RevealOptions = {
  start?: string;
  y?: number;
  stagger?: number;
  duration?: number;
};

function showNow(items: HTMLElement[]) {
  gsap.set(items, { autoAlpha: 1, y: 0, clearProps: "transform" });
}

/**
 * Fade/slide in `[data-reveal]` children when their section enters view.
 * If `[data-reveal-section]` nodes exist under the root, each is its own trigger;
 * otherwise the root itself is the trigger.
 *
 * Safety: never leave content stuck at opacity 0 if the trigger already passed,
 * after layout refresh, or when the effect cleans up (Strict Mode / route changes).
 */
export function useScrollReveal(
  rootRef: RefObject<HTMLElement | null>,
  options: RevealOptions = {},
) {
  const {
    start = "top 82%",
    y = 28,
    stagger = 0.08,
    duration = 0.55,
  } = options;

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const allItems = () =>
        gsap.utils.toArray<HTMLElement>("[data-reveal]", root);

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (reduced) {
        showNow(allItems());
        return;
      }

      const sections = gsap.utils.toArray<HTMLElement>(
        "[data-reveal-section]",
        root,
      );
      const triggers = sections.length > 0 ? sections : [root];
      const cleanups: Array<() => void> = [];

      triggers.forEach((section) => {
        const items = gsap.utils.toArray<HTMLElement>("[data-reveal]", section);
        if (items.length === 0) return;

        let revealed = false;
        const reveal = (animate: boolean) => {
          if (revealed) return;
          revealed = true;
          if (!animate) {
            showNow(items);
            return;
          }
          gsap.to(items, {
            autoAlpha: 1,
            y: 0,
            duration,
            stagger,
            ease: "power2.out",
            overwrite: true,
          });
        };

        gsap.set(items, { autoAlpha: 0, y });

        const st = ScrollTrigger.create({
          trigger: section,
          start,
          once: true,
          onEnter: () => reveal(true),
          onRefresh: (self) => {
            // Layout shifted (fonts/images/nav) after first paint: don't stay hidden.
            if (self.progress > 0 || self.isActive) {
              reveal(false);
            }
          },
        });

        // Already in view on mount / client navigation.
        if (st.progress > 0) {
          reveal(false);
        }

        cleanups.push(() => {
          st.kill();
          // Never leave this section invisible after teardown.
          showNow(items);
        });
      });

      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);
      const raf = window.requestAnimationFrame(refresh);

      return () => {
        window.cancelAnimationFrame(raf);
        window.removeEventListener("load", refresh);
        cleanups.forEach((fn) => fn());
        showNow(allItems());
      };
    },
    { scope: rootRef },
  );
}
