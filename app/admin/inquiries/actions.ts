"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin-auth";
import { deleteInquiry, deleteSubscriber, setInquiryHandled } from "@/lib/inbox";

export async function markHandled(id: string, handled: boolean) {
  await requireAdmin();
  await setInquiryHandled(String(id), handled === true);
  revalidatePath("/admin/inquiries");
}

export async function removeInquiry(id: string) {
  await requireAdmin();
  await deleteInquiry(String(id));
  revalidatePath("/admin/inquiries");
}

export async function removeSubscriber(id: string) {
  await requireAdmin();
  await deleteSubscriber(String(id));
  revalidatePath("/admin/subscribers");
}
