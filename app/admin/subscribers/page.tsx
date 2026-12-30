import { DownloadSimpleIcon, TrashIcon } from "@phosphor-icons/react/ssr";
import { Suspense } from "react";
import { removeSubscriber } from "@/app/admin/inquiries/actions";
import { AdminFrame, AdminSkeleton } from "@/components/admin/admin-frame";
import { ConfirmButton } from "@/components/admin/confirm-button";
import { adminButton, adminCard } from "@/components/admin/styles";
import { requireAdmin } from "@/lib/admin-auth";
import { listSubscribers } from "@/lib/inbox";

export default function SubscribersPage() {
  return (
    <Suspense fallback={<AdminSkeleton />}>
      <Subscribers />
    </Suspense>
  );
}

async function Subscribers() {
  await requireAdmin();
  const rows = await listSubscribers();
  return (
    <AdminFrame>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-ink">Subscribers</h1>
          <p className="mt-1 text-sm text-muted">{rows.length} on your updates list.</p>
        </div>
        <a href="/admin/subscribers/export" className={adminButton.secondary}>
          <DownloadSimpleIcon size={16} aria-hidden />
          Export CSV
        </a>
      </div>
      <section className={`${adminCard} mt-6 overflow-x-auto`}>
        {rows.length === 0 ? (
          <p className="px-6 py-16 text-center text-sm text-muted">No subscribers yet. Newsletter signups appear here.</p>
        ) : (
          <table className="w-full min-w-[40rem] text-left text-sm">
            <thead className="bg-[#f7f9fb] text-xs uppercase tracking-wider text-muted">
              <tr>
                {["Name", "Email", "Interest", "Joined", ""].map((head, i) => (
                  <th key={i} scope="col" className="px-4 py-2.5 font-bold">{head}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eef1f5]">
              {rows.map((row) => (
                <tr key={row.id}>
                  <td className="px-4 py-3 font-bold text-ink">{row.firstName} {row.lastName}</td>
                  <td className="px-4 py-3 text-ink">{row.email}</td>
                  <td className="px-4 py-3 text-muted">{row.interest}</td>
                  <td className="px-4 py-3 text-muted">{row.createdAt.toLocaleDateString("en-US", { dateStyle: "medium", timeZone: "America/New_York" })}</td>
                  <td className="px-4 py-3 text-right">
                    <ConfirmButton
                      action={removeSubscriber.bind(null, row.id)}
                      title="Remove this subscriber?"
                      text={`${row.email} will be taken off the list.`}
                      confirmLabel="Remove"
                      label="Remove"
                      className={`${adminButton.icon} hover:!text-danger`}
                    >
                      <TrashIcon size={18} />
                    </ConfirmButton>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </AdminFrame>
  );
}
