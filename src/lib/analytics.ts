"use client";
import { track as vercelTrack } from "@vercel/analytics";

/**
 * Analytics events. NEVER pass personal data (names, phone numbers, notes).
 */
type Events = {
  service_view: { slug: string };
  appointment_submitted: { service: string };
  call_click: { location: string };
  whatsapp_click: { location: string };
  book_click: { location: string };
};

export function track<E extends keyof Events>(event: E, props: Events[E]) {
  try {
    vercelTrack(event, props);
  } catch {
    /* analytics must never break the page */
  }
}
