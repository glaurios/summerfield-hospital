import Link from "next/link";
import Image from "next/image";
import { CalendarCheck, Clock, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/content/site";
import { formatLocal, telHref, whatsappHref } from "@/lib/phone";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { MapEmbed } from "@/components/MapEmbed";
import { TrackedLink } from "@/components/TrackedLink";
import { WhatsAppIcon } from "@/components/Icons";
import { BookAppointmentLink } from "@/components/BookAppointmentLink";

export const metadata = pageMetadata({
  title: "Contact & Directions: Hospital in Ahodwo, Kumasi",
  description:
    "Find Summerfield Medical Centre on True Vine Street (from Royal Park Hotel), Ahodwo – Nhyieso Extension, Kumasi. Call or WhatsApp 24/7.",
  path: "/contact",
});

export default function ContactPage() {
  const directions =
    site.googleBusinessProfileUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapsEmbedQuery)}`;
  return (
    <>
      <PageHeader
        eyebrow="We're here 24/7"
        title="Contact & directions"
        intro="Call, WhatsApp or visit us any time, day or night."
        path="/contact"
        crumb="Contact"
      />
      <section className="container-page grid gap-10 py-12 lg:grid-cols-2">
        <div>
          <ul className="grid gap-4">
            <li className="card flex gap-4 p-5">
              <Phone aria-hidden="true" className="mt-1 size-6 shrink-0 text-brand-600" />
              <div>
                <h2 className="text-lg">Call (24/7 call centre)</h2>
                <TrackedLink event="call_click" location="contact" href={telHref(site.contact.phone)} className="text-xl font-extrabold text-brand-700 underline">
                  {formatLocal(site.contact.phone)}
                </TrackedLink>
              </div>
            </li>
            <li className="card flex gap-4 p-5">
              <WhatsAppIcon className="mt-1 size-6 shrink-0 text-whatsapp" />
              <div>
                <h2 className="text-lg">WhatsApp</h2>
                <TrackedLink
                  event="whatsapp_click"
                  location="contact"
                  href={whatsappHref(site.contact.whatsapp, "Hello Summerfield Medical Centre, I'd like some help.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xl font-extrabold text-whatsapp underline"
                >
                  Chat on WhatsApp
                </TrackedLink>
              </div>
            </li>
            <li className="card flex gap-4 p-5">
              <Mail aria-hidden="true" className="mt-1 size-6 shrink-0 text-brand-600" />
              <div>
                <h2 className="text-lg">Email</h2>
                <a href={`mailto:${site.contact.email}`} className="font-semibold break-all text-brand-700 underline">
                  {site.contact.email}
                </a>
              </div>
            </li>
            <li className="card flex gap-4 p-5">
              <MapPin aria-hidden="true" className="mt-1 size-6 shrink-0 text-brand-600" />
              <div>
                <h2 className="text-lg">Address</h2>
                <address className="not-italic">
                  {site.address.street}
                  <br />
                  {site.address.area}, {site.address.locality}
                  <br />
                  {site.address.region}, {site.address.countryName}
                </address>
                <p className="mt-1 text-muted">Ample, secure parking on site.</p>
              </div>
            </li>
            <li className="card flex gap-4 p-5">
              <Clock aria-hidden="true" className="mt-1 size-6 shrink-0 text-brand-600" />
              <div>
                <h2 className="text-lg">Opening hours</h2>
                <p>{site.hours}. Specialist clinics run on set days.</p>
                <Link href="/clinic-schedule" className="font-semibold text-brand-600 underline">
                  See the clinic schedule
                </Link>
              </div>
            </li>
          </ul>
          <BookAppointmentLink location="contact" className="btn-primary mt-6 w-full sm:w-auto">
            <CalendarCheck aria-hidden="true" className="size-5" /> Request an appointment
          </BookAppointmentLink>
        </div>
        <div className="grid h-fit gap-4">
          <MapEmbed query={site.mapsEmbedQuery} directionsUrl={directions} />
          <Image
            src="/images/street-view.webp"
            alt="Street view of the Summerfield Medical Centre gate and signboard"
            width={387}
            height={516}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="max-h-96 w-full rounded-2xl object-cover"
            loading="lazy"
          />
          <p className="text-sm text-muted">Look for our sign and white gate on True Vine Street, from Royal Park Hotel.</p>
        </div>
      </section>
    </>
  );
}
