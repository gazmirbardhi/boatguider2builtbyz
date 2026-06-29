// /robots.ts — Static robots.txt via Next.js Metadata API.
// Allows Googlebot, Bingbot, Twitterbot, Facebook, AND major AI crawlers
// (GPTBot, ClaudeBot, PerplexityBot, AppleBot-Extended, CCBot).
// Evaluated at build time → produces a static /robots.txt.
import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Major search engines
      {
        userAgent: ["Googlebot", "Bingbot", "Twitterbot", "facebookexternalhit", "Applebot"],
        allow: "/",
        disallow: ["/api/", "/search-index.json"],
      },
      // AI crawlers — explicitly allowed (opt-in to AI search indexing)
      {
        userAgent: ["GPTBot", "ClaudeBot", "Claude-Web", "PerplexityBot", "CCBot", "Applebot-Extended", " anthropic-ai", "Bytespider"],
        allow: "/",
        disallow: ["/api/", "/search-index.json"],
      },
      // Everyone else
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/search-index.json", "/blog/page/"],
      },
    ],
    sitemap: `${siteConfig.brand.url}/sitemap.xml`,
    host: siteConfig.brand.url,
  };
}
