import { CalendarBlankIcon, ClockIcon, MapPinIcon, SignOutIcon, VideoCameraIcon } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { studentLogout } from "@/app/student/actions";
import { buttonClass } from "@/components/button-styles";
import { PasswordChangeForm, ProfileForm } from "@/components/student/account-forms";
import { site } from "@/content/site";
import { courseTitle, formatNames } from "@/lib/class-options";
import { findClass } from "@/lib/classes";
import type { Status } from "@/lib/crm-options";
import { formatRange, formatTime } from "@/lib/format-date";
import { listRegistrations } from "@/lib/registrations";
import { requireStudent } from "@/lib/student-auth";

export const metadata: Metadata = { title: "My Classes", robots: { index: false } };

const statusText: Record<Status, string> = {
  new: "Awaiting payment",
  contacted: "Awaiting payment",
  paid: "Paid",
  enrolled: "Enrolled",
  completed: "Completed",
  cancelled: "Cancelled",
};

const card = "rounded-[var(--radius-panel)] border border-line bg-white p-6 shadow-[0_8px_24px_rgba(0,0,0,0.05)]";

export default function StudentHome() {
  return (
    <div className="bg-[#F7F3EE]">
      <div className="mx-auto min-h-[70vh] w-full max-w-[64rem] px-4 pb-20 pt-[calc(5.5rem+2rem)] sm:px-6 md:pt-[calc(6.25rem+2.5rem)]">
        <Suspense fallback={<p className="text-muted">Loading your classes...</p>}>
          <Dashboard />
        </Suspense>
      </div>
    </div>
  );
}

async function Dashboard() {
  const email = await requireStudent();
  const signups = await listRegistrations({ email });
  const classes = await Promise.all(signups.map((s) => findClass(s.classId)));
  const latest = signups[0];

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-sans text-3xl font-bold text-ink">
            Welcome{latest ? `, ${latest.name.split(" ")[0]}` : ""}
          </h1>
          <p className="mt-1 text-muted">{email}</p>
        </div>
        <form action={studentLogout}>
          <button type="submit" className={`${buttonClass.base} ${buttonClass.secondary}`}>
            <SignOutIcon size={16} aria-hidden />
            Sign out
          </button>
        </form>
      </div>

      <h2 className="mt-10 font-sans text-xl font-bold text-ink">My classes</h2>
      {signups.length === 0 ? (
        <p className={`${card} mt-4 text-muted`}>
          You have no classes yet.{" "}
          <Link href="/florida-real-estate" className="font-semibold text-ink underline">See our courses</Link>.
        </p>
      ) : (
        <ul className="mt-4 space-y-4">
          {signups.map((signup, index) => {
            const item = classes[index];
            const paid = signup.status === "paid" || signup.status === "enrolled";
            return (
              <li key={signup.id} className={card}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-[0.75rem] font-bold uppercase tracking-[0.1em] text-accent">{formatNames[signup.format]}</p>
                    <h3 className="mt-1 font-sans text-lg font-bold text-ink">{courseTitle(signup.courseSlug)}</h3>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-sm font-bold ${paid || signup.status === "completed" ? "bg-[#e6f4ea] text-[#1e6b37]" : "bg-[#fdf2e1] text-[#8a5300]"}`}>
                    {statusText[signup.status]}
                  </span>
                </div>

                {item?.cancelled ? (
                  <p className="mt-4 font-semibold text-danger">
                    This class was cancelled. Call {site.school.phoneDisplay} to arrange another date.
                  </p>
                ) : item && signup.status !== "cancelled" ? (
                  <div className="mt-4 grid gap-2 text-ink">
                    <p className="flex items-center gap-2"><CalendarBlankIcon size={18} aria-hidden />{formatRange(item.startDate, item.endDate)}</p>
                    <p className="flex items-center gap-2"><ClockIcon size={18} aria-hidden />{formatTime(item.startTime)} to {formatTime(item.endTime)} Eastern Time</p>
                    {item.format === "classroom" && item.location ? (
                      <p className="flex items-center gap-2"><MapPinIcon size={18} aria-hidden />{item.location}</p>
                    ) : null}
                    {item.format === "livestream" ? (
                      paid && item.zoomLink ? (
                        <a href={item.zoomLink} target="_blank" rel="noopener noreferrer" className={`${buttonClass.base} ${buttonClass.primary} mt-2 justify-self-start`}>
                          <VideoCameraIcon size={18} aria-hidden />
                          Join on Zoom
                        </a>
                      ) : (
                        <p className="flex items-center gap-2 text-muted">
                          <VideoCameraIcon size={18} aria-hidden />
                          {paid ? "Your Zoom link will appear here before class." : "Your Zoom link appears here after payment."}
                        </p>
                      )
                    ) : null}
                  </div>
                ) : (
                  <p className="mt-4 text-muted">
                    Questions about this signup? Call {site.school.phoneDisplay}.
                  </p>
                )}
                {signup.status === "new" || signup.status === "contacted" ? (
                  <p className="mt-4 border-t border-line pt-4 text-muted">
                    To pay and confirm your registration, call {site.school.phoneDisplay}.
                  </p>
                ) : null}
              </li>
            );
          })}
        </ul>
      )}

      <div className="mt-10 grid items-start gap-5 md:grid-cols-2">
        <section className={card}>
          <h2 className="mb-4 font-sans text-lg font-bold text-ink">My details</h2>
          <ProfileForm name={latest?.name ?? ""} phone={latest?.phone ?? ""} />
        </section>
        <section className={card}>
          <h2 className="mb-4 font-sans text-lg font-bold text-ink">Password</h2>
          <PasswordChangeForm />
        </section>
      </div>
    </>
  );
}
