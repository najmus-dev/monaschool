const ring =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export const adminField =
  "mt-1.5 h-11 w-full rounded-lg border border-[#d3dbe4] bg-white px-3 text-[0.95rem] font-normal text-ink shadow-[0_1px_2px_rgba(0,24,48,0.04)] transition placeholder:text-[#93a1af] focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10";
export const adminLabel = "block text-sm font-semibold text-ink";
export const adminCard =
  "rounded-xl border border-[#e3e8ee] bg-white shadow-[0_1px_3px_rgba(0,24,48,0.06)]";

export const adminButton = {
  primary: `inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-brand px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-soft disabled:cursor-not-allowed disabled:opacity-60 ${ring}`,
  secondary: `inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[#d3dbe4] bg-white px-4 text-sm font-semibold text-ink transition hover:bg-band disabled:opacity-60 ${ring}`,
  danger: `inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-danger px-4 text-sm font-semibold text-white transition hover:brightness-110 ${ring}`,
  icon: `inline-flex size-9 items-center justify-center rounded-lg text-muted transition hover:bg-band hover:text-ink ${ring}`,
};
