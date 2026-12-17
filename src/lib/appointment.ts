import { z } from "zod";
import { services } from "@/content/services";
import { insuranceOptions } from "@/content/insurance";
import { GHANA_PHONE_RE } from "./phone";

export const GENERAL_SERVICE = "general";

export const serviceOptions = [
  { value: GENERAL_SERVICE, label: "Not sure / general consultation" },
  ...services.map((s) => ({ value: s.slug, label: s.name })),
];

export const serviceLabel = (value: string) =>
  serviceOptions.find((o) => o.value === value)?.label ?? value;

/** "YYYY-MM-DD" for today in Ghana (GMT/UTC+0 all year). */
export const todayInGhana = () => new Date().toISOString().slice(0, 10);

/** Shared by the client (instant feedback) and the server action (authoritative). */
export const appointmentSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name is too long."),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s()-]/g, ""))
    .refine((v) => GHANA_PHONE_RE.test(v), "Enter a Ghana phone number, e.g. 024 123 4567."),
  service: z.enum(serviceOptions.map((o) => o.value) as [string, ...string[]], {
    error: "Please choose a service.",
  }),
  preferredDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a date.")
    .refine((v) => v >= todayInGhana(), "Please choose today or a future date."),
  insurance: z.enum(insuranceOptions as unknown as [string, ...string[]], {
    error: "Please choose your insurance or payment option.",
  }),
  notes: z.string().trim().max(500, "Please keep this under 500 characters.").optional().default(""),
  consent: z.literal("yes", { error: "Please agree so we can use your details to arrange your appointment." }),
});

export type AppointmentInput = z.infer<typeof appointmentSchema>;
export type FieldName = keyof AppointmentInput;
export type FieldErrors = Partial<Record<FieldName, string[]>>;

export type AppointmentState =
  | { status: "idle" }
  | { status: "error"; errors: FieldErrors; message: string; values: Record<string, string>; attempt: number }
  | { status: "success"; emailed: boolean; whatsappText: string; service: string };

export function formToObject(fd: FormData) {
  const get = (k: string) => (typeof fd.get(k) === "string" ? (fd.get(k) as string) : "");
  return {
    name: get("name"),
    phone: get("phone"),
    service: get("service"),
    preferredDate: get("preferredDate"),
    insurance: get("insurance"),
    notes: get("notes"),
    consent: get("consent"),
  };
}

export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Plain-text summary used in the email and the WhatsApp hand-off. */
export function summarise(a: AppointmentInput) {
  return [
    "Appointment request: Summerfield Medical Centre",
    `Name: ${a.name}`,
    `Phone: ${a.phone}`,
    `Service: ${serviceLabel(a.service)}`,
    `Preferred date: ${formatDate(a.preferredDate)}`,
    `Insurance: ${a.insurance}`,
    a.notes ? `Note: ${a.notes}` : null,
  ]
    .filter(Boolean)
    .join("\n");
}
