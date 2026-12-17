import Link from "next/link";
import { CalendarCheck, Phone } from "lucide-react";
import { site } from "@/content/site";
import { formatLocal, telHref } from "@/lib/phone";
import { EmergencyBanner } from "./EmergencyBanner";
import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";
import { navItems } from "./nav";
import { TrackedLink } from "./TrackedLink";
import { BookAppointmentLink } from "./BookAppointmentLink";

export function Header() {
  return (
    <header className="sticky top-0 z-40 shadow-sm">
      <EmergencyBanner />
      <div className="border-b border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-20 lg:px-8">
          <Logo />
          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="rounded-full px-3 py-2 text-[0.95rem] font-semibold whitespace-nowrap text-ink no-underline hover:bg-brand-50 hover:text-brand-700"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="hidden items-center gap-2 md:flex">
            <TrackedLink
              event="call_click"
              location="header"
              href={telHref(site.contact.phone)}
              className="btn px-3 whitespace-nowrap text-brand-700 hover:bg-brand-50"
            >
              <Phone aria-hidden="true" className="size-5" />
              <span className="sr-only">Call us </span>
              <span className="sr-only 2xl:not-sr-only">{formatLocal(site.contact.phone)}</span>
            </TrackedLink>
            <BookAppointmentLink location="header" className="btn-primary px-5 whitespace-nowrap">
              <CalendarCheck aria-hidden="true" className="size-5" />
              Book Appointment
            </BookAppointmentLink>
          </div>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
