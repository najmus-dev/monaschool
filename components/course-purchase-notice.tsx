import Link from "next/link";

export function CoursePurchaseNotice({
  variant = "course",
}: {
  variant?: "course" | "book";
}) {
  const isBook = variant === "book";

  return (
    <div className="mt-3 rounded-[var(--radius-control)] border border-[#d6d0c6] bg-[#FBF8F3] px-3.5 py-3 text-[0.82rem] leading-6 text-[#5A6B7A]">
      <p className="font-semibold text-[#222222]">All sales are final.</p>
      <p className="mt-1">
        {isBook
          ? "Book purchases are non-refundable except where required by applicable law or expressly stated in writing. Shipping and tax are confirmed at checkout."
          : "Course purchases are non-refundable except where required by applicable law or expressly stated in the enrollment agreement. Please review all course requirements before enrolling."}
      </p>
      <p className="mt-2">
        {!isBook ? (
          <>
            <Link
              href="/enrollment-agreement"
              className="font-semibold text-[#002448] underline underline-offset-2"
            >
              Enrollment Agreement
            </Link>
            <span className="mx-1.5 text-[#b0a89e]">|</span>
          </>
        ) : null}
        <Link
          href="/refund"
          className="font-semibold text-[#002448] underline underline-offset-2"
        >
          Refund Policy
        </Link>
        <span className="mx-1.5 text-[#b0a89e]">|</span>
        <Link
          href="/terms"
          className="font-semibold text-[#002448] underline underline-offset-2"
        >
          Terms &amp; Conditions
        </Link>
      </p>
    </div>
  );
}
