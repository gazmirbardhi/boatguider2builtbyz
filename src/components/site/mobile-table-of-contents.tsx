"use client";

import * as React from "react";
import { List, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface TocItem {
  id: string;
  text: string;
  level: number;
}

/**
 * MobileTableOfContents — a bottom-sheet-style TOC toggle for small screens.
 * Hidden on lg+ where the sidebar TOC is shown instead. Tracks active heading
 * via the same IntersectionObserver strategy as the desktop TOC.
 */
export function MobileTableOfContents({ items }: { items: TocItem[] }) {
  const [open, setOpen] = React.useState(false);
  const [activeId, setActiveId] = React.useState<string>("");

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

  // Close on Escape
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  if (items.length <= 1) return null;

  return (
    <>
      {/* Toggle button — sticky at bottom on mobile, hidden on lg+ */}
      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="fixed bottom-20 left-1/2 z-40 -translate-x-1/2 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg transition-transform active:scale-95"
          aria-label="Open table of contents"
        >
          <List className="h-4 w-4" />
          On this page
        </button>
      </div>

      {/* Slide-up sheet */}
      {open && (
        <div
          className="lg:hidden fixed inset-0 z-50"
          role="dialog"
          aria-modal="true"
          aria-label="Table of contents"
        >
          {/* Backdrop */}
          <button
            type="button"
            className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
            aria-label="Close table of contents"
            onClick={() => setOpen(false)}
          />
          {/* Sheet */}
          <div className="absolute inset-x-0 bottom-0 max-h-[75vh] overflow-y-auto scroll-area-styled rounded-t-2xl border-t border-border bg-card p-5 pb-8 shadow-2xl">
            <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-border" aria-hidden="true" />
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-serif text-base font-bold uppercase tracking-wider text-muted-foreground">
                On this page
              </h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground"
                aria-label="Close table of contents"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <ul className="space-y-1 border-l border-border">
              {items.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "block border-l-2 -ml-px py-2 pl-3 text-foreground/80 transition-colors hover:text-foreground",
                      item.level === 3 && "pl-6 text-sm",
                      activeId === item.id
                        ? "border-primary font-semibold text-primary"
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
        </div>
      )}
    </>
  );
}
