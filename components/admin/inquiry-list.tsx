"use client";

import { CheckIcon, EnvelopeSimpleIcon, TrashIcon } from "@phosphor-icons/react/ssr";
import { useState, useTransition } from "react";
import { markHandled, removeInquiry } from "@/app/admin/inquiries/actions";
import { ConfirmButton } from "./confirm-button";
import { adminButton, adminCard } from "./styles";

export type InquiryRow = {
  id: string;
  name: string;
  email: string;
  phone: string;
  interest: string;
  details: string;
  handled: boolean;
  received: string;
};

export function InquiryList({ rows }: { rows: InquiryRow[] }) {
  const [tab, setTab] = useState<"open" | "handled">("open");
  const [busy, start] = useTransition();
  const visible = rows.filter((row) => row.handled === (tab === "handled"));

  return (
    <section className={`${adminCard} mt-6 overflow-hidden`}>
      <div className="flex gap-1 border-b border-[#e3e8ee] px-4 py-3" role="group" aria-label="Filter inquiries">
        {(["open", "handled"] as const).map((key) => (
          <button key={key} type="button" aria-pressed={tab === key} onClick={() => setTab(key)} className={`rounded-lg px-3 py-1.5 text-sm font-semibold ${tab === key ? "bg-band text-ink" : "text-muted hover:text-ink"}`}>
            {key === "open" ? "To answer" : "Handled"}
            <span className="ml-1.5 text-xs text-muted">{rows.filter((r) => r.handled === (key === "handled")).length}</span>
          </button>
        ))}
      </div>
      {visible.length === 0 ? (
        <p className="px-6 py-16 text-center text-sm text-muted">
          {tab === "open" ? "Nothing waiting. New website messages appear here." : "No handled messages yet."}
        </p>
      ) : (
        <ul className={`divide-y divide-[#eef1f5] ${busy ? "opacity-60" : ""}`}>
          {visible.map((row) => (
            <li key={row.id} className="px-4 py-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-bold text-ink">{row.name}</p>
                  <p className="text-sm text-muted">
                    {row.email}{row.phone ? ` · ${row.phone}` : ""} · {row.received}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <a href={`mailto:${row.email}?subject=${encodeURIComponent("Re: your message to REIB Institute")}`} className={adminButton.secondary}>
                    <EnvelopeSimpleIcon size={16} aria-hidden />
                    Reply
                  </a>
                  <button type="button" disabled={busy} onClick={() => start(() => markHandled(row.id, !row.handled))} className={adminButton.secondary}>
                    <CheckIcon size={16} aria-hidden />
                    {row.handled ? "Reopen" : "Mark handled"}
                  </button>
                  <ConfirmButton
                    action={() => removeInquiry(row.id)}
                    title="Delete this message?"
                    text={`The message from ${row.name} will be removed. This cannot be undone.`}
                    confirmLabel="Delete"
                    label="Delete"
                    className={`${adminButton.icon} hover:!text-danger`}
                  >
                    <TrashIcon size={18} />
                  </ConfirmButton>
                </div>
              </div>
              <p className="mt-2 inline-block rounded-full bg-band px-2.5 py-0.5 text-xs font-bold text-ink">{row.interest}</p>
              <p className="mt-2 whitespace-pre-line text-sm text-ink">{row.details}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
