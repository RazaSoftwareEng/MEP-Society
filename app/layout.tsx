import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import FloatingContact from "@/components/FloatingContact";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/data";
import {
  absUrl,
  baseKeywords,
  bingSiteVerification,
  defaultDescription,
  defaultTitle,
  shareTitle,
  googleSiteVerification,
  ogImage,
  siteUrl,
} from "@/lib/seo";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: defaultTitle, template: `%s | ${site.name}` },
  description: defaultDescription,
  applicationName: site.name,
  keywords: baseKeywords,
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  publisher: site.name,
  category: "Engineering",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: site.name,
    title: shareTitle,
    description: defaultDescription,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: shareTitle,
    description: defaultDescription,
    images: [ogImage.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  // Stable icon URLs (no build hash) so Google keeps the same favicon across deploys.
  // Google recommends square icons in multiples of 48px.
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
  formatDetection: { telephone: false },
  verification: {
    google: googleSiteVerification,
    ...(bingSiteVerification && { other: { "msvalidate.01": bingSiteVerification } }),
  },
};

export const viewport: Viewport = {
  themeColor: "#0a2463",
  width: "device-width",
  initialScale: 1,
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: site.name,
  alternateName: ["MEP Society Pakistan", "MEP Society Lahore", "mep.org.pk"],
  description: defaultDescription,
  slogan: site.tagline,
  url: absUrl("/"),
  logo: `${siteUrl}/icon-512.png`,
  image: `${siteUrl}${ogImage.url}`,
  email: site.email,
  telephone: [site.phone, site.phone2],
  areaServed: [{ "@type": "Country", name: "Pakistan" }, ...site.cities.map((name) => ({ "@type": "City", name }))],
  knowsAbout: ["HVAC", "Electrical engineering", "Plumbing", "Building services", "Energy efficiency", "Solar PV"],
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      telephone: "+92-323-0045613",
      email: site.email,
      areaServed: "PK",
      availableLanguage: ["English", "Urdu"],
    },
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      telephone: "+92-334-6070617",
      email: site.email,
      areaServed: "PK",
      availableLanguage: ["English", "Urdu"],
    },
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "797, 1st Floor, Block G4, Johar Town",
    addressLocality: "Lahore",
    addressRegion: "Punjab",
    addressCountry: "PK",
  },
  sameAs: Object.values(site.socials).filter((u) => u.startsWith("http")),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>
        <JsonLd data={organizationJsonLd} />
        <Header />
        <main>{children}</main>
        <Footer />
        <ScrollReveal />
        <FloatingContact />
      </body>
    </html>
  );
}
