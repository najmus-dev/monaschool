"use client";

import {
  CircleNotchIcon,
  EyeIcon,
  EyeSlashIcon,
  LockSimpleIcon,
  UserIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react/ssr";
import { startTransition, useActionState, useState } from "react";
import { login } from "@/app/admin/actions";
import { adminButton, adminField, adminLabel } from "./styles";

const iconInField =
  "pointer-events-none absolute left-3 top-1/2 size-[1.1rem] -translate-y-1/2 text-[#93a1af]";

export function LoginForm() {
  const [state, action, pending] = useActionState(login, {});
  const [show, setShow] = useState(false);
  const [capsOn, setCapsOn] = useState(false);

  return (
    <form
      action={action}
      // Submitting this way keeps what was typed when the password is wrong.
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(() => action(data));
      }}
      className="mt-8 space-y-5"
    >
      {state.error ? (
        <p
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-danger/25 bg-danger/5 px-3.5 py-3 text-sm font-semibold text-danger"
        >
          <WarningCircleIcon size={18} weight="fill" className="mt-px shrink-0" aria-hidden />
          {state.error}
        </p>
      ) : null}

      <div>
        <label htmlFor="username" className={adminLabel}>
          Username
        </label>
        <div className="relative mt-1.5">
          <UserIcon className={iconInField} aria-hidden />
          <input
            id="username"
            name="username"
            required
            autoFocus
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            className={`${adminField} !mt-0 !h-12 !pl-10`}
          />
        </div>
      </div>

      <div>
        <label htmlFor="password" className={adminLabel}>
          Password
        </label>
        <div className="relative mt-1.5">
          <LockSimpleIcon className={iconInField} aria-hidden />
          <input
            id="password"
            name="password"
            type={show ? "text" : "password"}
            required
            autoComplete="current-password"
            onKeyUp={(event) => setCapsOn(event.getModifierState("CapsLock"))}
            onBlur={() => setCapsOn(false)}
            className={`${adminField} !mt-0 !h-12 !pl-10 !pr-12`}
          />
          <button
            type="button"
            onClick={() => setShow((value) => !value)}
            aria-label={show ? "Hide password" : "Show password"}
            className={`${adminButton.icon} absolute right-1.5 top-1/2 -translate-y-1/2`}
          >
            {show ? <EyeSlashIcon size={18} /> : <EyeIcon size={18} />}
          </button>
        </div>
        {capsOn ? (
          <p className="mt-1.5 text-sm font-semibold text-price">Caps Lock is on.</p>
        ) : null}
      </div>

      <label className="flex items-center gap-2.5 text-sm text-ink">
        <input type="checkbox" name="remember" className="size-4 accent-[#002448]" />
        Keep me signed in for 30 days
      </label>

      <button type="submit" disabled={pending} className={`${adminButton.primary} !h-12 w-full`}>
        {pending ? (
          <>
            <CircleNotchIcon size={18} className="animate-spin" aria-hidden />
            Signing in...
          </>
        ) : (
          "Sign in"
        )}
      </button>
    </form>
  );
}
