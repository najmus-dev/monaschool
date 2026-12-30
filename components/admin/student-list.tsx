"use client";

import { MagnifyingGlassIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { useState } from "react";
import { statuses, statusLabels, statusStyles, type Status } from "@/lib/crm-options";
import { adminCard, adminField } from "./styles";

export type StudentRow = {
  id: string;
  name: string;
  email: string;
  phone: string;
  course: string;
  classId: string;
  classLabel: string;
  status: Status;
  paid: string;
  added: string;
};

export function StudentList({ rows }: { rows: StudentRow[] }) {
  const [status, setStatus] = useState<Status | "all">("all");
  const [classId, setClassId] = useState("");
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const visible = rows.filter(
    (row) =>
      (status === "all" || row.status === status) &&
      (!classId || row.classId === classId) &&
      `${row.name} ${row.email} ${row.phone}`.toLowerCase().includes(search),
  );
  const classes = [...new Map(rows.map((r) => [r.classId, `${r.course}, ${r.classLabel}`]))];

  return (
    <section className={`${adminCard} mt-6 overflow-hidden`}>
      <div className="flex flex-wrap gap-1 border-b border-[#e3e8ee] px-4 py-3" role="group" aria-label="Filter by status">
        {(["all", ...statuses] as const).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={status === key}
            onClick={() => setStatus(key)}
            className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition ${status === key ? "bg-band text-ink" : "text-muted hover:text-ink"}`}
          >
            {key === "all" ? "All" : statusLabels[key]}
            <span className="ml-1.5 text-xs text-muted">
              {key === "all" ? rows.length : rows.filter((r) => r.status === key).length}
            </span>
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-3 border-b border-[#e3e8ee] px-4 py-3">
        <div className="relative min-w-52 flex-1">
          <MagnifyingGlassIcon aria-hidden className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#93a1af]" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search name, email or phone"
            aria-label="Search students"
            className={`${adminField} !mt-0 !h-10 !pl-9`}
          />
        </div>
        <select value={classId} onChange={(event) => setClassId(event.target.value)} aria-label="Filter by class" className={`${adminField} !mt-0 !h-10 sm:!w-80`}>
          <option value="">All classes</option>
          {classes.map(([id, label]) => (
            <option key={id} value={id}>{label}</option>
          ))}
        </select>
      </div>

      {visible.length === 0 ? (
        <p className="px-6 py-16 text-center text-sm text-muted">
          {rows.length === 0 ? "No students yet. Website signups appear here." : "No students match these filters."}
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[40rem] text-left text-sm">
            <thead className="bg-[#f7f9fb] text-xs uppercase tracking-wider text-muted">
              <tr>
                {["Student", "Class", "Status", "Paid", "Signed up"].map((head) => (
                  <th key={head} scope="col" className="px-4 py-2.5 font-bold">{head}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eef1f5]">
              {visible.map((row) => (
                <tr key={row.id} className="relative hover:bg-[#f7f9fb]">
                  <td className="px-4 py-3">
                    {/* The stretched link makes the whole row clickable. */}
                    <Link href={`/admin/students/view?id=${row.id}`} className="font-bold text-ink after:absolute after:inset-0">
                      {row.name}
                    </Link>
                    <p className="text-muted">{row.email}</p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-ink">{row.course}</p>
                    <p className="text-muted">{row.classLabel}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-bold ${statusStyles[row.status]}`}>
                      {statusLabels[row.status]}
                    </span>
                  </td>
                  <td className="px-4 py-3 tabular-nums text-ink">{row.paid}</td>
                  <td className="px-4 py-3 text-muted">{row.added}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
