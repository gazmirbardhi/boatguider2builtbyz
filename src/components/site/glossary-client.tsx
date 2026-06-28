"use client";

import * as React from "react";
import Link from "next/link";
import { Search, X, BookOpen } from "lucide-react";
import {
  glossaryTerms,
  getGlossaryLetters,
  getGlossaryByLetter,
  getGlossaryCategories,
  type GlossaryTerm,
} from "@/lib/glossary";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const CATEGORY_LABELS: Record<string, string> = {
  navigation: "Navigation",
  seamanship: "Seamanship",
  equipment: "Equipment",
  safety: "Safety",
  construction: "Construction",
};

const CATEGORY_COLORS: Record<string, string> = {
  navigation: "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/30",
  seamanship: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/30",
  equipment: "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/30",
  safety: "bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/30",
  construction: "bg-purple-500/10 text-purple-700 dark:text-purple-400 border-purple-500/30",
};

/**
 * GlossaryClient — searchable, filterable glossary of marine terms.
 * Features: live search, A-Z jump nav, category filter, see-also cross-refs.
 */
export function GlossaryClient() {
  const [query, setQuery] = React.useState("");
  const [activeCategory, setActiveCategory] = React.useState<string | null>(null);

  const letters = React.useMemo(() => getGlossaryLetters(), []);
  const categories = React.useMemo(() => getGlossaryCategories(), []);
  const byLetter = React.useMemo(() => getGlossaryByLetter(), []);

  // Filtered terms based on search + category
  const filtered = React.useMemo(() => {
    let base = glossaryTerms;
    if (activeCategory) {
      base = base.filter((t) => t.category === activeCategory);
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      base = base.filter(
        (t) =>
          t.term.toLowerCase().includes(q) ||
          t.definition.toLowerCase().includes(q),
      );
    }
    return base;
  }, [query, activeCategory]);

  // Group filtered results by letter
  const groupedFiltered = React.useMemo(() => {
    const map = new Map<string, GlossaryTerm[]>();
    filtered.forEach((t) => {
      const arr = map.get(t.letter) ?? [];
      arr.push(t);
      map.set(t.letter, arr);
    });
    map.forEach((arr) => arr.sort((a, b) => a.term.localeCompare(b.term)));
    return map;
  }, [filtered]);

  // Active letters (for the A-Z nav highlighting)
  const activeLetters = new Set(groupedFiltered.keys());

  return (
    <>
      {/* Header */}
      <header className="mb-8">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
          <BookOpen className="h-3.5 w-3.5" />
          Reference
        </p>
        <h1 className="heading-underline mt-2 font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Marine glossary
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Every nautical term used across our articles, explained clearly. From{" "}
          <span className="font-medium text-foreground">abaft</span> to{" "}
          <span className="font-medium text-foreground">working channel</span>.
        </p>
      </header>

      {/* Search + category filters */}
      <div className="mb-6 space-y-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search terms or definitions…"
            className="h-12 rounded-2xl border-2 pl-12 pr-12 text-base shadow-sm focus-visible:ring-2 focus-visible:ring-primary"
            aria-label="Search glossary"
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

        {/* Category filter pills */}
        <div className="flex flex-wrap items-center gap-2">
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
            All ({glossaryTerms.length})
          </button>
          {categories.map((cat) => {
            const count = glossaryTerms.filter((t) => t.category === cat).length;
            return (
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
                {CATEGORY_LABELS[cat]} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* A-Z jump nav */}
      <div className="mb-8 sticky top-20 z-30 rounded-xl border border-border bg-background/90 p-3 backdrop-blur shadow-sm">
        <div className="flex flex-wrap items-center justify-center gap-1">
          {letters.map((letter) => {
            const isActive = activeLetters.has(letter);
            return (
              <a
                key={letter}
                href={isActive ? `#letter-${letter}` : undefined}
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-md font-mono text-sm font-bold uppercase transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground hover:brightness-110"
                    : "text-muted-foreground/40 cursor-not-allowed",
                )}
                aria-disabled={!isActive}
              >
                {letter}
              </a>
            );
          })}
        </div>
      </div>

      {/* Results meta */}
      <p className="mb-6 text-sm text-muted-foreground">
        {filtered.length} term{filtered.length === 1 ? "" : "s"}
        {query && (
          <>
            {" "}for “<span className="font-medium text-foreground">{query}</span>”
          </>
        )}
        {activeCategory && (
          <>
            {" "}in {CATEGORY_LABELS[activeCategory]}
          </>
        )}
      </p>

      {/* Terms list grouped by letter */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-muted/20 py-16 text-center">
          <Search className="mx-auto h-10 w-10 text-muted-foreground/60" aria-hidden="true" />
          <h3 className="mt-3 font-serif text-xl font-bold text-foreground">No terms found</h3>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Try a different search term or clear the filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveCategory(null);
            }}
            className="mt-4 inline-flex items-center gap-1 rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {Array.from(groupedFiltered.entries()).map(([letter, terms]) => (
            <section key={letter} id={`letter-${letter}`} className="scroll-mt-32">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary font-serif text-xl font-bold uppercase text-primary-foreground shadow-sm">
                  {letter}
                </span>
                <span className="text-xs font-medium text-muted-foreground">
                  {terms.length} term{terms.length === 1 ? "" : "s"}
                </span>
                <div className="ml-auto h-px flex-1 bg-border" />
              </div>
              <dl className="grid gap-4 sm:grid-cols-2">
                {terms.map((term) => (
                  <div
                    key={term.term}
                    className="group rounded-xl border border-border bg-card p-4 shadow-sm transition-all hover:border-primary/30 hover:shadow-md"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <dt className="font-serif text-lg font-bold text-foreground">
                        {term.term}
                      </dt>
                      <Badge
                        variant="outline"
                        className={cn(
                          "shrink-0 border text-[10px] font-semibold uppercase tracking-wide",
                          CATEGORY_COLORS[term.category],
                        )}
                      >
                        {CATEGORY_LABELS[term.category]}
                      </Badge>
                    </div>
                    <dd className="mt-2 text-sm leading-relaxed text-foreground/70">
                      {term.definition}
                    </dd>
                    {term.seeAlso && term.seeAlso.length > 0 && (
                      <div className="mt-3 flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] font-medium text-muted-foreground">See also:</span>
                        {term.seeAlso.map((ref) => (
                          <span
                            key={ref}
                            className="inline-flex items-center rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
                          >
                            {ref}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      )}

      {/* Footer help */}
      <div className="mt-12 rounded-2xl border border-border bg-muted/30 p-5 text-center">
        <p className="text-sm text-muted-foreground">
          Can't find a term?{" "}
          <Link href="/contact" className="font-medium text-primary underline underline-offset-2">
            Let us know
          </Link>{" "}
          — we add new terms regularly.
        </p>
      </div>
    </>
  );
}
