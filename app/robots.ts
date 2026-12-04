import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

// Required for the static export (output: "export").
export const dynamic = "force-static";

// Served at /robots.txt
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
