import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  reactStrictMode: true,
  typescript: {
    ignoreBuildErrors: false,
  },
  // Allow the preview origin (sandbox gateway) to fetch _next assets in dev.
  allowedDevOrigins: ["*.space-z.ai", "*.z.ai"],
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "cdn.boatguider.com" },
    ],
  },
  // Cloudflare Pages / next-on-pages compatibility
  // (no special flags needed beyond output: "standalone")
};

export default nextConfig;
