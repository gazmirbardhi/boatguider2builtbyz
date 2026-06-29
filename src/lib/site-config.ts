/**
 * BoatGuider Site Configuration
 * Single source of truth for brand, navigation, footer, and feature flags.
 */

/**
 * Resolve the site URL dynamically based on the execution context.
 * Priority:
 *   1. NEXT_PUBLIC_SITE_URL (explicit override — production, staging)
 *   2. VERCEL_URL (Vercel preview deployments — auto-injected)
 *   3. http://localhost:3000 (local development fallback)
 *
 * This prevents hardcoded production URLs from contaminating tracking data
 * during staging, preview, or local testing environments.
 */
function resolveSiteUrl(): string {
  // Explicit override (highest priority)
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (envUrl) {
    return envUrl.replace(/\/$/, ""); // strip trailing slash
  }

  // Vercel preview deployments (auto-injected by Vercel)
  // VERCEL_URL does NOT include a protocol — we add https://
  const vercelUrl = process.env.VERCEL_URL;
  if (vercelUrl) {
    return `https://${vercelUrl}`;
  }

  // Local development fallback
  return "http://localhost:3000";
}

export const siteConfig = {
  brand: {
    name: "BoatGuider",
    domain: "boatguider.com",
    url: resolveSiteUrl(),
    tagline: "Independent reviews, buying guides, and seamanship for the modern boater.",
    description:
      "BoatGuider publishes in-depth, expert-reviewed guides on boats, marine electronics, and seamanship.",
    twitter: "@boatguider",
    logo: "/logo.svg",
    ogImage: "/images/og-default.svg",
    keywords: [
      "boat reviews",
      "marine electronics",
      "seamanship",
      "boat buying guide",
    ],
  },
  nav: [
    { title: "Home", href: "/" },
    { title: "Blog", href: "/blog" },
    { title: "Reviews", href: "/blog?category=Reviews" },
    { title: "Guides", href: "/blog?category=Guides" },
    { title: "Tools", href: "/tools" },
    { title: "About", href: "/about" },
    { title: "Contact", href: "/contact" },
  ],
  footer: {
    columns: [
      {
        title: "Content",
        links: [
          { title: "Blog", href: "/blog" },
          { title: "Reviews", href: "/blog?category=Reviews" },
          { title: "Guides", href: "/blog?category=Guides" },
          { title: "Glossary", href: "/glossary" },
        ],
      },
      {
        title: "Tools",
        links: [
          { title: "All Tools", href: "/tools" },
          { title: "Compare Boats", href: "/compare" },
          { title: "Boat Finder", href: "/finder" },
          { title: "Performance Calculator", href: "/calculator" },
          { title: "Anchoring Scope", href: "/tools/anchor-scope" },
          { title: "Fuel Cost Estimator", href: "/tools/fuel-cost" },
          { title: "Tow Capacity", href: "/tools/tow-capacity" },
          { title: "Vocabulary Quiz", href: "/quiz" },
        ],
      },
      {
        title: "Company",
        links: [
          { title: "About", href: "/about" },
          { title: "Contact", href: "/contact" },
          { title: "Privacy", href: "/privacy-policy" },
          { title: "Disclosures", href: "/disclosures" },
        ],
      },
    ],
  },
  features: {
    calculators: false,
    commandPalette: true,
    readingProgress: true,
    relatedPosts: true,
  },
  /**
   * Substrings that mark an outbound link as affiliate.
   * Such links get rel="nofollow sponsored".
   */
  affiliateKeywords: [
    "amazon.",
    "amzn.",
    "westmarine.",
    "defender.",
    "fisheriessupply",
    "go2marine",
    "ebay.",
  ],
} as const;

export type SiteConfig = typeof siteConfig;
export type NavItem = (typeof siteConfig.nav)[number];
export type FooterColumn = (typeof siteConfig.footer.columns)[number];

/**
 * POSTS_PER_PAGE — pagination constant used by both the edge blog listing
 * and the static pre-rendered pagination route. Keep them in sync.
 */
export const POSTS_PER_PAGE = 12;
