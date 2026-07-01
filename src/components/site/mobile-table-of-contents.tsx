"use client";

import * as React from "react";
import { ChevronDown, List } from "lucide-react";
import { cn } from "@/lib/utils";

interface TocItem {
  id: string;
  text: string;
  level: number;
}

/**
 * MobileTableOfContents — renders inline at the top of the article body on mobile.
 * Uses a <details> disclosure element so it's collapsible and doesn't take
 * up permanent space. Hidden on lg+ where the sidebar TOC is shown instead.
 * Tracks active heading via IntersectionObserver.
 */
export function MobileTableOfContents({ items }: { items: TocItem[] }) {
  const [activeId, setActiveId] = React.useState<string>("");
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    if (items.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-80px 0px -65% 0px", threshold: [0, 1] },
    );
    items.forEach((it) => {
      const el = document.getElementById(it.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  if (items.length <= 1) return null;

  return (
    <div className="lg:hidden not-prose mb-6 rounded-xl border border-border bg-muted/30">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left text-sm font-semibold text-foreground"
        aria-expanded={open}
        aria-label={open ? "Close table of contents" : "Open table of contents"}
      >
        <span className="inline-flex items-center gap-2">
          <List className="h-4 w-4 text-primary" />
          On this page
        </span>
        <ChevronDown
          className={cn(
            "h-4 w-4 text-muted-foreground transition-transform duration-200",
            open && "rotate-180",
          )}
        />
      </button>

      {open && (
        <div className="border-t border-border px-4 pb-3 pt-2">
          <ul className="space-y-0.5 border-l border-border">
            {items.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "block border-l-2 -ml-px py-1.5 pl-3 text-sm text-muted-foreground transition-colors hover:text-foreground",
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
        </div>
      )}
    </div>
  );
}