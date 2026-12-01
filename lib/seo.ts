import type { Metadata } from "next";
import { site } from "./data";

/**
 * Public URL of the site, used for canonical links, sitemap and social previews.
 * Set NEXT_PUBLIC_SITE_URL in Vercel (e.g. https://mepsociety.org) once you have a custom domain.
 * Until then Vercel's production URL is used automatically.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  "http://localhost:3000"
).replace(/\/$/, "");

export const defaultTitle = `${site.name} — ${site.tagline}`;
export const defaultDescription =
  "Professional forum for Mechanical, Electrical & Plumbing engineers in Pakistan — trainings, seminars, the MEP Journal and networking. Based in Lahore.";

export const ogImage = { url: "/og-image.png", width: 1200, height: 630, alt: `${site.name} logo` };

export const baseKeywords = [
  "MEP Society",
  "MEP engineers",
  "Mechanical Electrical Plumbing",
  "HVAC",
  "building services engineering",
  "MEP Pakistan",
  "MEP Lahore",
  "professional development",
  "engineering networking",
];

/** Pages listed in the sitemap. Add new routes here. */
export const routes: { path: string; priority: number; changeFrequency: "daily" | "weekly" | "monthly" | "yearly" }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" },
  { path: "/events", priority: 0.9, changeFrequency: "weekly" },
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
      item: `${siteUrl}${it.path === "/" ? "" : it.path}`,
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
  const fullTitle = title ? `${title} | ${site.name}` : defaultTitle;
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
