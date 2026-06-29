import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { TowCapacityClient } from "@/components/site/tow-capacity-client";
import { buildBreadcrumbLd, JsonLd } from "@/components/site/json-ld";

export const metadata: Metadata = {
  title: "Boat Tow Capacity Calculator — Safe Towing Weight & Safety Margin",
  description: `Check whether your tow vehicle can safely launch and haul your boat + trailer with ${siteConfig.brand.name}'s free tow capacity calculator. Get a pass/warn/fail rating and recommended safety margin.`,
  alternates: { canonical: "/tools/tow-capacity" },
  openGraph: {
    title: `Boat Tow Capacity Calculator | ${siteConfig.brand.name}`,
    description: `Compute total towed weight and safety margin before you hook up.`,
    url: `${siteConfig.brand.url}/tools/tow-capacity`,
  },
};

// Static route — NO edge runtime. Calculations are client-side.
export default function TowCapacityPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <JsonLd
        data={buildBreadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools/tow-capacity" },
          { name: "Tow Capacity Calculator", path: "/tools/tow-capacity" },
        ])}
      />
      <TowCapacityClient />
    </div>
  );
}
