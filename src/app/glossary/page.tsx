import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { GlossaryClient } from "@/components/site/glossary-client";
import { buildBreadcrumbLd, JsonLd } from "@/components/site/json-ld";

export const metadata: Metadata = {
  title: "Marine Glossary — Nautical Terms Explained",
  description: `A comprehensive glossary of marine and boating terms used across ${siteConfig.brand.name}'s articles. From 'abaft' to 'working channel' — every nautical term explained clearly.`,
  alternates: { canonical: "/glossary" },
  openGraph: {
    title: `Marine Glossary | ${siteConfig.brand.name}`,
    description: `Every nautical term explained clearly.`,
    url: `${siteConfig.brand.url}/glossary`,
  },
};

// Static route — NO edge runtime
export default function GlossaryPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <JsonLd
        data={buildBreadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Glossary", path: "/glossary" },
        ])}
      />
      <GlossaryClient />
    </div>
  );
}
