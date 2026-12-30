"use client";

import Link from "next/link";
import { startTransition, useActionState } from "react";
import { signUp } from "@/app/class-signup/actions";
import { site } from "@/content/site";

// Same field look as the contact form.
const fieldClass =
  "mt-2 box-border h-11 w-full rounded-[var(--radius-control)] border border-[#d6d0c6] bg-white px-3.5 text-[0.95rem] font-normal normal-case tracking-normal text-[#222222] outline-none transition-[border-color] focus:border-[#222222]";
const labelClass =
  "block text-[0.7rem] font-bold uppercase tracking-[0.08em] text-[#746C66]";
const linkClass = "font-semibold underline underline-offset-2";

export function SignupForm({
  classId,
  courseHref,
}: {
  classId: string;
  courseHref: string;
}) {
  const [state, action, pending] = useActionState(signUp, {});

  if (state.done) {
    return (
      // The form is taller than this message, so bring the message into view.
      <div role="status" ref={(node) => node?.scrollIntoView({ block: "center" })}>
        <h2 className="font-sans text-2xl font-bold text-ink">Your signup is received</h2>
        <p className="mt-3 leading-7 text-muted">
          {state.done.emailed
            ? `We sent the class details to ${state.done.email}. Our team will contact you to arrange payment.`
            : "Our team will contact you to arrange payment. We could not send a confirmation email just now."}
        </p>
        <p className="mt-2 leading-7 text-muted">
          Questions? Call {site.school.phoneDisplay}.
        </p>
        <Link href={courseHref} className={`mt-5 inline-block text-ink ${linkClass}`}>
          Back to the course
        </Link>
      </div>
    );
  }

  return (
    <form
      action={action}
      // Submitting this way keeps what was typed when there is an error.
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(() => action(data));
      }}
      className="grid gap-4"
    >
      <input type="hidden" name="classId" value={classId} />
      <label className={labelClass}>
        Full name *
        <input name="name" required minLength={2} maxLength={80} autoComplete="name" className={fieldClass} />
      </label>
      <label className={labelClass}>
        Email *
        <input name="email" type="email" required maxLength={120} autoComplete="email" className={fieldClass} />
      </label>
      <label className={labelClass}>
        Phone *
        <input name="phone" type="tel" required maxLength={30} autoComplete="tel" className={fieldClass} />
      </label>
      <label className={labelClass}>
        Anything we should know? (optional)
        <textarea name="message" rows={3} maxLength={600} className={`${fieldClass} !h-auto py-3`} />
      </label>

      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden>
        {/* A checkbox, because autofill fills text boxes but never ticks these. */}
        <input type="checkbox" name="hp_check" tabIndex={-1} />
      </div>

      <label className="flex items-start gap-2.5 text-[0.9rem] leading-6 text-[#222222]">
        <input type="checkbox" name="acknowledged" required className="mt-0.5 size-5 shrink-0 accent-[#222222]" />
        <span>
          I have read and accept the{" "}
          <Link href="/refund" target="_blank" className={linkClass}>
            Refund &amp; Cancellation Policy
          </Link>{" "}
          and{" "}
          <Link href="/terms" target="_blank" className={linkClass}>
            Terms
          </Link>
          . I understand fees are non-refundable except where required by law or stated in a
          written enrollment agreement, and I agree to be contacted about this class.
        </span>
      </label>

      {state.error ? (
        <p role="alert" className="text-sm font-semibold text-red-700">
          {state.error}
        </p>
      ) : null}

      <div>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-11 items-center rounded-[var(--radius-control)] bg-[#002448] px-5 text-[0.9rem] font-bold text-white transition-colors hover:bg-black disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? "Sending..." : "Reserve my seat"}
        </button>
      </div>
    </form>
  );
}
