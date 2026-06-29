// /feed.xml/route.ts — RSS 2.0 feed, edge runtime.
import { getAllPosts } from "@/lib/mdx";
import { getAuthor } from "@/lib/authors";
import { siteConfig } from "@/lib/site-config";

export const runtime = "edge";

function escapeXml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const posts = getAllPosts().slice(0, 50);
  const buildDate = new Date().toUTCString();

  const items = posts
    .map((p) => {
      let authorName = p.author;
      try {
        authorName = getAuthor(p.author).name;
      } catch {
        /* ignore */
      }
      const url = `${siteConfig.brand.url}/blog/${p.slug}`;
      const pubDate = new Date(p.date).toUTCString();
      return `    <item>
      <title>${escapeXml(p.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escapeXml(p.description)}</description>
      <category>${escapeXml(p.category)}</category>
      <dc:creator>${escapeXml(authorName)}</dc:creator>
      <pubDate>${pubDate}</pubDate>${p.tags.map((t) => `\n      <category>${escapeXml(t)}</category>`).join("")}
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${escapeXml(siteConfig.brand.name)}</title>
    <link>${siteConfig.brand.url}</link>
    <description>${escapeXml(siteConfig.brand.description)}</description>
    <language>en-us</language>
    <lastBuildDate>${buildDate}</lastBuildDate>
    <atom:link href="${siteConfig.brand.url}/feed.xml" rel="self" type="application/rss+xml" />
    <image>
      <url>${siteConfig.brand.url}${siteConfig.brand.logo}</url>
      <title>${escapeXml(siteConfig.brand.name)}</title>
      <link>${siteConfig.brand.url}</link>
    </image>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "content-type": "application/rss+xml; charset=utf-8",
      "cache-control": "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
