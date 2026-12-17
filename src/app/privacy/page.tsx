import Link from "next/link";
import { site } from "@/content/site";
import { formatLocal, telHref } from "@/lib/phone";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Summerfield Medical Centre collects, uses and protects personal data submitted through this website, in line with Ghana's Data Protection Act, 2012 (Act 843).",
  path: "/privacy",
});

const LAST_UPDATED = "14 December 2026"; // TODO(client): update when the policy changes.

export default function PrivacyPage() {
  return (
    <>
      <PageHeader title="Privacy Policy" path="/privacy" crumb="Privacy Policy" intro={`Last updated: ${LAST_UPDATED}`} />
      {/* TODO(client): have this policy reviewed by your Data Protection Supervisor / legal adviser
          and confirm your registration number with the Data Protection Commission. */}
      <article className="container-page prose-page max-w-3xl py-12">
        <p>
          {site.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your privacy. This policy explains how we handle
          personal data you give us through this website. We process personal data in line with Ghana&rsquo;s{" "}
          <strong>Data Protection Act, 2012 (Act 843)</strong>, and we are the data controller for the information
          described here.
        </p>

        <h2>1. What we collect</h2>
        <p>We only collect what you choose to send us through the appointment request form:</p>
        <ul>
          <li>your name and phone number;</li>
          <li>the service or clinic you want, your preferred date, and your insurance provider;</li>
          <li>any note you add (please keep this short and avoid detailed medical history).</li>
        </ul>
        <p>
          Information about the service you need may reveal something about your health. Under Act 843, health
          information is <strong>special personal data</strong>. We process it only with your explicit consent,
          which you give by ticking the consent box on the form, and only to arrange your care.
        </p>
        <p>
          We also collect anonymous, aggregated usage statistics (for example, which pages are visited) using a
          cookie-free analytics service. These statistics do not identify you. See our{" "}
          <Link href="/cookies">Cookie Policy</Link>.
        </p>

        <h2>2. Why we use it</h2>
        <ul>
          <li>to respond to your appointment request and confirm a time with you by phone, SMS or WhatsApp;</li>
          <li>to check your insurance cover before your visit;</li>
          <li>to improve our website (anonymous statistics only).</li>
        </ul>
        <p>We do not sell your data and we do not use it for marketing without your separate consent.</p>

        <h2>3. Where it goes and how long we keep it</h2>
        <p>
          The website does <strong>not</strong> store your form in a database. When you submit it, the details are
          sent by email, over an encrypted (TLS) connection, to our front desk through our email delivery provider, which acts as our data
          processor. If you choose to also send your request by WhatsApp, that message is handled by WhatsApp under
          its own privacy policy.
        </p>
        <p>
          Appointment request emails are kept only as long as needed to arrange your visit and meet our legal and
          record-keeping duties. After that they are deleted. If you become a patient, your clinical records are
          managed in our electronic medical records system under our patient records policy.
        </p>

        <h2>4. How we protect it</h2>
        <p>
          This website is served only over HTTPS. Access to front-desk email is restricted to authorised staff, and
          staff are trained in patient confidentiality.
        </p>

        <h2>5. Your rights</h2>
        <p>Under Act 843 you have the right to:</p>
        <ul>
          <li>ask whether we hold personal data about you, and get a copy;</li>
          <li>ask us to correct or delete inaccurate, out-of-date or unnecessary data;</li>
          <li>withdraw your consent or object to processing;</li>
          <li>complain to the Data Protection Commission of Ghana.</li>
        </ul>

        <h2>6. Contact us</h2>
        <p>
          To exercise your rights or ask a question, contact our Data Protection Supervisor at{" "}
          <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a> or call{" "}
          <a href={telHref(site.contact.phone)}>{formatLocal(site.contact.phone)}</a>, or visit us at{" "}
          {site.address.street}, {site.address.area}, {site.address.locality}.
        </p>
        <p>
          You can also contact the <strong>Data Protection Commission</strong>, Accra, Ghana (dataprotection.org.gh).
        </p>
      </article>
    </>
  );
}
