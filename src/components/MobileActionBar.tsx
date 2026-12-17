import { CalendarCheck, Phone } from "lucide-react";
import { site } from "@/content/site";
import { telHref, whatsappHref } from "@/lib/phone";
import { WhatsAppIcon } from "./Icons";
import { TrackedLink } from "./TrackedLink";
import { BookAppointmentLink } from "./BookAppointmentLink";

/** Fixed bottom bar on phones: Call · WhatsApp · Book. */
export function MobileActionBar() {
  const item = "flex flex-1 flex-col items-center justify-center gap-0.5 py-2 text-sm font-bold no-underline min-h-14";
  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-40 flex border-t border-slate-200 bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgba(0,0,0,0.08)] md:hidden"
    >
      <TrackedLink event="call_click" location="mobile_bar" href={telHref(site.contact.phone)} className={`${item} text-brand-700`}>
        <Phone aria-hidden="true" className="size-6" />
        Call
      </TrackedLink>
      <TrackedLink
        event="whatsapp_click"
        location="mobile_bar"
        href={whatsappHref(site.contact.whatsapp, "Hello Summerfield Medical Centre, I'd like some help.")}
        target="_blank"
        rel="noopener noreferrer"
        className={`${item} text-whatsapp`}
      >
        <WhatsAppIcon className="size-6" />
        WhatsApp
      </TrackedLink>
      <BookAppointmentLink location="mobile_action_bar" className={`${item} bg-brand-600 text-white`}>
        <CalendarCheck aria-hidden="true" className="size-6" />
        Book
      </BookAppointmentLink>
    </nav>
  );
}

/** Floating WhatsApp button for tablets/desktops. */
export function FloatingWhatsApp() {
  return (
    <TrackedLink
      event="whatsapp_click"
      location="floating"
      href={whatsappHref(site.contact.whatsapp, "Hello Summerfield Medical Centre, I'd like some help.")}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed right-5 bottom-5 z-40 hidden size-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg transition-transform hover:scale-105 md:flex"
    >
      <WhatsAppIcon className="size-7" />
      <span className="sr-only">Chat with us on WhatsApp (opens in a new tab)</span>
    </TrackedLink>
  );
}
