"use client";

import {
  ArrowSquareOutIcon,
  CalendarDotsIcon,
  ChatCircleTextIcon,
  EnvelopeSimpleIcon,
  SignOutIcon,
  UsersIcon,
} from "@phosphor-icons/react/ssr";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { logout } from "@/app/admin/actions";
import { site } from "@/content/site";

const links = [
  { href: "/admin", label: "Classes", icon: CalendarDotsIcon },
  { href: "/admin/students", label: "Students", icon: UsersIcon },
  { href: "/admin/inquiries", label: "Inquiries", icon: ChatCircleTextIcon },
  { href: "/admin/subscribers", label: "Subscribers", icon: EnvelopeSimpleIcon },
];

const item =
  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent";

export function Sidebar() {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/admin"
      ? pathname === "/admin" || pathname.startsWith("/admin/classes")
      : pathname.startsWith(href);

  return (
    <aside className="border-b border-[#e3e8ee] bg-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-60 lg:shrink-0 lg:flex-col lg:border-b-0 lg:border-r">
      <Link href="/admin" className="flex items-center gap-3 px-5 py-4 lg:py-5">
        <Image
          src={site.school.logoSrc}
          alt={site.school.logoAlt}
          width={140}
          height={70}
          className="h-auto w-24 lg:w-28"
        />
        <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[0.7rem] font-bold uppercase tracking-wider text-ink">
          Admin
        </span>
      </Link>

      <nav aria-label="Admin" className="flex flex-wrap gap-1 px-3 pb-3 lg:flex-col">
        {links.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            aria-current={isActive(href) ? "page" : undefined}
            className={`${item} ${
              isActive(href)
                ? "bg-brand text-white"
                : "text-muted hover:bg-band hover:text-ink"
            }`}
          >
            <Icon size={18} aria-hidden />
            {label}
          </Link>
        ))}
      </nav>

      <div className="flex gap-1 px-3 pb-3 lg:mt-auto lg:flex-col lg:border-t lg:border-[#e3e8ee] lg:py-3">
        <Link href="/" className={`${item} text-muted hover:bg-band hover:text-ink`}>
          <ArrowSquareOutIcon size={18} aria-hidden />
          View website
        </Link>
        <form action={logout}>
          <button type="submit" className={`${item} w-full text-muted hover:bg-band hover:text-ink`}>
            <SignOutIcon size={18} aria-hidden />
            Sign out
          </button>
        </form>
      </div>
    </aside>
  );
}
