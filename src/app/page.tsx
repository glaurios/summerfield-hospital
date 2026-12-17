import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarCheck, CheckCircle2, Clock, Phone, ShieldCheck } from "lucide-react";
import { intro, mission, values, vision, whyChooseUs } from "@/content/about";
import { services, servicesByCategory } from "@/content/services";
import { insurers } from "@/content/insurance";
import { site } from "@/content/site";
import { telHref } from "@/lib/phone";
import { ServiceCard } from "@/components/ServiceCard";
import { CtaBand } from "@/components/CtaBand";
import { TrackedLink } from "@/components/TrackedLink";
import { ServiceIcon } from "@/components/Icons";
import { BookAppointmentLink } from "@/components/BookAppointmentLink";
import { CountUpNumber } from "@/components/CountUpNumber";

export default function HomePage() {
  const fullTime = servicesByCategory("full-time");
  const clinics = servicesByCategory("appointment");
  const support = servicesByCategory("support");

  const stats = [
    { value: 24, suffix: "/7", label: "Open every day" },
    { value: fullTime.length, suffix: "", label: "Full-time services" },
    { value: clinics.length, suffix: "", label: "Specialist clinics" },
    { value: insurers.filter((i) => !i.startsWith("ABSA")).length, suffix: "", label: "Insurance partners" },
  ];

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-white to-white">
        <div className="container-page grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-2 lg:py-20">
          <div>
            <p className="eyebrow">Welcome to Summerfield Medical Centre</p>
            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl">
              Trusted healthcare, <span className="text-brand-600">open 24 hours</span> a day
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted sm:text-xl">
              A licensed and certified hospital in Ahodwo – Nhyieso Extension, Kumasi, delivering the very best
              healthcare in a safe, compassionate environment.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <BookAppointmentLink location="homepage_hero" className="btn-primary text-lg">
                <CalendarCheck aria-hidden="true" className="size-5" />
                Book an Appointment
              </BookAppointmentLink>
              <TrackedLink event="call_click" location="hero" href={telHref(site.contact.phone)} className="btn-outline text-lg">
                <Phone aria-hidden="true" className="size-5" />
                Call us 24/7
              </TrackedLink>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem] font-semibold text-ink">
              <li className="flex items-center gap-2">
                <Clock aria-hidden="true" className="size-5 text-brand-600" /> Open 24/7
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck aria-hidden="true" className="size-5 text-brand-600" /> Licensed &amp; certified
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 aria-hidden="true" className="size-5 text-brand-600" /> Insurance accepted
              </li>
            </ul>
          </div>
          <div className="relative">
            <div className="absolute -inset-3 -z-0 hidden rotate-2 rounded-3xl bg-brand-200/50 sm:block" aria-hidden="true" />
            <Image
              src="/images/building-front.webp"
              alt="The Summerfield Medical Centre building in Ahodwo, Kumasi"
              width={638}
              height={480}
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="relative w-full rounded-3xl object-cover shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* STATS */}
      <section aria-label="Summerfield at a glance" className="bg-brand-800">
        <dl className="container-page grid grid-cols-2 gap-6 py-8 text-center lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-sm font-semibold uppercase tracking-wider text-brand-100">{s.label}</dt>
              <CountUpNumber value={s.value} suffix={s.suffix} />
            </div>
          ))}
        </dl>
      </section>

      {/* ABOUT */}
      <section aria-labelledby="about-title" className="container-page grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-2">
        <Image
          src="/images/reception-logo-wall.webp"
          alt="Summerfield Medical Centre reception area with the hospital logo"
          width={738}
          height={414}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="reveal w-full rounded-3xl object-cover shadow-md"
        />
        <div className="reveal">
          <p className="eyebrow">About us</p>
          <h2 id="about-title" className="mt-2 text-3xl sm:text-4xl">Your trusted healthcare partner</h2>
          <p className="mt-4 text-lg">{intro[0]}</p>
          <p className="mt-3 text-lg text-muted">
            We are open 24 hours a day, 7 days a week, and our well-trained team delivers first-class care,
            supported by an electronic medical records system.
          </p>
          <Link href="/about" className="mt-6 inline-flex items-center gap-1 font-bold text-brand-600 underline">
            More about Summerfield <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>

      {/* SERVICES */}
      <section aria-labelledby="services-title" className="bg-surface py-16 sm:py-20">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="eyebrow">Our services</p>
            <h2 id="services-title" className="mt-2 text-3xl sm:text-4xl">Complete care under one roof</h2>
            <p className="mt-3 text-lg text-muted">
              A full range of medical specialties and healthcare services, with 24/7 primary care and specialist
              clinics by appointment.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {fullTime.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
            <Link
              href="/services"
              className="reveal flex min-h-40 flex-col items-start justify-center rounded-2xl bg-brand-600 p-6 text-white no-underline hover:bg-brand-800"
            >
              <span className="text-xl font-extrabold">All {services.length} services</span>
              <span className="mt-1 inline-flex items-center gap-1 font-semibold">
                Specialist clinics, lab, scans &amp; more <ArrowRight aria-hidden="true" className="size-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* CLINICS + SUPPORT */}
      <section className="container-page grid gap-6 py-16 sm:py-20 lg:grid-cols-2">
        <div className="reveal card">
          <p className="eyebrow">By appointment</p>
          <h2 className="mt-2 text-2xl">Specialist clinics</h2>
          <ul className="mt-4 space-y-3">
            {clinics.map((s) => (
              <li key={s.slug} className="flex items-center gap-3">
                <ServiceIcon name={s.icon} className="size-5 shrink-0 text-brand-600" />
                <Link href={`/services/${s.slug}`} className="font-semibold text-ink underline decoration-brand-200 hover:decoration-brand-600">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/clinic-schedule" className="btn-outline min-h-11 py-2">See clinic days</Link>
            <BookAppointmentLink location="homepage_clinics" className="btn-primary min-h-11 py-2">Book a clinic</BookAppointmentLink>
          </div>
        </div>
        <div className="reveal card">
          <p className="eyebrow">On site</p>
          <h2 className="mt-2 text-2xl">Clinical support</h2>
          <ul className="mt-4 space-y-3">
            {support.map((s) => (
              <li key={s.slug} className="flex items-start gap-3">
                <ServiceIcon name={s.icon} className="mt-1 size-5 shrink-0 text-brand-600" />
                <span>
                  <Link href={`/services/${s.slug}`} className="font-semibold text-ink underline decoration-brand-200 hover:decoration-brand-600">
                    {s.name}
                  </Link>
                  <span className="block text-muted">{s.summary}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* VALUES */}
      <section aria-labelledby="values-title" className="bg-brand-900 py-16 text-white sm:py-20">
        <div className="container-page">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-brand-200">Our values</p>
          <h2 id="values-title" className="mt-2 text-3xl text-white sm:text-4xl">What guides everything we do</h2>
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((v, i) => (
              <li key={v.title} className="reveal rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
                <span className="text-sm font-extrabold text-sun">{String(i + 1).padStart(2, "0")}.</span>
                <h3 className="mt-2 text-lg text-white">{v.title}</h3>
                <p className="mt-1 text-brand-100">{v.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* VISION & MISSION */}
      <section className="container-page grid gap-6 py-16 sm:py-20 md:grid-cols-2">
        <div className="reveal rounded-2xl border-l-4 border-sky bg-surface p-6">
          <h2 className="text-2xl">Our vision</h2>
          <p className="mt-3 text-lg">{vision}</p>
        </div>
        <div className="reveal rounded-2xl border-l-4 border-leaf bg-surface p-6">
          <h2 className="text-2xl">Our mission</h2>
          <p className="mt-3 text-lg">{mission}</p>
        </div>
      </section>

      {/* WHY */}
      <section aria-labelledby="why-title" className="bg-surface py-16 sm:py-20">
        <div className="container-page grid items-start gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div className="reveal">
            <p className="eyebrow">Why Summerfield</p>
            <h2 id="why-title" className="mt-2 text-3xl sm:text-4xl">Care you can count on, day and night</h2>
            <Image
              src="/images/street-view.webp"
              alt="Street view of Summerfield Medical Centre on True Vine Street, Ahodwo"
              width={387}
              height={516}
              sizes="(min-width: 1024px) 30vw, 90vw"
              className="mt-6 hidden w-full max-w-sm rounded-3xl object-cover shadow-md lg:block"
            />
          </div>
          <ul className="grid gap-4">
            {whyChooseUs.map((w) => (
              <li key={w.title} className="reveal card flex gap-4 p-5">
                <CheckCircle2 aria-hidden="true" className="mt-1 size-6 shrink-0 text-leaf" />
                <div>
                  <h3 className="text-lg">{w.title}</h3>
                  <p className="mt-1 text-muted">{w.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* INSURANCE */}
      <section aria-labelledby="ins-title" className="container-page py-16 text-center sm:py-20">
        <p className="eyebrow">Insurance partners</p>
        <h2 id="ins-title" className="mt-2 text-3xl">We work with your insurer</h2>
        <ul className="mx-auto mt-8 flex max-w-4xl flex-wrap justify-center gap-3">
          {insurers.map((name) => (
            <li key={name} className="reveal rounded-full border border-brand-100 bg-brand-50 px-5 py-2.5 font-semibold text-brand-800">
              {name}
            </li>
          ))}
        </ul>
        <Link href="/insurance" className="mt-8 inline-flex items-center gap-1 font-bold text-brand-600 underline">
          Insurance &amp; payment details <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </section>

      <CtaBand />
    </>
  );
}
