import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  getAllPosts,
  getCategories,
  getAllTags,
  getPaginatedPosts,
  getTotalPages,
} from "@/lib/mdx";
import { POSTS_PER_PAGE, siteConfig } from "@/lib/site-config";
import { BlogList } from "@/components/site/blog-list";

// STATIC route — NO edge runtime (uses generateStaticParams).
// Pre-renders /blog/page/2, /blog/page/3, ... at build time.

interface PageProps {
  params: Promise<{ number: string }>;
}

export function generateStaticParams() {
  const total = getTotalPages();
  // Page 1 is handled by /blog itself; only generate pages 2..N here.
  return Array.from({ length: Math.max(0, total - 1) }, (_, i) => ({
    number: String(i + 2),
  }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { number } = await params;
  const n = parseInt(number, 10);
  return {
    title: `Blog — Page ${n}`,
    description: `Browse ${siteConfig.brand.name} articles, page ${n} of ${getTotalPages()}.`,
    alternates: { canonical: `/blog/page/${n}` },
    robots: { index: false, follow: true }, // paginated archive, noindex to consolidate SEO
  };
}

export default async function BlogPaginatedPage({ params }: PageProps) {
  const { number } = await params;
  const page = parseInt(number, 10);

  if (!Number.isFinite(page) || page < 2 || page > getTotalPages()) {
    notFound();
  }

  const posts = getPaginatedPosts(page);
  const total = getTotalPages();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <header className="mb-8 max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">The BoatGuider Blog</p>
        <h1 className="mt-1 font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          All articles — page {page}
        </h1>
        <p className="mt-3 text-lg text-muted-foreground">
          Browse the full archive. Page {page} of {total}.
        </p>
        <p className="mt-2 text-sm">
          <Link href="/blog" className="text-primary hover:underline">
            ← Back to page 1 with filters
          </Link>
        </p>
      </header>

      <Suspense fallback={<div className="text-center py-8 text-muted-foreground">Loading articles...</div>}>
        <BlogList
          posts={posts}
          totalPages={total}
          currentPage={page}
          categories={getCategories()}
          tags={getAllTags()}
          staticPagination
        />
      </Suspense>
    </div>
  );
}
