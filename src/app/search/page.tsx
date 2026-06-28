import type { Metadata } from "next";
import { SearchPageClient } from "@/components/site/search-page-client";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Search Articles",
  description: `Search every ${siteConfig.brand.name} article — boat reviews, marine electronics, seamanship guides, and more. Find exactly what you need.`,
  alternates: { canonical: "/search" },
  robots: { index: true, follow: true },
  openGraph: {
    title: `Search | ${siteConfig.brand.name}`,
    description: `Search every ${siteConfig.brand.name} article.`,
    url: `${siteConfig.brand.url}/search`,
  },
};

// Static route — NO edge runtime. The search itself is client-side
// (fetches /search-index.json and runs Fuse.js in the browser).
export default function SearchPage() {
  return <SearchPageClient />;
}
