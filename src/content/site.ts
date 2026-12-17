/**
 * Site-wide facts. EDIT THIS FILE to update contact details everywhere.
 *
 * Items marked TODO(client) are placeholders or need confirmation from
 * Summerfield Medical Centre before launch.
 */
export const site = {
  name: "Summerfield Medical Centre",
  shortName: "Summerfield",
  tagline: "The skill to heal, the spirit to care",
  description:
    "Licensed 24/7 hospital in Ahodwo – Nhyieso Extension, Kumasi. Primary care with inpatient services, paediatrics, eye care, dental, physiotherapy and specialist clinics.",

  // TODO(client): set the production domain (also NEXT_PUBLIC_SITE_URL).
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.summerfieldmedicalcentre.com",

  contact: {
    // Taken from the hospital signboard photo. TODO(client): confirm.
    phone: "0554605374",
    // TODO(client): confirm the 24/7 emergency line (defaults to main line).
    emergencyPhone: "0554605374",
    // TODO(client): confirm the front-desk WhatsApp number.
    whatsapp: "0554605374",
    // TODO(client): real public email address.
    email: "info@summerfieldmedicalcentre.com",
  },

  address: {
    street: "True Vine Street (from Royal Park Hotel)",
    area: "Ahodwo – Nhyieso Extension",
    locality: "Kumasi",
    region: "Ashanti Region",
    country: "GH",
    countryName: "Ghana",
    // TODO(client): replace with the exact pin from Google Business Profile.
    geo: { lat: 6.6624, lng: -1.6245 },
  },

  hours: "Open 24 hours a day, 7 days a week",

  // TODO(client): paste the Google Business Profile / Maps share link.
  googleBusinessProfileUrl: "",
  mapsEmbedQuery: "Summerfield Medical Centre, Ahodwo, Kumasi",

  social: {
    facebook: "", // TODO(client)
    instagram: "", // TODO(client)
  },
} as const;

export type Site = typeof site;
