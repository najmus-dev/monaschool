import { Suspense } from "react";
import { AdminFrame, AdminSkeleton } from "@/components/admin/admin-frame";
import { InquiryList } from "@/components/admin/inquiry-list";
import { requireAdmin } from "@/lib/admin-auth";
import { listInquiries } from "@/lib/inbox";

export default function InquiriesPage() {
  return (
    <Suspense fallback={<AdminSkeleton />}>
      <Inquiries />
    </Suspense>
  );
}

async function Inquiries() {
  await requireAdmin();
  const rows = await listInquiries();
  return (
    <AdminFrame>
      <h1 className="text-2xl font-bold tracking-tight text-ink">Inquiries</h1>
      <p className="mt-1 text-sm text-muted">Messages from the contact and teaching forms.</p>
      <InquiryList
        rows={rows.map(({ createdAt, ...row }) => ({
          ...row,
          received: createdAt.toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "America/New_York" }),
        }))}
      />
    </AdminFrame>
  );
}
