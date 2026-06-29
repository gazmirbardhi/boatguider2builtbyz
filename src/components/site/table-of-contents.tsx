"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface TocItem {
  id: string;
  text: string;
  level: number;
}

/**
 * TableOfContents — sticky sidebar TOC. Tracks the active heading via
 * IntersectionObserver as the user scrolls. Skips rendering if <=1 item.
 */
export function TableOfContents({ items }: { items: TocItem[] }) {
  const [activeId, setActiveId] = React.useState<string>("");

  React.useEffect(() => {
    if (items.length === 0) return;
    const ids = items.map((i) => i.id);
    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the topmost visible heading
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        // Trigger when heading is in the top ~25% of the viewport
        rootMargin: "-80px 0px -65% 0px",
        threshold: [0, 1],
      },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  if (items.length <= 1) return null;

  return (
    <nav
      aria-label="Table of contents"
      className="space-y-2 text-sm"
    >
      <h2 className="font-serif text-xs font-bold uppercase tracking-wider text-muted-foreground">
        On this page
      </h2>
      <ul className="space-y-1 border-l border-border">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={cn(
                "block border-l-2 -ml-px py-1 pl-3 text-muted-foreground transition-colors hover:text-foreground",
                item.level === 3 && "pl-6 text-xs",
                activeId === item.id
                  ? "border-primary font-medium text-primary"
                  : "border-transparent",
              )}
              aria-current={activeId === item.id ? "true" : undefined}
            >
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
