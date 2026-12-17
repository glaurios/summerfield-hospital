"use client";
import Link from "next/link";
import { useSyncExternalStore } from "react";

const KEY = "sf-cookie-notice-v1";
const listeners = new Set<() => void>();
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};
const getSnapshot = () => {
  try {
    return localStorage.getItem(KEY) === "ok";
  } catch {
    return true;
  }
};

/**
 * This site sets no tracking cookies (Vercel Analytics is cookieless),
 * so this is an informational notice, not a consent gate.
 */
export function CookieBanner() {
  // Server snapshot "true" = hidden during SSR, so no layout shift for returning visitors.
  const dismissed = useSyncExternalStore(subscribe, getSnapshot, () => true);
  if (dismissed) return null;

  return (
    <div
      role="region"
      aria-label="Cookie notice"
      className="fixed inset-x-3 bottom-20 z-50 mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-4 shadow-xl md:bottom-5"
    >
      <p className="text-[0.95rem] text-ink">
        We use only essential storage and privacy-friendly, cookie-free analytics to improve this site. We never sell
        your data. <Link href="/cookies" className="font-semibold text-brand-600 underline">Cookie policy</Link>
      </p>
      <button
        type="button"
        className="btn-primary mt-3 min-h-11 py-2"
        onClick={() => {
          try {
            localStorage.setItem(KEY, "ok");
          } catch {}
          listeners.forEach((l) => l());
        }}
      >
        OK, got it
      </button>
    </div>
  );
}
