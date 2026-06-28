"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { format } from "date-fns";
import { useRouter, useSearchParams } from "next/navigation";
import { X, SlidersHorizontal, ChevronLeft, ChevronRight, LayoutGrid, List, Clock, ArrowRight } from "lucide-react";
import { PostCard } from "@/components/site/post-card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { PostMeta } from "@/lib/mdx";
import { getAuthor } from "@/lib/authors";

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
  const [viewMode, setViewMode] = React.useState<"grid" | "list">("grid");

  // Load persisted view mode on mount
  React.useEffect(() => {
    try {
      const saved = localStorage.getItem("boatguider:blog-view");
      if (saved === "list" || saved === "grid") setViewMode(saved);
    } catch { /* ignore */ }
  }, []);

  // Persist view mode on change
  React.useEffect(() => {
    try {
      localStorage.setItem("boatguider:blog-view", viewMode);
    } catch { /* ignore */ }
  }, [viewMode]);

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
        {/* View mode toggle */}
        <div className="flex items-center gap-0.5 rounded-full border border-border bg-background p-0.5">
          <button
            type="button"
            onClick={() => setViewMode("grid")}
            className={cn(
              "flex h-7 w-7 items-center justify-center rounded-full transition-colors",
              viewMode === "grid"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
            aria-label="Grid view"
            aria-pressed={viewMode === "grid"}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setViewMode("list")}
            className={cn(
              "flex h-7 w-7 items-center justify-center rounded-full transition-colors",
              viewMode === "list"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
            aria-label="List view"
            aria-pressed={viewMode === "list"}
          >
            <List className="h-3.5 w-3.5" />
          </button>
        </div>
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
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <PostCard key={post.slug} post={post} priority={i < 3 && currentPage === 1} />
          ))}
        </div>
      ) : (
        /* List view — horizontal cards with thumbnail on the left */
        <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
          {posts.map((post, i) => {
            const href = `/blog/${post.slug}`;
            let authorName = post.author;
            try {
              authorName = getAuthor(post.author).name;
            } catch { /* ignore */ }
            return (
              <Link
                key={post.slug}
                href={href}
                className="group flex flex-col gap-4 p-4 transition-colors hover:bg-muted/40 sm:flex-row sm:items-center sm:p-5"
              >
                {/* Thumbnail */}
                <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-lg sm:h-20 sm:w-32 sm:aspect-auto">
                  {post.coverImage ? (
                    <Image
                      src={post.coverImage}
                      alt={post.coverAlt ?? post.title}
                      fill
                      sizes="128px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      priority={i < 3 && currentPage === 1}
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-secondary to-accent/20" />
                  )}
                </div>
                {/* Body */}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-primary">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {post.readingTime} min
                    </span>
                    {post.updated && (
                      <span className="rounded-full bg-amber-500/10 px-1.5 py-0.5 text-[9px] font-semibold text-amber-700 dark:text-amber-400">
                        UPDATED
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1.5 font-serif text-base font-bold leading-snug text-foreground transition-colors group-hover:text-primary sm:text-lg">
                    {post.title}
                  </h3>
                  <p className="mt-1 line-clamp-1 text-sm text-foreground/60">
                    {post.description}
                  </p>
                  <div className="mt-1.5 flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="font-medium text-foreground">{authorName}</span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={post.date}>{format(new Date(post.date), "MMM d, yyyy")}</time>
                  </div>
                </div>
                <ArrowRight className="hidden h-5 w-5 shrink-0 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-primary sm:block" />
              </Link>
            );
          })}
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
