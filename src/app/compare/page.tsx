import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { CompareClient } from "@/components/site/compare-client";
import { buildBreadcrumbLd, JsonLd } from "@/components/site/json-ld";

export const metadata: Metadata = {
  title: "Compare Boats — Side-by-Side Specs & Reviews",
  description: `Compare boats side-by-side with ${siteConfig.brand.name}'s interactive comparison tool. See specs, pricing, and expert verdicts for center consoles, bowriders, pontoons, and more.`,
  alternates: { canonical: "/compare" },
  openGraph: {
    title: `Compare Boats | ${siteConfig.brand.name}`,
    description: `Side-by-side boat comparison tool.`,
    url: `${siteConfig.brand.url}/compare`,
  },
};

// Static route — NO edge runtime. Comparison is client-side.
export default function ComparePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <JsonLd
        data={buildBreadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Compare", path: "/compare" },
        ])}
      />
      <CompareClient />
    </div>
  );
}
