"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { z } from "zod";
import { site } from "@/content/site";
import {
  appointmentSchema,
  formToObject,
  serviceLabel,
  summarise,
  type AppointmentState,
} from "@/lib/appointment";

/* ---------- very small in-memory rate limit ----------
 * Good enough for a single server/instance. On serverless/multi-instance
 * hosting, swap for Upstash Redis / Vercel KV (see README). */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function requestAppointment(
  prev: AppointmentState,
  formData: FormData,
): Promise<AppointmentState> {
  const attempt = prev.status === "error" ? prev.attempt + 1 : 1;
  const raw = formToObject(formData);

  // Spam traps: hidden honeypot field + "submitted impossibly fast" check.
  const honeypot = formData.get("website");
  const startedAt = Number(formData.get("startedAt") ?? 0);
  // Only when JS stamped the form; no-JS submissions (no stamp) are allowed through.
  const tooFast = startedAt > 0 && Date.now() - startedAt < 2000;
  if (honeypot || tooFast) {
    // Pretend success so bots learn nothing; nothing is sent.
    return { status: "success", emailed: false, whatsappText: "", service: "spam" };
  }

  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || h.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return {
      status: "error",
      errors: {},
      message: "Too many requests from this device. Please call or WhatsApp us instead.",
      values: raw,
      attempt,
    };
  }

  const parsed = appointmentSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      status: "error",
      errors: z.flattenError(parsed.error).fieldErrors,
      message: "Please check the highlighted fields.",
      values: raw,
      attempt,
    };
  }

  const data = parsed.data;
  const text = summarise(data);
  const whatsappText = `Hello Summerfield, I just sent an appointment request on your website.\n\n${text}`;

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.FRONT_DESK_EMAIL;
  const from = process.env.FROM_EMAIL;
  if (!apiKey || !to || !from) {
    // Not configured (e.g. local dev): fall back to the WhatsApp hand-off.
    console.warn("[appointment] Email not configured; set RESEND_API_KEY, FRONT_DESK_EMAIL and FROM_EMAIL.");
    return { status: "success", emailed: false, whatsappText, service: data.service };
  }

  try {
    const resend = new Resend(apiKey);
    const rows = text
      .split("\n")
      .slice(1)
      .map((line) => {
        const i = line.indexOf(": ");
        return `<tr><th align="left" style="padding:6px 12px 6px 0;vertical-align:top">${esc(line.slice(0, i))}</th><td style="padding:6px 0">${esc(line.slice(i + 2))}</td></tr>`;
      })
      .join("");
    const { error } = await resend.emails.send({
      from,
      to: to.split(",").map((s) => s.trim()),
      subject: `New appointment request: ${serviceLabel(data.service)} (${data.preferredDate})`,
      text: `${text}\n\nPatient consented to processing under the Data Protection Act, 2012 (Act 843).\nPlease call or WhatsApp the patient to confirm a time.`,
      html: `<div style="font-family:Arial,sans-serif;font-size:15px;color:#13203b">
        <h2 style="color:#1646b3;margin:0 0 12px">New appointment request</h2>
        <table cellpadding="0" cellspacing="0">${rows}</table>
        <p style="margin-top:16px">Please call or WhatsApp the patient to confirm a time.</p>
        <p style="color:#475569;font-size:12px">Sent from the ${esc(site.name)} website. The patient consented to processing under Ghana's Data Protection Act, 2012 (Act 843). This email contains personal data. Do not forward it outside the front-desk team.</p>
      </div>`,
    });
    if (error) throw new Error(error.message);
    return { status: "success", emailed: true, whatsappText, service: data.service };
  } catch (err) {
    // Log without patient data.
    console.error("[appointment] email send failed:", err instanceof Error ? err.message : "unknown");
    return { status: "success", emailed: false, whatsappText, service: data.service };
  }
}
