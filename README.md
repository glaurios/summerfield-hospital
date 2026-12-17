# Summerfield Medical Centre: website

Rebuild of the Summerfield Medical Centre site (previously WordPress/Elementor) in **Next.js 16 (App Router, Cache Components) + TypeScript + Tailwind CSS v4**. It is mobile-first and statically prerendered, so it stays fast on slow networks.

## Quick start

```bash
pnpm install
cp .env.example .env.local   # fill in values (optional for local dev)
pnpm dev                     # http://localhost:3000
pnpm build && pnpm start     # production build
```

## Editing content (no code knowledge needed beyond text)

All content lives in **`src/content/`**:

| File | What it controls |
| --- | --- |
| `site.ts` | Phone, WhatsApp, email, address, map pin, Google Business Profile link |
| `services.ts` | Every service / clinic, with its page text |
| `clinics-schedule.ts` | Which days each appointment-only clinic runs |
| `doctors.ts` | Doctors & specialists, their photos and the clinics they run |
| `insurance.ts` | Insurance partners and the form's payment options |
| `about.ts` | Intro, vision, mission, values, "why choose us" |

### ⚠️ Before launch: `TODO(client)` items

Search the code for `TODO(client)`. In particular:

- **Phone/WhatsApp:** `055 460 5374` was taken from the signboard photo. Confirm it, plus the emergency line and the WhatsApp number.
- **Email** is a placeholder.
- **Doctors** are all placeholders. Add real names and photos (square WebP, ~400×400, under 40 KB, in `public/images/doctors/`). Then set `doctorsArePlaceholders = false` so Physician schema is published.
- **Clinic days/times** are placeholders. Set `scheduleIsPlaceholder = false` when they're real.
- **NHIS:** confirm whether it's accepted (`insurance.ts`).
- **Map pin** (`site.address.geo`) and **Google Business Profile URL**.
- **Privacy policy:** have it reviewed by your Data Protection Supervisor / legal adviser.

In `pnpm dev`, pages with placeholder content show a yellow "DEV NOTE". It is never shown in production.

## Features

- **Appointment request form** (`/appointment`): name, phone (Ghana format), service, preferred date, insurance, optional note, and an Act 843 consent checkbox.
  - A server action validates with Zod (the same schema runs on the client for instant feedback) and **emails the front desk via Resend**.
  - The success screen offers **"Send on WhatsApp"** with the request prefilled, plus a call button.
  - If email isn't configured or fails, the patient is asked to send it by WhatsApp, so no request is silently lost.
  - Spam protection: a honeypot field, a time-trap and a per-IP rate limit. No captcha, no cookies.
  - Links like `/appointment?service=urology` pre-select the service.
  - Nothing is stored in a database, and patient data is never logged.
- **Emergency banner** with the 24/7 number on every page (sticky).
- **Click-to-call / WhatsApp / Book bar**, fixed at the bottom on phones, plus a floating WhatsApp button on desktop.
- **Doctors page** with the clinics each doctor runs. **Clinic schedule** shows as a table on desktop and as cards on mobile.
- **Local SEO:** titles like "Hospital in Ahodwo, Kumasi", plus canonical URLs, Open Graph, `Hospital` JSON-LD (address, geo, 24/7 hours, services, insurers), `MedicalClinic` per service, breadcrumbs, `sitemap.xml`, `robots.txt` and a web manifest. Unknown service URLs return a real 404 (`src/proxy.ts`).
- **Security:** CSP, HSTS, X-Frame-Options, nosniff, Referrer-Policy and Permissions-Policy (`next.config.ts`). HTTPS is provided by the host.
- **Privacy:** `/privacy` (Ghana Data Protection Act, 2012, Act 843) and `/cookies`. Analytics are cookieless, and the Google Map loads only after a tap.
- **Analytics:** Vercel Web Analytics + Speed Insights. Custom events, with no personal data:
  `service_view {slug}`, `appointment_submitted {service}`, `call_click {location}`, `whatsapp_click {location}`, `book_click {location}`.
  Enable Web Analytics in the Vercel project dashboard. Events appear under *Analytics → Events*.
- **Accessibility:** 17px base text, AA+ contrast, a skip link, visible focus rings, labelled form fields with announced errors, 48px touch targets, and a minimal reveal-on-scroll animation that is disabled for `prefers-reduced-motion`.
- **Performance:** every page is static. Photos are recompressed to WebP (all under 40 KB) and served via `next/image` (AVIF/WebP, responsive). Fonts are self-hosted. The home page is about 21 KB of gzipped HTML.

## Environment variables

See `.env.example`:

- `NEXT_PUBLIC_SITE_URL`: the production URL.
- `RESEND_API_KEY`, `FROM_EMAIL` (on a domain verified in Resend), `FRONT_DESK_EMAIL` (comma-separated list allowed).

## Deploying (recommended: Vercel)

1. Push this repo to GitHub, then import it in Vercel.
2. Add the env vars above, and attach the domain (HTTPS is automatic).
3. Enable **Web Analytics** and **Speed Insights** in the project.
4. Verify the sending domain in Resend (SPF/DKIM DNS records).
5. **Rate limiting:** the built-in limiter is in-memory, per server instance. For stronger protection on serverless, swap it for Upstash Redis / Vercel KV in `src/app/appointment/actions.ts`.

## Backups & data

- The site holds **no patient data**: requests go straight to the front-desk mailbox, which is the system of record. Apply your mailbox retention/backup policy there.
- Code and content are versioned in git; push to a remote (GitHub) for off-site backup.
- Vercel keeps every deployment, so you can roll back instantly from the dashboard.

## Google Business Profile checklist

- Claim and verify the profile for **Summerfield Medical Centre**. Primary category **Hospital**; secondary categories **Medical Center** and **Medical clinic**.
- Use exactly the same name, address and phone (NAP) as `src/content/site.ts`.
- Hours: **Open 24 hours**, every day.
- Website: the home page. Appointment link: `https://<domain>/appointment`.
- Add photos (building, signboard, reception, waiting area) and list services and insurers.
- Paste the profile URL into `site.googleBusinessProfileUrl` (it's added to the JSON-LD `sameAs`).
- After launch: submit `https://<domain>/sitemap.xml` in Google Search Console, and test pages in the Rich Results Test.

## Project structure

```
src/
  app/            routes (home, about, services/[slug], doctors, clinic-schedule,
                  appointment (+ server action), insurance, contact, privacy, cookies)
  components/     Header, EmergencyBanner, MobileActionBar, AppointmentForm, …
  content/        ← edit content here
  lib/            phone helpers, schema.org builders, SEO, analytics, form schema
  proxy.ts        real 404 for unknown service slugs
public/images/    optimised photos and logo
```
