import Image from "next/image";
import Link from "next/link";
import type { Doctor } from "@/content/doctors";
import { getService } from "@/content/services";

function initials(name: string) {
  const parts = name.replace(/^Dr\.?\s*/i, "").replace(/[[\]]/g, "").split(/\s+/).filter(Boolean);
  return (parts[0]?.[0] ?? "") + (parts[1]?.[0] ?? "");
}

export function DoctorCard({ doctor }: { doctor: Doctor }) {
  return (
    <article className="reveal card flex h-full flex-col items-center text-center">
      {doctor.photo ? (
        <Image
          src={doctor.photo}
          alt={`Photo of ${doctor.name}`}
          width={144}
          height={144}
          className="size-36 rounded-full object-cover"
          loading="lazy"
        />
      ) : (
        <span
          aria-hidden="true"
          className="flex size-36 items-center justify-center rounded-full bg-gradient-to-br from-brand-100 to-brand-200 text-4xl font-extrabold text-brand-800"
        >
          {initials(doctor.name) || "SF"}
        </span>
      )}
      <h3 className="mt-4 text-lg">{doctor.name}</h3>
      <p className="font-semibold text-brand-600">{doctor.title}</p>
      <p className="text-muted">{doctor.specialty}</p>
      {doctor.clinics.length > 0 && (
        <div className="mt-4 w-full border-t border-slate-100 pt-4">
          <p className="text-sm font-bold text-ink">Runs / works in:</p>
          <ul className="mt-2 flex flex-wrap justify-center gap-2">
            {doctor.clinics.map((slug) => {
              const s = getService(slug);
              return s ? (
                <li key={slug}>
                  <Link
                    href={`/services/${slug}`}
                    className="inline-block rounded-full bg-brand-50 px-3 py-1 text-sm font-semibold text-brand-700 no-underline hover:bg-brand-100"
                  >
                    {s.name.replace(/ \(.*\)$/, "")}
                  </Link>
                </li>
              ) : null;
            })}
          </ul>
        </div>
      )}
    </article>
  );
}
