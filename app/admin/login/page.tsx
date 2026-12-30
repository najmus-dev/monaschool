import { ArrowLeftIcon } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import Link from "next/link";
import { LoginForm } from "@/components/admin/login-form";
import { site } from "@/content/site";

export default function AdminLoginPage() {
  return (
    <div className="grid min-h-screen bg-white lg:grid-cols-[1.05fr_1fr]">
      <aside className="relative hidden overflow-hidden bg-brand lg:block">
        <Image
          src="/images/classroom.jpg"
          alt=""
          fill
          priority
          sizes="50vw"
          className="object-cover opacity-35"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,24,48,0.35)_0%,rgba(0,24,48,0.95)_100%)]"
        />
        <div className="relative flex h-full flex-col justify-end p-12 text-white">
          <span aria-hidden className="h-1 w-12 rounded-full bg-accent" />
          <p className="mt-5 max-w-md text-3xl font-bold leading-tight">
            Run your classes and students from one place.
          </p>
          <p className="mt-3 max-w-md text-white/75">
            Schedule Zoom and in-person classes for REIB Institute.
          </p>
        </div>
      </aside>

      <div className="flex flex-col px-5 py-8 sm:px-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 self-start text-sm font-semibold text-muted hover:text-ink"
        >
          <ArrowLeftIcon size={16} aria-hidden />
          Back to the website
        </Link>

        <div className="m-auto w-full max-w-sm py-10">
          <Image
            src={site.school.logoSrc}
            alt={site.school.logoAlt}
            width={220}
            height={110}
            priority
            className="h-auto w-44"
          />
          <h1 className="mt-8 text-[1.75rem] font-bold tracking-tight text-ink">
            Admin sign in
          </h1>
          <p className="mt-1.5 text-muted">Enter your details to continue.</p>
          <LoginForm />
          <p className="mt-6 text-center text-sm text-muted">
            Forgot your password? Ask your website team to reset it.
          </p>
        </div>
      </div>
    </div>
  );
}
