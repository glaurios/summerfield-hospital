import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/content/services";
import { ServiceIcon } from "./Icons";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="reveal card group relative flex h-full flex-col transition-shadow hover:shadow-md">
      <span className="flex size-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
        <ServiceIcon name={service.icon} className="size-6" />
      </span>
      <h3 className="mt-4 text-lg">
        <Link href={`/services/${service.slug}`} className="text-brand-900 no-underline after:absolute after:inset-0 after:content-['']">
          {service.name}
        </Link>
      </h3>
      <p className="mt-2 flex-1 text-muted">{service.summary}</p>
      <span aria-hidden="true" className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-brand-600">
        Learn more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
      </span>
    </article>
  );
}
