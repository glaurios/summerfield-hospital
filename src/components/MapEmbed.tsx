"use client";
import { MapPin } from "lucide-react";
import { useState } from "react";

/** Loads Google Maps only after a tap, which saves data on slow connections. */
export function MapEmbed({ query, directionsUrl }: { query: string; directionsUrl: string }) {
  const [show, setShow] = useState(false);
  if (show) {
    return (
      <iframe
        title="Map showing Summerfield Medical Centre"
        src={`https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`}
        className="aspect-[4/3] w-full rounded-2xl border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    );
  }
  return (
    <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-4 rounded-2xl bg-brand-50 p-6 text-center">
      <MapPin aria-hidden="true" className="size-10 text-brand-600" />
      <p className="max-w-sm text-muted">
        The map is loaded from Google only when you choose to view it.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <button type="button" onClick={() => setShow(true)} className="btn-primary min-h-11 py-2">
          Show map
        </button>
        <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="btn-outline min-h-11 py-2">
          Get directions
        </a>
      </div>
    </div>
  );
}
