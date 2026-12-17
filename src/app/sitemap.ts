import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { services } from "@/content/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (p: string) => new URL(p, site.url).toString();
  const pages: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/appointment", priority: 0.9 },
    { path: "/services", priority: 0.9 },
    { path: "/doctors", priority: 0.8 },
    { path: "/clinic-schedule", priority: 0.8 },
    { path: "/contact", priority: 0.8 },
    { path: "/about", priority: 0.7 },
    { path: "/insurance", priority: 0.7 },
    { path: "/privacy", priority: 0.2 },
    { path: "/cookies", priority: 0.2 },
  ];
  return [
    ...pages.map((p) => ({ url: url(p.path), changeFrequency: "monthly" as const, priority: p.priority })),
    ...services.map((s) => ({ url: url(`/services/${s.slug}`), changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
