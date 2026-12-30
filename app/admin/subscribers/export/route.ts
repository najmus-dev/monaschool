import { isAdmin } from "@/lib/admin-auth";
import { csvResponse } from "@/lib/csv";
import { floridaToday } from "@/lib/format-date";
import { listSubscribers } from "@/lib/inbox";

export async function GET() {
  if (!(await isAdmin())) return new Response("Not allowed", { status: 401 });
  const rows = await listSubscribers();
  return csvResponse(`subscribers-${floridaToday()}.csv`, [
    ["First name", "Last name", "Email", "Interest", "Joined"],
    ...rows.map((r) => [r.firstName, r.lastName, r.email, r.interest, r.createdAt.toISOString().slice(0, 10)]),
  ]);
}
