import { CalendarCheck, Phone } from "lucide-react";
import { site } from "@/content/site";
import { formatLocal, telHref } from "@/lib/phone";
import { TrackedLink } from "./TrackedLink";
import { BookAppointmentLink } from "./BookAppointmentLink";

export function CtaBand() {
  return (
    <section aria-labelledby="cta-title" className="bg-brand-800">
      <div className="container-page flex flex-col items-start gap-6 py-12 sm:py-16 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 id="cta-title" className="text-2xl text-white sm:text-3xl">
            Need care? We are open 24 hours a day.
          </h2>
          <p className="mt-2 text-lg text-brand-100">
            Call our 24/7 medical call centre or book a specialist clinic appointment.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <BookAppointmentLink location="cta_band" className="btn-white">
            <CalendarCheck aria-hidden="true" className="size-5" />
            Book an Appointment
          </BookAppointmentLink>
          <TrackedLink
            event="call_click"
            location="cta_band"
            href={telHref(site.contact.phone)}
            className="btn border-2 border-white text-white hover:bg-white/10"
          >
            <Phone aria-hidden="true" className="size-5" />
            {formatLocal(site.contact.phone)}
          </TrackedLink>
        </div>
      </div>
    </section>
  );
}
