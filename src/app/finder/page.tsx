import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { FinderClient } from "@/components/site/finder-client";
import { buildBreadcrumbLd, JsonLd } from "@/components/site/json-ld";

export const metadata: Metadata = {
  title: "Boat Finder — Find Your Perfect Boat in 5 Questions",
  description: `Answer 5 quick questions about your boating needs and ${siteConfig.brand.name} will recommend the right boat. Based on our expert reviews and 20+ years of on-water testing.`,
  alternates: { canonical: "/finder" },
  openGraph: {
    title: `Boat Finder | ${siteConfig.brand.name}`,
    description: `Find your perfect boat in 5 questions.`,
    url: `${siteConfig.brand.url}/finder`,
  },
};

// Static route — NO edge runtime. Quiz logic is client-side.
export default function FinderPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <JsonLd
        data={buildBreadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Boat Finder", path: "/finder" },
        ])}
      />
      <FinderClient />
    </div>
  );
}
