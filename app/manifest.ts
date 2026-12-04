import type { MetadataRoute } from "next";
import { site } from "@/lib/data";
import { defaultDescription } from "@/lib/seo";

// Required for the static export (output: "export").
export const dynamic = "force-static";

// Served at /manifest.webmanifest
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: "MEP Society",
    description: defaultDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0a2463",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
