import type { Metadata } from "next";
import { site } from "./data";

/** Public URL of the live site, used for canonical links, sitemap, structured data and social previews. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://mep.org.pk").replace(/\/$/, "");

/** Absolute URL for a page, matching the site's trailing-slash URLs (e.g. https://mep.org.pk/about/). */
export function absUrl(path: string) {
  const clean = path.replace(/^\/+|\/+$/g, "");
  return clean ? `${siteUrl}/${clean}/` : `${siteUrl}/`;
}

/** Google Search Console HTML-tag verification (public value, safe to commit). */
export const googleSiteVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "1zeGsHSEgT_cTX4VJxSmZ1gV-HJP7d7cU1P6ix7EVJk";
/** Bing Webmaster Tools verification — paste the msvalidate.01 value here when available. */
export const bingSiteVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || "";

export const defaultTitle = "MEP Society Pakistan – Forum for MEP Engineers in Lahore";
/** Title shown on link previews (Facebook, WhatsApp, LinkedIn, X) for the home page. */
export const shareTitle = `${site.name} | ${site.tagline}`;
export const defaultDescription =
  "Join Pakistan's forum for Mechanical, Electrical & Plumbing engineers. HVAC & MEP trainings, seminars, site visits and networking in Lahore. Become a member.";

export const ogImage = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: `${site.name} — Forum for MEP Engineers in Pakistan`,
};

export const baseKeywords = [
  "MEP Society",
  "MEP engineers",
  "Mechanical Electrical Plumbing",
  "HVAC",
  "building services engineering",
  "MEP Pakistan",
  "MEP Lahore",
  "MEP engineering",
  "MEP training Lahore",
  "MEP Karachi",
  "MEP Islamabad",
  "MEP Faisalabad",
  "MEP Multan",
  "professional development",
  "engineering networking",
];

/** Pages listed in the sitemap. Add new routes here. */
export const routes: { path: string; priority: number; changeFrequency: "daily" | "weekly" | "monthly" | "yearly" }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" },
  { path: "/events", priority: 0.9, changeFrequency: "weekly" },
  { path: "/speakers", priority: 0.8, changeFrequency: "weekly" },
  { path: "/news", priority: 0.8, changeFrequency: "weekly" },
  { path: "/blog", priority: 0.8, changeFrequency: "weekly" },
  { path: "/board", priority: 0.6, changeFrequency: "yearly" },
  { path: "/membership", priority: 0.9, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.7, changeFrequency: "yearly" },
];

/** schema.org BreadcrumbList: Home › page (› subpage). */
export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absUrl(it.path),
    })),
  };
}

/** Builds complete per-page metadata: title, description, canonical, Open Graph and Twitter card. */
export function pageMetadata({
  title,
  description,
  path,
  keywords = [],
}: {
  title?: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  const fullTitle = title ? `${title} | ${site.name}` : shareTitle;
  return {
    title: title ?? { absolute: defaultTitle },
    description,
    keywords: [...keywords, ...baseKeywords],
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: path,
      siteName: site.name,
      title: fullTitle,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
  };
}
