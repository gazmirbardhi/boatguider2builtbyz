"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface ProseTocItem {
  id: string;
  text: string;
  level: number;
}

/**
 * ProseTableOfContents — reads H2/H3 headings from a prose container at runtime
 * (client-side) and renders a sticky TOC. Used on long static pages like
 * privacy-policy and disclosures where headings aren't pre-extracted at build.
 *
 * Pass a selector for the prose container (default ".prose").
 */
export function ProseTableOfContents({
  containerSelector = ".prose",
  className,
}: {
  containerSelector?: string;
  className?: string;
}) {
  const [items, setItems] = React.useState<ProseTocItem[]>([]);
  const [activeId, setActiveId] = React.useState<string>("");

  // Extract headings on mount
  React.useEffect(() => {
    const container = document.querySelector(containerSelector);
    if (!container) return;
    const headings = Array.from(
      container.querySelectorAll("h2, h3"),
    ) as HTMLHeadingElement[];
    const extracted = headings.map((h) => ({
      id: h.id,
      text: h.textContent?.replace(/[#*`]/g, "").trim() ?? "",
      level: h.tagName === "H2" ? 2 : 3,
    }));
    setItems(extracted.filter((i) => i.text.length > 0));
  }, [containerSelector]);

  // Track active heading via IntersectionObserver
  React.useEffect(() => {
    if (items.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-80px 0px -65% 0px", threshold: [0, 1] },
    );
    items.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  if (items.length <= 1) return null;

  return (
    <nav aria-label="On this page" className={cn("space-y-2 text-sm", className)}>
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
