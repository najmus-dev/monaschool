"use client";

import { useGSAP } from "@gsap/react";
import {
  ArrowRightIcon,
  CaretRightIcon,
  EnvelopeSimpleIcon,
  StudentIcon,
} from "@phosphor-icons/react/ssr";
import gsap from "gsap";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { site } from "@/content/site";
import { OPEN_SITE_MENU_EVENT } from "@/lib/menu-events";
import { MobileNavPanel } from "./mobile-nav-panel";

gsap.registerPlugin(useGSAP);

type MenuKey =
  | "florida-real-estate"
  | "professional-development"
  | "international-business"
  | "about"
  | "student-resources"
  | "contact";

type MenuLink = {
  label: string;
  href: string;
  badge?: string;
};

function MenuBadge({ children }: { children: string }) {
  return (
    <span className="inline-flex shrink-0 items-center rounded-full border border-[#C08430]/40 px-2 py-0.5 text-[0.58rem] font-bold uppercase tracking-[0.1em] text-[#8A6A2F]">
      {children}
    </span>
  );
}

const menuSections: {
  key: MenuKey;
  label: string;
  href: string;
  lede: string;
  hasPanel: boolean;
  tone: string;
  badge?: string;
  columns: { heading: string; links: MenuLink[] }[];
  cta: { label: string; href: string; body: string };
}[] = [
  {
    key: "florida-real-estate",
    label: "Florida Real Estate Courses",
    href: "/florida-real-estate",
    lede: "Whether you're entering the real estate profession, renewing your license or ready to become a broker, we're here to support your success at every stage of your career.",
    hasPanel: true,
    tone: "#dce6ef",
    columns: [
      {
        heading: "Start & Advance your Career",
        links: [
          {
            label: "Get My Real Estate License",
            href: "/florida-real-estate#get-licensed",
          },
          {
            label: "Complete My First Renewal",
            href: "/florida-real-estate#first-renewal",
          },
          {
            label: "Renew My License (CE)",
            href: "/florida-real-estate#renew-ce",
          },
          {
            label: "Reactivate My License",
            href: "/florida-real-estate#reactivate",
          },
        ],
      },
      {
        heading: "Take The Next Step",
        links: [
          {
            label: "Become a Real Estate Broker",
            href: "/florida-real-estate#become-broker",
          },
          {
            label: "Complete My Broker First Renewal",
            href: "/florida-real-estate#broker-first-renewal",
          },
          {
            label: "Prepare for My Exam",
            href: "/florida-real-estate#exam-prep",
          },
          {
            label: "Mutual Recognition",
            href: "/florida-real-estate#mutual-recognition",
          },
          {
            label: "Bookstore",
            href: "/florida-real-estate#bookstore",
          },
        ],
      },
      {
        heading: "We're Here to Help",
        links: [
          {
            label: "Not Sure Which Course You Need? Talk to Us.",
            href: "/florida-real-estate#help",
          },
          { label: "Browse all Courses", href: "/florida-real-estate#courses" },
          { label: "Student Log in", href: site.ui.studentLoginHref },
        ],
      },
    ],
    cta: {
      label: "Browse Florida courses",
      href: "/florida-real-estate",
      body: "Your education is more than a requirement. It's an investment in your future.",
    },
  },
  {
    key: "professional-development",
    label: "Professional Development",
    href: "/professional-development",
    lede: "Strengthen your sales, negotiation, communication, leadership and business development skills with practical education designed for working professionals.",
    hasPanel: true,
    tone: "#ebe4d4",
    columns: [
      {
        heading: "Sales & Communication",
        links: [
          {
            label: "The Voice That Sells",
            href: "/courses/the-voice-that-sells",
          },
          {
            label: "The 5 W's of Selling",
            href: "/courses/the-5-ws-of-selling",
          },
        ],
      },
      {
        heading: "Commercial & Business Brokerage",
        links: [
          {
            label: "Introduction to Commercial Real Estate",
            href: "/courses/introduction-to-commercial-real-estate",
          },
          {
            label: "Introduction to Business Brokerage",
            href: "/courses/introduction-to-business-brokerage",
          },
        ],
      },
      {
        heading: "Short Sales, REO & Default",
        links: [
          {
            label: "Short Sales & Distressed Properties",
            href: "/courses/short-sales-distressed-properties",
          },
          {
            label: "REO & Default Real Estate",
            href: "/courses/reo-default-real-estate",
          },
          {
            label: "Browse Professional Development",
            href: "/professional-development#courses",
          },
          {
            label: "Request Information",
            href: "/contact?interest=registration&path=professional-development",
          },
        ],
      },
    ],
    cta: {
      label: "Explore Professional Development",
      href: "/professional-development",
      body: "Training is available on demand for individuals, teams and organizations. Contact us to discuss your goals.",
    },
  },
  {
    key: "international-business",
    label: "International Business",
    href: "/international-business",
    lede: "Expand your business beyond borders. Develop the cultural intelligence, market knowledge and negotiation skills to build relationships in unfamiliar markets.",
    hasPanel: true,
    tone: "#d4e3ee",
    columns: [
      {
        heading: "Focus areas",
        links: [
          {
            label: "Cross-Cultural Communication",
            href: "/international-business#cross-cultural-communication",
          },
          {
            label: "International Selling & Negotiation",
            href: "/international-business#intl-selling-negotiation",
          },
          {
            label: "Cross-Cultural Leadership",
            href: "/international-business#cross-cultural-leadership",
          },
          {
            label: "Global Real Estate",
            href: "/international-business#global-real-estate",
          },
          {
            label: "Market Entry",
            href: "/international-business#market-entry",
          },
          {
            label: "Working With International Clients",
            href: "/international-business#intl-clients",
          },
        ],
      },
      {
        heading: "Featured courses",
        links: [
          {
            label: "Presenting Across Cultures",
            href: "/courses/presenting-across-cultures",
          },
          {
            label: "Negotiating Across Cultures",
            href: "/courses/negotiating-across-cultures",
          },
          {
            label: "Global Clients, Local Business",
            href: "/courses/global-clients-local-business",
          },
          {
            label: "When Businesses Cross Borders",
            href: "/courses/when-businesses-cross-borders",
          },
        ],
      },
      {
        heading: "Helpful links",
        links: [
          {
            label: "Browse all IB courses",
            href: "/international-business#courses",
          },
          {
            label: "Request group training",
            href: "/contact?interest=group-lectures&path=international-business",
          },
          { label: "Ask a question", href: "/contact" },
        ],
      },
    ],
    cta: {
      label: "Explore International Business",
      href: "/international-business",
      body: "Training is available on demand. Contact us to discuss goals, availability and customized options.",
    },
  },
  {
    key: "about",
    label: "About",
    href: "/about",
    lede: "Where education opens markets.",
    hasPanel: true,
    tone: "#f0e4c8",
    columns: [
      {
        heading: "The institute",
        links: [
          { label: "About REIB", href: "/about" },
          { label: "Join Our Faculty", href: "/instructors/apply" },
          { label: "Partner With Us", href: "/contact?interest=partnerships" },
        ],
      },
      {
        heading: "Ways to learn",
        links: [
          { label: "Real Estate Courses", href: "/florida-real-estate" },
          {
            label: "Professional Development",
            href: "/professional-development",
          },
          { label: "International Business", href: "/international-business" },
        ],
      },
      {
        heading: "Connect",
        links: [
          { label: "Contact Us", href: "/contact" },
          { label: "Student Login", href: site.ui.studentLoginHref },
        ],
      },
    ],
    cta: {
      label: "About REIB",
      href: "/about",
      body: "Learn how REIB Institute supports licensing, advancement, and specialty business education.",
    },
  },
  {
    key: "student-resources",
    label: "Student Resources",
    href: "/faq",
    lede: "Licensing guidance, policies, FAQs and student support.",
    hasPanel: true,
    tone: "#e8efe6",
    columns: [
      {
        heading: "Guides & help",
        links: [
          { label: "Licensing Guide", href: "/license" },
          { label: "Frequently Asked Questions", href: "/faq" },
          { label: "Student Support", href: "/contact?interest=technical" },
        ],
      },
      {
        heading: "Policies",
        links: [
          { label: "Student Policies", href: "/student-policies" },
          { label: "Student Enrollment Agreement", href: "/enrollment-agreement" },
          { label: "Refund & Cancellation", href: "/refund" },
          { label: "Terms & Conditions", href: "/terms" },
          { label: "Privacy Policy", href: "/privacy" },
          { label: "Cookie Policy", href: "/cookies" },
        ],
      },
      {
        heading: "Access",
        links: [
          { label: "Student Login", href: site.ui.studentLoginHref },
          { label: "Contact Us", href: "/contact" },
        ],
      },
    ],
    cta: {
      label: "Student Login",
      href: site.ui.studentLoginHref,
      body: "Access your course materials on the student portal.",
    },
  },
  {
    key: "contact",
    label: "Contact Us",
    href: "/contact",
    lede: "Ask about registration, schedules, group lectures, or partnerships.",
    hasPanel: false,
    tone: "#e2eaf1",
    columns: [],
    cta: {
      label: "Send a message",
      href: "/contact",
      body: "",
    },
  },
];

