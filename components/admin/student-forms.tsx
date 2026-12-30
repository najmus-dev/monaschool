"use client";

import { EnvelopeSimpleIcon, TrashIcon } from "@phosphor-icons/react/ssr";
import { startTransition, useActionState, useState, useTransition, type FormEvent } from "react";
import { addStudent, removeStudent, sendLoginLink, updateStudent, type StudentState } from "@/app/admin/students/actions";
import { bookStatuses, paymentMethods, statuses, statusLabels } from "@/lib/crm-options";
import type { Registration } from "@/lib/registrations";
import { ConfirmButton } from "./confirm-button";
import { adminButton, adminCard, adminField, adminLabel } from "./styles";

function Message({ state }: { state: StudentState }) {
  if (state.error) return <p role="alert" className="text-sm font-semibold text-danger">{state.error}</p>;
  if (state.ok) return <p role="status" className="text-sm font-semibold text-[#1e6b37]">{state.ok}</p>;
  return null;
}

// Submitting this way keeps what was typed.
const submitWith = (action: (data: FormData) => void) => (event: FormEvent<HTMLFormElement>) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  startTransition(() => action(data));
};

export function StudentEditor({ student }: { student: Omit<Registration, "createdAt" | "acknowledgedPolicyAt"> }) {
  const [state, action, pending] = useActionState(updateStudent, {});
  return (
    <form action={action} onSubmit={submitWith(action)} className={`${adminCard} grid gap-4 p-5 sm:grid-cols-2 sm:p-6`}>
      <input type="hidden" name="id" value={student.id} />
      <label className={adminLabel}>
        Name
        <input name="name" required defaultValue={student.name} className={adminField} />
      </label>
      <label className={adminLabel}>
        Phone
        <input name="phone" defaultValue={student.phone} className={adminField} />
      </label>
      <label className={adminLabel}>
        Status
        <select name="status" defaultValue={student.status} className={adminField}>
          {statuses.map((key) => <option key={key} value={key}>{statusLabels[key]}</option>)}
        </select>
      </label>
      <label className={adminLabel}>
        Book
        <select name="bookStatus" defaultValue={student.bookStatus} className={adminField}>
          {bookStatuses.map((value) => <option key={value}>{value}</option>)}
        </select>
      </label>
      <label className={adminLabel}>
        Payment method
        <select name="paymentMethod" defaultValue={student.paymentMethod} className={adminField}>
          <option value="">Not paid yet</option>
          {paymentMethods.map((value) => <option key={value}>{value}</option>)}
        </select>
      </label>
      <label className={adminLabel}>
        Amount paid (USD)
        <input name="amountPaid" type="number" min={0} step="0.01" defaultValue={student.amountPaid || ""} className={adminField} />
      </label>
      <label className={adminLabel}>
        Paid on
        <input name="paidOn" type="date" defaultValue={student.paidOn} className={adminField} />
      </label>
      <p className="self-end pb-2 text-sm text-muted">Do not write card numbers here.</p>
      <label className={`${adminLabel} sm:col-span-2`}>
        Private notes
        <textarea name="adminNotes" rows={4} defaultValue={student.adminNotes} className={`${adminField} !h-auto py-2.5`} />
      </label>
      <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
        <button type="submit" disabled={pending} className={adminButton.primary}>
          {pending ? "Saving..." : "Save changes"}
        </button>
        <Message state={state} />
      </div>
    </form>
  );
}

export function StudentActions({ id, name }: { id: string; name: string }) {
  const [state, setState] = useState<StudentState>({});
  const [pending, start] = useTransition();
  return (
    <div className="space-y-2">
      <button type="button" disabled={pending} onClick={() => start(async () => setState(await sendLoginLink(id)))} className={`${adminButton.secondary} w-full`}>
        <EnvelopeSimpleIcon size={16} aria-hidden />
        {pending ? "Sending..." : "Email login link"}
      </button>
      <ConfirmButton
        action={() => removeStudent(id)}
        title="Delete this signup?"
        text={`${name} will be removed from this class. To keep the record, set the status to Cancelled instead.`}
        confirmLabel="Delete"
        className={`${adminButton.secondary} w-full !text-danger`}
      >
        <TrashIcon size={16} aria-hidden />
        Delete signup
      </ConfirmButton>
      <Message state={state} />
    </div>
  );
}

export function AddStudentForm({ classes }: { classes: { id: string; label: string }[] }) {
  const [state, action, pending] = useActionState(addStudent, {});
  return (
    <form action={action} onSubmit={submitWith(action)} className={`${adminCard} mt-6 grid max-w-2xl gap-4 p-5 sm:grid-cols-2 sm:p-6`}>
      <label className={`${adminLabel} sm:col-span-2`}>
        Class
        <select name="classId" required className={adminField}>
          <option value="">Choose a class</option>
          {classes.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
        </select>
      </label>
      <label className={adminLabel}>Name<input name="name" required className={adminField} /></label>
      <label className={adminLabel}>Phone<input name="phone" type="tel" className={adminField} /></label>
      <label className={`${adminLabel} sm:col-span-2`}>Email<input name="email" type="email" required className={adminField} /></label>
      <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
        <button type="submit" disabled={pending} className={adminButton.primary}>{pending ? "Adding..." : "Add student"}</button>
        <Message state={state} />
      </div>
    </form>
  );
}
