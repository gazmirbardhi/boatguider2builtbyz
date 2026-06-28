import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { format } from "date-fns";
import { Clock, ArrowUpRight, ArrowRight, Flame } from "lucide-react";
import type { PostMeta } from "@/lib/mdx";
import { getAuthor } from "@/lib/authors";
import { cn } from "@/lib/utils";

interface PostCardProps {
  post: PostMeta;
  /** "featured" renders larger with image; "default" is compact card; "compact" is a list-row. */
  variant?: "default" | "featured" | "compact";
  className?: string;
  /** Priority loading for above-the-fold featured cards (Lighthouse LCP) */
  priority?: boolean;
  /** When set, renders a "Trending #N" flame badge on the card. */
  trendingRank?: number;
}

/**
 * PostCard — used across home, blog listing, related posts, and author pages.
 * Fully server-renderable (no client hooks). Image lazy by default unless priority.
 *
 * Visual design:
 * - Cover image fills the top, with the category badge overlaid bottom-left on a
 *   gradient scrim for legibility (regardless of underlying cover colors).
 * - Body has stronger text contrast (foreground, not muted-foreground, for titles
 *   and author names) and a subtle hover lift via the `.post-card-lift` utility.
 */
export function PostCard({
  post,
  variant = "default",
  className,
  priority = false,
  trendingRank,
}: PostCardProps) {
  let authorName = post.author;
  let authorTitle: string | undefined;
  try {
    const a = getAuthor(post.author);
    authorName = a.name;
    authorTitle = a.title;
  } catch {
    /* fall back to raw id */
  }

  const href = `/blog/${post.slug}`;
  const dateLabel = format(new Date(post.date), "MMM d, yyyy");

  /* ---------- Featured variant (large card with prominent cover) ---------- */
  if (variant === "featured") {
    return (
      <article
        className={cn(
          "post-card-lift group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm",
          className,
        )}
      >
        <Link
          href={href}
          className="relative block aspect-[16/9] overflow-hidden"
          aria-label={post.title}
        >
          {post.coverImage ? (
            <Image
              src={post.coverImage}
              alt={post.coverAlt ?? post.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 800px"
              className="post-card-zoom object-cover"
              priority={priority}
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-primary/25 via-primary/10 to-accent/30" />
          )}
          {/* Top-left reading-time pill */}
          <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-background/85 px-2.5 py-1 text-[11px] font-semibold text-foreground shadow-sm backdrop-blur">
            <Clock className="h-3 w-3" aria-hidden="true" />
            {post.readingTime} min
          </span>
          {/* Bottom gradient + category overlay for legibility */}
          <div className="cover-overlay absolute inset-0" aria-hidden="true" />
          <span className="absolute bottom-3 left-3 inline-flex items-center rounded-full bg-primary px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary-foreground shadow-md">
            {post.category}
          </span>
        </Link>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-serif text-2xl font-bold leading-tight tracking-tight text-foreground">
            <Link
              href={href}
              className="after:absolute after:inset-0 transition-colors hover:text-primary"
            >
              {post.title}
            </Link>
          </h3>
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-foreground/70">
            {post.description}
          </p>
          <div className="mt-auto flex items-center gap-2 pt-5 text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">{authorName}</span>
            {authorTitle ? (
              <span className="hidden text-foreground/60 sm:inline">· {authorTitle}</span>
            ) : null}
            <span aria-hidden="true" className="text-foreground/40">·</span>
            <time dateTime={post.date} className="text-foreground/70">{dateLabel}</time>
          </div>
        </div>
      </article>
    );
  }

  /* ---------- Compact list-row variant ---------- */
  if (variant === "compact") {
    return (
      <article
        className={cn(
          "group relative flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-muted/60",
          className,
        )}
      >
        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-secondary text-secondary-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <h4 className="font-medium leading-snug text-foreground">
            <Link
              href={href}
              className="after:absolute after:inset-0 transition-colors hover:text-primary"
            >
              {post.title}
            </Link>
          </h4>
          <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
            <time dateTime={post.date}>{dateLabel}</time>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-0.5">
              <Clock className="h-3 w-3" aria-hidden="true" />
              {post.readingTime} min
            </span>
          </div>
        </div>
      </article>
    );
  }

  /* ---------- Default card ---------- */
  return (
    <article
      className={cn(
        "post-card-lift group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm",
        className,
      )}
    >
      <Link
        href={href}
        className="relative block aspect-[16/10] overflow-hidden"
        aria-label={post.title}
      >
        {post.coverImage ? (
          <Image
            src={post.coverImage}
            alt={post.coverAlt ?? post.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px"
            className="post-card-zoom object-cover"
            priority={priority}
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-secondary to-accent/20" />
        )}
        {/* Bottom gradient + category overlay */}
        <div className="cover-overlay absolute inset-0" aria-hidden="true" />
        <span className="absolute bottom-3 left-3 inline-flex items-center rounded-full bg-primary px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-primary-foreground shadow-md">
          {post.category}
        </span>
        {/* Top-left trending badge (when applicable) */}
        {trendingRank && trendingRank > 0 && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold text-accent-foreground shadow-md">
            <Flame className="h-3 w-3" aria-hidden="true" />
            #{trendingRank}
          </span>
        )}
        {/* Top-right reading-time pill */}
        <span className={cn(
          "absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-background/85 px-2 py-0.5 text-[10px] font-semibold text-foreground shadow-sm backdrop-blur",
          trendingRank && trendingRank > 0 && "top-9",
        )}>
          <Clock className="h-3 w-3" aria-hidden="true" />
          {post.readingTime}m
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-lg font-bold leading-snug tracking-tight text-foreground">
          <Link
            href={href}
            className="after:absolute after:inset-0 transition-colors hover:text-primary"
          >
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-foreground/70">
          {post.description}
        </p>
        <div className="mt-auto flex items-center gap-2 pt-4 text-xs">
          <span className="font-semibold text-foreground">{authorName}</span>
          <span aria-hidden="true" className="text-foreground/40">·</span>
          <time dateTime={post.date} className="text-muted-foreground">{dateLabel}</time>
          {post.updated && (
            <span className="inline-flex items-center gap-0.5 rounded-full bg-amber-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-amber-700 dark:text-amber-400" title={`Updated ${format(new Date(post.updated), "MMM d, yyyy")}`}>
              upd
            </span>
          )}
          <ArrowRight
            className="ml-auto h-4 w-4 text-muted-foreground opacity-0 transition-all group-hover:translate-x-0.5 group-hover:text-primary group-hover:opacity-100"
            aria-hidden="true"
          />
        </div>
      </div>
    </article>
  );
}
