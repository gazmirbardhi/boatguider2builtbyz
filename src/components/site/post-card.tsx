import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { format } from "date-fns";
import { Clock, ArrowUpRight } from "lucide-react";
import type { PostMeta } from "@/lib/mdx";
import { getAuthor } from "@/lib/authors";
import { cn } from "@/lib/utils";

interface PostCardProps {
  post: PostMeta;
  /** "featured" renders larger with image; "default" is compact card */
  variant?: "default" | "featured" | "compact";
  className?: string;
  /** Priority loading for above-the-fold featured cards (Lighthouse LCP) */
  priority?: boolean;
}

/**
 * PostCard — used across home, blog listing, and related posts.
 * Fully server-renderable (no client hooks). Image lazy by default unless priority.
 */
export function PostCard({
  post,
  variant = "default",
  className,
  priority = false,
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

  if (variant === "featured") {
    return (
      <article
        className={cn(
          "group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md",
          className,
        )}
      >
        {post.coverImage ? (
          <Link href={href} className="relative block aspect-[16/9] overflow-hidden" aria-label={post.title}>
            <Image
              src={post.coverImage}
              alt={post.coverAlt ?? post.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 800px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              priority={priority}
            />
            <span className="absolute left-3 top-3 inline-flex items-center rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow">
              {post.category}
            </span>
          </Link>
        ) : (
          <div className="aspect-[16/9] w-full bg-gradient-to-br from-primary/15 to-accent/20" />
        )}
        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-serif text-2xl font-semibold leading-tight tracking-tight text-foreground">
            <Link href={href} className="after:absolute after:inset-0 hover:text-primary transition-colors">
              {post.title}
            </Link>
          </h3>
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {post.description}
          </p>
          <div className="mt-5 flex items-center gap-3 text-xs text-muted-foreground">
            <span className="font-medium text-foreground">{authorName}</span>
            {authorTitle ? <span className="hidden sm:inline">· {authorTitle}</span> : null}
            <span aria-hidden="true">·</span>
            <time dateTime={post.date}>{dateLabel}</time>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" aria-hidden="true" />
              {post.readingTime} min
            </span>
          </div>
        </div>
      </article>
    );
  }

  if (variant === "compact") {
    return (
      <article
        className={cn(
          "group relative flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-muted/60",
          className,
        )}
      >
        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-secondary text-secondary-foreground">
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <h4 className="font-medium leading-snug text-foreground">
            <Link href={href} className="after:absolute after:inset-0 hover:text-primary transition-colors">
              {post.title}
            </Link>
          </h4>
          <div className="mt-1 text-xs text-muted-foreground">
            <time dateTime={post.date}>{dateLabel}</time> · {post.readingTime} min
          </div>
        </div>
      </article>
    );
  }

  // default
  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md",
        className,
      )}
    >
      {post.coverImage ? (
        <Link href={href} className="relative block aspect-[16/10] overflow-hidden" aria-label={post.title}>
          <Image
            src={post.coverImage}
            alt={post.coverAlt ?? post.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            priority={priority}
          />
        </Link>
      ) : (
        <div className="aspect-[16/10] w-full bg-gradient-to-br from-primary/10 via-secondary to-accent/15" />
      )}
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center gap-2">
          <span className="inline-flex items-center rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-secondary-foreground">
            {post.category}
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" aria-hidden="true" />
            {post.readingTime} min
          </span>
        </div>
        <h3 className="font-serif text-lg font-semibold leading-snug tracking-tight text-foreground">
          <Link href={href} className="after:absolute after:inset-0 hover:text-primary transition-colors">
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
          {post.description}
        </p>
        <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
          <span className="font-medium text-foreground">{authorName}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={post.date}>{dateLabel}</time>
        </div>
      </div>
    </article>
  );
}
