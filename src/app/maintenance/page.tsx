import type { Metadata } from "next";
import { Clock3, MapPin, Phone } from "lucide-react";
import { site } from "@/content/site";
import { formatLocal, telHref, whatsappHref } from "@/lib/phone";
import { TrackedLink } from "@/components/TrackedLink";
import { WhatsAppIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Scheduled Maintenance",
  description: "Summerfield Medical Centre is carrying out scheduled website maintenance. Our hospital remains open 24/7.",
  robots: { index: false, follow: false },
};

export default function MaintenancePage() {
  return (
    <section className="container-page flex min-h-[55vh] items-center justify-center py-12 sm:py-16">
      <div className="w-full max-w-3xl rounded-3xl border border-brand-100 bg-gradient-to-br from-brand-50 via-white to-white p-7 shadow-sm sm:p-12">
        <div className="inline-flex items-center gap-2 rounded-full bg-brand-100 px-4 py-2 text-sm font-extrabold uppercase tracking-wider text-brand-800">
          <Clock3 aria-hidden="true" className="size-4" /> Scheduled maintenance
        </div>
        <h1 className="mt-6 text-3xl sm:text-5xl">We&rsquo;ll be back soon.</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted sm:text-xl">
          We&rsquo;re making improvements to our website. Summerfield Medical Centre remains open 24 hours a day, 7 days a week.
          For care or assistance, please call or WhatsApp our team.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <TrackedLink
            event="call_click"
            location="maintenance"
            href={telHref(site.contact.emergencyPhone)}
            className="btn-primary"
          >
            <Phone aria-hidden="true" className="size-5" />
            Call {formatLocal(site.contact.emergencyPhone)}
          </TrackedLink>
          <TrackedLink
            event="whatsapp_click"
            location="maintenance"
            href={whatsappHref(site.contact.whatsapp, "Hello Summerfield Medical Centre, I need assistance while your website is under maintenance.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp"
          >
            <WhatsAppIcon />
            Chat on WhatsApp
          </TrackedLink>
        </div>

        <p className="mt-8 flex items-start gap-2 border-t border-brand-100 pt-5 text-muted">
          <MapPin aria-hidden="true" className="mt-1 size-5 shrink-0 text-brand-600" />
          <span>
            {site.address.street}, {site.address.area}, {site.address.locality}. {site.hours}.
          </span>
        </p>
      </div>
    </section>
  );
}
