"use client";

import * as React from "react";
import { trackReading } from "@/components/site/reading-history";
import { recordRead } from "@/components/site/reading-streak";

interface ArticleTrackerProps {
  slug: string;
  title: string;
  category: string;
  readingTime: number;
  targetSelector?: string;
}

/**
 * ArticleTracker — invisible client component that tracks scroll progress
 * on an article page and records it to localStorage (for the "Continue
 * reading" widget). Renders nothing. Records on unmount + periodically.
 */
export function ArticleTracker({
  slug,
  title,
  category,
  readingTime,
  targetSelector = "[data-article-body]",
}: ArticleTrackerProps) {
  const progressRef = React.useRef(0);

  React.useEffect(() => {
    let rafId = 0;
    let target: Element | null = null;
    let intervalId: ReturnType<typeof setInterval> | undefined;

    const update = () => {
      rafId = 0;
      if (!target) target = document.querySelector(targetSelector);
      if (!target) return;
      const rect = target.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const scrolled = viewportHeight - rect.top;
      const max = rect.height;
      const pct = Math.min(1, Math.max(0, scrolled / max));
      progressRef.current = pct;
    };

    const onScroll = () => {
      if (rafId === 0) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    // Record every 5 seconds so the history is updated even if the user
    // doesn't close the tab (e.g., navigates via link)
    intervalId = setInterval(() => {
      trackReading({
        slug,
        title,
        category,
        readingTime,
        progress: progressRef.current,
        href: `/blog/${slug}`,
      });
      // Also record the reading streak (idempotent — only counts once per day)
      recordRead();
    }, 5000);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
      if (intervalId) clearInterval(intervalId);
      // Final record on unmount
      trackReading({
        slug,
        title,
        category,
        readingTime,
        progress: progressRef.current,
        href: `/blog/${slug}`,
      });
    };
  }, [slug, title, category, readingTime, targetSelector]);

  return null;
}
