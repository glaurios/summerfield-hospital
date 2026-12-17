import type { Metadata } from "next";
import { Clock3 } from "lucide-react";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Scheduled Maintenance",
  description: "Summerfield Medical Centre is carrying out scheduled website maintenance. Our hospital remains open 24/7.",
  robots: { index: false, follow: false },
};

export default function MaintenancePage() {
  return (
    <section className="container-page flex flex-1 items-center justify-center py-12 sm:py-16">
      <div className="w-full max-w-3xl rounded-3xl border border-brand-100 bg-gradient-to-br from-brand-50 via-white to-white p-7 text-center shadow-sm sm:p-12">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-brand-100 px-4 py-2 text-sm font-extrabold uppercase tracking-wider text-brand-800">
          <Clock3 aria-hidden="true" className="size-4" /> Scheduled maintenance
        </div>
        <h1 className="mt-6 text-3xl sm:text-5xl">We&rsquo;ll be back soon.</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted sm:text-xl">
          We&rsquo;re making improvements to the {site.name} website. Our medical centre remains open 24 hours a day, 7 days a week.
        </p>
      </div>
    </section>
  );
}
