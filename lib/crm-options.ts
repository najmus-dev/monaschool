export const statuses = ["new", "contacted", "paid", "enrolled", "completed", "cancelled"] as const;
export type Status = (typeof statuses)[number];

export const statusLabels: Record<Status, string> = {
  new: "New",
  contacted: "Contacted",
  paid: "Paid",
  enrolled: "Enrolled",
  completed: "Completed",
  cancelled: "Cancelled",
};

export const statusStyles: Record<Status, string> = {
  new: "bg-[#e8f0fb] text-[#1d4f91]",
  contacted: "bg-[#fdf2e1] text-[#8a5300]",
  paid: "bg-[#e6f4ea] text-[#1e6b37]",
  enrolled: "bg-[#d7efe9] text-[#0f5f52]",
  completed: "bg-mist text-ink",
  cancelled: "bg-[#fbeaea] text-danger",
};

export const paymentMethods = ["Zelle", "Check", "Cash", "Card in office", "Bank transfer", "Other"] as const;
export const bookStatuses = ["Not needed", "To send", "Sent", "Picked up"] as const;
