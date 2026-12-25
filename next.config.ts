import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  devIndicators: false,
  async redirects() {
    return [
      { source: "/industries", destination: "/products", permanent: false },
      { source: "/quality", destination: "/infrastructure", permanent: false },
      { source: "/ready-stock", destination: "/contact", permanent: false },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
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
