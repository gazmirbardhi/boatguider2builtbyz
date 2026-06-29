// /search-index.json/route.ts — Pre-built search index for client-side Fuse.js.
// Edge runtime; served with long cache headers.
import { getAllPosts } from "@/lib/mdx";
import { getAuthor } from "@/lib/authors";

export const runtime = "edge";

interface SearchEntry {
  slug: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  author: string;
  date: string;
  readingTime: number;
  href: string;
}

export async function GET() {
  const posts = getAllPosts();
  const index: SearchEntry[] = posts.map((p) => {
    let authorName = p.author;
    try {
      authorName = getAuthor(p.author).name;
    } catch {
      /* ignore */
    }
    return {
      slug: p.slug,
      title: p.title,
      description: p.description,
      category: p.category,
      tags: p.tags,
      author: authorName,
      date: p.date,
      readingTime: p.readingTime,
      href: `/blog/${p.slug}`,
    };
  });

  return Response.json(index, {
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
