import { ArrowLeftIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { liveCourseOptions } from "@/lib/class-options";
import type { ScheduledClass } from "@/lib/classes";
import { AdminFrame } from "./admin-frame";
import { ClassForm } from "./class-form";

export function ClassEditor({
  current,
  isEdit = false,
}: {
  current?: ScheduledClass;
  isEdit?: boolean;
}) {
  const copying = Boolean(current) && !isEdit;

  return (
    <AdminFrame>
      <Link href="/admin" className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-ink">
        <ArrowLeftIcon size={16} aria-hidden />
        All classes
      </Link>
      <h1 className="mt-3 text-2xl font-bold tracking-tight text-ink">
        {isEdit ? "Edit class" : copying ? "Duplicate class" : "Add class"}
      </h1>
      <p className="mt-1 text-sm text-muted">
        {copying
          ? "Change the dates, then add it as a new class."
          : "Students see a class only after you publish it."}
      </p>
      <ClassForm
        key={current?.id ?? "new"}
        courses={liveCourseOptions()}
        current={current}
        isEdit={isEdit}
      />
    </AdminFrame>
  );
}
