"use client";
import { track } from "@/lib/analytics";
import type { ComponentProps } from "react";

type Props = ComponentProps<"a"> & {
  event: "call_click" | "whatsapp_click" | "book_click";
  location: string;
};

/** A plain <a> that records a privacy-safe analytics event on click. */
export function TrackedLink({ event, location, onClick, ...rest }: Props) {
  return (
    <a
      {...rest}
      onClick={(e) => {
        track(event, { location });
        onClick?.(e);
      }}
    />
  );
}
