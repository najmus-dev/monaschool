import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AdminSkeleton } from "@/components/admin/admin-frame";
import { ClassEditor } from "@/components/admin/class-editor";
import { requireAdmin } from "@/lib/admin-auth";
import { findClass } from "@/lib/classes";

export default function EditClassPage({
  searchParams,
}: PageProps<"/admin/classes/edit">) {
  return (
    <Suspense fallback={<AdminSkeleton />}>
      <EditClass searchParams={searchParams} />
    </Suspense>
  );
}

async function EditClass({
  searchParams,
}: Pick<PageProps<"/admin/classes/edit">, "searchParams">) {
  await requireAdmin();
  const { id } = await searchParams;
  const current = typeof id === "string" ? await findClass(id) : null;
  if (!current) notFound();
  return <ClassEditor current={current} isEdit />;
}
