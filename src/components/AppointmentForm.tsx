"use client";

import { useActionState, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { CalendarCheck, CheckCircle2, Loader2, Phone } from "lucide-react";
import { z } from "zod";
import Link from "next/link";
import { requestAppointment } from "@/app/appointment/actions";
import {
  appointmentSchema,
  formToObject,
  serviceOptions,
  todayInGhana,
  type AppointmentState,
  type FieldErrors,
  type FieldName,
} from "@/lib/appointment";
import { services, categoryLabels, type ServiceCategory } from "@/content/services";
import { insuranceOptions } from "@/content/insurance";
import { site } from "@/content/site";
import { formatLocal, telHref, whatsappHref } from "@/lib/phone";
import { track } from "@/lib/analytics";
import { WhatsAppIcon } from "./Icons";

const initial: AppointmentState = { status: "idle" };
const ORDER: FieldName[] = ["name", "phone", "service", "preferredDate", "insurance", "notes", "consent"];

const noop = () => () => {};
const useToday = () => useSyncExternalStore(noop, todayInGhana, () => undefined);

const inputCls =
  "mt-1.5 block min-h-12 w-full rounded-xl border-2 border-slate-300 bg-white px-4 py-2.5 text-base text-ink placeholder:text-slate-500 focus:border-brand-600 focus:outline-none aria-[invalid=true]:border-emergency";

function Field({
  id,
  label,
  hint,
  error,
  children,
  optional,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block font-bold text-ink">
        {label} {optional && <span className="font-normal text-muted">(optional)</span>}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="text-sm text-muted">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-semibold text-emergency">
          {error}
        </p>
      )}
    </div>
  );
}

