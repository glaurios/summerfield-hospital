import Link from "next/link";
import { JsonLd } from "./JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export function PageHeader({
  eyebrow,
  title,
  intro,
  path,
  crumb,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  path: string;
  crumb: string;
}) {
  const crumbs = [{ name: "Home", path: "/" }, { name: crumb, path }];
  return (
    <div className="bg-gradient-to-b from-brand-50 to-white">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <div className="container-page py-10 sm:py-14">
        <nav aria-label="Breadcrumb" className="mb-4 text-sm">
          <ol className="flex flex-wrap gap-1 text-muted">
            <li>
              <Link href="/" className="text-brand-600 underline">
                Home
              </Link>
              <span aria-hidden="true" className="mx-1">/</span>
            </li>
            <li aria-current="page">{crumb}</li>
          </ol>
        </nav>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl">{title}</h1>
        {intro && <p className="mt-4 max-w-3xl text-lg text-muted sm:text-xl">{intro}</p>}
      </div>
    </div>
  );
}
