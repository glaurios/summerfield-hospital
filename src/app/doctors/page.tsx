import Link from "next/link";
import { doctors, doctorsArePlaceholders } from "@/content/doctors";
import { pageMetadata } from "@/lib/seo";
import { physiciansSchema } from "@/lib/schema";
import { PageHeader } from "@/components/PageHeader";
import { DoctorCard } from "@/components/DoctorCard";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand } from "@/components/CtaBand";

export const metadata = pageMetadata({
  title: "Doctors & Specialists in Kumasi",
  description:
    "Meet the doctors and specialists at Summerfield Medical Centre, Ahodwo, Kumasi, and see which specialist clinics each one runs.",
  path: "/doctors",
});

export default function DoctorsPage() {
  return (
    <>
      {/* Only publish Physician structured data once names are real. */}
      {!doctorsArePlaceholders && <JsonLd data={physiciansSchema(doctors)} />}
      <PageHeader
        eyebrow="Our team"
        title="Doctors & specialists"
        intro="Highly trained doctors, specialists, nurses, pharmacists and physiotherapists who know what it takes to care for you."
        path="/doctors"
        crumb="Doctors"
      />
      <section className="container-page py-12">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {doctors.map((d) => (
            <DoctorCard key={d.id} doctor={d} />
          ))}
        </div>
        <p className="mt-10 text-lg">
          Looking for a specific clinic?{" "}
          <Link href="/clinic-schedule" className="font-bold text-brand-600 underline">
            See which days each clinic runs
          </Link>
          .
        </p>
      </section>
      <CtaBand />
    </>
  );
}
