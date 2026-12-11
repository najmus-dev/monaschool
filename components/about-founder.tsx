"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { site } from "@/content/site";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

function SectionMark() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
      <path d="M0 0H12L0 12V0Z" fill="#C08430" />
    </svg>
  );
}

export function AboutFounder() {
  const copy = site.about.founder;
  const rootRef = useRef<HTMLElement>(null);
  useScrollReveal(rootRef, { stagger: 0.08 });

  return (
    <section ref={rootRef} id="founder" className="scroll-mt-28 bg-white">
      <div className="mx-auto grid w-full max-w-[90rem] grid-cols-1 items-start gap-10 px-4 py-16 sm:px-6 md:gap-14 md:py-20 lg:grid-cols-[minmax(0,0.4fr)_minmax(0,0.6fr)] lg:gap-x-16 lg:px-8 lg:py-24">
        <div
          data-reveal
          className="relative aspect-[3/4] w-full max-h-[30rem] overflow-hidden rounded-[var(--radius-media)] sm:max-h-[34rem] lg:sticky lg:top-28 lg:max-h-[min(34rem,68vh)]"
        >
          <Image
            src={copy.image}
            alt={copy.imageAlt}
            fill
            sizes="(min-width: 1024px) 36vw, 90vw"
            className="object-cover object-[center_18%]"
          />
        </div>

        <div className="flex min-w-0 max-w-[40rem] flex-col justify-center">
          <div data-reveal className="flex items-center gap-2.5">
            <SectionMark />
            <p className="text-[0.8rem] font-bold uppercase tracking-[0.12em] text-black">
              {copy.label}
            </p>
          </div>

          <h2
            data-reveal
            className="mt-5 font-sans text-[2rem] font-bold leading-[1.1] tracking-[-0.02em] text-black sm:text-[2.45rem]"
          >
            {copy.title}
          </h2>

          <div data-reveal className="mt-5 space-y-1">
            <p className="font-sans text-[1.15rem] font-bold text-[#001830]">
              {copy.name}
            </p>
            <p className="text-[0.98rem] font-semibold text-[#C08430]">
              {copy.role}
            </p>
            <p className="text-[0.92rem] leading-6 text-[#5A6B7A]">
              {copy.credentials}
            </p>
          </div>

          {copy.book ? (
            <a
              data-reveal
              href={copy.book.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-7 flex gap-4 rounded-[1.1rem] bg-[#F8F5F0] p-3.5 transition-colors hover:bg-[#f0ebe2] sm:gap-5 sm:p-4"
            >
              <div className="relative h-[7.5rem] w-[5rem] shrink-0 overflow-hidden rounded-md shadow-[0_8px_20px_rgba(0,0,0,0.12)] sm:h-[9rem] sm:w-[6rem]">
                <Image
                  src={copy.book.image}
                  alt={copy.book.imageAlt}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col justify-center py-0.5">
                <p className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-[#C08430]">
                  {copy.book.label}
                </p>
                <p className="mt-1.5 font-sans text-[1.02rem] font-bold leading-snug text-[#001830] sm:text-[1.08rem]">
                  {copy.book.title}
                </p>
                <p className="mt-1 text-[0.88rem] leading-5 text-[#5A6B7A] sm:text-[0.92rem] sm:leading-6">
                  {copy.book.subtitle}
                </p>
                <span className="mt-3 inline-flex text-[0.88rem] font-bold text-[#002448] underline-offset-2 group-hover:underline">
                  {copy.book.ctaLabel} →
                </span>
              </div>
            </a>
          ) : null}

          <div className="mt-6 space-y-4">
            {copy.paragraphs.map((paragraph) => (
              <p
                key={paragraph.slice(0, 48)}
                data-reveal
                className="text-[1.02rem] leading-7 text-[#445566]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <p
            data-reveal
            className="mt-6 text-[1.05rem] font-medium leading-7 text-[#001830]"
          >
            {copy.closing}
          </p>

          <div data-reveal className="mt-8 flex flex-wrap gap-3">
            <Link
              href={copy.ctaHref}
              className="inline-flex h-11 items-center rounded-[var(--radius-control)] bg-[#002448] px-5 text-[0.88rem] font-bold text-white transition-colors hover:bg-black"
            >
              {copy.ctaLabel}
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-11 items-center rounded-[var(--radius-control)] border border-[#001830]/20 bg-white px-5 text-[0.88rem] font-bold text-[#001830] transition-colors hover:border-[#001830] hover:bg-[#F8F5F0]"
            >
              Talk to Our Team
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
