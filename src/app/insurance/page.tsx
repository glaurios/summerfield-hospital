import Link from "next/link";
import { BadgeCheck } from "lucide-react";
import { insurers } from "@/content/insurance";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { CtaBand } from "@/components/CtaBand";
import { BookAppointmentLink } from "@/components/BookAppointmentLink";

export const metadata = pageMetadata({
  title: "Health Insurance Accepted: Hospital in Kumasi",
  description:
    "Summerfield Medical Centre in Ahodwo, Kumasi works with Premier, Nationwide, Apex, Glico and Acacia Health Insurance, plus the ABSA third-party agreement.",
  path: "/insurance",
});

export default function InsurancePage() {
  return (
    <>
      <PageHeader
        eyebrow="Private health insurance & corporate partnerships"
        title="Insurance & payment"
        intro="We work with leading private health insurers and corporate partners in Ghana."
        path="/insurance"
        crumb="Insurance"
      />
      <section className="container-page py-12">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {insurers.map((name) => (
            <li key={name} className="reveal card flex items-center gap-3 p-5">
              <BadgeCheck aria-hidden="true" className="size-7 shrink-0 text-brand-600" />
              <span className="text-lg font-bold">{name}</span>
            </li>
          ))}
        </ul>
        <div className="prose-page mt-12 max-w-3xl">
          <h2>Before your visit</h2>
          <ul>
            <li>Bring your insurance card and a valid ID.</li>
            <li>Select your insurer when you book, so our front desk can confirm your cover ahead of time.</li>
            <li>Companies interested in a corporate healthcare partnership or staff screening can contact us.</li>
          </ul>
          <p>
            Not sure if you&rsquo;re covered? <Link href="/contact">Contact us</Link> or{" "}
            <BookAppointmentLink location="insurance">book</BookAppointmentLink> and we&rsquo;ll check for you.
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
