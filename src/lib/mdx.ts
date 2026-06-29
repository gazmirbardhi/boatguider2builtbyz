/**
 * BoatGuider MDX Engine
 *
 * This module is EDGE-SAFE: it reads from a static JSON file produced by
 * `scripts/prebuild-content.mjs` at build time. No filesystem access at
 * runtime. Safe to import from edge-runtime routes.
 *
 * Public API:
 *   - getAllPosts()
 *   - getPost(slug)
 *   - getRecentPosts(limit?)
 *   - getRelatedPosts(slug, limit?)
 *   - getCategories()
 *   - getAllTags()
 *   - getPostsByCategory(category)
 *   - getPostsByTag(tag)
 *   - getFeaturedPosts(limit?)
 *   - getTotalPages()
 *   - getPaginatedPosts(page)
 */

import { siteConfig } from "@/lib/site-config";
import { POSTS_PER_PAGE } from "@/lib/site-config";
import postsData from "@/lib/posts-data.json";

export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO 8601
  updated?: string; // ISO 8601
  category: string;
  tags: string[];
  author: string;
  featured?: boolean;
  coverImage?: string;
  coverAlt?: string;
  readingTime: number; // minutes
  wordCount: number;
  /** Pre-extracted H2 headings for the table of contents */
  toc?: { id: string; text: string; level: number }[];
  /** Pre-extracted FAQ Q&A pairs for FAQPage JSON-LD (empty if no FAQ section) */
  faq?: { question: string; answer: string }[];
}

export interface Post extends PostMeta {
  /** Raw MDX source string compiled from the .mdx file at prebuild time */
  content: string;
}

const AFFILIATE_KEYWORDS = siteConfig.affiliateKeywords;

/**
 * Determine if a URL is an affiliate link based on configured keywords.
 */
export function isAffiliateLink(href: string): boolean {
  const lower = href.toLowerCase();
  return AFFILIATE_KEYWORDS.some((kw) => lower.includes(kw));
}

/**
 * Build the correct rel attribute for an outbound link.
 * External non-affiliate: "noopener noreferrer"
 * Affiliate: "nofollow sponsored noopener noreferrer"
 */
export function relForExternalLink(href: string): string {
  return isAffiliateLink(href)
    ? "nofollow sponsored noopener noreferrer"
    : "noopener noreferrer";
}

const posts = postsData as unknown as Post[];

/** All posts, newest first. */
export function getAllPosts(): Post[] {
  return [...posts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
}

/** Single post by slug, or null if not found. */
export function getPost(slug: string): Post | null {
  return posts.find((p) => p.slug === slug) ?? null;
}

/** N most recent posts. */
export function getRecentPosts(limit = 5): Post[] {
  return getAllPosts().slice(0, limit);
}

/** N most recently UPDATED posts (sorted by updated date, falling back to publish date). */
export function getRecentlyUpdatedPosts(limit = 5): Post[] {
  return [...getAllPosts()]
    .sort((a, b) => {
      const aDate = new Date(a.updated ?? a.date).getTime();
      const bDate = new Date(b.updated ?? b.date).getTime();
      return bDate - aDate;
    })
    .slice(0, limit);
}

/** Featured posts (fall back to most recent if none flagged). */
export function getFeaturedPosts(limit = 3): Post[] {
  const featured = getAllPosts().filter((p) => p.featured);
  const source = featured.length > 0 ? featured : getAllPosts();
  return source.slice(0, limit);
}

/**
 * Popular posts — a depth-weighted ranking used as a view-count proxy.
 * Score = featured bonus + word count (longer = more in-depth) + recency bias.
 * Deterministic for stable SSG output.
 */
export function getPopularPosts(limit = 4): Post[] {
  const now = Date.now();
  const scored = getAllPosts().map((p) => {
    let score = p.wordCount;
    if (p.featured) score += 500;
    // Recency bias: posts from the last 180 days get a boost (log scale)
    const ageDays = (now - new Date(p.date).getTime()) / 86_400_000;
    if (ageDays < 180) score += Math.round(300 * (1 - ageDays / 180));
    return { post: p, score };
  });
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((s) => s.post);
}

/**
 * Related posts: same category first, then shared tags, then most recent.
 * Excludes the current post. Deterministic ordering for stable SSG output.
 */
export function getRelatedPosts(slug: string, limit = 3): Post[] {
  const current = getPost(slug);
  if (!current) return [];

  const candidates = getAllPosts().filter((p) => p.slug !== slug);

  const scored = candidates.map((p) => {
    let score = 0;
    if (p.category === current.category) score += 10;
    const sharedTags = p.tags.filter((t) => current.tags.includes(t)).length;
    score += sharedTags * 3;
    // Slight recency bias for stable tie-breaking
    score += Math.log10(
      Math.max(1, new Date(p.date).getTime() / 1_000_000),
    );
    return { post: p, score };
  });

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((s) => s.post);
}

/** Distinct categories sorted alphabetically. */
export function getCategories(): string[] {
  const set = new Set<string>();
  posts.forEach((p) => set.add(p.category));
  return Array.from(set).sort((a, b) => a.localeCompare(b));
}

/** Distinct tags sorted alphabetically. */
export function getAllTags(): string[] {
  const set = new Set<string>();
  posts.forEach((p) => p.tags.forEach((t) => set.add(t)));
  return Array.from(set).sort((a, b) => a.localeCompare(b));
}

/** Posts filtered by an exact category match (case-insensitive). */
export function getPostsByCategory(category: string): Post[] {
  const lower = category.toLowerCase();
  return getAllPosts().filter(
    (p) => p.category.toLowerCase() === lower,
  );
}

/** Posts containing a tag (case-insensitive). */
export function getPostsByTag(tag: string): Post[] {
  const lower = tag.toLowerCase();
  return getAllPosts().filter((p) =>
    p.tags.some((t) => t.toLowerCase() === lower),
  );
}

/** Total number of pagination pages. */
export function getTotalPages(): number {
  return Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE));
}

/** Posts for a given 1-indexed page. */
export function getPaginatedPosts(page: number): Post[] {
  const start = (page - 1) * POSTS_PER_PAGE;
  return getAllPosts().slice(start, start + POSTS_PER_PAGE);
}
