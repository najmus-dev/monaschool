"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useRef, useState, type FormEvent } from "react";
import { site } from "@/content/site";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const signupOptions = [
  { value: "all", label: "All updates" },
  { value: "courses", label: "Course announcements" },
  { value: "florida", label: "Florida Real Estate" },
  { value: "pd", label: "Professional Development" },
  { value: "ib", label: "International Business" },
  { value: "events", label: "Events & school news" },
] as const;

const fieldClass =
  "box-border h-11 w-full rounded-[var(--radius-control)] border border-[#d8d2c8] bg-white px-3 text-[0.95rem] leading-none text-black outline-none transition-[border-color,box-shadow] placeholder:text-black/35 focus:border-black focus:shadow-[0_0_0_1px_#000]";

const selectClass =
  "box-border h-11 w-full appearance-none rounded-[var(--radius-control)] border border-[#d8d2c8] bg-white py-0 pl-3 pr-10 text-[0.95rem] leading-[2.75rem] text-black outline-none transition-[border-color,box-shadow] focus:border-black focus:shadow-[0_0_0_1px_#000]";

const labelClass =
  "mb-1.5 block text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-[#6b6358]";

export function HomeConnect() {
  const rootRef = useRef<HTMLElement>(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  useGSAP(
    () => {
      const media = rootRef.current?.querySelector<HTMLElement>(
        "[data-connect-media]",
      );
      const copy = gsap.utils.toArray<HTMLElement>(
        "[data-connect-copy]",
        rootRef.current,
      );

      const show = () => {
        if (media) gsap.set(media, { autoAlpha: 1, x: 0, clearProps: "transform" });
        gsap.set(copy, { autoAlpha: 1, y: 0, clearProps: "transform" });
      };

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        show();
        return;
      }

      if (media) gsap.set(media, { autoAlpha: 0, x: -36 });
      gsap.set(copy, { autoAlpha: 0, y: 28 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 78%",
          once: true,
        },
      });

      if (media) {
        tl.to(media, {
          autoAlpha: 1,
          x: 0,
          duration: 0.7,
          ease: "power2.out",
        });
      }

      tl.to(
        copy,
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: "power2.out",
        },
        media ? "-=0.35" : 0,
      );

      const st = tl.scrollTrigger;
      if (st && st.progress > 0) {
        show();
        tl.progress(1);
      }

      return () => show();
    },
    { scope: rootRef },
  );

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!firstName.trim() || !lastName.trim() || !email.trim() || !interest) {
      setError("Please complete all required fields.");
      return;
    }

    if (!consent) {
      setError("Please confirm consent to be contacted.");
      return;
    }

    const interestLabel =
      signupOptions.find((option) => option.value === interest)?.label ??
      interest;

    setSending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "newsletter",
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          email: email.trim(),
          interest: interestLabel,
          consent: true,
          companyWebsite: honeypot,
        }),
      });

      const result = (await response.json().catch(() => ({}))) as {
        error?: string;
      };

      if (!response.ok) {
        setError(result.error || site.ui.form.readyError);
        return;
      }

      setSent(true);
    } catch {
      setError(site.ui.form.readyError);
    } finally {
      setSending(false);
    }
  }

  return (
    <section ref={rootRef} className="bg-[#F8F5F0]">
      <div className="mx-auto grid w-full max-w-[90rem] grid-cols-1 items-start gap-10 px-4 py-16 sm:px-6 md:gap-12 md:py-20 lg:grid-cols-[minmax(0,0.48fr)_minmax(0,0.52fr)] lg:items-stretch lg:gap-x-20 lg:px-8 lg:py-24 xl:gap-x-24">
        {/* Photo is desktop-only: on mobile it crowds the form and isn’t needed. */}
        <div
          data-connect-media
          className="relative hidden aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-media)] lg:block lg:aspect-auto lg:h-full lg:min-h-0"
        >
          <Image
            src="/images/bright-office.jpg"
            alt="Professionals collaborating in a bright office"
            fill
            sizes="(min-width: 1024px) 40vw, 90vw"
            className="object-cover object-[center_28%]"
          />
        </div>

        <div className="w-full min-w-0 max-w-[36rem] lg:max-w-none">
          <div data-connect-copy className="flex items-center gap-2.5">
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              aria-hidden
            >
              <path d="M0 0H12L0 12V0Z" fill="#C08430" />
            </svg>
            <p className="text-[0.8rem] font-bold uppercase tracking-[0.12em] text-black">
              Newsletter
            </p>
          </div>

          <h2
            data-connect-copy
            className="mt-5 font-sans text-[2.35rem] font-bold leading-[1.08] tracking-[-0.02em] text-black sm:text-[2.75rem] md:text-[3rem]"
          >
            Keep Growing With Us
          </h2>

          <p
            data-connect-copy
            className="mt-5 text-[1.05rem] leading-[1.65] text-black/75 sm:text-[1.125rem] sm:leading-[1.7]"
          >
            Get practical industry insights, upcoming course dates and
            educational opportunities to help you take your next professional
            step.
          </p>

          <div className="mt-8 border-t border-black/10" aria-hidden />

          <form
            data-connect-copy
            className="relative mt-8 w-full"
            onSubmit={onSubmit}
            noValidate
          >
            <div
              className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
              aria-hidden
            >
              <label htmlFor="connect-company-website">Company website</label>
              <input
                id="connect-company-website"
                name="companyWebsite"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(event) => setHoneypot(event.target.value)}
              />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
              <div>
                <label htmlFor="connect-first-name" className={labelClass}>
                  First name *
                </label>
                <input
                  id="connect-first-name"
                  name="firstName"
                  type="text"
                  autoComplete="given-name"
                  value={firstName}
                  onChange={(event) => setFirstName(event.target.value)}
                  className={fieldClass}
                  required
                />
              </div>
              <div>
                <label htmlFor="connect-last-name" className={labelClass}>
                  Last name *
                </label>
                <input
                  id="connect-last-name"
                  name="lastName"
                  type="text"
                  autoComplete="family-name"
                  value={lastName}
                  onChange={(event) => setLastName(event.target.value)}
                  className={fieldClass}
                  required
                />
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="connect-email" className={labelClass}>
                Email *
              </label>
              <input
                id="connect-email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className={fieldClass}
                required
              />
            </div>

            <div className="mt-4">
              <label htmlFor="connect-interest" className={labelClass}>
                Sign up options
              </label>
              <div className="relative">
                <select
                  id="connect-interest"
                  name="interest"
                  value={interest}
                  onChange={(event) => setInterest(event.target.value)}
                  className={`${selectClass}${interest ? "" : " text-black/40"}`}
                  required
                >
                  <option value="" disabled>
                    Select an option
                  </option>
                  {signupOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <span
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-black/50"
                  aria-hidden
                >
                  <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                    <path
                      d="M1 1.5L6 6.5L11 1.5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>
            </div>

            <label className="mt-5 flex cursor-pointer items-start gap-3 text-[0.88rem] leading-6 text-black/75">
              <input
                type="checkbox"
                checked={consent}
                onChange={(event) => setConsent(event.target.checked)}
                className="mt-1 size-4 shrink-0 rounded border-[#d8d2c8] text-[#002448]"
                required
              />
              <span>{site.ui.form.consentLabel}</span>
            </label>

            {error ? (
              <p className="mt-3 text-sm text-red-700" role="alert">
                {error}
              </p>
            ) : null}

            {sent ? (
              <p className="mt-4 text-sm leading-6 text-black/70">
                Thanks. You are signed up for updates. We will use{" "}
                <span className="font-semibold text-black">{email.trim()}</span>{" "}
                for school news.
              </p>
            ) : null}

            <button
              type="submit"
              disabled={sending || sent}
              className="mt-6 inline-flex h-11 items-center rounded-[var(--radius-control)] bg-[#002448] px-5 text-[0.88rem] font-bold text-white transition-colors hover:bg-black disabled:cursor-not-allowed disabled:opacity-60"
            >
              {sending ? "Sending…" : sent ? "Submitted" : "Submit"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

