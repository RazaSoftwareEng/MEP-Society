import type { MetadataRoute } from "next";
import { blogs } from "@/lib/blogs";
import { routes, siteUrl } from "@/lib/seo";

// Required for the static export (output: "export").
export const dynamic = "force-static";

// Served at /sitemap.xml
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const pages: MetadataRoute.Sitemap = routes.map((r) => ({
    url: `${siteUrl}${r.path === "/" ? "" : r.path}`,
    lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
  const posts: MetadataRoute.Sitemap = blogs.map((b) => ({
    url: `${siteUrl}/blog/${b.slug}`,
    lastModified: new Date(`${b.date}T00:00:00Z`),
    changeFrequency: "monthly",
    priority: 0.7,
  }));
  return [...pages, ...posts];
}
