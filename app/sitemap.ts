import type { MetadataRoute } from "next";
import { blogs } from "@/lib/blogs";
import { absUrl, routes } from "@/lib/seo";

export const dynamic = "force-static";

// Served at /sitemap.xml — URLs match the canonical (trailing-slash) form so Google never hits a redirect.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const pages: MetadataRoute.Sitemap = routes.map((r) => ({
    url: absUrl(r.path),
    lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
  const posts: MetadataRoute.Sitemap = blogs.map((b) => ({
    url: absUrl(`/blog/${b.slug}`),
    lastModified: new Date(`${(b.updated ?? b.date)}T00:00:00Z`),
    changeFrequency: "monthly",
    priority: 0.7,
  }));
  return [...pages, ...posts];
}
