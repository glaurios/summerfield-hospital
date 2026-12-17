"use client";

import type { MouseEventHandler, ReactNode } from "react";
import { site } from "@/content/site";
import { whatsappHref } from "@/lib/phone";
import { TrackedLink } from "./TrackedLink";

export function BookAppointmentLink({
  children,
  className,
  location,
  service,
  onClick,
}: {
  children: ReactNode;
  className?: string;
  location: string;
  service?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}) {
  const booking = service ? `book an appointment for ${service}` : "book an appointment";
  const message = `Hello Summerfield Medical Centre, I'd like to ${booking}.`;

  return (
    <TrackedLink
      event="whatsapp_click"
      location={location}
      href={whatsappHref(site.contact.whatsapp, message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={className}
    >
      {children}
    </TrackedLink>
  );
}
