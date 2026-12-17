import Image from "next/image";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/content/site";
import { servicesByCategory } from "@/content/services";
import { formatLocal, telHref, whatsappHref } from "@/lib/phone";
import { WhatsAppIcon } from "./Icons";
import { navItems } from "./nav";
import { BookAppointmentLink } from "./BookAppointmentLink";

export function Footer() {
  return (
    <footer className="bg-brand-900 text-brand-100">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="inline-block rounded-2xl bg-white p-3">
            <Image src="/images/logo-full.webp" alt="Summerfield Medical Centre" width={180} height={132} loading="lazy" />
          </div>
          <p className="mt-4 text-sm font-bold uppercase tracking-widest text-brand-200">{site.tagline}</p>
        </div>

        <div>
          <h2 className="text-lg text-white">Visit or call</h2>
          <ul className="mt-4 space-y-3 text-[0.95rem]">
            <li className="flex gap-3">
              <MapPin aria-hidden="true" className="mt-1 size-5 shrink-0 text-brand-200" />
              <span>
                {site.address.street}, {site.address.area}, {site.address.locality}, {site.address.countryName}
              </span>
            </li>
            <li className="flex gap-3">
              <Clock aria-hidden="true" className="mt-1 size-5 shrink-0 text-brand-200" />
              <span>{site.hours}</span>
            </li>
            <li className="flex gap-3">
              <Phone aria-hidden="true" className="mt-1 size-5 shrink-0 text-brand-200" />
              <a href={telHref(site.contact.phone)} className="font-semibold text-white underline">
                {formatLocal(site.contact.phone)}
              </a>
            </li>
            <li className="flex gap-3">
              <WhatsAppIcon className="mt-1 size-5 shrink-0 text-brand-200" />
              <a href={whatsappHref(site.contact.whatsapp)} target="_blank" rel="noopener noreferrer" className="font-semibold text-white underline">
                WhatsApp us
              </a>
            </li>
            <li className="flex gap-3">
              <Mail aria-hidden="true" className="mt-1 size-5 shrink-0 text-brand-200" />
              <a href={`mailto:${site.contact.email}`} className="break-all text-white underline">
                {site.contact.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg text-white">Specialist clinics</h2>
          <ul className="mt-4 space-y-2 text-[0.95rem]">
            {servicesByCategory("appointment").map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="text-brand-100 no-underline hover:text-white hover:underline">
                  {s.name.replace(/ \(.*\)$/, "")}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/clinic-schedule" className="font-semibold text-white underline">
                See clinic days →
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg text-white">Explore</h2>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-[0.95rem] lg:grid-cols-1">
            {navItems.slice(1).map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-brand-100 no-underline hover:text-white hover:underline">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <BookAppointmentLink location="footer" className="text-brand-100 no-underline hover:text-white hover:underline">
                Book Appointment
              </BookAppointmentLink>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>© {site.name}. Licensed health facility, Kumasi, Ghana.</p>
          <ul className="flex gap-4">
            <li>
              <Link href="/privacy" className="text-brand-100 underline hover:text-white">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/cookies" className="text-brand-100 underline hover:text-white">
                Cookie Policy
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
