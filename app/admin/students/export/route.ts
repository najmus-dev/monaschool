import { isAdmin } from "@/lib/admin-auth";
import { courseTitle, formatNames } from "@/lib/class-options";
import { statusLabels } from "@/lib/crm-options";
import { csvResponse } from "@/lib/csv";
import { floridaToday } from "@/lib/format-date";
import { listRegistrations } from "@/lib/registrations";

export async function GET() {
  if (!(await isAdmin())) return new Response("Not allowed", { status: 401 });
  const rows = await listRegistrations();
  return csvResponse(`students-${floridaToday()}.csv`, [
    ["Name", "Email", "Phone", "Course", "Type", "Class date", "Status", "Price", "Paid", "Method", "Paid on", "Book", "Signed up", "Notes"],
    ...rows.map((r) => [
      r.name, r.email, r.phone, courseTitle(r.courseSlug), formatNames[r.format], r.startDate,
      statusLabels[r.status], r.price, r.amountPaid, r.paymentMethod, r.paidOn, r.bookStatus,
      r.createdAt.toISOString().slice(0, 10), r.adminNotes,
    ]),
  ]);
}
