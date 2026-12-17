import { Clock, Phone, Siren } from "lucide-react";
import Link from "next/link";
import { site } from "@/content/site";
import { formatLocal, telHref, whatsappHref } from "@/lib/phone";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { AppointmentForm } from "@/components/AppointmentForm";
import { WhatsAppIcon } from "@/components/Icons";
import { TrackedLink } from "@/components/TrackedLink";

export const metadata = pageMetadata({
  title: "Book an Appointment: Hospital in Ahodwo, Kumasi",
  description:
    "Request an appointment at Summerfield Medical Centre, Kumasi: specialist clinics, 24/7 primary care, scans and more. We'll confirm by phone or WhatsApp.",
  path: "/appointment",
});

export default function AppointmentPage() {
  return (
    <>
      <PageHeader
        eyebrow="Book an appointment"
        title="Request an appointment"
        intro="Tell us when you'd like to visit and our team will get back to you to confirm. Specialist clinics are by appointment."
        path="/appointment"
        crumb="Book Appointment"
      />
      <section className="container-page grid gap-8 pb-16 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <AppointmentForm />
        </div>
        <aside className="grid h-fit gap-4" aria-label="Other ways to reach us">
          <div className="rounded-2xl bg-emergency p-5 text-white">
            <h2 className="flex items-center gap-2 text-lg text-white">
              <Siren aria-hidden="true" className="size-5" /> Emergency?
            </h2>
            <p className="mt-1">Don&rsquo;t use this form. Call now or come straight in. We&rsquo;re open 24/7.</p>
            <a href={telHref(site.contact.emergencyPhone)} className="btn-white mt-3 w-full text-emergency">
              <Phone aria-hidden="true" className="size-5" /> {formatLocal(site.contact.emergencyPhone)}
            </a>
          </div>
          <div className="card p-5">
            <h2 className="text-lg">Prefer to talk?</h2>
            <div className="mt-3 grid gap-3">
              <TrackedLink event="call_click" location="appointment_aside" href={telHref(site.contact.phone)} className="btn-outline">
                <Phone aria-hidden="true" className="size-5" /> Call {formatLocal(site.contact.phone)}
              </TrackedLink>
              <TrackedLink
                event="whatsapp_click"
                location="appointment_aside"
                href={whatsappHref(site.contact.whatsapp, "Hello Summerfield, I'd like to book an appointment.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <WhatsAppIcon /> Book on WhatsApp
              </TrackedLink>
            </div>
          </div>
          <div className="card flex gap-3 p-5">
            <Clock aria-hidden="true" className="mt-1 size-5 shrink-0 text-brand-600" />
            <p>
              Specialist clinics run on set days.{" "}
              <Link href="/clinic-schedule" className="font-semibold text-brand-600 underline">
                See the clinic schedule
              </Link>
              . Online booking with live time slots is coming soon.
            </p>
          </div>
        </aside>
      </section>
    </>
  );
}
