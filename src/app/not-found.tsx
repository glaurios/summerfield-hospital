import Link from "next/link";
import { BookAppointmentLink } from "@/components/BookAppointmentLink";

export default function NotFound() {
  return (
    <section className="container-page py-20 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-2 text-3xl sm:text-4xl">We couldn&rsquo;t find that page</h1>
      <p className="mt-4 text-lg text-muted">It may have moved. Here are some helpful links:</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">Home</Link>
        <Link href="/services" className="btn-outline">Our services</Link>
        <BookAppointmentLink location="not_found" className="btn-outline">Book an appointment</BookAppointmentLink>
      </div>
    </section>
  );
}
