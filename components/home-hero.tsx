"use client";

import { useGSAP } from "@gsap/react";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import gsap from "gsap";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { openSiteMenu } from "@/lib/menu-events";

gsap.registerPlugin(useGSAP);

const SLIDE_MS = 7000;

const pathCards = [
  {
    index: "01",
    title: "Florida Real Estate Education",
    href: "/florida-real-estate",
    video: "/videos/5529096-hd_1920_1080_30fps.mp4",
    line: "#C08430",
    lineTrack: "rgba(192, 132, 48, 0.4)",
  },
  {
    index: "02",
    title: "Professional Development",
    href: "/professional-development",
    video: "/videos/4428751-uhd_3840_2160_25fps.mp4",
    line: "#002448",
    lineTrack: "rgba(0, 36, 72, 0.35)",
  },
  {
    index: "03",
    title: "International Business",
    href: "/international-business",
    video: "/videos/5252440-uhd_3840_2160_30fps.mp4",
    line: "#B47824",
    lineTrack: "rgba(180, 120, 36, 0.38)",
  },
] as const;

export function HomeHero() {
  const rootRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [activeCard, setActiveCard] = useState(0);
  const [displayedCard, setDisplayedCard] = useState(0);
  const [introDone, setIntroDone] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const next = videoRefs.current[activeCard];
    if (!next) return;

    let cancelled = false;

    videoRefs.current.forEach((video, index) => {
      if (!video || index === activeCard) return;
      video.pause();
    });

    const reveal = () => {
      if (!cancelled) setDisplayedCard(activeCard);
    };

    const tryPlay = () => {
      void next.play().then(reveal).catch(reveal);
    };

    const onReady = () => {
      next.removeEventListener("loadeddata", onReady);
      next.removeEventListener("playing", onReady);
      tryPlay();
    };

    const neighbor = videoRefs.current[(activeCard + 1) % pathCards.length];
    if (neighbor && neighbor.preload !== "auto") {
      neighbor.preload = "auto";
    }

    if (next.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
      tryPlay();
    } else {
      next.addEventListener("loadeddata", onReady);
      next.addEventListener("playing", onReady);
      next.preload = "auto";
      void next.play().catch(() => undefined);
    }

    return () => {
      cancelled = true;
      next.removeEventListener("loadeddata", onReady);
      next.removeEventListener("playing", onReady);
    };
  }, [activeCard]);

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const content = gsap.utils.toArray<Element>(
        rootRef.current?.querySelectorAll("[data-hero-copy]") ?? [],
      );
      const cards = gsap.utils.toArray<Element>(
        rootRef.current?.querySelectorAll("[data-hero-card]") ?? [],
      );

      if (reduced) {
        gsap.set([...content, ...cards], { clearProps: "all" });
        setIntroDone(true);
        return;
      }

      gsap.set(content, { autoAlpha: 0, y: 28 });
      gsap.set(cards, { autoAlpha: 0, y: 40 });

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: () => setIntroDone(true),
      });
      tl.to(content, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.1 }).to(
        cards,
        { autoAlpha: 1, y: 0, duration: 0.55, stagger: 0.08 },
        "-=0.2",
      );
    },
    { scope: rootRef },
  );

  useGSAP(
    () => {
      const line = progressRef.current;
      if (!line || !introDone) return;

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      gsap.killTweensOf(line);

      if (reduced) {
        gsap.set(line, { scaleX: 1 });
        return;
      }

      const tween = gsap.fromTo(
        line,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: SLIDE_MS / 1000,
          ease: "none",
          onComplete: () => {
            setActiveCard((current) => (current + 1) % pathCards.length);
          },
        },
      );

      if (paused) tween.pause();

      return () => {
        tween.kill();
      };
    },
    {
      dependencies: [activeCard, introDone],
      scope: rootRef,
      revertOnUpdate: true,
    },
  );

  useEffect(() => {
    const line = progressRef.current;
    if (!line) return;
    gsap.getTweensOf(line).forEach((tween) => {
      if (paused) tween.pause();
      else tween.resume();
    });
  }, [paused]);

  return (
    <section
      ref={rootRef}
      className="relative isolate min-h-[108svh] overflow-hidden bg-[#111111]"
    >
      <div className="absolute inset-0 bg-[#111111]">
        {pathCards.map((slide, index) => (
          <video
            key={slide.video + slide.index}
            ref={(node) => {
              videoRefs.current[index] = node;
            }}
            className={`absolute inset-0 h-full w-full object-cover brightness-[0.72] contrast-[1.12] saturate-[1.08] transition-opacity duration-700 ${
              index === displayedCard ? "opacity-100" : "opacity-0"
            }`}
            muted
            loop
            playsInline
            preload={index === 0 || index === 1 ? "auto" : "metadata"}
            aria-hidden
          >
            <source src={slide.video} type="video/mp4" />
          </video>
        ))}
        <div
          className="absolute inset-0 bg-[linear-gradient(105deg,rgba(0,24,48,0.97)_0%,rgba(0,36,72,0.88)_26%,rgba(0,36,72,0.62)_48%,rgba(0,36,72,0.28)_68%,rgba(0,24,48,0.18)_100%)]"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.4)_0%,transparent_28%,rgba(0,0,0,0.55)_100%)]"
          aria-hidden
        />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[108svh] w-full max-w-[92rem] flex-col justify-between px-4 pb-5 pt-[8.5rem] sm:px-6 sm:pb-7 sm:pt-[9.5rem] lg:px-8 lg:pt-[10.25rem]">
        <div className="max-w-[52rem] sm:pt-6 lg:pt-8" data-hero-copy>
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#C08430] sm:text-[0.75rem]">
            {site.home.heroEyebrow}
          </p>
          <h1 className="mt-3.5 font-sans font-bold uppercase leading-[1.05] tracking-[-0.035em] text-[#F4F0E8] sm:mt-4">
            <span className="block whitespace-nowrap text-[clamp(1.05rem,3.6vw,3.15rem)]">
              Florida Real Estate Education{" "}
              <span className="text-[#C08430]">&amp;</span>
            </span>
            <span className="block whitespace-nowrap text-[clamp(1.05rem,3.6vw,3.15rem)]">
              International Business Readiness.
            </span>
          </h1>
          <p className="mt-5 max-w-[38rem] font-sans text-[1.08rem] font-normal leading-[1.65] text-white/90 sm:mt-6 sm:text-[1.15rem] sm:leading-[1.7] lg:text-[1.2rem]">
            {site.home.heroBody}
          </p>
          <div className="mt-6 flex flex-wrap gap-3 sm:mt-7">
            <Link
              href={site.home.heroPrimaryHref}
              className="inline-flex h-11 items-center justify-center rounded-[var(--radius-control)] bg-white px-5 text-[0.9rem] font-bold text-[#002448] transition-colors hover:bg-[#C08430] hover:text-[#001830]"
            >
              {site.home.heroPrimary}
            </Link>
            <Link
              href={site.home.heroSecondaryHref}
              className="inline-flex h-11 items-center justify-center rounded-[var(--radius-control)] border border-white/55 bg-white/10 px-5 text-[0.9rem] font-bold text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white/20"
            >
              {site.home.heroSecondary}
            </Link>
            <button
              type="button"
              onClick={() => openSiteMenu("florida-real-estate")}
              className="inline-flex h-11 items-center justify-center rounded-[var(--radius-control)] border border-white/55 bg-white/10 px-5 text-[0.9rem] font-bold text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white/20"
            >
              {site.home.heroTertiary}
            </button>
          </div>
        </div>

        <div
          className="mt-14 sm:mt-16 lg:mt-[4.5rem]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
        >
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-3">
            {pathCards.map((card, index) => {
              const active = activeCard === index;
              return (
                <li key={card.index} data-hero-card className="min-w-0">
                  <Link
                    href={card.href}
                    onMouseEnter={() => setActiveCard(index)}
                    onFocus={() => setActiveCard(index)}
                    aria-current={active ? "page" : undefined}
                    className={`group relative flex min-h-[7.5rem] flex-col overflow-hidden rounded-2xl px-5 py-4 transition-[background-color,box-shadow] duration-300 sm:min-h-[8rem] sm:px-5 sm:py-[1.15rem] lg:min-h-[8.5rem] lg:px-6 lg:py-5 ${
                      active
                        ? "bg-[#f7f7f7] shadow-[0_12px_28px_rgba(0,0,0,0.12)]"
                        : "bg-white/55 backdrop-blur-md hover:bg-white"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <span
                        className={`font-sans text-[1.15rem] font-bold leading-none tracking-[0.04em] sm:text-[1.25rem] ${
                          active ? "text-[#001830]" : "text-black/70"
                        }`}
                      >
                        {card.index}
                      </span>
                      <ArrowUpRightIcon
                        size={22}
                        weight="bold"
                        className={`shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                          active ? "text-[#001830]" : "text-black/70"
                        }`}
                        aria-hidden
                      />
                    </div>

                    <p className="mt-auto pt-7 text-left font-sans text-[1.2rem] font-semibold leading-[1.2] tracking-[-0.02em] text-black sm:pt-8 sm:text-[1.28rem] lg:text-[1.35rem]">
                      {card.title}
                    </p>

                    <span
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-1.5"
                      style={{
                        backgroundColor: active ? card.lineTrack : "transparent",
                      }}
                      aria-hidden
                    >
                      {active ? (
                        <span
                          ref={progressRef}
                          className="block h-full w-full origin-left"
                          style={{
                            backgroundColor: card.line,
                            transform: "scaleX(0)",
                          }}
                        />
                      ) : null}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
