import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, AlertTriangle, FileText, ExternalLink } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buildBreadcrumbLd, JsonLd } from "@/components/site/json-ld";
import { ProseTableOfContents } from "@/components/site/prose-table-of-contents";

export const metadata: Metadata = {
  title: "Affiliate Disclosures",
  description: `How ${siteConfig.brand.name} makes money: affiliate partnerships, sponsored content, and our editorial independence policy.`,
  alternates: { canonical: "/disclosures" },
  robots: { index: true, follow: true },
};

const lastUpdated = "June 1, 2025";

const affiliatePartners = [
  { name: "Amazon Associates", domain: "amazon.com", disclosure: "As an Amazon Associate we earn from qualifying purchases." },
  { name: "West Marine", domain: "westmarine.com", disclosure: "Affiliate partner." },
  { name: "Defender Industries", domain: "defender.com", disclosure: "Affiliate partner." },
  { name: "Fisheries Supply", domain: "fisheriessupply.com", disclosure: "Affiliate partner." },
  { name: "Go2Marine", domain: "go2marine.com", disclosure: "Affiliate partner." },
  { name: "eBay Partner Network", domain: "ebay.com", disclosure: "Affiliate partner." },
];

export default function DisclosuresPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-20 lg:px-8">
      <JsonLd
        data={buildBreadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Disclosures", path: "/disclosures" },
        ])}
      />
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_220px]">
        <div className="min-w-0">
      <header>
        <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
          <ShieldCheck className="mr-1.5 h-3.5 w-3.5" />
          Transparency
        </Badge>
        <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Affiliate Disclosures
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">Last updated: {lastUpdated}</p>
      </header>

      <div className="prose mt-10 max-w-none">
        <p>
          {siteConfig.brand.name} is reader-supported. When you buy through links on our site, we may earn an affiliate commission. This page explains how that works, how much we earn, and the safeguards we maintain to keep our editorial recommendations honest.
        </p>
      </div>

      {/* The commitment */}
      <Card className="mt-8 border-primary/30 bg-primary/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-serif text-xl">
            <ShieldCheck className="h-5 w-5 text-primary" />
            Our editorial independence pledge
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm leading-relaxed text-foreground/90">
          <p>
            <strong>We never accept payment for positive reviews.</strong> Affiliate revenue funds the site; it does not influence our ratings, our verdicts, or our recommendations.
          </p>
          <p>
            We recommend products we have tested ourselves. When a product does not earn a recommendation, we say so — even when the brand is an affiliate partner. Our reputation is worth more than any single commission.
          </p>
          <p>
            Review units provided by manufacturers are returned, purchased, or donated to a nonprofit partner after testing. We do not keep free gear in exchange for coverage.
          </p>
        </CardContent>
      </Card>

      {/* How affiliate links work */}
      <section className="mt-10">
        <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground">
          How affiliate links work
        </h2>
        <div className="prose mt-3 max-w-none">
          <p>
            Some links on {siteConfig.brand.name} are affiliate links. When you click one of these links and make a purchase on the partner site, we receive a small commission — typically 1% to 8% of the purchase price — at no additional cost to you. The commission is paid by the retailer, not by you.
          </p>
          <p>
            We mark affiliate links in two ways:
          </p>
          <ul>
            <li>
              <strong>HTML attribute:</strong> every affiliate link carries <code>rel="nofollow sponsored noopener noreferrer"</code>, which tells search engines not to pass ranking credit and tells you, the reader, that the link is monetized.
            </li>
            <li>
              <strong>Inline disclosure:</strong> articles containing affiliate links include a short disclosure at the top of the article body.
            </li>
          </ul>
        </div>
      </section>

      {/* Affiliate partners */}
      <section className="mt-10">
        <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground">
          Our affiliate partners
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          A complete list of retailers whose links may appear on {siteConfig.brand.name}.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {affiliatePartners.map((p) => (
            <Card key={p.domain} className="border-border">
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-foreground">{p.name}</p>
                    <p className="text-xs text-muted-foreground">{p.domain}</p>
                  </div>
                  <ExternalLink className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                </div>
                <p className="mt-2 text-xs text-muted-foreground">{p.disclosure}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* FTC compliance */}
      <section className="mt-10">
        <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground">
          FTC compliance
        </h2>
        <div className="prose mt-3 max-w-none">
          <p>
            These disclosures comply with the United States Federal Trade Commission's <a href="https://www.ftc.gov/business-guidance/advertising-marketing/endorsements-influencers" target="_blank" rel="noopener noreferrer">Guides Concerning the Use of Endorsements and Testimonials in Advertising</a> (16 CFR Part 255). The FTC requires clear and conspicuous disclosure of material connections between endorsers and the products they endorse. We place affiliate disclosures at the top of articles that contain affiliate links, before any product recommendation appears.
          </p>
        </div>
      </section>

      {/* Sponsored content */}
      <section className="mt-10">
        <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground">
          Sponsored content
        </h2>
        <div className="prose mt-3 max-w-none">
          <p>
            On rare occasions, {siteConfig.brand.name} accepts sponsored content from manufacturers whose products we have independently tested and would recommend regardless of sponsorship. Sponsored articles are clearly labeled at the top with a "Sponsored" badge and a disclosure paragraph. Sponsored content is editorially independent — the sponsor does not review or approve the article before publication.
          </p>
          <p>
            We do not accept sponsored reviews. If a brand wants to sponsor a review of their product, the review is conducted by our standard methodology, the verdict is ours, and the sponsor accepts the risk of a negative outcome.
          </p>
        </div>
      </section>

      {/* What we don't do */}
      <Card className="mt-10 border-destructive/30 bg-destructive/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-serif text-xl text-destructive">
            <AlertTriangle className="h-5 w-5" />
            What we don't do
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm leading-relaxed text-foreground/90">
            <li>❌ We do not accept payment for positive reviews.</li>
            <li>❌ We do not allow advertisers to review or approve editorial content.</li>
            <li>❌ We do not participate in ad networks that track you across sites.</li>
            <li>❌ We do not sell your personal data to data brokers.</li>
            <li>❌ We do not publish sponsored content without a clear "Sponsored" label.</li>
            <li>❌ We do not let affiliate commission rates influence which products we recommend.</li>
          </ul>
        </CardContent>
      </Card>

      {/* Revenue breakdown */}
      <section className="mt-10">
        <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground">
          How we spend what we earn
        </h2>
        <div className="prose mt-3 max-w-none">
          <p>
            Affiliate revenue funds {siteConfig.brand.name}'s operations. A rough breakdown:
          </p>
          <ul>
            <li><strong>~55%</strong> — writer fees and on-water testing costs (fuel, launch fees, equipment rental)</li>
            <li><strong>~20%</strong> — hosting, CDN, and editorial tooling</li>
            <li><strong>~15%</strong> — review unit purchases and returns</li>
            <li><strong>~10%</strong> — site maintenance, legal, and reserves</li>
          </ul>
          <p>
            We are independently owned. We have no outside investors and no debt. Our editorial team has full authority over what we cover and what we say.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section className="mt-10 rounded-2xl border border-border bg-muted/30 p-6">
        <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-foreground">
          <FileText className="h-5 w-5 text-primary" />
          Questions?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          If you have questions about our affiliate relationships, sponsored content, or editorial independence, please <Link href="/contact" className="text-primary underline underline-offset-2">contact us</Link> — we're happy to answer.
        </p>
      </section>
        </div>

        {/* TOC sidebar (desktop only) */}
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <ProseTableOfContents containerSelector="main" />
          </div>
        </aside>
      </div>
    </div>
  );
}
