import Link from "next/link";
import { Check } from "lucide-react";
import { clinicSchedule, weekdayNames, weekdays } from "@/content/clinics-schedule";
import { getService } from "@/content/services";
import { BookAppointmentLink } from "./BookAppointmentLink";

export function ScheduleTable() {
  const rows = clinicSchedule
    .map((c) => ({ ...c, service: getService(c.serviceSlug) }))
    .filter((r) => r.service);

  return (
    <>
      {/* Desktop / tablet: a real table */}
      <div className="hidden overflow-x-auto rounded-2xl border border-slate-200 md:block">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">Days each specialist clinic runs</caption>
          <thead className="bg-brand-800 text-white">
            <tr>
              <th scope="col" className="p-4 font-bold">Clinic</th>
              {weekdays.map((d) => (
                <th key={d} scope="col" className="p-3 text-center font-bold">
                  <abbr title={weekdayNames[d]} className="no-underline">{d}</abbr>
                </th>
              ))}
              <th scope="col" className="p-4 font-bold">Time</th>
              <th scope="col" className="p-4"><span className="sr-only">Book</span></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.serviceSlug} className={i % 2 ? "bg-surface" : "bg-white"}>
                <th scope="row" className="p-4 font-bold">
                  <Link href={`/services/${r.serviceSlug}`} className="text-brand-800 underline">
                    {r.service!.name}
                  </Link>
                </th>
                {weekdays.map((d) => (
                  <td key={d} className="p-3 text-center">
                    {r.days.includes(d) ? (
                      <>
                        <Check aria-hidden="true" className="mx-auto size-6 text-leaf" strokeWidth={3} />
                        <span className="sr-only">Runs on {weekdayNames[d]}</span>
                      </>
                    ) : (
                      <span className="text-slate-300" aria-hidden="true">–</span>
                    )}
                  </td>
                ))}
                <td className="p-4 whitespace-nowrap">{r.time}</td>
                <td className="p-4">
                  <BookAppointmentLink location="clinic_schedule_table" service={r.service!.name} className="btn-primary min-h-10 px-4 py-2 text-sm">
                    Book
                  </BookAppointmentLink>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile: stacked cards */}
      <ul className="space-y-4 md:hidden">
        {rows.map((r) => (
          <li key={r.serviceSlug} className="card p-5">
            <h3 className="text-lg">
              <Link href={`/services/${r.serviceSlug}`} className="text-brand-800 underline">
                {r.service!.name}
              </Link>
            </h3>
            <p className="mt-2">
              <span className="font-bold">Days: </span>
              {r.days.map((d) => weekdayNames[d]).join(", ")}
            </p>
            <p>
              <span className="font-bold">Time: </span>
              {r.time}
            </p>
            <BookAppointmentLink location="clinic_schedule_card" service={r.service!.name} className="btn-primary mt-4 w-full">
              Book this clinic
            </BookAppointmentLink>
          </li>
        ))}
      </ul>
    </>
  );
}
