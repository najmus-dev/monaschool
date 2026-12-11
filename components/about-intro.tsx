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

export function AboutIntro() {
  const copy = site.about;
  const rootRef = useRef<HTMLElement>(null);
  useScrollReveal(rootRef, { stagger: 0.07 });

  return (
    <section ref={rootRef} className="bg-[#F8F5F0]">
      <div className="mx-auto grid w-full max-w-[90rem] grid-cols-1 items-start gap-10 px-4 py-16 sm:px-6 md:gap-14 md:py-20 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:gap-x-16 lg:px-8 lg:py-24 xl:gap-x-20">
        <div
          data-reveal
          className="relative order-2 aspect-[4/5] w-full max-h-[32rem] overflow-hidden rounded-[var(--radius-media)] sm:max-h-[36rem] lg:order-1 lg:sticky lg:top-28 lg:aspect-[3/4] lg:max-h-[min(36rem,70vh)]"
        >
          <Image
            src={copy.introImage}
            alt={copy.introImageAlt}
            fill
            sizes="(min-width: 1024px) 38vw, 90vw"
            className="object-cover object-[center_22%]"
          />
        </div>

        <div className="order-1 flex w-full min-w-0 max-w-[36rem] flex-col justify-center lg:order-2 lg:justify-self-end">
          <div data-reveal className="flex items-center gap-2.5">
            <SectionMark />
            <p className="text-[0.8rem] font-bold uppercase tracking-[0.12em] text-black">
              {copy.introLabel}
            </p>
          </div>

          <h2
            data-reveal
            className="mt-5 font-sans text-[2.2rem] font-bold leading-[1.08] tracking-[-0.02em] text-black sm:text-[2.7rem]"
          >
            {copy.introTitle}
          </h2>

          <div data-reveal className="mt-8 space-y-7">
            <div>
              <h3 className="font-sans text-[1.1rem] font-bold text-[#001830]">
                {copy.missionTitle}
              </h3>
              <p className="mt-2.5 text-[1.02rem] leading-[1.65] text-black/70 sm:text-[1.06rem] sm:leading-[1.7]">
                {copy.mission}
              </p>
            </div>
            <div>
              <h3 className="font-sans text-[1.1rem] font-bold text-[#001830]">
                {copy.visionTitle}
              </h3>
              <p className="mt-2.5 text-[1.02rem] leading-[1.65] text-black/70 sm:text-[1.06rem] sm:leading-[1.7]">
                {copy.vision}
              </p>
            </div>
          </div>

          <ul className="mt-10 grid grid-cols-1 gap-0 sm:grid-cols-2 sm:gap-x-8">
            {copy.highlights.map((item) => (
              <li
                key={item.label}
                data-reveal
                className="flex items-baseline gap-4 border-t border-black/10 py-5 first:border-t-0 first:pt-0 sm:[&:nth-child(-n+2)]:border-t-0 sm:[&:nth-child(-n+2)]:pt-0"
              >
                <span className="w-[4.25rem] shrink-0 font-sans text-[2rem] font-bold leading-none tracking-[-0.03em] text-black sm:text-[2.25rem]">
                  {item.value}
                </span>
                <span className="text-[0.95rem] leading-snug text-black/65 sm:text-[1rem]">
                  {item.label}
                </span>
              </li>
            ))}
          </ul>

          <div data-reveal className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/florida-real-estate"
              className="inline-flex h-11 items-center rounded-[var(--radius-control)] bg-[#002448] px-5 text-[0.88rem] font-bold text-white transition-colors hover:bg-black"
            >
              Explore Our Programs
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-11 items-center rounded-[var(--radius-control)] border border-[#001830]/20 bg-white px-5 text-[0.88rem] font-bold text-[#001830] transition-colors hover:border-[#001830] hover:bg-white"
            >
              Talk to Our Team
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
