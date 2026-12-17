import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";

export const metadata = pageMetadata({
  title: "Cookie Policy",
  description: "Summerfield Medical Centre's website uses no advertising or tracking cookies. See what we store and why.",
  path: "/cookies",
});

export default function CookiesPage() {
  return (
    <>
      <PageHeader title="Cookie Policy" path="/cookies" crumb="Cookie Policy" intro="Short version: no tracking cookies, no ads, no selling data." />
      <article className="container-page prose-page max-w-3xl py-12">
        <h2>What we use</h2>
        <ul>
          <li>
            <strong>Essential storage (your browser&rsquo;s local storage):</strong> remembers that you have seen our
            cookie notice so it doesn&rsquo;t keep appearing. It holds no personal data.
          </li>
          <li>
            <strong>Privacy-friendly analytics (Vercel Web Analytics):</strong> counts page views and simple events,
            such as which services are viewed and how many appointment forms are sent. It uses{" "}
            <strong>no cookies</strong>, doesn&rsquo;t track you across websites, and reports only anonymous totals.
          </li>
        </ul>

        <h2>Third-party content</h2>
        <p>
          Our contact page can show a Google Map. The map loads <strong>only if you tap &ldquo;Show map&rdquo;</strong>.
          Once loaded, Google may set its own cookies under its privacy policy. WhatsApp links open WhatsApp, which
          applies its own policy.
        </p>

        <h2>Your choices</h2>
        <p>
          You can clear local storage or block cookies in your browser settings at any time. The site will still
          work.
        </p>
        <p>
          For how we handle information you send us, see our <Link href="/privacy">Privacy Policy</Link>.
        </p>
      </article>
    </>
  );
}
