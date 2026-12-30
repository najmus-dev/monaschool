import { Suspense } from "react";
import { AdminSkeleton } from "@/components/admin/admin-frame";
import { ClassEditor } from "@/components/admin/class-editor";
import { requireAdmin } from "@/lib/admin-auth";
import { findClass } from "@/lib/classes";

export default function NewClassPage({
  searchParams,
}: PageProps<"/admin/classes/new">) {
  return (
    <Suspense fallback={<AdminSkeleton />}>
      <NewClass searchParams={searchParams} />
    </Suspense>
  );
}

async function NewClass({
  searchParams,
}: Pick<PageProps<"/admin/classes/new">, "searchParams">) {
  await requireAdmin();
  const { from } = await searchParams;
  // "Duplicate" starts from an existing class but saves a new one.
  const source = typeof from === "string" ? await findClass(from) : null;
  return <ClassEditor current={source ?? undefined} />;
}
