// /sitemap.ts — Static sitemap.xml via Next.js Metadata API.
// Evaluated at build time → produces a static /sitemap.xml.
import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/mdx";
import { getAllAuthors } from "@/lib/authors";
import { getAllGlossarySlugs } from "@/lib/glossary";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString();

  const staticEntries: MetadataRoute.Sitemap = [
    {
      url: siteConfig.brand.url,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${siteConfig.brand.url}/blog`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${siteConfig.brand.url}/tags`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${siteConfig.brand.url}/search`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${siteConfig.brand.url}/glossary`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteConfig.brand.url}/compare`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteConfig.brand.url}/finder`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.brand.url}/quiz`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteConfig.brand.url}/calculator`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${siteConfig.brand.url}/tools`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.brand.url}/tools/anchor-scope`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${siteConfig.brand.url}/tools/fuel-cost`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${siteConfig.brand.url}/tools/tow-capacity`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: `${siteConfig.brand.url}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${siteConfig.brand.url}/contact`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${siteConfig.brand.url}/privacy-policy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${siteConfig.brand.url}/disclosures`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const postEntries: MetadataRoute.Sitemap = getAllPosts().map((p) => ({
    url: `${siteConfig.brand.url}/blog/${p.slug}`,
    lastModified: p.updated ?? p.date,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const authorEntries: MetadataRoute.Sitemap = getAllAuthors().map((a) => ({
    url: `${siteConfig.brand.url}/authors/${a.id}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  const glossaryEntries: MetadataRoute.Sitemap = getAllGlossarySlugs().map(({ slug }) => ({
    url: `${siteConfig.brand.url}/glossary/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.4,
  }));

  return [...staticEntries, ...postEntries, ...authorEntries, ...glossaryEntries];
}
