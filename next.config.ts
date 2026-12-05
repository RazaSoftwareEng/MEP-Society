import type { NextConfig } from "next";

// The live site (https://mep.org.pk) is hosted on Apache as a static export:
// `npm run build` writes the complete site to the `out/` folder — upload its contents to public_html.
const nextConfig: NextConfig = {
  output: "export",
  // URLs end with "/" (e.g. /about/) so Apache serves /about/index.html without extra redirects.
  trailingSlash: true,
  // Static hosting has no image optimisation server.
  images: { unoptimized: true },
};

export default nextConfig;
