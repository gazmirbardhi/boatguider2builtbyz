"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import Fuse from "fuse.js";
import { Search, FileText, Compass, Tag, Home, Info, Mail, User, BookOpen } from "lucide-react";
// (Mail is intentionally used for the contact page icon below)
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { siteConfig } from "@/lib/site-config";
import { getAllPosts, getCategories, getAllTags } from "@/lib/mdx";
import { useCommandPalette } from "@/components/site/command-palette-provider";
import type { PostMeta } from "@/lib/mdx";
import { getAllAuthors, getAuthor } from "@/lib/authors";
import { glossaryTerms, termToSlug } from "@/lib/glossary";

interface SearchableItem {
  type: "post" | "page" | "category" | "tag" | "author" | "glossary";
  title: string;
  description: string;
  href: string;
  keywords?: string;
}

/**
 * CommandPalette — Cmd+K global search powered by Fuse.js fuzzy matching.
 * Indexes blog posts, static pages, categories, and tags at module load.
 */
export function CommandPalette() {
  const { open, setOpen } = useCommandPalette();
  const router = useRouter();
  const [query, setQuery] = React.useState("");

  // Build the search index once (memoized)
  const fuse = React.useMemo(() => {
    const items: SearchableItem[] = [];

    // Posts
    const posts: PostMeta[] = getAllPosts();
    posts.forEach((p) => {
      let authorName = "";
      try {
        authorName = getAuthor(p.author).name;
      } catch {
        authorName = p.author;
      }
      items.push({
        type: "post",
        title: p.title,
        description: p.description || `By ${authorName} · ${p.readingTime} min read`,
        href: `/blog/${p.slug}`,
        keywords: [p.category, ...p.tags, authorName].join(" "),
      });
    });

    // Categories
    getCategories().forEach((c) =>
      items.push({
        type: "category",
        title: c,
        description: `Browse all ${c} articles`,
        href: `/blog?category=${encodeURIComponent(c)}`,
      }),
    );

    // Tags
    getAllTags().forEach((t) =>
      items.push({
        type: "tag",
        title: `#${t}`,
        description: `Browse all posts tagged ${t}`,
        href: `/blog?tag=${encodeURIComponent(t)}`,
      }),
    );

    // Authors
    getAllAuthors().forEach((a) =>
      items.push({
        type: "author",
        title: a.name,
        description: `${a.title} — view profile & articles`,
        href: `/authors/${a.id}`,
        keywords: a.bio,
      }),
    );

    // Glossary terms
    glossaryTerms.forEach((t) =>
      items.push({
        type: "glossary",
        title: t.term,
        description: t.definition.length > 100 ? t.definition.slice(0, 97) + "…" : t.definition,
        href: `/glossary/${termToSlug(t.term)}`,
        keywords: t.category + " " + (t.seeAlso?.join(" ") ?? ""),
      }),
    );

    // Static pages
    const staticPages: SearchableItem[] = [
      {
        type: "page",
        title: "Home",
        description: siteConfig.brand.tagline,
        href: "/",
      },
      {
        type: "page",
        title: "Blog",
        description: "All articles, reviews, and guides",
        href: "/blog",
      },
      {
        type: "page",
        title: "All Tags",
        description: "Browse every topic we cover",
        href: "/tags",
      },
      {
        type: "page",
        title: "Search Articles",
        description: "Full-page search across all content",
        href: "/search",
      },
      {
        type: "page",
        title: "Marine Glossary",
        description: "Nautical terms explained — abaft to working channel",
        href: "/glossary",
      },
      {
        type: "page",
        title: "Compare Boats",
        description: "Side-by-side specs, pricing, and verdicts",
        href: "/compare",
      },
      {
        type: "page",
        title: "Boat Finder Quiz",
        description: "Answer 5 questions — get your perfect boat match",
        href: "/finder",
      },
      {
        type: "page",
        title: "Nautical Vocabulary Quiz",
        description: "Test your marine knowledge — 10 questions",
        href: "/quiz",
      },
      {
        type: "page",
        title: "Boat Performance Calculator",
        description: "Estimate hull speed, planing speed, and required HP",
        href: "/calculator",
      },
      {
        type: "page",
        title: "All Boating Tools",
        description: "Calculators, quizzes, and decision tools",
        href: "/tools",
      },
      {
        type: "page",
        title: "Anchoring Scope Calculator",
        description: "Calculate anchor rode length for any depth",
        href: "/tools/anchor-scope",
      },
      {
        type: "page",
        title: "Fuel Cost Estimator",
        description: "Estimate trip fuel costs and efficiency",
        href: "/tools/fuel-cost",
      },
      {
        type: "page",
        title: "Tow Capacity Checker",
        description: "Verify your tow vehicle can handle the load",
        href: "/tools/tow-capacity",
      },
      {
        type: "page",
        title: "About BoatGuider",
        description: "Our mission and editorial standards",
        href: "/about",
      },
      {
        type: "page",
        title: "Contact",
        description: "Get in touch with the team",
        href: "/contact",
      },
      {
        type: "page",
        title: "Privacy Policy",
        description: "How we handle your data",
        href: "/privacy-policy",
      },
      {
        type: "page",
        title: "Affiliate Disclosures",
        description: "How we make money",
        href: "/disclosures",
      },
    ];
    items.push(...staticPages);

    return new Fuse(items, {
      keys: [
        { name: "title", weight: 0.5 },
        { name: "keywords", weight: 0.3 },
        { name: "description", weight: 0.2 },
      ],
      threshold: 0.4,
      ignoreLocation: true,
      minMatchCharLength: 2,
    });
  }, []);

  const results = React.useMemo(() => {
    if (!query.trim()) {
      // Default: show most recent posts + key pages when no query
      const all = fuse.getIndex().docs as SearchableItem[];
      const recent = all
        .filter((i) => i.type === "post")
        .slice(0, 6);
      const pages = all.filter((i) => i.type === "page").slice(0, 4);
      return [...pages, ...recent];
    }
    return fuse.search(query).slice(0, 10).map((r) => r.item);
  }, [query, fuse]);

  const handleSelect = (href: string) => {
    setOpen(false);
    setQuery("");
    router.push(href);
  };

  const iconFor = (item: SearchableItem) => {
    if (item.type === "post") return <FileText className="h-4 w-4" />;
    if (item.type === "category") return <Compass className="h-4 w-4" />;
    if (item.type === "tag") return <Tag className="h-4 w-4" />;
    if (item.type === "author") return <User className="h-4 w-4" />;
    if (item.type === "glossary") return <BookOpen className="h-4 w-4" />;
    // page icons by href
    if (item.href === "/") return <Home className="h-4 w-4" />;
    if (item.href === "/contact") return <Mail className="h-4 w-4" />;
    return <Info className="h-4 w-4" />;
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-2xl gap-0 overflow-hidden p-0">
        <DialogHeader className="sr-only">
          <DialogTitle>Command palette</DialogTitle>
          <DialogDescription>
            Search articles, pages, categories, and tags.
          </DialogDescription>
        </DialogHeader>
        <Command
          label="Command palette"
          className="flex flex-col"
          shouldFilter={false}
          loop
        >
          <div className="flex items-center gap-2 border-b border-border px-4">
            <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
            <Command.Input
              autoFocus
              placeholder="Search articles, reviews, guides…"
              value={query}
              onValueChange={setQuery}
              className="flex h-14 w-full bg-transparent text-base outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>
          <Command.List className="max-h-[60vh] overflow-y-auto scroll-area-styled p-2">
            <Command.Empty className="py-8 text-center text-sm text-muted-foreground">
              No results for “{query}”.
            </Command.Empty>
            {results.map((item) => (
              <Command.Item
                key={`${item.type}-${item.href}`}
                value={`${item.title} ${item.description} ${item.keywords ?? ""}`}
                onSelect={() => handleSelect(item.href)}
                className="flex cursor-pointer items-start gap-3 rounded-md px-3 py-2.5 aria-selected:bg-secondary aria-selected:text-secondary-foreground"
              >
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                  {iconFor(item)}
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-sm font-medium text-foreground">
                    {item.title}
                  </span>
                  <span className="truncate text-xs text-muted-foreground">
                    {item.description}
                  </span>
                </span>
                <span className="ml-auto shrink-0 rounded-full bg-muted px-2 py-0.5 text-[10px] font-mono uppercase tracking-wide text-muted-foreground">
                  {item.type}
                </span>
              </Command.Item>
            ))}
          </Command.List>
          <div className="flex items-center justify-between border-t border-border px-4 py-2 text-[11px] text-muted-foreground">
            <span>
              <kbd className="rounded border border-border bg-muted px-1 py-0.5 font-mono">↑↓</kbd>{" "}
              navigate
            </span>
            <span>
              <kbd className="rounded border border-border bg-muted px-1 py-0.5 font-mono">↵</kbd>{" "}
              select
            </span>
            <span>
              <kbd className="rounded border border-border bg-muted px-1 py-0.5 font-mono">esc</kbd>{" "}
              close
            </span>
          </div>
        </Command>
      </DialogContent>
    </Dialog>
  );
}

// Helpers to keep the icon switch readable
// (no longer needed — icons are resolved inline above)
