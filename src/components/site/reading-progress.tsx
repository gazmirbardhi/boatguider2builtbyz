"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * ReadingProgress — top-of-viewport progress bar driven by scroll position
 * of the article body. Uses rAF-throttled scroll listener. Hidden when the
 * article is fully scrolled past.
 */
export function ReadingProgress({
  targetSelector = "[data-article-body]",
  className,
}: {
  targetSelector?: string;
  className?: string;
}) {
  const [progress, setProgress] = React.useState(0);
  const [visible, setVisible] = React.useState(false);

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
      const total = rect.height + rect.top; // distance from top of viewport to bottom of article
      const viewportHeight = window.innerHeight;
      const scrolled = viewportHeight - rect.top;
      const max = rect.height; // scrollable distance within article
      const pct = Math.min(1, Math.max(0, scrolled / max));
      setProgress(pct);
      // Visible while any part of the article is in the viewport
      setVisible(rect.bottom > 0 && rect.top < viewportHeight);
    };

    const onScroll = () => {
      if (rafId === 0) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    // Re-measure after fonts/images settle
    const t = window.setTimeout(update, 800);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.clearTimeout(t);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [targetSelector]);

  return (
    <div
      aria-hidden="true"
      className={cn(
        "fixed inset-x-0 top-0 z-[60] h-[3px] pointer-events-none transition-opacity duration-300",
        visible ? "opacity-100" : "opacity-0",
        className,
      )}
      role="progressbar"
      aria-valuenow={Math.round(progress * 100)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Article reading progress"
    >
      <div
        className="reading-progress-fill h-full origin-left transition-[width] duration-150 ease-out"
        style={{ width: `${progress * 100}%` }}
      />
    </div>
  );
}
