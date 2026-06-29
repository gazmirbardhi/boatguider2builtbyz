import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { CalculatorClient } from "@/components/site/calculator-client";
import { buildBreadcrumbLd, JsonLd } from "@/components/site/json-ld";

export const metadata: Metadata = {
  title: "Boat Speed & Power Calculator — Estimate Performance",
  description: `Calculate your boat's theoretical planing speed, hull speed, and required horsepower with ${siteConfig.brand.name}'s free marine calculator. Based on naval architecture formulas.`,
  alternates: { canonical: "/calculator" },
  openGraph: {
    title: `Boat Speed Calculator | ${siteConfig.brand.name}`,
    description: `Estimate planing speed, hull speed, and required horsepower.`,
    url: `${siteConfig.brand.url}/calculator`,
  },
};

// Static route — NO edge runtime. Calculations are client-side.
export default function CalculatorPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <JsonLd
        data={buildBreadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Calculator", path: "/calculator" },
        ])}
      />
      <CalculatorClient />
    </div>
  );
}
