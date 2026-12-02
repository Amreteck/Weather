import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // WeatherAPI condition icons
    remotePatterns: [{ protocol: "https", hostname: "cdn.weatherapi.com" }],
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
