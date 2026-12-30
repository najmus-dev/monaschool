"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Keeps the public header and footer off the admin screens. */
export function HideOnAdmin({ children }: { children: ReactNode }) {
  return usePathname().startsWith("/admin") ? null : children;
}
