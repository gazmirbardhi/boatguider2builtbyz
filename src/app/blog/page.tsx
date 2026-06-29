import type { Metadata } from "next";
import {
  getAllPosts,
  getCategories,
  getAllTags,
  getPostsByCategory,
  getPostsByTag,
  getTotalPages,
  getRecentlyUpdatedPosts,
} from "@/lib/mdx";
import { POSTS_PER_PAGE, siteConfig } from "@/lib/site-config";
import { BlogList } from "@/components/site/blog-list";
import { buildBreadcrumbLd, JsonLd } from "@/components/site/json-ld";

// /blog/page.tsx uses edge runtime because it reads searchParams (category, tag, page).
// Per the deployment rules: searchParams-driven routes are dynamic and may use edge runtime.
export const runtime = "edge";

export const metadata: Metadata = {
  title: "Blog — Boat Reviews, Marine Electronics & Seamanship",
  description: `Browse every ${siteConfig.brand.name} article — independent boat reviews, marine electronics buyers' guides, and practical seamanship tutorials.`,
  alternates: { canonical: "/blog" },
  openGraph: {
    title: `Blog | ${siteConfig.brand.name}`,
    description: `Browse every ${siteConfig.brand.name} article.`,
    url: `${siteConfig.brand.url}/blog`,
  },
};

interface PageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function BlogPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const category = typeof params.category === "string" ? params.category : "";
  const tag = typeof params.tag === "string" ? params.tag : "";
  const pageRaw = typeof params.page === "string" ? parseInt(params.page, 10) : 1;
  const page = Number.isFinite(pageRaw) && pageRaw > 0 ? pageRaw : 1;

  // Apply category / tag filters first, then paginate.
  let posts = getAllPosts();
  if (category) posts = getPostsByCategory(category);
  if (tag) posts = getPostsByTag(tag);

  const totalPages = category || tag ? Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE)) : getTotalPages();
  const start = (page - 1) * POSTS_PER_PAGE;
  const paged = posts.slice(start, start + POSTS_PER_PAGE);

  const title = category
    ? `${category} articles`
    : tag
      ? `Articles tagged #${tag}`
      : "All articles";

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <JsonLd
        data={buildBreadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />
      <header className="mb-8 max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">The BoatGuider Blog</p>
        <h1 className="mt-1 font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          {title}
        </h1>
        <p className="mt-3 text-lg text-muted-foreground">
          Independent reviews, expert buying guides, and practical seamanship — written by USCG-licensed captains and naval architects.
        </p>
      </header>

      {/* Recently updated (only on page 1 with no filters) */}
      {!category && !tag && page === 1 && (() => {
        const updated = getRecentlyUpdatedPosts(3).filter((p) => p.updated);
        if (updated.length === 0) return null;
        return (
          <section aria-labelledby="updated-heading" className="mb-10 rounded-2xl border border-border bg-muted/30 p-5">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <span className="h-px w-8 bg-primary" />
              Recently updated
            </p>
            <ul className="mt-3 grid gap-3 sm:grid-cols-3">
              {updated.map((post) => (
                <li key={post.slug}>
                  <a
                    href={`/blog/${post.slug}`}
                    className="group block rounded-lg border border-border bg-card p-3 transition-colors hover:border-primary/30"
                  >
                    <p className="font-serif text-sm font-bold text-foreground group-hover:text-primary">
                      {post.title}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Updated {new Date(post.updated!).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                    </p>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        );
      })()}

      <BlogList
        posts={paged}
        totalPages={totalPages}
        currentPage={page}
        categories={getCategories()}
        tags={getAllTags()}
      />
    </div>
  );
}