export function AppointmentForm() {
  const [state, formAction, pending] = useActionState(requestAppointment, initial);
  const [clientErrors, setClientErrors] = useState<FieldErrors | null>(null);
  const startedAtRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const today = useToday();

  const serverErrors = state.status === "error" ? state.errors : {};
  const errors: FieldErrors = clientErrors ?? serverErrors;
  const values = state.status === "error" ? state.values : undefined;
  const alertMessage = clientErrors
    ? Object.keys(clientErrors).length > 0 && "Please check the highlighted fields."
    : state.status === "error" && state.message;
  const err = (f: FieldName) => errors[f]?.[0];
  const describedBy = (f: FieldName, hint = false) =>
    [hint ? `${f}-hint` : null, err(f) ? `${f}-error` : null].filter(Boolean).join(" ") || undefined;

  // Time-trap for bots: stamp when the form became interactive (client only).
  const startedAt = useRef(0);
  useEffect(() => {
    if (!startedAt.current) startedAt.current = Date.now();
    if (startedAtRef.current) startedAtRef.current.value = String(startedAt.current);
  });

  // Pre-select a service from ?service=<slug> (links from clinic/service pages).
  // Read on the client so the page stays fully static.
  useEffect(() => {
    const select = formRef.current?.querySelector<HTMLSelectElement>('select[name="service"]');
    const wanted = new URLSearchParams(window.location.search).get("service");
    if (select && !select.value && wanted && serviceOptions.some((o) => o.value === wanted)) select.value = wanted;
  }, []);

  // Move focus to the first invalid field (server-side errors) or the success message.
  useEffect(() => {
    if (state.status === "error") {
      const first = ORDER.find((f) => state.errors[f]);
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    }
    if (state.status === "success") {
      successRef.current?.focus();
      if (state.service !== "spam") track("appointment_submitted", { service: state.service });
    }
  }, [state]);

  if (state.status === "success") {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="card border-2 border-leaf/40 p-6 outline-none sm:p-8">
        <CheckCircle2 aria-hidden="true" className="size-12 text-leaf" />
        <h2 className="mt-3 text-2xl">
          {state.emailed ? "Request received. Thank you!" : "Almost done: please send it to us"}
        </h2>
        <p className="mt-2 text-lg">
          {state.emailed
            ? "Our front desk will call or WhatsApp you shortly to confirm your appointment time."
            : "We couldn't send your request automatically. Tap the WhatsApp button below to send it to our front desk, or call us."}
        </p>
        <p className="mt-2 text-muted">
          In an emergency, do not wait: call{" "}
          <a href={telHref(site.contact.emergencyPhone)} className="font-bold text-emergency underline">
            {formatLocal(site.contact.emergencyPhone)}
          </a>{" "}
          or come straight in. We&rsquo;re open 24/7.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          {state.whatsappText && (
            <a
              href={whatsappHref(site.contact.whatsapp, state.whatsappText)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("whatsapp_click", { location: "appointment_success" })}
              className="btn-whatsapp"
            >
              <WhatsAppIcon />
              {state.emailed ? "Also send on WhatsApp" : "Send on WhatsApp"}
            </a>
          )}
          <a
            href={telHref(site.contact.phone)}
            onClick={() => track("call_click", { location: "appointment_success" })}
            className="btn-outline"
          >
            <Phone aria-hidden="true" className="size-5" />
            Call the front desk
          </a>
        </div>
        <p className="mt-6">
          <Link href="/" className="font-semibold text-brand-600 underline">
            Back to home
          </Link>
        </p>
      </div>
    );
  }

  // Grouped service options.
  const groups = (Object.keys(categoryLabels) as ServiceCategory[]).map((c) => ({
    label: categoryLabels[c].title,
    options: services.filter((s) => s.category === c),
  }));
  const initialService = values?.service ?? "";

  return (
    <form
      // Remount after each failed attempt so inputs pick up the returned values.
      key={state.status === "error" ? state.attempt : 0}
      ref={formRef}
      action={formAction}
      noValidate
      onSubmit={(e) => {
        const result = appointmentSchema.safeParse(formToObject(new FormData(e.currentTarget)));
        if (!result.success) {
          e.preventDefault();
          const fe = z.flattenError(result.error).fieldErrors as FieldErrors;
          setClientErrors(fe);
          const first = ORDER.find((f) => fe[f]);
          if (first) e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
        } else {
          setClientErrors(null);
        }
      }}
      className="card grid gap-5 p-5 sm:p-8"
      aria-describedby="form-intro"
    >
      <p id="form-intro" className="text-muted">
        All fields are required unless marked optional. We&rsquo;ll contact you to confirm a time.
      </p>

      <div aria-live="assertive">
        {alertMessage && <p className="rounded-xl bg-red-50 p-3 font-semibold text-emergency">{alertMessage}</p>}
      </div>

      {/* Spam traps */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input ref={startedAtRef} type="hidden" name="startedAt" defaultValue="" />

      <Field id="name" label="Full name" error={err("name")}>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          maxLength={100}
          defaultValue={values?.name}
          aria-invalid={!!err("name")}
          aria-describedby={describedBy("name")}
          className={inputCls}
        />
      </Field>

      <Field id="phone" label="Phone number (WhatsApp if possible)" hint="e.g. 024 123 4567" error={err("phone")}>
        <input
          id="phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          defaultValue={values?.phone}
          aria-invalid={!!err("phone")}
          aria-describedby={describedBy("phone", true)}
          className={inputCls}
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="service" label="Service or clinic" error={err("service")}>
          <select
            id="service"
            name="service"
            required
            defaultValue={initialService}
            aria-invalid={!!err("service")}
            aria-describedby={describedBy("service")}
            className={inputCls}
          >
            <option value="" disabled>
              Choose a service…
            </option>
            <option value="general">Not sure / general consultation</option>
            {groups.map((g) => (
              <optgroup key={g.label} label={g.label}>
                {g.options.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.name}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </Field>

        <Field id="preferredDate" label="Preferred date" error={err("preferredDate")}>
          <input
            id="preferredDate"
            name="preferredDate"
            type="date"
            required
            min={today}
            defaultValue={values?.preferredDate}
            aria-invalid={!!err("preferredDate")}
            aria-describedby={describedBy("preferredDate")}
            className={inputCls}
          />
        </Field>
      </div>

      <Field id="insurance" label="Insurance or payment" error={err("insurance")}>
        <select
          id="insurance"
          name="insurance"
          required
          defaultValue={values?.insurance ?? ""}
          aria-invalid={!!err("insurance")}
          aria-describedby={describedBy("insurance")}
          className={inputCls}
        >
          <option value="" disabled>
            Choose an option…
          </option>
          {insuranceOptions.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </Field>

      <Field
        id="notes"
        label="Anything we should know?"
        optional
        hint="Briefly. Please don't include detailed medical history."
        error={err("notes")}
      >
        <textarea
          id="notes"
          name="notes"
          rows={3}
          maxLength={500}
          defaultValue={values?.notes}
          aria-invalid={!!err("notes")}
          aria-describedby={describedBy("notes", true)}
          className={inputCls}
        />
      </Field>

      <div>
        <div className="flex items-start gap-3">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            value="yes"
            required
            defaultChecked={values?.consent === "yes"}
            aria-invalid={!!err("consent")}
            aria-describedby={describedBy("consent")}
            className="mt-1 size-6 shrink-0 accent-brand-600"
          />
          <label htmlFor="consent" className="text-[0.95rem]">
            I agree that Summerfield Medical Centre may use these details, including health information, to arrange
            my appointment, as described in the{" "}
            <Link href="/privacy" className="font-semibold text-brand-600 underline">
              Privacy Policy
            </Link>{" "}
            (Data Protection Act, 2012, Act 843).
          </label>
        </div>
        {err("consent") && (
          <p id="consent-error" className="mt-1.5 text-sm font-semibold text-emergency">
            {err("consent")}
          </p>
        )}
      </div>

      <button type="submit" disabled={pending} className="btn-primary w-full text-lg disabled:opacity-70 sm:w-auto">
        {pending ? (
          <>
            <Loader2 aria-hidden="true" className="size-5 animate-spin" /> Sending…
          </>
        ) : (
          <>
            <CalendarCheck aria-hidden="true" className="size-5" /> Request appointment
          </>
        )}
      </button>
    </form>
  );
}
