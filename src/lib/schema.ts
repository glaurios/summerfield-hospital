import { site } from "@/content/site";
import { services, type Service } from "@/content/services";
import { insurers } from "@/content/insurance";
import type { Doctor } from "@/content/doctors";
import { toIntlDigits } from "./phone";

const abs = (p: string) => new URL(p, site.url).toString();
const ORG_ID = abs("/#hospital");

export function hospitalSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Hospital", "MedicalOrganization"],
    "@id": ORG_ID,
    name: site.name,
    slogan: site.tagline,
    description: site.description,
    url: site.url,
    logo: abs("/images/logo-full.webp"),
    image: [abs("/images/building-front.webp"), abs("/images/street-view.webp")],
    telephone: `+${toIntlDigits(site.contact.phone)}`,
    email: site.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.street}, ${site.address.area}`,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.address.geo.lat, longitude: site.address.geo.lng },
    areaServed: { "@type": "City", name: "Kumasi" },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
    isAcceptedPaymentMethod: ["Cash", "Mobile money", ...insurers],
    medicalSpecialty: ["PrimaryCare", "Pediatric", "Optometric", "Physiotherapy", "Dentistry", "Gynecologic", "Urologic", "Neurologic", "DietNutrition"],
    availableService: services.map((s) => ({ "@type": "MedicalProcedure", name: s.name, url: abs(`/services/${s.slug}`) })),
    sameAs: [site.googleBusinessProfileUrl, site.social.facebook, site.social.instagram].filter(Boolean),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
  };
}

export function serviceSchema(s: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: `${s.name}, ${site.name}`,
    description: s.summary,
    url: abs(`/services/${s.slug}`),
    parentOrganization: { "@id": ORG_ID },
    telephone: `+${toIntlDigits(site.contact.phone)}`,
    address: { "@type": "PostalAddress", addressLocality: site.address.locality, addressCountry: site.address.country },
  };
}

export function physiciansSchema(list: Doctor[]) {
  return {
    "@context": "https://schema.org",
    "@graph": list.map((d) => ({
      "@type": "Physician",
      name: d.name,
      description: `${d.title}, ${d.specialty}`,
      worksFor: { "@id": ORG_ID },
      ...(d.photo ? { image: abs(d.photo) } : {}),
    })),
  };
}
