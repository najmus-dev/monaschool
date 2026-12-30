import { ArrowLeftIcon, EnvelopeSimpleIcon, PhoneIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AdminFrame, AdminSkeleton } from "@/components/admin/admin-frame";
import { StudentActions, StudentEditor } from "@/components/admin/student-forms";
import { adminCard } from "@/components/admin/styles";
import { requireAdmin } from "@/lib/admin-auth";
import { courseTitle, formatNames } from "@/lib/class-options";
import { formatDay, formatMoney } from "@/lib/format-date";
import { findRegistration } from "@/lib/registrations";

export default function StudentPage({ searchParams }: PageProps<"/admin/students/view">) {
  return (
    <Suspense fallback={<AdminSkeleton />}>
      <Student searchParams={searchParams} />
    </Suspense>
  );
}

async function Student({ searchParams }: Pick<PageProps<"/admin/students/view">, "searchParams">) {
  await requireAdmin();
  const { id } = await searchParams;
  const found = typeof id === "string" ? await findRegistration(id) : null;
  if (!found) notFound();
  const { createdAt, acknowledgedPolicyAt, ...student } = found;
  const when = (date: Date) => date.toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "America/New_York" });

  return (
    <AdminFrame>
      <Link href="/admin/students" className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-ink">
        <ArrowLeftIcon size={16} aria-hidden />
        All students
      </Link>
      <h1 className="mt-3 text-2xl font-bold tracking-tight text-ink">{student.name}</h1>
      <p className="mt-2 flex flex-wrap gap-4 text-sm">
        <a href={`mailto:${student.email}`} className="inline-flex items-center gap-1.5 font-semibold text-ink hover:underline">
          <EnvelopeSimpleIcon size={16} aria-hidden />
          {student.email}
        </a>
        {student.phone ? (
          <a href={`tel:${student.phone}`} className="inline-flex items-center gap-1.5 font-semibold text-ink hover:underline">
            <PhoneIcon size={16} aria-hidden />
            {student.phone}
          </a>
        ) : null}
      </p>

      <div className="mt-6 grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_19rem]">
        <StudentEditor key={student.id} student={student} />
        <aside className="space-y-4">
          <div className={`${adminCard} space-y-3 p-5 text-sm`}>
            <p className="font-bold text-ink">{courseTitle(student.courseSlug)}</p>
            <p className="text-muted">{formatNames[student.format]}, starts {formatDay(student.startDate)}</p>
            <p className="text-muted">Price: <span className="font-semibold text-ink">{formatMoney(student.price)}</span></p>
            <p className="text-muted">
              {student.source === "website" ? "Signed up on the website" : "Added by admin"} on {when(createdAt)}
            </p>
            <p className="text-muted">
              {acknowledgedPolicyAt ? `Accepted refund policy and terms on ${when(acknowledgedPolicyAt)}` : "Has not accepted the policy online"}
            </p>
            {student.message ? <p className="rounded-lg bg-band p-3 text-ink">{student.message}</p> : null}
          </div>
          <div className={`${adminCard} p-5`}>
            <StudentActions id={student.id} name={student.name} />
          </div>
        </aside>
      </div>
    </AdminFrame>
  );
}
