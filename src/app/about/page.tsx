import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { intro, mission, values, vision, whyChooseUs } from "@/content/about";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { CtaBand } from "@/components/CtaBand";

export const metadata = pageMetadata({
  title: "About Us: 24/7 Hospital in Ahodwo, Kumasi",
  description:
    "Summerfield Medical Centre is a licensed, certified 24/7 hospital in Ahodwo – Nhyieso Extension, Kumasi. Our story, vision, mission and values.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our story"
        title="About Summerfield Medical Centre"
        intro="A licensed and certified hospital in the heart of Ahodwo – Nhyieso Extension, Kumasi, open round the clock."
        path="/about"
        crumb="About"
      />

      <section className="container-page grid gap-10 py-12 lg:grid-cols-[1.4fr_1fr]">
        <div className="prose-page">
          {intro.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
        <div className="grid gap-4">
          <Image
            src="/images/building-front.webp"
            alt="Front of the Summerfield Medical Centre building"
            width={638}
            height={480}
            sizes="(min-width: 1024px) 35vw, 100vw"
            className="reveal w-full rounded-3xl object-cover shadow-md"
          />
          <div className="grid grid-cols-2 gap-4">
            <Image
              src="/images/waiting-area.webp"
              alt="Patient waiting area inside Summerfield Medical Centre"
              width={246}
              height={138}
              className="reveal w-full rounded-2xl object-cover"
            />
            <Image
              src="/images/compound.webp"
              alt="Summerfield Medical Centre compound wall and gate"
              width={246}
              height={185}
              className="reveal h-full w-full rounded-2xl object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-surface py-14">
        <div className="container-page grid gap-6 md:grid-cols-2">
          <div id="vision" className="reveal card border-l-4 border-l-sky">
            <h2 className="text-2xl">Vision</h2>
            <p className="mt-3 text-lg">{vision}</p>
          </div>
          <div id="mission" className="reveal card border-l-4 border-l-leaf">
            <h2 className="text-2xl">Mission</h2>
            <p className="mt-3 text-lg">{mission}</p>
          </div>
        </div>
      </section>

      <section id="values" aria-labelledby="values-title" className="container-page py-14">
        <h2 id="values-title" className="text-3xl">Our values</h2>
        <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {values.map((v, i) => (
            <li key={v.title} className="reveal card">
              <span className="text-sm font-extrabold text-brand-600">{String(i + 1).padStart(2, "0")}.</span>
              <h3 className="mt-2 text-lg">{v.title}</h3>
              <p className="mt-1 text-muted">{v.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="why-summerfield" aria-labelledby="why-title" className="bg-surface py-14">
        <div className="container-page">
          <h2 id="why-title" className="text-3xl">Why choose Summerfield</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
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
      <CtaBand />
    </>
  );
}
