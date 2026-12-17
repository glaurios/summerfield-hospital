import { Info } from "lucide-react";
import { site } from "@/content/site";
import { formatLocal, telHref } from "@/lib/phone";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { ScheduleTable } from "@/components/ScheduleTable";

export const metadata = pageMetadata({
  title: "Specialist Clinic Schedule in Kumasi",
  description:
    "Which days the diabetes & hypertension, gynaecology, urology, neurology and dietetics clinics run at Summerfield Medical Centre, Ahodwo, Kumasi.",
  path: "/clinic-schedule",
});

export default function SchedulePage() {
  return (
    <>
      <PageHeader
        eyebrow="Appointment-only clinics"
        title="Clinic schedule"
        intro="Our specialist clinics run on set days. Pick a clinic and book. We'll confirm your time by phone or WhatsApp."
        path="/clinic-schedule"
        crumb="Clinic Schedule"
      />
      <section className="container-page py-12">
        <ScheduleTable />
        <div className="mt-8 flex gap-3 rounded-2xl bg-brand-50 p-5">
          <Info aria-hidden="true" className="mt-1 size-5 shrink-0 text-brand-600" />
          <p>
            Primary care, paediatrics, eye care, physiotherapy and dental services are available{" "}
            <strong>every day, 24/7</strong>. No appointment needed. Clinic days can change on public holidays;
            call{" "}
            <a href={telHref(site.contact.phone)} className="font-bold text-brand-700 underline">
              {formatLocal(site.contact.phone)}
            </a>{" "}
            to confirm.
          </p>
        </div>
      </section>
    </>
  );
}
