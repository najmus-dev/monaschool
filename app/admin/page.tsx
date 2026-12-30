import { PlusIcon, WarningCircleIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { Suspense } from "react";
import { AdminFrame, AdminSkeleton } from "@/components/admin/admin-frame";
import { ClassList, type ClassRow } from "@/components/admin/class-list";
import { adminButton, adminCard } from "@/components/admin/styles";
import { requireAdmin } from "@/lib/admin-auth";
import { courseTitle } from "@/lib/class-options";
import { listClasses, type ScheduledClass } from "@/lib/classes";
import { formatDay } from "@/lib/format-date";

export default function AdminClassesPage({ searchParams }: PageProps<"/admin">) {
  return (
    <Suspense fallback={<AdminSkeleton />}>
      <Classes searchParams={searchParams} />
    </Suspense>
  );
}

async function Classes({ searchParams }: Pick<PageProps<"/admin">, "searchParams">) {
  await requireAdmin();
  const { saved } = await searchParams;

  let classes: ScheduledClass[] = [];
  let failed = false;
  try {
    classes = await listClasses();
  } catch (error) {
    console.error("[admin classes]", error);
    failed = true;
  }

  // Today's date in Florida, so a class stays "upcoming" on its last day.
  const today = new Date().toLocaleDateString("en-CA", {
    timeZone: "America/New_York",
  });
  const rows: ClassRow[] = classes.map((item) => ({
    id: item.id,
    title: courseTitle(item.courseSlug),
    format: item.format,
    startDate: item.startDate,
    endDate: item.endDate,
    startTime: item.startTime,
    endTime: item.endTime,
    location: item.location,
    seats: item.seats,
    price: item.price,
    published: item.published,
    cancelled: Boolean(item.cancelled),
    past: item.endDate < today,
  }));

  const upcoming = rows.filter((row) => !row.past);
  const next = upcoming[0];
  const stats = [
    { label: "Upcoming classes", value: String(upcoming.length) },
    { label: "Published", value: String(upcoming.filter((r) => r.published).length) },
    { label: "Seats scheduled", value: String(upcoming.reduce((n, r) => n + r.seats, 0)) },
    {
      label: "Next class",
      value: next ? formatDay(next.startDate, { month: "short", day: "numeric" }) : "None",
    },
  ];

  return (
    <AdminFrame>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-ink">Classes</h1>
          <p className="mt-1 text-sm text-muted">Your Zoom and in-person schedule.</p>
        </div>
        <Link href="/admin/classes/new" className={adminButton.primary}>
          <PlusIcon size={16} weight="bold" aria-hidden />
          Add class
        </Link>
      </div>

      {saved ? (
        <p role="status" className="mt-5 rounded-lg border border-[#bfe3c9] bg-[#e6f4ea] px-4 py-3 text-sm font-semibold text-[#1e6b37]">
          Class saved.
        </p>
      ) : null}

      {failed ? (
        <p role="alert" className={`${adminCard} mt-6 flex items-center gap-3 p-5 font-semibold text-danger`}>
          <WarningCircleIcon size={20} weight="fill" aria-hidden />
          Could not reach the database. Check the connection and refresh the page.
        </p>
      ) : (
        <>
          <dl className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className={`${adminCard} p-4`}>
                <dt className="text-sm text-muted">{stat.label}</dt>
                <dd className="mt-1 text-2xl font-bold tabular-nums text-ink">{stat.value}</dd>
              </div>
            ))}
          </dl>
          <ClassList rows={rows} />
        </>
      )}
    </AdminFrame>
  );
}
