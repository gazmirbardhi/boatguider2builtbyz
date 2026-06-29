"use client";

import * as React from "react";
import Link from "next/link";
import { Clock, X, History } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ReadingHistoryEntry {
  slug: string;
  title: string;
  category: string;
  readingTime: number;
  /** Scroll progress 0-1 when the user left the article */
  progress: number;
  /** ISO timestamp of last visit */
  visitedAt: string;
  href: string;
}

const STORAGE_KEY = "boatguider:reading-history";
const MAX_ENTRIES = 6;
/** Only show entries from the last 30 days */
const MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;

/**
 * trackReading — call this from an article page to record a visit.
 * Stores the slug, title, scroll progress, and timestamp in localStorage.
 * Exported as a standalone function so article pages can call it on unmount.
 */
export function trackReading(entry: Omit<ReadingHistoryEntry, "visitedAt">) {
  if (typeof window === "undefined") return;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const existing: ReadingHistoryEntry[] = raw ? JSON.parse(raw) : [];
    // Remove any existing entry for this slug
    const filtered = existing.filter((e) => e.slug !== entry.slug);
    // Prepend the new entry
    const updated = [{ ...entry, visitedAt: new Date().toISOString() }, ...filtered];
    // Trim to max entries
    const trimmed = updated.slice(0, MAX_ENTRIES);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
  } catch {
    /* localStorage may be disabled — fail silently */
  }
}

/**
 * getReadingHistory — read the stored history (client-side only).
 */
export function getReadingHistory(): ReadingHistoryEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const entries: ReadingHistoryEntry[] = JSON.parse(raw);
    const cutoff = Date.now() - MAX_AGE_MS;
    return entries.filter((e) => new Date(e.visitedAt).getTime() > cutoff);
  } catch {
    return [];
  }
}

/**
 * ReadingHistory — client widget that shows recently viewed articles.
 * Renders nothing on first visit (no history). Includes a clear button.
 * Designed for the homepage sidebar or below the fold.
 */
export function ReadingHistory({ className }: { className?: string }) {
  const [entries, setEntries] = React.useState<ReadingHistoryEntry[]>([]);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    setEntries(getReadingHistory());
  }, []);

  // Listen for storage changes (e.g., from article pages in other tabs)
  React.useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        setEntries(getReadingHistory());
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const handleClear = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    setEntries([]);
  };

  // Don't render anything on server or first visit
  if (!mounted || entries.length === 0) return null;

  return (
    <div className={className}>
      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="flex items-center gap-2 font-serif text-lg font-semibold text-foreground">
            <History className="h-5 w-5 text-primary" aria-hidden="true" />
            Continue reading
          </h3>
          <button
            type="button"
            onClick={handleClear}
            className="flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label="Clear reading history"
            title="Clear history"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
        <ul className="space-y-3">
          {entries.slice(0, 4).map((entry) => {
            const pct = Math.round(entry.progress * 100);
            const isIncomplete = entry.progress < 0.92;
            return (
              <li key={entry.slug}>
                <Link
                  href={entry.href}
                  className="group block rounded-lg p-1.5 -m-1.5 transition-colors hover:bg-muted/60"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="line-clamp-2 text-sm font-medium text-foreground group-hover:text-primary">
                      {entry.title}
                    </span>
                    <span className="shrink-0 rounded-full bg-secondary px-2 py-0.5 text-[10px] font-semibold text-secondary-foreground">
                      {entry.category}
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-2">
                    {/* Progress bar */}
                    <div className="relative h-1 flex-1 overflow-hidden rounded-full bg-muted">
                      <div
                        className="reading-progress-fill absolute inset-y-0 left-0 rounded-full transition-all"
                        style={{ width: `${Math.max(3, pct)}%` }}
                      />
                    </div>
                    <span className="flex shrink-0 items-center gap-0.5 text-[11px] text-muted-foreground">
                      <Clock className="h-2.5 w-2.5" />
                      {isIncomplete ? `${pct}%` : "Done"}
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
