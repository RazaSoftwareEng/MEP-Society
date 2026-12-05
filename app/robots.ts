import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

export const dynamic = "force-static";

// Served at /robots.txt
export default function robots(): MetadataRoute.Robots {
  return {
    // /api/ only holds the form mailer (contact.php) — nothing to index there.
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
