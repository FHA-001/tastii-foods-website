import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/lib/site";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

const title = "Tastii Foods and Beverages Ltd | Mixed Spices, Curry Powder & Thyme";
const description =
  "Tastii Foods and Beverages Ltd is a Nigerian spice brand based in Kano. Discover Tastii Mixed Spices, Curry Powder and Thyme, and enquire on WhatsApp or become a Tastii distributor.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Tastii Foods" },
  description,
  applicationName: site.shortName,
  keywords: [
    "Tastii Foods",
    "Tastii Mixed Spices",
    "Tastii Curry Powder",
    "Tastii Thyme",
    "Nigerian spices",
    "spice manufacturer Kano",
    "seasoning Nigeria",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: site.name,
    title,
    description,
    url: "/",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#d91e18",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  alternateName: site.shortName,
  slogan: site.tagline,
  url: siteUrl,
  email: site.email,
  telephone: "+2349073170718",
  address: {
    "@type": "PostalAddress",
    streetAddress: "No. 72 Agalawa Road, Wangara-Hawan Dawaki, Kumbotso LGA",
    addressRegion: "Kano State",
    addressCountry: "NG",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: "+2349073170718",
      email: site.email,
      areaServed: "NG",
      availableLanguage: "English",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <noscript>
          <style>{`.reveal,.fade-up{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
