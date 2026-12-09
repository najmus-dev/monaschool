import Link from "next/link";

export function OnDemandBanner({
  requestHref,
}: {
  requestHref: string;
}) {
  return (
    <section className="border-b border-[#d5dde6] bg-[#FBF8F3]">
      <div className="mx-auto flex w-full max-w-[90rem] flex-col gap-5 px-4 py-8 sm:px-6 sm:py-9 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-[0.72rem] font-bold uppercase tracking-[0.14em] text-[#C08430]">
            Available on demand
          </p>
          <p className="mt-2 text-[1.02rem] leading-7 text-[#445566]">
            Training is available on demand for individuals, teams and
            organizations. Contact us to discuss your goals, availability and
            customized learning options. There is no fixed tuition or immediate
            checkout on these pages.
          </p>
        </div>
        <Link
          href={requestHref}
          className="inline-flex h-11 shrink-0 items-center justify-center rounded-[var(--radius-control)] bg-[#002448] px-5 text-[0.9rem] font-bold text-white transition-colors hover:bg-black"
        >
          Request Information
        </Link>
      </div>
    </section>
  );
}
