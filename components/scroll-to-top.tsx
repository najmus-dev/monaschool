"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * App Router keeps the previous page's scroll when the shared layout stays mounted.
 * Reset to the top on route changes unless the URL has a hash target.
 */
export function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;

    window.history.scrollRestoration = "manual";

    const html = document.documentElement;
    const previous = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";

    const hash = window.location.hash;
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const target = id ? document.getElementById(id) : null;
      if (target) {
        const raf = window.requestAnimationFrame(() => {
          target.scrollIntoView({ block: "start" });
          html.style.scrollBehavior = previous;
        });
        return () => {
          window.cancelAnimationFrame(raf);
          html.style.scrollBehavior = previous;
        };
      }
      html.style.scrollBehavior = previous;
      return;
    }

    const reset = () => window.scrollTo(0, 0);
    reset();

    const timers = [0, 50, 150, 300].map((ms) => window.setTimeout(reset, ms));
    const raf = window.requestAnimationFrame(reset);

    return () => {
      window.cancelAnimationFrame(raf);
      timers.forEach((id) => window.clearTimeout(id));
      html.style.scrollBehavior = previous;
    };
  }, [pathname]);

  return null;
}
