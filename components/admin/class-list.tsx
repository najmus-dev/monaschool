"use client";

import {
  CalendarPlusIcon,
  CopyIcon,
  ProhibitIcon,
  EyeIcon,
  EyeSlashIcon,
  MagnifyingGlassIcon,
  MapPinIcon,
  PencilSimpleIcon,
  TrashIcon,
  VideoCameraIcon,
} from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { useRef, useState, useTransition } from "react";
import { cancelClass, removeClass, setPublished } from "@/app/admin/actions";
import { formatDay, formatMoney, formatRange, formatTime } from "@/lib/format-date";
import { ConfirmButton } from "./confirm-button";
import { adminButton, adminCard } from "./styles";

export type ClassRow = {
  id: string;
  title: string;
  format: "livestream" | "classroom";
  startDate: string;
  endDate: string;
  startTime: string;
  endTime: string;
  location: string;
  seats: number;
  price: number;
  published: boolean;
  cancelled: boolean;
  past: boolean;
};

const tabs = [
  { key: "upcoming", label: "Upcoming", match: (r: ClassRow) => !r.past },
  { key: "published", label: "Published", match: (r: ClassRow) => !r.past && r.published },
  { key: "drafts", label: "Drafts", match: (r: ClassRow) => !r.past && !r.published },
  { key: "past", label: "Past", match: (r: ClassRow) => r.past },
] as const;

