import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Product images come from Unsplash (plus. and images.) via the Noroff API.
  // Object form, because the URL form also requires an empty query string.
  images: {
    remotePatterns: [{ protocol: "https", hostname: "*.unsplash.com" }],
  },
};

export default nextConfig;
