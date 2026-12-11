import { EnvelopeSimpleIcon, PhoneIcon } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

const exploreLinks = [
  { label: "Florida Real Estate Education", href: "/florida-real-estate" },
  { label: "Professional Development", href: "/professional-development" },
  { label: "International Business", href: "/international-business" },
  {
    label: "Corporate Training",
    href: "/contact?interest=group-lectures",
  },
] as const;

const studentLinks = [
  {
    label: "Student Login",
    href: site.ui.studentLoginHref,
    external: true,
  },
  { label: "Licensing Guide", href: "/license" },
  { label: "Frequently Asked Questions", href: "/faq" },
  { label: "Student Policies", href: "/student-policies" },
  { label: "Student Support", href: "/contact?interest=technical" },
] as const;

const aboutLinks = [
  { label: "Our Mission", href: "/about" },
  { label: "Founder", href: "/about#founder" },
  { label: "Join Our Faculty", href: "/instructors/apply" },
  { label: "Partner With Us", href: "/contact?interest=partnerships" },
  { label: "Contact Us", href: "/contact" },
] as const;

const legalLinks = [
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Refund & Cancellation Policy", href: "/refund" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Student Enrollment Agreement", href: "/enrollment-agreement" },
  { label: "Cookie Policy", href: "/cookies" },
  { label: "Accessibility", href: "/student-policies#accessibility" },
] as const;

function FooterLink({
  href,
  children,
  external,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  const className =
    "inline-flex min-h-9 items-center text-[0.95rem] font-medium text-black transition-colors hover:text-black/55 md:min-h-0 md:py-0.5";

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

function LinkColumn({
  title,
  links,
}: {
  title: string;
  links: readonly {
    label: string;
    href: string;
    external?: boolean;
  }[];
}) {
  return (
    <div>
      <h2 className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-black/40">
        {title}
      </h2>
      <ul className="mt-2.5 grid gap-1 md:mt-3 md:gap-1.5">
        {links.map((link) => (
          <li key={link.label}>
            <FooterLink href={link.href} external={link.external}>
              {link.label}
            </FooterLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative mt-auto bg-[#001830]">
      <div className="relative mx-auto max-w-[92rem] px-3 py-3 sm:px-4 lg:px-5">
        <div className="rounded-[1.75rem] bg-white px-6 pb-8 pt-10 sm:rounded-[2rem] sm:px-10 sm:pb-9 sm:pt-11 md:px-14 md:pb-10 md:pt-12">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-14">
            <div className="shrink-0 lg:max-w-[17rem]">
              <Link
                href="/"
                className="inline-flex"
                aria-label={`${site.school.name}, home`}
              >
                <Image
                  src={site.school.logoSrc}
                  alt={site.school.logoAlt}
                  width={400}
                  height={244}
                  unoptimized
                  className="h-auto w-full max-w-[12.5rem] object-contain object-left sm:max-w-[14.5rem] md:max-w-[16rem]"
                />
              </Link>
              <p className="mt-4 text-[0.95rem] font-semibold text-[#001830]">
                {site.school.shortName}
              </p>
              <p className="mt-1 text-[0.88rem] leading-6 text-black/60">
                {site.school.tagline}
              </p>
              <div className="mt-4 flex flex-col gap-2">
                <a
                  href={`tel:${site.school.phoneTel}`}
                  className="inline-flex items-center gap-2 text-[0.88rem] font-medium text-black/65 transition-colors hover:text-black"
                >
                  <PhoneIcon size={16} weight="regular" aria-hidden />
                  {site.school.phoneDisplay}
                </a>
                <a
                  href={`mailto:${site.school.email}`}
                  className="inline-flex items-center gap-2 text-[0.88rem] font-medium text-black/65 transition-colors hover:text-black"
                >
                  <EnvelopeSimpleIcon size={16} weight="regular" aria-hidden />
                  {site.school.email}
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:gap-x-10 md:grid-cols-4 md:gap-x-8 lg:gap-x-10">
              <LinkColumn title="Explore Our Programs" links={exploreLinks} />
              <LinkColumn title="Student Resources" links={studentLinks} />
              <LinkColumn title="About REIB" links={aboutLinks} />
              <div>
                <h2 className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-black/40">
                  Legal &amp; Policies
                </h2>
                <ul className="mt-2.5 grid gap-1 md:mt-3 md:gap-1.5">
                  {legalLinks.map((link) => (
                    <li key={link.label}>
                      <FooterLink href={link.href}>{link.label}</FooterLink>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-black/10 pt-5 text-[0.78rem] leading-5 text-black/50 sm:mt-9 md:mt-10 md:pt-6">
            <p className="font-semibold text-black/65">
              Florida Licensed Real Estate School
            </p>
            <p className="mt-1.5">
              School License No. {site.school.dbprLicenseNumber}
            </p>
            <p className="mt-1.5 max-w-3xl">{site.school.operatingEntity}</p>
            <p className="mt-1.5">
              {site.school.city}, Florida, USA
            </p>
            <p className="mt-3">
              © 2026 {site.school.shortName}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
