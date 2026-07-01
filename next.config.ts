import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  reactStrictMode: true,
  typescript: {
    ignoreBuildErrors: false,
  },
  // Explicitly set the workspace root to avoid the multiple-lockfiles warning.
  turbopack: {
    root: __dirname,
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
  // Inline critical CSS to reduce render-blocking requests
  // Requires critters package to be installed
  experimental: {
    optimizeCss: true,
    // Tree-shake and optimize commonly-used icon/library imports
    optimizePackageImports: [
      "lucide-react",
      "date-fns",
      "recharts",
      "@radix-ui/react-icons",
    ],
  },
  // Cloudflare Pages / next-on-pages compatibility
  // (no special flags needed beyond output: "standalone")
};

export default nextConfig;
