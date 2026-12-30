"use client";

import { useRef, useTransition, type ReactNode } from "react";
import { adminButton } from "./styles";

/** A button that asks first. */
export function ConfirmButton({
  action,
  title,
  text,
  confirmLabel,
  className,
  label,
  children,
}: {
  action: () => Promise<void>;
  title: string;
  text: string;
  confirmLabel: string;
  className: string;
  label?: string;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [busy, start] = useTransition();
  return (
    <>
      <button type="button" aria-label={label} title={label} disabled={busy} className={className} onClick={() => dialog.current?.showModal()}>
        {children}
      </button>
      <dialog ref={dialog} className="m-auto w-[min(26rem,calc(100vw-2rem))] rounded-xl border border-[#e3e8ee] p-6 text-left shadow-2xl backdrop:bg-ink/40">
        <h2 className="text-lg font-bold text-ink">{title}</h2>
        <p className="mt-2 text-sm text-muted">{text}</p>
        <div className="mt-6 flex justify-end gap-2">
          <button type="button" autoFocus onClick={() => dialog.current?.close()} className={adminButton.secondary}>
            Keep it
          </button>
          <button
            type="button"
            className={adminButton.danger}
            onClick={() => {
              dialog.current?.close();
              start(action);
            }}
          >
            {confirmLabel}
          </button>
        </div>
      </dialog>
    </>
  );
}
