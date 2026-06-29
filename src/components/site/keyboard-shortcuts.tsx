"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Keyboard } from "lucide-react";

interface Shortcut {
  keys: string[];
  description: string;
  category: string;
}

const SHORTCUTS: Shortcut[] = [
  { keys: ["⌘", "K"], description: "Open command palette (search)", category: "Global" },
  { keys: ["/"], description: "Focus search on blog pages", category: "Global" },
  { keys: ["?"], description: "Show this keyboard shortcuts dialog", category: "Global" },
  { keys: ["Esc"], description: "Close dialog / menu / palette", category: "Global" },
  { keys: ["g", "h"], description: "Go to Home", category: "Navigation" },
  { keys: ["g", "b"], description: "Go to Blog", category: "Navigation" },
  { keys: ["g", "s"], description: "Go to Search", category: "Navigation" },
  { keys: ["g", "t"], description: "Go to Tags", category: "Navigation" },
  { keys: ["g", "a"], description: "Go to About", category: "Navigation" },
  { keys: ["t"], description: "Toggle theme (light/dark)", category: "UI" },
  { keys: ["p"], description: "Print article (on article pages)", category: "Article" },
];

/**
 * KeyboardShortcuts — listens for the "?" key and renders a help dialog
 * listing all available keyboard shortcuts. Also supports "g" prefix
 * sequences for navigation (e.g., "g h" → home).
 */
export function KeyboardShortcuts() {
  const [open, setOpen] = React.useState(false);
  const gPressed = React.useRef(false);
  const gTimer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Don't intercept when typing in inputs
      const target = e.target as HTMLElement;
      const isInput =
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable ||
        target.tagName === "SELECT";

      // "?" — open help (Shift+/ on US keyboards)
      if (e.key === "?" && !isInput) {
        e.preventDefault();
        setOpen((v) => !v);
        return;
      }

      // Escape — close
      if (e.key === "Escape") {
        setOpen(false);
        gPressed.current = false;
        return;
      }

      if (isInput) return;

      // "g" prefix sequences for navigation
      if (e.key === "g" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        gPressed.current = true;
        if (gTimer.current) clearTimeout(gTimer.current);
        gTimer.current = setTimeout(() => {
          gPressed.current = false;
        }, 800);
        return;
      }

      if (gPressed.current) {
        gPressed.current = false;
        if (gTimer.current) clearTimeout(gTimer.current);
        const map: Record<string, string> = {
          h: "/",
          b: "/blog",
          s: "/search",
          t: "/tags",
          a: "/about",
        };
        const href = map[e.key.toLowerCase()];
        if (href) {
          e.preventDefault();
          window.location.href = href;
        }
        return;
      }

      // "t" — toggle theme (dispatch a click on the theme toggle button)
      if (e.key === "t" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const toggle = document.querySelector<HTMLButtonElement>(
          'button[aria-label="Toggle color theme"]',
        );
        if (toggle) {
          e.preventDefault();
          toggle.click();
        }
        return;
      }

      // "/" — focus search (on blog pages, focus the filter; otherwise go to /search)
      if (e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        const searchInput = document.querySelector<HTMLInputElement>(
          'input[type="search"], input[placeholder*="Search" i]',
        );
        if (searchInput) {
          searchInput.focus();
        } else {
          window.location.href = "/search";
        }
        return;
      }

      // "p" — print (on article pages)
      if (e.key === "p" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const printBtn = document.querySelector<HTMLButtonElement>(
          'button[aria-label*="Print" i], button:has(svg.lucide-printer)',
        );
        if (printBtn) {
          e.preventDefault();
          printBtn.click();
        }
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Group shortcuts by category
  const grouped = React.useMemo(() => {
    const map = new Map<string, Shortcut[]>();
    SHORTCUTS.forEach((s) => {
      const arr = map.get(s.category) ?? [];
      arr.push(s);
      map.set(s.category, arr);
    });
    return Array.from(map.entries());
  }, []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-serif text-xl">
            <Keyboard className="h-5 w-5 text-primary" />
            Keyboard shortcuts
          </DialogTitle>
          <DialogDescription>
            Press these keys anywhere on the site to navigate faster.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-5 py-2">
          {grouped.map(([category, shortcuts]) => (
            <div key={category}>
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {category}
              </h3>
              <dl className="space-y-1.5">
                {shortcuts.map((s) => (
                  <div
                    key={s.description}
                    className="flex items-center justify-between gap-4"
                  >
                    <dt className="text-sm text-foreground/80">{s.description}</dt>
                    <dd className="flex shrink-0 items-center gap-1">
                      {s.keys.map((k, i) => (
                        <kbd
                          key={i}
                          className="inline-flex h-6 min-w-6 items-center justify-center rounded border border-border bg-muted px-1.5 font-mono text-xs font-semibold text-foreground"
                        >
                          {k}
                        </kbd>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
          <p className="border-t border-border pt-3 text-xs text-muted-foreground">
            Tip: press <kbd className="rounded border border-border bg-muted px-1 font-mono">?</kbd> anywhere to see this dialog again.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
