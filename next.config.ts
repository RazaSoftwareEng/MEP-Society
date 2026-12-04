import type { NextConfig } from "next";

// Static export: the site is built in GitHub Actions and uploaded as plain
// HTML/CSS/JS to the shared Linux hosting (no Node.js runtime there).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
