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
  // Product images come from the Noroff API's image host.
  images: {
    remotePatterns: [new URL("https://static.noroff.dev/**")],
  },
};

export default nextConfig;
