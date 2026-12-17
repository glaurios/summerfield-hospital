import type { Metadata, Viewport } from "next";
import { Nunito_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { site } from "@/content/site";
import { hospitalSchema } from "@/lib/schema";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp, MobileActionBar } from "@/components/MobileActionBar";
import { CookieBanner } from "@/components/CookieBanner";
import { RevealObserver } from "@/components/RevealObserver";
import { JsonLd } from "@/components/JsonLd";
import "./globals.css";

const nunito = Nunito_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-nunito",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Summerfield Medical Center",
    template: "%s | Summerfield Medical Center",
  },
  description: site.description,
  applicationName: "Summerfield Medical Center",
  keywords: [
    "hospital in Kumasi",
    "hospital Ahodwo",
    "24 hour hospital Kumasi",
    "clinic Ahodwo Kumasi",
    "Summerfield Medical Centre",
    "diabetes clinic Kumasi",
    "gynaecologist Kumasi",
    "4D ultrasound scan Kumasi",
  ],
  openGraph: {
    siteName: site.name,
    locale: "en_GH",
    type: "website",
  },
  formatDetection: { telephone: true },
  other: {
    "geo.region": "GH-AH",
    "geo.placename": "Kumasi",
    "geo.position": `${site.address.geo.lat};${site.address.geo.lng}`,
  },
};

export const viewport: Viewport = {
  themeColor: "#1646b3",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const maintenanceMode = process.env.MAINTENANCE_MODE === "true";

  return (
    <html lang="en-GH" className={nunito.variable}>
      <body className={`flex min-h-dvh flex-col font-sans ${maintenanceMode ? "" : "pb-[calc(3.5rem+env(safe-area-inset-bottom))] md:pb-0"}`}>
        {!maintenanceMode && (
          <>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-bold focus:text-brand-800"
            >
              Skip to main content
            </a>
            <JsonLd data={hospitalSchema()} />
            <Header />
          </>
        )}
        <main id="main" className="flex-1">
          {children}
        </main>
        {!maintenanceMode && (
          <>
            <Footer />
            <MobileActionBar />
            <FloatingWhatsApp />
            <CookieBanner />
            <RevealObserver />
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}
