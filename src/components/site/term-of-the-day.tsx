"use client";

import * as React from "react";
import Link from "next/link";
import { BookOpen, ArrowRight, RotateCw } from "lucide-react";
import { glossaryTerms, termToSlug } from "@/lib/glossary";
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
 * TermOfTheDay — homepage sidebar widget that highlights one glossary term
 * per day. Deterministic selection based on day-of-year so every visitor
 * sees the same term on the same day. Includes a "shuffle" button for
 * users who want to see a random term.
 */
export function TermOfTheDay({ className }: { className?: string }) {
  const [overrideIndex, setOverrideIndex] = React.useState<number | null>(null);

  // Deterministic "term of the day" — day of year modulo term count
  const dayOfYear = React.useMemo(() => {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const diff = now.getTime() - start.getTime();
    return Math.floor(diff / (1000 * 60 * 60 * 24));
  }, []);

  const todayIndex = dayOfYear % glossaryTerms.length;
  const currentIndex = overrideIndex ?? todayIndex;
  const term = glossaryTerms[currentIndex];

  const shuffle = () => {
    let next = Math.floor(Math.random() * glossaryTerms.length);
    if (next === currentIndex) next = (next + 1) % glossaryTerms.length;
    setOverrideIndex(next);
  };

  const resetToToday = () => setOverrideIndex(null);

  return (
    <div className={cn("rounded-2xl border border-border bg-card p-5 shadow-sm", className)}>
      <div className="mb-3 flex items-center justify-between">
        <h3 className="flex items-center gap-2 font-serif text-base font-bold text-foreground">
          <BookOpen className="h-4 w-4 text-primary" aria-hidden="true" />
          Term of the day
        </h3>
        <button
          type="button"
          onClick={shuffle}
          className="flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
          aria-label="Show a different term"
          title="Shuffle"
        >
          <RotateCw className="h-3.5 w-3.5" />
        </button>
      </div>

      <Link
        href={`/glossary/${termToSlug(term.term)}`}
        className="group block"
      >
        <div className="flex items-start justify-between gap-2">
          <h4 className="font-serif text-lg font-bold text-foreground transition-colors group-hover:text-primary">
            {term.term}
          </h4>
          <span
            className={cn(
              "shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide",
              CATEGORY_COLORS[term.category],
            )}
          >
            {CATEGORY_LABELS[term.category]}
          </span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-foreground/70">
          {term.definition.length > 160
            ? term.definition.slice(0, 157) + "…"
            : term.definition}
        </p>
        <p className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
          Full definition
          <ArrowRight className="h-3 w-3" />
        </p>
      </Link>

      {overrideIndex !== null && (
        <button
          type="button"
          onClick={resetToToday}
          className="mt-3 text-[11px] text-muted-foreground underline underline-offset-2 hover:text-primary"
        >
          Back to today's term
        </button>
      )}
    </div>
  );
}
