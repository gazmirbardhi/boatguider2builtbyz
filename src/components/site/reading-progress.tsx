"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * ReadingProgress — top-of-viewport progress bar driven by scroll position
 * of the article body. Uses rAF-throttled scroll listener. Hidden when the
 * article is fully scrolled past.
 *
 * Also renders a floating "X min left" estimate pill that appears after the
 * user scrolls 15% into the article and hides near the end.
 */
export function ReadingProgress({
  targetSelector = "[data-article-body]",
  readingTime,
  className,
}: {
  targetSelector?: string;
  /** Total reading time in minutes (from frontmatter). Drives the "X min left" estimate. */
  readingTime?: number;
  className?: string;
}) {
  const [visible, setVisible] = React.useState(false);
  const [minutesLeft, setMinutesLeft] = React.useState<number | null>(null);
  const barRef = React.useRef<HTMLDivElement>(null);
  const pillVisible = React.useRef(false);

  React.useEffect(() => {
    let rafId = 0;
    let target: Element | null = null;

    const update = () => {
      rafId = 0;
      if (!target) target = document.querySelector(targetSelector);
      if (!target) {
        setVisible(false);
        return;
      }
      const rect = target.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const scrolled = viewportHeight - rect.top;
      const max = rect.height;
      const pct = Math.min(1, Math.max(0, scrolled / max));

      // Direct DOM write — no React re-render overhead on mobile scroll
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${pct})`;
        // Update aria on the parent
        const parent = barRef.current.parentElement;
        if (parent) {
          parent.setAttribute("aria-valuenow", String(Math.round(pct * 100)));
        }
      }

      // Only trigger React state changes when crossing thresholds
      const isVisible = rect.bottom > 0 && rect.top < viewportHeight;
      setVisible((prev) => (prev !== isVisible ? isVisible : prev));

      if (readingTime) {
        const remaining = Math.round(readingTime * (1 - pct));
        const nextMinutes = remaining <= 0 ? 0 : remaining;
        const shouldShow = isVisible && pct > 0.15 && pct < 0.92 && nextMinutes > 0;
        if (shouldShow !== pillVisible.current) {
          pillVisible.current = shouldShow;
          setMinutesLeft(shouldShow ? nextMinutes : null);
        }
      }
    };

    const onScroll = () => {
      if (rafId === 0) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    const t = window.setTimeout(update, 800);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.clearTimeout(t);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [targetSelector, readingTime]);

  return (
    <>
      <div
        aria-hidden="true"
        className={cn(
          "fixed inset-x-0 top-0 z-60 h-1.25 pointer-events-none transition-opacity duration-300",
          visible ? "opacity-100" : "opacity-0",
          className,
        )}
        role="progressbar"
        aria-valuenow={0}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Article reading progress"
      >
        <div
          ref={barRef}
          className="reading-progress-fill h-full origin-left will-change-transform"
        />
      </div>

      {/* Floating time-estimate pill */}
      {minutesLeft !== null && minutesLeft > 0 && visible && (
        <div
          className="fixed right-4 top-20 z-50 hidden animate-in fade-in slide-in-from-top-2 duration-300 sm:block"
          aria-live="polite"
        >
          <div className="flex items-center gap-1.5 rounded-full border border-border bg-background/90 px-3 py-1.5 text-xs font-medium text-foreground shadow-lg backdrop-blur">
            <svg
              className="h-3.5 w-3.5 text-primary"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            {minutesLeft} min left
          </div>
        </div>
      )}
    </>
  );
}