function menuKeyFromPath(pathname: string): MenuKey {
  if (pathname.startsWith("/florida-real-estate")) return "florida-real-estate";
  if (pathname.startsWith("/professional-development")) {
    return "professional-development";
  }
  if (pathname.startsWith("/international-business")) {
    return "international-business";
  }
  if (
    pathname.startsWith("/faq") ||
    pathname.startsWith("/license") ||
    pathname.startsWith("/student-policies") ||
    pathname.startsWith("/enrollment-agreement") ||
    pathname.startsWith("/refund") ||
    pathname.startsWith("/cookies")
  ) {
    return "student-resources";
  }
  if (
    pathname.startsWith("/about") ||
    pathname.startsWith("/instructors") ||
    pathname.startsWith("/privacy") ||
    pathname.startsWith("/terms")
  ) {
    return "about";
  }
  if (pathname.startsWith("/contact")) return "contact";
  return "florida-real-estate";
}

export function SiteHeader() {
  const pathname = usePathname();
  const panelId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const menuScrollRef = useRef<HTMLDivElement>(null);
  const menuWasOpenRef = useRef(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MenuKey>(() =>
    menuKeyFromPath(pathname),
  );

  const activeSection = useMemo(
    () => menuSections.find((item) => item.key === activeMenu) ?? menuSections[0],
    [activeMenu],
  );

  useEffect(() => {
    setMenuOpen(false);
    setActiveMenu(menuKeyFromPath(pathname));
  }, [pathname]);

  useEffect(() => {
    const onOpenMenu = (event: Event) => {
      const detail = (event as CustomEvent<{ key?: MenuKey }>).detail;
      const nextKey = detail?.key;
      if (
        nextKey &&
        menuSections.some((section) => section.key === nextKey && section.hasPanel)
      ) {
        setActiveMenu(nextKey);
      }
      setMenuOpen(true);
    };

    window.addEventListener(OPEN_SITE_MENU_EVENT, onOpenMenu);
    return () => window.removeEventListener(OPEN_SITE_MENU_EVENT, onOpenMenu);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);

    const fitMenuScroll = () => {
      const el = menuScrollRef.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top;
      const available = Math.floor(window.innerHeight - top - 16);
      el.style.maxHeight = `${Math.max(240, available)}px`;
    };

    // After paint + GSAP intro so top offset is correct.
    const raf = window.requestAnimationFrame(fitMenuScroll);
    const t = window.setTimeout(fitMenuScroll, 50);
    window.addEventListener("resize", fitMenuScroll);

    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", fitMenuScroll);
      window.cancelAnimationFrame(raf);
      window.clearTimeout(t);
    };
  }, [menuOpen]);

  useGSAP(
    () => {
      if (!menuOpen || !panelRef.current) return;
      // Desktop megamenu only: smaller breakpoints use MobileNavPanel.
      if (!window.matchMedia("(min-width: 1280px)").matches) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      const asideItems = gsap.utils.toArray<HTMLElement>(
        "[data-menu-aside] li",
        panelRef.current,
      );
      const content = panelRef.current.querySelector("[data-menu-content]");

      gsap.fromTo(
        panelRef.current,
        { autoAlpha: 0, y: -18 },
        { autoAlpha: 1, y: 0, duration: 0.4, ease: "power2.out" },
      );
      gsap.fromTo(
        asideItems,
        { autoAlpha: 0, x: -14 },
        {
          autoAlpha: 1,
          x: 0,
          duration: 0.35,
          stagger: 0.045,
          ease: "power2.out",
          delay: 0.08,
        },
      );
      if (content) {
        gsap.fromTo(
          content,
          { autoAlpha: 0, y: 16 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.4,
            ease: "power2.out",
            delay: 0.12,
          },
        );
      }
    },
    { dependencies: [menuOpen] },
  );

  useGSAP(
    () => {
      if (!menuOpen || !panelRef.current) {
        menuWasOpenRef.current = false;
        return;
      }
      if (!window.matchMedia("(min-width: 1280px)").matches) return;
      // Skip content crossfade on the same open that runs the panel intro.
      if (!menuWasOpenRef.current) {
        menuWasOpenRef.current = true;
        return;
      }
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      const content = panelRef.current.querySelector("[data-menu-content]");
      if (!content) return;

      gsap.fromTo(
        content,
        { autoAlpha: 0.35, y: 10 },
        { autoAlpha: 1, y: 0, duration: 0.32, ease: "power2.out" },
      );
    },
    { dependencies: [activeMenu, menuOpen] },
  );

  const desktopNav = site.nav.filter((item) => item.href !== "/contact");

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="pointer-events-auto mx-auto w-full max-w-[92rem] px-3 pt-2.5 sm:px-4 sm:pt-3 lg:px-5">
        <div
          className={`relative flex h-[5.5rem] items-center justify-between gap-3 rounded-[1.1rem] px-3 shadow-[0_10px_30px_rgba(0,0,0,0.14)] backdrop-blur-2xl sm:h-[6rem] sm:px-5 lg:h-[6.5rem] lg:rounded-[1.25rem] lg:px-5 xl:px-6 ${
            menuOpen ? "bg-white" : "bg-white lg:bg-white/90"
          }`}
        >
        <Link
          href="/"
            className="relative z-10 shrink-0"
          aria-label={`${site.school.name}, home`}
        >
            <Image
              src={site.school.logoSrc}
              alt={site.school.logoAlt}
              width={400}
              height={244}
              priority
              unoptimized
              className="h-[4.25rem] w-auto max-w-[16rem] object-contain object-left sm:h-[4.75rem] sm:max-w-[18.5rem] lg:h-[5.35rem] lg:max-w-[22rem] xl:h-[5.5rem] xl:max-w-[23rem] 2xl:h-[5.6rem] 2xl:max-w-[24rem]"
            />
        </Link>

        <nav
          aria-label="Primary"
            className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 xl:flex 2xl:gap-1.5"
          >
            {desktopNav.map((item) => {
              const section = menuSections.find(
                (entry) =>
                  entry.href === item.href ||
                  (item.href === "/faq" && entry.key === "student-resources"),
              );
              const opensPanel = Boolean(section?.hasPanel);
              const navItemClass =
                "shrink-0 whitespace-nowrap rounded-full px-2.5 py-2.5 text-[1rem] font-semibold leading-none tracking-[-0.02em] transition-colors hover:bg-[#002448]/8 hover:text-[#002448] 2xl:px-3.5 2xl:text-[1.0625rem]";
              if (opensPanel && section) {
                return (
                  <button
                    key={item.href}
                    type="button"
                    className={`${navItemClass} ${
                      menuOpen && activeMenu === section.key
                        ? "bg-[#002448]/10 text-[#002448]"
                        : "text-[#111111]"
                    }`}
                    aria-expanded={menuOpen && activeMenu === section.key}
                    aria-controls={`${panelId}-desktop`}
                    onClick={() => {
                      if (menuOpen && activeMenu === section.key) {
                        setMenuOpen(false);
                        return;
                      }
                      setActiveMenu(section.key);
                      setMenuOpen(true);
                    }}
                  >
                    {item.label}
                  </button>
                );
              }
            return (
              <Link
                key={item.href}
                href={item.href}
                  className={`${navItemClass} text-[#111111]`}
                  onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <a
              href={site.ui.studentLoginHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex size-10 items-center justify-center rounded-full text-[#111111] transition-colors hover:bg-[#002448]/10 hover:text-[#002448] lg:hidden"
              aria-label={site.ui.studentLogin}
            >
              <StudentIcon size={22} weight="regular" aria-hidden />
            </a>
            <a
              href={site.ui.studentLoginHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-10 items-center gap-1.5 rounded-full px-3 text-[1rem] font-semibold whitespace-nowrap text-[#C08430] transition-colors hover:bg-[#C08430]/12 hover:text-[#9a6a20] lg:inline-flex 2xl:h-11 2xl:gap-2 2xl:px-3.5 2xl:text-[1.0625rem]"
            >
              <StudentIcon size={18} weight="bold" aria-hidden />
              <span>Student Login</span>
            </a>
            <Link
              href="/contact"
              aria-label="Contact Us"
              className="hidden h-10 items-center gap-1.5 rounded-full bg-[#002448] px-3.5 text-[1rem] font-semibold whitespace-nowrap text-white transition-colors hover:bg-black lg:inline-flex 2xl:h-11 2xl:gap-2 2xl:px-4 2xl:text-[1.0625rem]"
            >
              <EnvelopeSimpleIcon size={17} weight="bold" aria-hidden />
              <span>Contact</span>
            </Link>
          <button
            type="button"
              className="inline-flex size-10 items-center justify-center rounded-full text-black xl:hidden"
              aria-expanded={menuOpen}
            aria-controls={panelId}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((value) => !value)}
            >
              <span className="relative block h-3.5 w-5" aria-hidden>
                <span
                  className={`absolute left-0 top-0 block h-[2px] w-5 origin-center bg-black transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    menuOpen ? "translate-y-[6px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute left-0 top-[6px] block h-[2px] w-3.5 origin-center bg-black transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    menuOpen ? "w-5 -translate-y-[6px] -rotate-45" : ""
                  }`}
                />
            </span>
          </button>
        </div>
      </div>

        <MobileNavPanel
          open={menuOpen}
          panelId={panelId}
          sections={menuSections}
          onClose={() => setMenuOpen(false)}
        />

        {menuOpen ? (
          <div
            ref={panelRef}
            id={`${panelId}-desktop`}
            className="mt-3 hidden xl:block"
          >
            {/* Scroll lives here: not on the GSAP-animated node (transforms break overflow). */}
            <div
              ref={menuScrollRef}
              data-menu-scroll
              className="scrollbar-none overflow-y-auto overscroll-contain rounded-[1.75rem] bg-[#f3efe6] shadow-[0_28px_60px_rgba(0,0,0,0.18)]"
            >
            <div className="grid grid-cols-1 lg:grid-cols-[17.5rem_minmax(0,1fr)] lg:items-start">
              <aside
                data-menu-aside
                className="border-b border-black/8 p-3 sm:p-4 lg:sticky lg:top-0 lg:border-b-0 lg:py-5 lg:pl-5 lg:pr-2"
              >
                <ul className="grid gap-1 sm:gap-1.5">
                  {menuSections.map((section) => {
                    const active =
                      section.hasPanel && section.key === activeMenu;
                    if (!section.hasPanel) {
              return (
                        <li key={section.key}>
                  <Link
                            href={section.href}
                            className="flex w-full items-center rounded-xl px-3 py-2.5 text-left text-[0.95rem] font-medium text-black/55 transition-colors hover:text-black sm:px-3.5 sm:py-3 sm:text-[1rem]"
                            style={{ backgroundColor: "transparent" }}
                            onMouseEnter={(event) => {
                              event.currentTarget.style.backgroundColor =
                                section.tone;
                            }}
                            onMouseLeave={(event) => {
                              event.currentTarget.style.backgroundColor =
                                "transparent";
                            }}
                            onClick={() => setMenuOpen(false)}
                          >
                            {section.label}
                  </Link>
                        </li>
                      );
                    }
                    return (
                      <li key={section.key}>
                        <button
                          type="button"
                          onClick={() => setActiveMenu(section.key)}
                          className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-[0.95rem] font-medium text-black transition-colors sm:px-3.5 sm:py-3 sm:text-[1rem]"
                          style={{
                            backgroundColor: active ? section.tone : "transparent",
                          }}
                          onMouseEnter={(event) => {
                            if (!active) {
                              event.currentTarget.style.backgroundColor =
                                section.tone;
                            }
                          }}
                          onMouseLeave={(event) => {
                            event.currentTarget.style.backgroundColor = active
                              ? section.tone
                              : "transparent";
                          }}
                        >
                          <span className="flex min-w-0 items-center">
                            <span className="truncate">{section.label}</span>
                            {section.badge ? (
                              <MenuBadge>{section.badge}</MenuBadge>
                            ) : null}
                          </span>
                          <CaretRightIcon
                            size={16}
                            weight="bold"
                            className="shrink-0 text-black/50"
                            aria-hidden
                          />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </aside>

              <div className="min-w-0 p-2 sm:p-3 lg:pl-2">
                <div
                  data-menu-content
                  className="flex flex-col rounded-[1.25rem] bg-white shadow-[0_1px_0_rgba(0,0,0,0.04)] sm:rounded-[1.35rem]"
                >
                  <div className="p-4 sm:p-6 md:p-8">
                    <h2 className="flex flex-wrap items-center gap-y-1 font-sans text-[1.45rem] font-bold tracking-tight text-black sm:text-[1.85rem] md:text-[2.15rem]">
                      <span>{activeSection.label}</span>
                      {activeSection.badge ? (
                        <MenuBadge>{activeSection.badge}</MenuBadge>
                      ) : null}
                    </h2>
                    <p className="mt-2 max-w-xl text-[0.95rem] leading-6 text-black/70 sm:text-[1rem] sm:leading-7">
                      {activeSection.lede}
                    </p>
                    <div
                      className="mt-5 border-t border-black/10 sm:mt-6"
                      aria-hidden
                    />

                    <div className="mt-5 grid grid-cols-1 gap-6 sm:mt-7 sm:grid-cols-2 sm:gap-8 xl:grid-cols-3 xl:gap-10">
                      {activeSection.columns.map((column) => (
                        <div key={column.heading} className="min-w-0">
                          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-black/40">
                            {column.heading}
                          </p>
                          <ul className="mt-3 grid gap-2.5 sm:mt-4 sm:gap-3">
                            {column.links.map((link) => {
                              const external =
                                link.href.startsWith("http") ||
                                link.href.startsWith("tel:") ||
                                link.href.startsWith("mailto:");
                              const className =
                                "break-words text-[0.95rem] font-medium text-black transition-colors hover:text-black/55 hover:underline hover:underline-offset-4 sm:text-[1rem]";
                              const label = link.badge ? (
                                <span className="flex items-start justify-between gap-2">
                                  <span className="min-w-0">{link.label}</span>
                                  <MenuBadge>{link.badge}</MenuBadge>
                                </span>
                              ) : (
                                link.label
                              );
                              return (
                                <li key={`${column.heading}-${link.label}`}>
                                  {external ? (
                                    <a
                                      href={link.href}
                                      className={className}
                                      target={
                                        link.href.startsWith("http")
                                          ? "_blank"
                                          : undefined
                                      }
                                      rel={
                                        link.href.startsWith("http")
                                          ? "noopener noreferrer"
                                          : undefined
                                      }
                                      onClick={() => setMenuOpen(false)}
                                    >
                                      {label}
                                    </a>
                                  ) : (
                                    <Link
                                      href={link.href}
                                      className={className}
                                      onClick={() => setMenuOpen(false)}
                                    >
                                      {label}
                                    </Link>
                                  )}
                </li>
              );
            })}
          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div
                    className="flex shrink-0 flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6 sm:py-5 md:px-8"
                    style={{ backgroundColor: activeSection.tone }}
                  >
                    <p className="max-w-xl text-[0.92rem] leading-6 text-black sm:text-[1rem]">
                      {activeSection.cta.body}
                    </p>
                    <Link
                      href={activeSection.cta.href}
                      className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-md border border-black bg-transparent px-4 text-[0.9rem] font-semibold text-black transition-colors hover:bg-black hover:text-white sm:h-11 sm:text-[0.95rem]"
                      onClick={() => setMenuOpen(false)}
                    >
                      {activeSection.cta.label}
                      <ArrowRightIcon size={16} weight="bold" aria-hidden />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            </div>
          </div>
      ) : null}
      </div>
    </header>
  );
}
