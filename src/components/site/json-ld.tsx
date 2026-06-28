import { siteConfig } from "@/lib/site-config";

interface Crumb {
  name: string;
  path: string;
}

/**
 * Build a BreadcrumbList JSON-LD object from a list of crumbs.
 * The first crumb is always Home; the last is the current page.
 * Returns a script-ready object (call JSON.stringify on the consumer side).
 */
export function buildBreadcrumbLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${siteConfig.brand.url}${c.path}`,
    })),
  };
}

/**
 * Render a JSON-LD script tag. Use in server components to emit structured
 * data without duplicating the boilerplate.
 */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
