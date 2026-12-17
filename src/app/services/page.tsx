import { categoryLabels, servicesByCategory, type ServiceCategory } from "@/content/services";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { ServiceCard } from "@/components/ServiceCard";
import { CtaBand } from "@/components/CtaBand";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "Medical Services in Kumasi: 24/7 Care & Specialist Clinics",
  description:
    "24/7 primary care, paediatrics, eye care, dental, physiotherapy, specialist clinics (diabetes & hypertension, gynaecology, urology, neurology, dietetics), pharmacy, lab and 4D scans in Ahodwo, Kumasi.",
  path: "/services",
});

const order: ServiceCategory[] = ["full-time", "appointment", "support"];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our services"
        title="Complete care under one roof"
        intro="A large outpatient facility dedicated to modern diagnosis and treatment, with 24/7 primary care and specialist clinics by appointment."
        path="/services"
        crumb="Services"
      />
      {order.map((cat, i) => (
        <section key={cat} aria-labelledby={`cat-${cat}`} className={i % 2 ? "bg-surface py-14" : "py-14"}>
          <div className="container-page">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 id={`cat-${cat}`} className="text-2xl sm:text-3xl">{categoryLabels[cat].title}</h2>
                <p className="mt-2 text-lg text-muted">{categoryLabels[cat].blurb}</p>
              </div>
              {cat === "appointment" && (
                <Link href="/clinic-schedule" className="btn-outline min-h-11 py-2">See clinic days</Link>
              )}
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {servicesByCategory(cat).map((s) => (
                <ServiceCard key={s.slug} service={s} />
              ))}
            </div>
          </div>
        </section>
      ))}
      <CtaBand />
    </>
  );
}
