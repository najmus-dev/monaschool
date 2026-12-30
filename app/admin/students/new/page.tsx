import { Suspense } from "react";
import { AdminFrame, AdminSkeleton } from "@/components/admin/admin-frame";
import { AddStudentForm } from "@/components/admin/student-forms";
import { requireAdmin } from "@/lib/admin-auth";
import { courseTitle, formatNames } from "@/lib/class-options";
import { listClasses } from "@/lib/classes";
import { formatDay } from "@/lib/format-date";

export default function NewStudentPage() {
  return (
    <Suspense fallback={<AdminSkeleton />}>
      <NewStudent />
    </Suspense>
  );
}

async function NewStudent() {
  await requireAdmin();
  const classes = (await listClasses()).map((item) => ({
    id: item.id,
    label: `${courseTitle(item.courseSlug)}, ${formatNames[item.format]}, ${formatDay(item.startDate)}`,
  }));
  return (
    <AdminFrame>
      <h1 className="text-2xl font-bold tracking-tight text-ink">Add student</h1>
      <p className="mt-1 text-sm text-muted">For students who called, emailed or walked in.</p>
      <AddStudentForm classes={classes} />
    </AdminFrame>
  );
}
