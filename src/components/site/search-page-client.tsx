"use client";

import * as React from "react";
import Link from "next/link";
import Fuse from "fuse.js";
import { Search, X, Loader2, FileText, Compass, Tag, User, ArrowRight, Clock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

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

type SearchResult = SearchEntry & { _score?: number };

/**
 * SearchPageClient — full-page search experience.
 * Fetches /search-index.json on mount, builds a Fuse.js index, and renders
 * live results as the user types. Includes category/tag quick filters and
 * a "no results" state with suggestions.
 */
export function SearchPageClient() {
  const [query, setQuery] = React.useState("");
  const [entries, setEntries] = React.useState<SearchEntry[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [activeCategory, setActiveCategory] = React.useState<string | null>(null);
  const [readingFilter, setReadingFilter] = React.useState<"all" | "quick" | "standard" | "deep">("all");
  const inputRef = React.useRef<HTMLInputElement | null>(null);

  // Fetch the search index once on mount
  React.useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/search-index.json", { cache: "force-cache" });
        if (!res.ok) throw new Error("Failed to load search index");
        const data: SearchEntry[] = await res.json();
        if (!cancelled) {
          setEntries(data);
          setLoading(false);
          // Focus the input for instant search UX
          inputRef.current?.focus();
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Unknown error");
          setLoading(false);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Build the Fuse index once entries are loaded
  const fuse = React.useMemo(() => {
    if (entries.length === 0) return null;
    return new Fuse(entries, {
      keys: [
        { name: "title", weight: 0.5 },
        { name: "tags", weight: 0.25 },
        { name: "description", weight: 0.15 },
        { name: "category", weight: 0.05 },
        { name: "author", weight: 0.05 },
      ],
      threshold: 0.4,
      ignoreLocation: true,
      minMatchCharLength: 2,
      includeScore: true,
    });
  }, [entries]);

  // Categories derived from the index
  const categories = React.useMemo(() => {
    const set = new Set<string>();
    entries.forEach((e) => set.add(e.category));
    return Array.from(set).sort();
  }, [entries]);

  // Run the search
  const results = React.useMemo<SearchResult[]>(() => {
    if (loading || !fuse) return [];

    let base: SearchResult[];
    if (query.trim().length === 0) {
      base = entries;
    } else {
      base = fuse.search(query).map((r) => ({ ...r.item, _score: r.score }));
    }

    if (activeCategory) {
      base = base.filter((e) => e.category === activeCategory);
    }

    // Reading-time filter: quick (<5 min), standard (5-7 min), deep (>7 min)
    if (readingFilter !== "all") {
      base = base.filter((e) => {
        if (readingFilter === "quick") return e.readingTime < 5;
        if (readingFilter === "standard") return e.readingTime >= 5 && e.readingTime <= 7;
        if (readingFilter === "deep") return e.readingTime > 7;
        return true;
      });
    }

    return base;
  }, [query, fuse, entries, loading, activeCategory, readingFilter]);

  const hasQuery = query.trim().length > 0;

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      {/* Header */}
      <header className="mb-8">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
          <span className="h-px w-8 bg-primary" />
          Search
        </p>
        <h1 className="heading-underline mt-2 font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Find an article
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Search across all {entries.length} articles — titles, tags, descriptions, and authors.
        </p>
      </header>

      {/* Search input */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
        <Input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Try 'garmin', 'anchoring', 'VHF'…"
          className="h-14 rounded-2xl border-2 pl-12 pr-12 text-base shadow-sm focus-visible:ring-2 focus-visible:ring-primary"
          aria-label="Search articles"
          autoComplete="off"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Category filters */}
      {categories.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground">Filter:</span>
          <button
            type="button"
            onClick={() => setActiveCategory(null)}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
              !activeCategory
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background text-muted-foreground hover:border-primary hover:text-primary",
            )}
            aria-pressed={!activeCategory}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat === activeCategory ? null : cat)}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                activeCategory === cat
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-muted-foreground hover:border-primary hover:text-primary",
              )}
              aria-pressed={activeCategory === cat}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* Reading-time filter */}
      {entries.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground">Length:</span>
          {([
            { key: "all", label: "All" },
            { key: "quick", label: "Quick (<5 min)" },
            { key: "standard", label: "Standard (5-7 min)" },
            { key: "deep", label: "Deep dives (7+ min)" },
          ] as const).map(({ key, label }) => (
            <button
              key={key}
              type="button"
              onClick={() => setReadingFilter(key)}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                readingFilter === key
                  ? "border-accent bg-accent text-accent-foreground"
                  : "border-border bg-background text-muted-foreground hover:border-accent hover:text-accent-foreground",
              )}
              aria-pressed={readingFilter === key}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      {/* Results meta */}
      <div className="mt-6 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {loading ? (
            <span className="inline-flex items-center gap-1.5">
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              Loading index…
            </span>
          ) : error ? (
            <span className="text-destructive">{error}</span>
          ) : (
            <>
              {results.length} result{results.length === 1 ? "" : "s"}
              {hasQuery && <> for “<span className="font-medium text-foreground">{query}</span>”</>}
              {activeCategory && <> in {activeCategory}</>}
              {readingFilter !== "all" && (
                <>
                  {" · "}
                  {readingFilter === "quick" && "quick reads"}
                  {readingFilter === "standard" && "standard length"}
                  {readingFilter === "deep" && "deep dives"}
                </>
              )}
            </>
          )}
        </p>
      </div>

      {/* Results list */}
      <div className="mt-4">
        {!loading && !error && results.length === 0 ? (
          <NoResults query={query} />
        ) : (
          <ul className="divide-y divide-border">
            {results.map((entry) => (
              <li key={entry.slug}>
                <Link
                  href={entry.href}
                  className="group block py-5 transition-colors hover:bg-muted/30"
                >
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <FileText className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="secondary" className="bg-primary/10 text-primary">
                          {entry.category}
                        </Badge>
                        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {entry.readingTime} min
                        </span>
                        <span className="text-xs text-muted-foreground">·</span>
                        <time dateTime={entry.date} className="text-xs text-muted-foreground">
                          {format(new Date(entry.date), "MMM d, yyyy")}
                        </time>
                      </div>
                      <h3 className="mt-1.5 font-serif text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
                        {entry.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-sm text-foreground/70">
                        {entry.description}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                        <span className="inline-flex items-center gap-1">
                          <User className="h-3 w-3" />
                          {entry.author}
                        </span>
                        {entry.tags.slice(0, 3).map((t) => (
                          <span key={t} className="inline-flex items-center gap-0.5">
                            <Tag className="h-3 w-3" />
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <ArrowRight className="mt-2 h-5 w-5 shrink-0 text-muted-foreground opacity-0 transition-all group-hover:translate-x-0.5 group-hover:text-primary group-hover:opacity-100" />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Footer help */}
      {!loading && !error && (
        <div className="mt-12 rounded-2xl border border-border bg-muted/30 p-5 text-center">
          <p className="text-sm text-muted-foreground">
            Can't find what you need?{" "}
            <Link href="/contact" className="font-medium text-primary underline underline-offset-2">
              Ask us directly
            </Link>{" "}
            — we answer every email within 48 hours.
          </p>
        </div>
      )}
    </div>
  );
}

function NoResults({ query }: { query: string }) {
  const suggestions = [
    { label: "Boat reviews", href: "/blog?category=Reviews", icon: Compass },
    { label: "Seamanship guides", href: "/blog?category=Guides", icon: FileText },
    { label: "All tags", href: "/tags", icon: Tag },
  ];
  return (
    <div className="rounded-2xl border border-dashed border-border bg-muted/20 py-16 text-center">
      <Search className="mx-auto h-10 w-10 text-muted-foreground/60" aria-hidden="true" />
      <h3 className="mt-3 font-serif text-xl font-bold text-foreground">No matches found</h3>
      <p className="mt-1.5 text-sm text-muted-foreground">
        We couldn't find anything for “{query}”. Try a different search term, or browse:
      </p>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
        {suggestions.map(({ label, href, icon: Icon }) => (
          <Button key={label} asChild variant="outline" size="sm" className="gap-1.5 rounded-full">
            <Link href={href}>
              <Icon className="h-3.5 w-3.5" />
              {label}
            </Link>
          </Button>
        ))}
      </div>
    </div>
  );
}
