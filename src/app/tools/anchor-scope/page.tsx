import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { AnchorScopeClient } from "@/components/site/anchor-scope-client";
import { buildBreadcrumbLd, JsonLd } from "@/components/site/json-ld";

export const metadata: Metadata = {
  title: "Anchoring Scope Calculator — How Much Anchor Rode Do You Need?",
  description: `Calculate the right anchor rode length for any water depth and conditions with ${siteConfig.brand.name}'s free anchoring scope calculator. Includes chain recommendation and scope ratio guidance.`,
  alternates: { canonical: "/tools/anchor-scope" },
  openGraph: {
    title: `Anchoring Scope Calculator | ${siteConfig.brand.name}`,
    description: `Find the right anchor rode length for safe anchoring in any conditions.`,
    url: `${siteConfig.brand.url}/tools/anchor-scope`,
  },
};

// Static route — NO edge runtime. Calculations are client-side.
export default function AnchorScopePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <JsonLd
        data={buildBreadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools/anchor-scope" },
          { name: "Anchoring Scope Calculator", path: "/tools/anchor-scope" },
        ])}
      />
      <AnchorScopeClient />
    </div>
  );
}
