import type { ReactNode } from "react";
import { Sidebar } from "./sidebar";

export function AdminFrame({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#f7f9fb] lg:flex">
      <Sidebar />
      <div className="min-w-0 flex-1">
        <div className="mx-auto w-full max-w-6xl px-4 py-7 sm:px-8 lg:py-9">{children}</div>
      </div>
    </div>
  );
}

export function AdminSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="mx-auto max-w-6xl animate-pulse space-y-4 px-4 py-9"
    >
      <div className="h-8 w-40 rounded-lg bg-mist" />
      <div className="h-24 rounded-xl bg-mist" />
      <div className="h-64 rounded-xl bg-mist" />
    </div>
  );
}
