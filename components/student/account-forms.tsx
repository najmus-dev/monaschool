"use client";

import { EyeIcon, EyeSlashIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { startTransition, useActionState, useState, type ComponentProps, type FormEvent } from "react";
import {
  changePassword,
  forgotPassword,
  saveProfile,
  setPassword,
  studentLogin,
  type AccountState,
} from "@/app/student/actions";
import { buttonClass } from "@/components/button-styles";

// Same field look as the contact form.
const fieldClass =
  "mt-2 box-border h-11 w-full rounded-[var(--radius-control)] border border-[#d6d0c6] bg-white px-3.5 text-[0.95rem] font-normal normal-case tracking-normal text-[#222222] outline-none transition-[border-color] focus:border-[#222222]";
const labelClass = "block text-[0.7rem] font-bold uppercase tracking-[0.08em] text-[#746C66]";
const linkClass = "text-sm font-semibold text-ink underline underline-offset-2";

function useKeptForm(
  serverAction: (state: AccountState, form: FormData) => Promise<AccountState>,
) {
  const [state, action, pending] = useActionState(serverAction, {});
  return {
    state,
    pending,
    form: {
      action,
      // Submitting this way keeps what was typed when there is an error.
      onSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(() => action(data));
      },
      className: "grid gap-4",
    },
  };
}

function PasswordField({ label, ...props }: ComponentProps<"input"> & { label: string }) {
  const [show, setShow] = useState(false);
  return (
    <label className={labelClass}>
      {label}
      <span className="relative block">
        <input {...props} type={show ? "text" : "password"} required className={`${fieldClass} !pr-12`} />
        <button
          type="button"
          onClick={() => setShow((value) => !value)}
          aria-label={show ? "Hide password" : "Show password"}
          className="absolute bottom-0 right-0 flex size-11 items-center justify-center text-[#746C66]"
        >
          {show ? <EyeSlashIcon size={18} /> : <EyeIcon size={18} />}
        </button>
      </span>
    </label>
  );
}

function Outcome({ state }: { state: AccountState }) {
  if (state.error) return <p role="alert" className="text-sm font-semibold text-danger">{state.error}</p>;
  if (state.ok) return <p role="status" className="text-sm font-semibold text-[#1e6b37]">{state.ok}</p>;
  return null;
}

function Submit({ pending, children }: { pending: boolean; children: string }) {
  return (
    <button type="submit" disabled={pending} className={`${buttonClass.base} ${buttonClass.primary} justify-self-start disabled:opacity-60`}>
      {pending ? "Please wait..." : children}
    </button>
  );
}

export function LoginForm() {
  const { state, pending, form } = useKeptForm(studentLogin);
  return (
    <form {...form}>
      <Outcome state={state} />
      <label className={labelClass}>
        Email
        <input name="email" type="email" required autoComplete="username" className={fieldClass} />
      </label>
      <PasswordField label="Password" name="password" autoComplete="current-password" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="flex items-center gap-2 text-sm text-ink">
          <input type="checkbox" name="remember" className="size-4 accent-[#002448]" />
          Remember me
        </label>
        <Link href="/student/forgot" className={linkClass}>Forgot or need a password?</Link>
      </div>
      <Submit pending={pending}>Sign in</Submit>
    </form>
  );
}

export function ForgotForm() {
  const { state, pending, form } = useKeptForm(forgotPassword);
  return (
    <form {...form}>
      <Outcome state={state} />
      <label className={labelClass}>
        Email you signed up with
        <input name="email" type="email" required autoComplete="email" className={fieldClass} />
      </label>
      <Submit pending={pending}>Email me a link</Submit>
      <Link href="/student/login" className={linkClass}>Back to sign in</Link>
    </form>
  );
}

export function SetPasswordForm({ token }: { token: string }) {
  const { state, pending, form } = useKeptForm(setPassword);
  return (
    <form {...form}>
      <Outcome state={state} />
      <input type="hidden" name="token" value={token} />
      <PasswordField label="New password (8 characters or more)" name="password" minLength={8} autoComplete="new-password" />
      <PasswordField label="Type it again" name="confirm" minLength={8} autoComplete="new-password" />
      <Submit pending={pending}>Save password</Submit>
      <Link href="/student/forgot" className={linkClass}>Ask for a new link</Link>
    </form>
  );
}

export function ProfileForm({ name, phone }: { name: string; phone: string }) {
  const { state, pending, form } = useKeptForm(saveProfile);
  return (
    <form {...form}>
      <label className={labelClass}>Name<input name="name" required defaultValue={name} className={fieldClass} /></label>
      <label className={labelClass}>Phone<input name="phone" type="tel" defaultValue={phone} className={fieldClass} /></label>
      <Outcome state={state} />
      <Submit pending={pending}>Save</Submit>
    </form>
  );
}

export function PasswordChangeForm() {
  const { state, pending, form } = useKeptForm(changePassword);
  return (
    <form {...form}>
      <PasswordField label="Current password" name="current" autoComplete="current-password" />
      <PasswordField label="New password" name="password" minLength={8} autoComplete="new-password" />
      <PasswordField label="Type it again" name="confirm" minLength={8} autoComplete="new-password" />
      <Outcome state={state} />
      <Submit pending={pending}>Change password</Submit>
    </form>
  );
}