export function ClassList({ rows }: { rows: ClassRow[] }) {
  const [tab, setTab] = useState<(typeof tabs)[number]["key"]>("upcoming");
  const [query, setQuery] = useState("");
  const [doomed, setDoomed] = useState<ClassRow | null>(null);
  const [busy, startBusy] = useTransition();
  const dialog = useRef<HTMLDialogElement>(null);

  const current = tabs.find((item) => item.key === tab) ?? tabs[0];
  const search = query.trim().toLowerCase();
  const visible = rows
    .filter(current.match)
    .filter((r) => `${r.title} ${r.location}`.toLowerCase().includes(search));
  if (tab === "past") visible.reverse();

  return (
    <section className={`${adminCard} mt-6 overflow-hidden`}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e3e8ee] px-4 py-3">
        <div role="group" aria-label="Filter classes" className="flex flex-wrap gap-1">
          {tabs.map((item) => (
            <button
              key={item.key}
              type="button"
              aria-pressed={tab === item.key}
              onClick={() => setTab(item.key)}
              className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
                tab === item.key ? "bg-band text-ink" : "text-muted hover:text-ink"
              }`}
            >
              {item.label}
              <span className="ml-1.5 text-xs text-muted">{rows.filter(item.match).length}</span>
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-64">
          <MagnifyingGlassIcon
            aria-hidden
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#93a1af]"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search course or location"
            aria-label="Search classes"
            className="h-9 w-full rounded-lg border border-[#d3dbe4] bg-white pl-9 pr-3 text-sm focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10"
          />
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="flex flex-col items-center px-6 py-16 text-center">
          <span className="flex size-12 items-center justify-center rounded-full bg-band text-brand">
            <CalendarPlusIcon size={24} aria-hidden />
          </span>
          <p className="mt-4 font-bold text-ink">
            {search ? "No classes match your search" : "No classes here yet"}
          </p>
          <p className="mt-1 max-w-sm text-sm text-muted">
            {search
              ? "Try a different course name or location."
              : "Add a class with its date, time and seats. It stays a draft until you publish it."}
          </p>
          {search ? null : (
            <Link href="/admin/classes/new" className={`${adminButton.primary} mt-5`}>
              Add class
            </Link>
          )}
        </div>
      ) : (
        <ul className={`divide-y divide-[#eef1f5] ${busy ? "opacity-60" : ""}`}>
          {visible.map((row) => (
            <li key={row.id} className="flex flex-wrap items-center gap-4 px-4 py-4 sm:flex-nowrap">
              <div aria-hidden className="w-14 shrink-0 overflow-hidden rounded-lg border border-[#e3e8ee] text-center">
                <p className="bg-brand py-0.5 text-[0.65rem] font-bold uppercase tracking-wider text-white">
                  {formatDay(row.startDate, { month: "short" })}
                </p>
                <p className="py-1 text-xl font-bold text-ink">
                  {formatDay(row.startDate, { day: "numeric" })}
                </p>
              </div>

              <div className="min-w-0 flex-1">
                <Link
                  href={`/admin/classes/edit?id=${row.id}`}
                  className="font-bold text-ink hover:underline"
                >
                  {row.title}
                </Link>
                <p className="mt-0.5 text-sm text-muted">
                  {formatRange(row.startDate, row.endDate)} · {formatTime(row.startTime)} to{" "}
                  {formatTime(row.endTime)} ET
                </p>
                <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
                    {row.format === "livestream" ? (
                      <VideoCameraIcon size={15} aria-hidden />
                    ) : (
                      <MapPinIcon size={15} aria-hidden />
                    )}
                    {row.format === "livestream" ? "Livestream" : row.location || "Classroom"}
                  </span>
                  <span>{row.seats} seats</span>
                  <span>{formatMoney(row.price)}</span>
                </p>
              </div>

              <div className="flex w-full items-center justify-between gap-1 sm:w-auto">
                <span
                  className={`mr-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ${
                    row.published ? "bg-[#e6f4ea] text-[#1e6b37]" : row.cancelled ? "bg-[#fbeaea] text-danger" : "bg-mist text-muted"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`size-1.5 rounded-full ${row.published ? "bg-[#2e9e55]" : "bg-stroke"}`}
                  />
                  {row.published ? "Published" : row.cancelled ? "Cancelled" : "Draft"}
                </span>
                <div className="flex items-center">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => startBusy(() => setPublished(row.id, !row.published))}
                    aria-label={row.published ? "Unpublish" : "Publish"}
                    title={row.published ? "Unpublish" : "Publish"}
                    className={adminButton.icon}
                  >
                    {row.published ? <EyeSlashIcon size={18} /> : <EyeIcon size={18} />}
                  </button>
                  <Link
                    href={`/admin/classes/edit?id=${row.id}`}
                    aria-label="Edit"
                    title="Edit"
                    className={adminButton.icon}
                  >
                    <PencilSimpleIcon size={18} />
                  </Link>
                  <Link
                    href={`/admin/classes/new?from=${row.id}`}
                    aria-label="Duplicate"
                    title="Duplicate"
                    className={adminButton.icon}
                  >
                    <CopyIcon size={18} />
                  </Link>
                  {row.cancelled || row.past ? null : (
                    <ConfirmButton
                      action={() => cancelClass(row.id)}
                      title="Cancel this class?"
                      text="It comes off the website and everyone signed up gets a cancellation email."
                      confirmLabel="Cancel class"
                      label="Cancel class"
                      className={`${adminButton.icon} hover:!text-danger`}
                    >
                      <ProhibitIcon size={18} />
                    </ConfirmButton>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setDoomed(row);
                      dialog.current?.showModal();
                    }}
                    aria-label="Delete"
                    title="Delete"
                    className={`${adminButton.icon} hover:!text-danger`}
                  >
                    <TrashIcon size={18} />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      <dialog
        ref={dialog}
        aria-labelledby="delete-title"
        className="m-auto w-[min(26rem,calc(100vw-2rem))] rounded-xl border border-[#e3e8ee] p-6 shadow-2xl backdrop:bg-ink/40"
      >
        <h2 id="delete-title" className="text-lg font-bold text-ink">
          Delete this class?
        </h2>
        <p className="mt-2 text-sm text-muted">
          {doomed
            ? `${doomed.title}, ${formatRange(doomed.startDate, doomed.endDate)}. This cannot be undone.`
            : ""}
        </p>
        <div className="mt-6 flex justify-end gap-2">
          <button type="button" autoFocus onClick={() => dialog.current?.close()} className={adminButton.secondary}>
            Keep it
          </button>
          <button
            type="button"
            onClick={() => {
              dialog.current?.close();
              if (doomed) startBusy(() => removeClass(doomed.id));
            }}
            className={adminButton.danger}
          >
            Delete class
          </button>
        </div>
      </dialog>
    </section>
  );
}
