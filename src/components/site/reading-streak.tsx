"use client";

import * as React from "react";
import Link from "next/link";
import { Flame, Trophy, X } from "lucide-react";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "boatguider:reading-streak";
const VISITS_KEY = "boatguider:reading-streak-visits";

interface StreakData {
  /** Current consecutive-day streak */
  current: number;
  /** Longest streak achieved */
  longest: number;
  /** ISO date string of last reading day */
  lastRead: string | null;
  /** Total articles read (all time) */
  totalRead: number;
}

/**
 * ReadingStreak — gamification widget that tracks consecutive days of reading.
 * Records a visit when the user reads any article. Shows a flame streak counter.
 *
 * The widget auto-records on mount. Call recordRead() from article pages to
 * ensure the streak is updated when an article is viewed.
 */
export function recordRead() {
  if (typeof window === "undefined") return;
  try {
    const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD
    const raw = localStorage.getItem(STORAGE_KEY);
    const data: StreakData = raw
      ? JSON.parse(raw)
      : { current: 0, longest: 0, lastRead: null, totalRead: 0 };

    if (data.lastRead === today) {
      // Already recorded today — don't double-count
      return;
    }

    // Check if yesterday was the last read day (streak continues)
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split("T")[0];

    if (data.lastRead === yesterdayStr) {
      // Streak continues
      data.current += 1;
    } else {
      // Streak broken (or first ever read)
      data.current = 1;
    }

    data.longest = Math.max(data.longest, data.current);
    data.lastRead = today;
    data.totalRead += 1;

    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

    // Also track visit dates for the calendar view
    const visitsRaw = localStorage.getItem(VISITS_KEY);
    const visits: string[] = visitsRaw ? JSON.parse(visitsRaw) : [];
    if (!visits.includes(today)) {
      visits.push(today);
      // Keep only last 30 days
      const cutoff = new Date();
      cutoff.setDate(cutoff.getDate() - 30);
      const filtered = visits.filter((d) => new Date(d) > cutoff);
      localStorage.setItem(VISITS_KEY, JSON.stringify(filtered));
    }
  } catch {
    /* ignore */
  }
}

/** Get current streak data (client-side only). */
export function getStreakData(): StreakData {
  if (typeof window === "undefined") return { current: 0, longest: 0, lastRead: null, totalRead: 0 };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { current: 0, longest: 0, lastRead: null, totalRead: 0 };
    return JSON.parse(raw);
  } catch {
    return { current: 0, longest: 0, lastRead: null, totalRead: 0 };
  }
}

/** Get last 30 days of visit dates (YYYY-MM-DD). */
export function getVisitDates(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(VISITS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

const STREAK_MILESTONES = [
  { days: 1, label: "First read", emoji: "📖" },
  { days: 3, label: "Getting started", emoji: "⚓" },
  { days: 7, label: "Week-long streak", emoji: "🔥" },
  { days: 14, label: "Two weeks", emoji: "🚤" },
  { days: 30, label: "Monthly reader", emoji: "🏆" },
];

/**
 * ReadingStreakWidget — shows the user's reading streak with flame animation.
 * Renders nothing on first visit (streak = 0). Shows on homepage sidebar.
 */
export function ReadingStreakWidget({ className }: { className?: string }) {
  const [data, setData] = React.useState<StreakData | null>(null);
  const [visits, setVisits] = React.useState<string[]>([]);

  React.useEffect(() => {
    setData(getStreakData());
    setVisits(getVisitDates());
  }, []);

  // Don't render on first visit (no streak)
  if (!data || data.current === 0) return null;

  const nextMilestone = STREAK_MILESTONES.find((m) => m.days > data.current);
  const progressToNext = nextMilestone
    ? Math.round(((data.current - (STREAK_MILESTONES.find((m) => m.days < data.current)?.days ?? 0)) / (nextMilestone.days - (STREAK_MILESTONES.find((m) => m.days < data.current)?.days ?? 0))) * 100)
    : 100;

  return (
    <div className={cn("relative overflow-hidden rounded-2xl border border-accent/30 bg-gradient-to-br from-accent/10 via-accent/5 to-primary/5 p-5 shadow-sm", className)}>
      {/* Decorative glow */}
      <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-accent/20 blur-2xl" aria-hidden="true" />

      <div className="relative">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-2 font-serif text-base font-bold text-foreground">
            <Flame className={cn("h-5 w-5 text-accent", data.current >= 3 && "animate-pulse")} />
            Reading streak
          </h3>
          <span className="font-serif text-2xl font-bold text-accent">{data.current}</span>
        </div>
        <p className="mt-0.5 text-xs text-muted-foreground">
          {data.current === 1 ? "day in a row" : "days in a row"}
        </p>

        {/* Progress to next milestone */}
        {nextMilestone && (
          <div className="mt-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">
                {nextMilestone.emoji} {nextMilestone.label}
              </span>
              <span className="font-medium text-foreground">
                {data.current}/{nextMilestone.days}
              </span>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-gradient-to-r from-accent to-primary transition-all duration-500"
                style={{ width: `${Math.min(100, progressToNext)}%` }}
              />
            </div>
          </div>
        )}

        {/* Stats row */}
        <div className="mt-4 grid grid-cols-2 gap-2 text-center">
          <div className="rounded-lg bg-background/60 p-2">
            <p className="font-serif text-lg font-bold text-foreground">{data.longest}</p>
            <p className="text-[10px] uppercase tracking-wide text-muted-foreground">Best</p>
          </div>
          <div className="rounded-lg bg-background/60 p-2">
            <p className="font-serif text-lg font-bold text-foreground">{data.totalRead}</p>
            <p className="text-[10px] uppercase tracking-wide text-muted-foreground">Total</p>
          </div>
        </div>

        {/* Last 7 days calendar */}
        <div className="mt-4">
          <p className="mb-1.5 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
            Last 7 days
          </p>
          <div className="flex justify-between gap-1">
            {Array.from({ length: 7 }, (_, i) => {
              const d = new Date();
              d.setDate(d.getDate() - (6 - i));
              const dateStr = d.toISOString().split("T")[0];
              const hasRead = visits.includes(dateStr);
              const isToday = i === 6;
              return (
                <div
                  key={i}
                  className={cn(
                    "flex h-7 flex-1 flex-col items-center justify-center rounded text-[9px] font-medium",
                    hasRead
                      ? "bg-accent text-accent-foreground"
                      : "bg-muted text-muted-foreground/50",
                    isToday && "ring-2 ring-accent/40 ring-offset-1 ring-offset-background",
                  )}
                  title={d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
                >
                  {d.toLocaleDateString("en-US", { weekday: "narrow" })}
                </div>
              );
            })}
          </div>
        </div>

        {data.current >= 7 && (
          <div className="mt-4 flex items-center gap-2 rounded-lg bg-accent/10 p-2.5">
            <Trophy className="h-4 w-4 shrink-0 text-accent" />
            <p className="text-xs font-medium text-accent-foreground">
              You're a top reader! Come back tomorrow to keep the streak alive.
            </p>
          </div>
        )}

        <Link
          href="/blog"
          className="mt-3 block text-center text-xs font-medium text-primary hover:underline"
        >
          Keep reading →
        </Link>
      </div>
    </div>
  );
}
