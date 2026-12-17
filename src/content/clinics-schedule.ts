/**
 * Which days each appointment-only clinic runs.
 *
 * TODO(client): ALL DAYS/TIMES BELOW ARE PLACEHOLDERS. Replace them with the
 * real clinic timetable before launch.
 */
export const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;
export type Weekday = (typeof weekdays)[number];

export const weekdayNames: Record<Weekday, string> = {
  Mon: "Monday",
  Tue: "Tuesday",
  Wed: "Wednesday",
  Thu: "Thursday",
  Fri: "Friday",
  Sat: "Saturday",
  Sun: "Sunday",
};

export interface ClinicSession {
  /** Must match a service slug with category "appointment". */
  serviceSlug: string;
  days: Weekday[];
  time: string;
}

export const clinicSchedule: ClinicSession[] = [
  { serviceSlug: "internal-medicine", days: ["Tue", "Thu"], time: "9:00am – 3:00pm" },
  { serviceSlug: "dietetics", days: ["Wed"], time: "9:00am – 2:00pm" },
  { serviceSlug: "urology", days: ["Sat"], time: "9:00am – 1:00pm" },
  { serviceSlug: "gynaecology", days: ["Mon", "Fri"], time: "9:00am – 3:00pm" },
  { serviceSlug: "neurology", days: ["Thu"], time: "10:00am – 2:00pm" },
];

export const scheduleIsPlaceholder = true; // TODO(client): set false once confirmed.

export const getSchedule = (serviceSlug: string) =>
  clinicSchedule.find((c) => c.serviceSlug === serviceSlug);
