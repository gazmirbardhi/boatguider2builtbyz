import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { buildBreadcrumbLd, JsonLd } from "@/components/site/json-ld";
import { ProseTableOfContents } from "@/components/site/prose-table-of-contents";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.brand.name} collects, uses, and protects your personal information.`,
  alternates: { canonical: "/privacy-policy" },
  robots: { index: true, follow: true },
};

const lastUpdated = "June 1, 2025";

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-20 lg:px-8">
      <JsonLd
        data={buildBreadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ])}
      />
      <header>
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">Legal</p>
        <h1 className="mt-1 font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">Last updated: {lastUpdated}</p>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_220px]">
        <div className="prose max-w-none">
        <p>
          This Privacy Policy explains how {siteConfig.brand.name} ("we", "us", or "our") collects, uses, and discloses information when you visit {siteConfig.brand.domain} (the "Site"). We are committed to protecting your privacy and complying with the California Consumer Privacy Act (CCPA), the EU General Data Protection Regulation (GDPR), and other applicable privacy laws.
        </p>

        <h2>Information We Collect</h2>
        <h3>Information you provide directly</h3>
        <p>
          When you contact us through our contact form, subscribe to our newsletter, or email us, we collect the information you choose to provide: your name, email address, and the contents of your message. We do not require an account to read our content.
        </p>

        <h3>Information collected automatically</h3>
        <p>
          Like most websites, we collect anonymous usage data through privacy-friendly analytics. This includes:
        </p>
        <ul>
          <li>Pages visited and time on page</li>
          <li>Approximate geographic region (country/state)</li>
          <li>Referring website or search engine</li>
          <li>Device type and browser</li>
          <li>Anonymous session identifiers (first-party cookies only)</li>
        </ul>
        <p>
          We do not use third-party tracking pixels for advertising. We do not sell your data to data brokers. We do not participate in cross-site ad networks.
        </p>

        <h2>Cookies</h2>
        <p>
          We use a small number of first-party cookies and browser storage to remember your theme preference (light/dark), preserve your reading position, and aggregate anonymous analytics. We do not use third-party advertising cookies.
        </p>
        <p>
          You can disable cookies in your browser settings without affecting your ability to read our content. Theme preference will not be remembered across sessions if cookies are disabled.
        </p>

        <h2>How We Use Your Information</h2>
        <ul>
          <li>To respond to your inquiries and provide customer support</li>
          <li>To send our newsletter, if you have explicitly subscribed (you can unsubscribe at any time)</li>
          <li>To analyze aggregate usage patterns and improve our content</li>
          <li>To detect and prevent abuse, fraud, or security incidents</li>
          <li>To comply with legal obligations</li>
        </ul>

        <h2>Affiliate Links</h2>
        <p>
          Some links on this site are affiliate links. When you click an affiliate link and make a purchase, we may earn a commission at no additional cost to you. Affiliate links are identified with rel="nofollow sponsored" attributes. Our use of affiliate links does not affect our editorial recommendations. See our <a href="/disclosures">Affiliate Disclosures</a> for full details.
        </p>

        <h2>Data Retention</h2>
        <p>
          We retain contact form submissions and email correspondence for up to 24 months for quality and legal purposes. Newsletter subscriptions are retained until you unsubscribe. Anonymous analytics data is retained for up to 26 months.
        </p>

        <h2>Your Rights</h2>
        <p>
          Depending on your jurisdiction, you may have the right to:
        </p>
        <ul>
          <li>Request access to the personal data we hold about you</li>
          <li>Request correction or deletion of your personal data</li>
          <li>Object to or restrict our processing of your data</li>
          <li>Withdraw consent to processing at any time</li>
          <li>Receive your data in a portable format</li>
        </ul>
        <p>
          To exercise any of these rights, email <a href="mailto:privacy@boatguider.com">privacy@boatguider.com</a>. We will respond within 30 days.
        </p>

        <h2>Third-Party Services</h2>
        <p>
          We use the following third-party services, each of which has its own privacy policy:
        </p>
        <ul>
          <li><strong>Cloudflare</strong> — content delivery and security (Cloudflare Privacy Policy)</li>
          <li><strong>Privacy-friendly analytics</strong> — aggregated, anonymous usage statistics</li>
          <li><strong>Email provider</strong> — for newsletter delivery, if you subscribe</li>
        </ul>
        <p>
          We do not share your personal data with social media platforms, advertising networks, or data brokers.
        </p>

        <h2>Children's Privacy</h2>
        <p>
          Our Site is not directed to children under 13, and we do not knowingly collect personal information from children under 13. If you believe we have collected information from a child, please contact us and we will delete it.
        </p>

        <h2>Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. The "Last updated" date at the top of this page reflects the most recent revision. We will not materially reduce your privacy rights without notice.
        </p>

        <h2>Contact Us</h2>
        <p>
          Questions about this Privacy Policy? Email <a href="mailto:privacy@boatguider.com">privacy@boatguider.com</a> or write to us at:
        </p>
        <blockquote>
          {siteConfig.brand.name}<br />
          Attn: Privacy<br />
          Beaufort, NC 28516<br />
          United States
        </blockquote>
        </div>

        {/* TOC sidebar (desktop only) */}
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <ProseTableOfContents />
          </div>
        </aside>
      </div>
    </div>
  );
}
