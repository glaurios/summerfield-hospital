import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CalendarCheck, CalendarDays, CheckCircle2, Clock, Phone } from "lucide-react";
import { categoryLabels, getService, services } from "@/content/services";
import { getSchedule, weekdayNames } from "@/content/clinics-schedule";
import { doctorsForService } from "@/content/doctors";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/schema";
import { formatLocal, telHref } from "@/lib/phone";
import { PageHeader } from "@/components/PageHeader";
import { DoctorCard } from "@/components/DoctorCard";
import { ServiceCard } from "@/components/ServiceCard";
import { JsonLd } from "@/components/JsonLd";
import { TrackedLink } from "@/components/TrackedLink";
import { ServiceIcon } from "@/components/Icons";
import { ServiceViewTracker } from "./ServiceViewTracker";
import { BookAppointmentLink } from "@/components/BookAppointmentLink";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMetadata({
    title: `${s.seoName} in Ahodwo, Kumasi`,
    description: `${s.summary} ${s.name} at Summerfield Medical Centre, Ahodwo â€“ Nhyieso Extension, Kumasi. ${s.category === "appointment" ? "Book an appointment online." : "Open 24/7."}`,
    path: `/services/${s.slug}`,
  });
}

export default function ServicePage(props: PageProps<"/services/[slug]">) {
  return (
    <Suspense fallback={<div className="container-page py-12" aria-live="polite">Loading service…</div>}>
      <ServicePageContent {...props} />
    </Suspense>
  );
}

async function ServicePageContent({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const schedule = getSchedule(service.slug);
  const team = doctorsForService(service.slug);
  const related = services.filter((s) => s.category === service.category && s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <ServiceViewTracker slug={service.slug} />
      <JsonLd data={serviceSchema(service)} />
      <PageHeader
        eyebrow={categoryLabels[service.category].title}
        title={service.name}
        intro={service.summary}
        path={`/services/${service.slug}`}
        crumb={service.name}
      />

      <section className="container-page grid gap-10 py-12 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <div className="prose-page">
            {service.body.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <h2 className="mt-8 text-2xl">What we offer</h2>
          <ul className="mt-4 space-y-3">
            {service.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-lg">
                <CheckCircle2 aria-hidden="true" className="mt-1 size-5 shrink-0 text-leaf" />
                {h}
              </li>
            ))}
          </ul>
        </div>

        <aside aria-label="When and how to visit" className="card h-fit lg:sticky lg:top-32">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
            <ServiceIcon name={service.icon} className="size-7" />
          </span>
          {schedule ? (
            <>
              <h2 className="mt-4 flex items-center gap-2 text-xl">
                <CalendarDays aria-hidden="true" className="size-5 text-brand-600" /> Clinic days
              </h2>
              <p className="mt-2 text-lg font-semibold">{schedule.days.map((d) => weekdayNames[d]).join(", ")}</p>
              <p className="text-muted">{schedule.time}. By appointment.</p>
            </>
          ) : (
            <>
              <h2 className="mt-4 flex items-center gap-2 text-xl">
                <Clock aria-hidden="true" className="size-5 text-brand-600" /> Availability
              </h2>
              <p className="mt-2 text-lg">
                {service.category === "full-time" ? "Open 24 hours, 7 days a week. Walk in anytime." : "Available on site during your visit."}
              </p>
            </>
          )}
          <div className="mt-6 grid gap-3">
            <BookAppointmentLink location={`service_${service.slug}`} service={service.name} className="btn-primary">
              <CalendarCheck aria-hidden="true" className="size-5" /> Book an appointment
            </BookAppointmentLink>
            <TrackedLink event="call_click" location={`service_${service.slug}`} href={telHref(site.contact.phone)} className="btn-outline">
              <Phone aria-hidden="true" className="size-5" /> {formatLocal(site.contact.phone)}
            </TrackedLink>
          </div>
        </aside>
      </section>

      {team.length > 0 && (
        <section aria-labelledby="team-title" className="bg-surface py-14">
          <div className="container-page">
            <h2 id="team-title" className="text-2xl sm:text-3xl">Who you&rsquo;ll see</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {team.map((d) => (
                <DoctorCard key={d.id} doctor={d} />
              ))}
            </div>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="container-page py-14">
          <h2 id="related-title" className="text-2xl">Related services</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
