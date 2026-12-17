import type { Metadata } from "next";
import { site } from "@/content/site";

/** Build page metadata with local-SEO friendly titles and canonical URLs. */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: path,
      siteName: site.name,
      locale: "en_GH",
      type: "website",
    },
  };
}
