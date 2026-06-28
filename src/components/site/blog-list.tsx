"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { X, SlidersHorizontal, ChevronLeft, ChevronRight } from "lucide-react";
import { PostCard } from "@/components/site/post-card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { PostMeta } from "@/lib/mdx";

interface BlogListProps {
  posts: PostMeta[];
  totalPages: number;
  currentPage: number;
  categories: string[];
  tags: string[];
  /** When true, render pagination links to /blog/page/[n]; otherwise no pagination (edge route handles it client-side) */
  staticPagination?: boolean;
}

/**
 * BlogList — client component that renders the post grid, active filter chips,
 * a category/tag filter drawer, and pagination. Used by both /blog (edge)
 * and /blog/page/[number] (static).
 */
export function BlogList({
  posts,
  totalPages,
  currentPage,
  categories,
  tags,
  staticPagination = false,
}: BlogListProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [filterOpen, setFilterOpen] = React.useState(false);

  const activeCategory = searchParams.get("category") ?? "";
  const activeTag = searchParams.get("tag") ?? "";

  const setParam = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    const qs = params.toString();
    router.push(qs ? `/blog?${qs}` : "/blog", { scroll: true });
  };

  const hasFilters = Boolean(activeCategory || activeTag);

  return (
    <div>
      {/* Filter bar */}
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          className="gap-2 rounded-full"
          onClick={() => setFilterOpen((v) => !v)}
          aria-expanded={filterOpen}
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filters
          {hasFilters && (
            <span className="ml-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
              {[activeCategory, activeTag].filter(Boolean).length}
            </span>
          )}
        </Button>

        {/* Active filter chips */}
        {activeCategory && (
          <Chip label={`Category: ${activeCategory}`} onClear={() => setParam("category", null)} />
        )}
        {activeTag && (
          <Chip label={`Tag: #${activeTag}`} onClear={() => setParam("tag", null)} />
        )}
        {hasFilters && (
          <Button
            variant="ghost"
            size="sm"
            className="rounded-full text-muted-foreground"
            onClick={() => router.push("/blog")}
          >
            Clear all
          </Button>
        )}
        <span className="ml-auto text-sm text-muted-foreground">
          {posts.length} article{posts.length === 1 ? "" : "s"}
        </span>
      </div>

      {/* Collapsible filter panel */}
      {filterOpen && (
        <div className="mb-6 rounded-2xl border border-border bg-card p-5 shadow-sm">
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Categories
              </h3>
              <div className="flex flex-wrap gap-2">
                <FilterPill
                  active={!activeCategory}
                  onClick={() => setParam("category", null)}
                  label="All"
                />
                {categories.map((c) => (
                  <FilterPill
                    key={c}
                    active={activeCategory === c}
                    onClick={() => setParam("category", c)}
                    label={c}
                  />
                ))}
              </div>
            </div>
            <div>
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Tags
              </h3>
              <div className="flex flex-wrap gap-2">
                <FilterPill
                  active={!activeTag}
                  onClick={() => setParam("tag", null)}
                  label="All"
                />
                {tags.map((t) => (
                  <FilterPill
                    key={t}
                    active={activeTag === t}
                    onClick={() => setParam("tag", t)}
                    label={`#${t}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Posts grid */}
      {posts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-muted/30 py-16 text-center">
          <p className="font-serif text-xl font-semibold text-foreground">No articles found</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Try removing a filter or browsing all articles.
          </p>
          {hasFilters && (
            <Button asChild variant="outline" className="mt-4">
              <Link href="/blog">Clear filters</Link>
            </Button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <PostCard key={post.slug} post={post} priority={i < 3 && currentPage === 1} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <nav
          aria-label="Pagination"
          className="mt-12 flex items-center justify-center gap-1"
        >
          {staticPagination ? (
            <>
              {currentPage > 1 && (
                <Button asChild variant="outline" size="sm" className="gap-1 rounded-full">
                  <Link
                    href={currentPage === 2 ? "/blog" : `/blog/page/${currentPage - 1}`}
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Prev
                  </Link>
                </Button>
              )}
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <Button
                  key={n}
                  asChild
                  variant={n === currentPage ? "default" : "outline"}
                  size="sm"
                  className="h-9 w-9 rounded-full p-0"
                  aria-current={n === currentPage ? "page" : undefined}
                >
                  <Link href={n === 1 ? "/blog" : `/blog/page/${n}`}>{n}</Link>
                </Button>
              ))}
              {currentPage < totalPages && (
                <Button asChild variant="outline" size="sm" className="gap-1 rounded-full">
                  <Link href={`/blog/page/${currentPage + 1}`}>
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </Button>
              )}
            </>
          ) : (
            // Edge route — use buttons that update query string
            <>
              <Button
                variant="outline"
                size="sm"
                className="gap-1 rounded-full"
                disabled={currentPage <= 1}
                onClick={() => {
                  const params = new URLSearchParams(searchParams.toString());
                  if (currentPage > 2) {
                    params.set("page", String(currentPage - 1));
                    router.push(`/blog?${params.toString()}`);
                  } else {
                    params.delete("page");
                    router.push(`/blog?${params.toString()}`);
                  }
                }}
              >
                <ChevronLeft className="h-4 w-4" />
                Prev
              </Button>
              <span className="px-3 text-sm text-muted-foreground">
                Page {currentPage} of {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                className="gap-1 rounded-full"
                disabled={currentPage >= totalPages}
                onClick={() => {
                  const params = new URLSearchParams(searchParams.toString());
                  params.set("page", String(currentPage + 1));
                  router.push(`/blog?${params.toString()}`);
                }}
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </Button>
            </>
          )}
        </nav>
      )}
    </div>
  );
}

function Chip({ label, onClear }: { label: string; onClear: () => void }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
      {label}
      <button
        type="button"
        onClick={onClear}
        className="ml-1 rounded-full p-0.5 hover:bg-primary/15"
        aria-label={`Clear ${label}`}
      >
        <X className="h-3 w-3" />
      </button>
    </span>
  );
}

function FilterPill({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-background text-muted-foreground hover:border-primary hover:text-primary",
      )}
      aria-pressed={active}
    >
      {label}
    </button>
  );
}
