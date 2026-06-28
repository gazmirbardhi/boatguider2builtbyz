import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { FuelCostClient } from "@/components/site/fuel-cost-client";
import { buildBreadcrumbLd, JsonLd } from "@/components/site/json-ld";

export const metadata: Metadata = {
  title: "Boat Fuel Cost Estimator — Trip Fuel, Time, and NMPG Calculator",
  description: `Estimate fuel burn, trip cost, and nautical-mile-per-gallon efficiency for any boat trip with ${siteConfig.brand.name}'s free fuel cost calculator. Includes presets for common boat types.`,
  alternates: { canonical: "/tools/fuel-cost" },
  openGraph: {
    title: `Boat Fuel Cost Estimator | ${siteConfig.brand.name}`,
    description: `Plan your next trip: fuel needed, cost, time, and NMPG.`,
    url: `${siteConfig.brand.url}/tools/fuel-cost`,
  },
};

// Static route — NO edge runtime. Calculations are client-side.
export default function FuelCostPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <JsonLd
        data={buildBreadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools/fuel-cost" },
          { name: "Fuel Cost Estimator", path: "/tools/fuel-cost" },
        ])}
      />
      <FuelCostClient />
    </div>
  );
}
