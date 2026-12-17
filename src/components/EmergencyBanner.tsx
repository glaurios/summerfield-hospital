import { Siren } from "lucide-react";
import { site } from "@/content/site";
import { formatLocal, telHref } from "@/lib/phone";
import { TrackedLink } from "./TrackedLink";

export function EmergencyBanner() {
  return (
    <section aria-label="Emergency contact" className="bg-emergency text-white">
      <div className="container-page flex min-h-10 items-center justify-center gap-2 py-1.5 text-center text-sm font-semibold sm:text-base">
        <Siren aria-hidden="true" className="size-4 shrink-0" />
        <p>
          <span className="hidden sm:inline">Emergency? We&rsquo;re open 24/7. </span>
          <span className="sm:hidden">Emergency 24/7: </span>
          <TrackedLink
            event="call_click"
            location="emergency_banner"
            href={telHref(site.contact.emergencyPhone)}
            className="font-extrabold whitespace-nowrap text-white underline decoration-2"
          >
            <span className="hidden sm:inline">Call </span>
            {formatLocal(site.contact.emergencyPhone)}
          </TrackedLink>
        </p>
      </div>
    </section>
  );
}
