import type { NextConfig } from "next";

// Static export for GitHub Pages (papiann.github.io is a user site, so no basePath).
const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default config;
