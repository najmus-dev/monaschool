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
    if (window.location.hash) return;

    const html = document.documentElement;
    const previous = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";

    window.scrollTo(0, 0);
    // Next can restore scroll after the first paint; force again next frame.
    const raf = window.requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      html.style.scrollBehavior = previous;
    });

    return () => {
      window.cancelAnimationFrame(raf);
      html.style.scrollBehavior = previous;
    };
  }, [pathname]);

  return null;
}
