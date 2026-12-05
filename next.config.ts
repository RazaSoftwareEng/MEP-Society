import type { NextConfig } from "next";

// Static export: the site is built in GitHub Actions (.github/workflows/deploy.yml) and
// uploaded as plain HTML/CSS/JS to the shared Linux hosting (no Node.js runtime there).
// `npm run build` writes the complete site to the `out/` folder.
const nextConfig: NextConfig = {
  output: "export",
  // URLs end with "/" (e.g. /about/) so Apache serves /about/index.html without extra redirects.
  trailingSlash: true,
  // Static hosting has no image optimisation server.
  images: { unoptimized: true },
};

export default nextConfig;
