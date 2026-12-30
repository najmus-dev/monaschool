import { DownloadSimpleIcon, PlusIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { Suspense } from "react";
import { AdminFrame, AdminSkeleton } from "@/components/admin/admin-frame";
import { StudentList } from "@/components/admin/student-list";
import { adminButton, adminCard } from "@/components/admin/styles";
import { requireAdmin } from "@/lib/admin-auth";
import { courseTitle, formatNames } from "@/lib/class-options";
import { formatDay } from "@/lib/format-date";
import { listRegistrations } from "@/lib/registrations";

export default function StudentsPage() {
  return (
    <Suspense fallback={<AdminSkeleton />}>
      <Students />
    </Suspense>
  );
}

async function Students() {
  await requireAdmin();
  const all = await listRegistrations();
  const active = all.filter((r) => r.status !== "cancelled");
  const money = (value: number) => value.toLocaleString("en-US", { style: "currency", currency: "USD" });
  const owing = active.filter((r) => r.status === "new" || r.status === "contacted");
  const stats = [
    { label: "Students", value: new Set(active.map((r) => r.email)).size },
    { label: "New signups", value: active.filter((r) => r.status === "new").length },
    { label: "Awaiting payment", value: owing.length },
    { label: "Payments recorded", value: money(all.reduce((n, r) => n + r.amountPaid, 0)) },
  ];

  return (
    <AdminFrame>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-ink">Students</h1>
          <p className="mt-1 text-sm text-muted">Everyone who signed up for a class.</p>
        </div>
        <div className="flex gap-2">
          {/* A plain link, so the browser downloads the file. */}
          <a href="/admin/students/export" className={adminButton.secondary}>
            <DownloadSimpleIcon size={16} aria-hidden />
            Export CSV
          </a>
          <Link href="/admin/students/new" className={adminButton.primary}>
            <PlusIcon size={16} weight="bold" aria-hidden />
            Add student
          </Link>
        </div>
      </div>
      <dl className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className={`${adminCard} p-4`}>
            <dt className="text-sm text-muted">{stat.label}</dt>
            <dd className="mt-1 text-2xl font-bold tabular-nums text-ink">{stat.value}</dd>
          </div>
        ))}
      </dl>
      <StudentList
        rows={all.map((r) => ({
          id: r.id,
          name: r.name,
          email: r.email,
          phone: r.phone,
          course: courseTitle(r.courseSlug),
          classId: r.classId,
          classLabel: `${formatNames[r.format]}, ${formatDay(r.startDate)}`,
          status: r.status,
          paid: r.amountPaid ? money(r.amountPaid) : "-",
          added: r.createdAt.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "America/New_York" }),
        }))}
      />
    </AdminFrame>
  );
}
