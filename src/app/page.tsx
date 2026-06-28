import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Award,
  LifeBuoy,
  Rss,
  ChevronRight,
  Anchor,
  FileText,
  Settings,
  Map as MapIcon,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { getFeaturedPosts, getRecentPosts, getCategories, getAllPosts } from "@/lib/mdx";
import { PostCard } from "@/components/site/post-card";
import { getAllAuthors } from "@/lib/authors";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function HomePage() {
  const featured = getFeaturedPosts(3);
  const recent = getRecentPosts(6);
  const categories = getCategories();
  const authors = getAllAuthors();
  const totalPosts = getAllPosts().length;

  // Most popular tags by post count
  const allTags = getAllPosts().flatMap((p) => p.tags);
  const tagCounts = new Map<string, number>();
  allTags.forEach((t) => tagCounts.set(t, (tagCounts.get(t) ?? 0) + 1));
  const popularTags = Array.from(tagCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12);

  return (
    <>
      {/* ===== Hero ===== */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-br from-primary/8 via-background to-accent/10">
        <div className="absolute inset-x-0 bottom-0 h-16 text-primary/8 wave-divider" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Badge
              variant="outline"
              className="mb-6 gap-1.5 border-primary/30 bg-background/60 px-3 py-1 text-xs font-medium text-primary backdrop-blur"
            >
              <Compass className="h-3.5 w-3.5" />
              Independent · Expert-Reviewed · Since 2019
            </Badge>
            <h1 className="font-serif text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl md:text-6xl">
              {siteConfig.brand.tagline.split(",")[0]}
              <span className="block text-primary">
                {siteConfig.brand.tagline.split(",").slice(1).join(",").trim()}
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              {siteConfig.brand.description}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button asChild size="lg" className="gap-2 rounded-full">
                <Link href="/blog">
                  Browse all articles
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="gap-2 rounded-full">
                <Link href="/about">
                  Meet the team
                </Link>
              </Button>
            </div>
            <dl className="mt-12 grid grid-cols-3 gap-4 text-center">
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">Articles</dt>
                <dd className="mt-1 font-serif text-2xl font-bold text-foreground">{totalPosts}+</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">Experts</dt>
                <dd className="mt-1 font-serif text-2xl font-bold text-foreground">{authors.length}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">Topics</dt>
                <dd className="mt-1 font-serif text-2xl font-bold text-foreground">{categories.length}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* ===== Featured ===== */}
      <section aria-labelledby="featured-heading" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">Editor's picks</p>
            <h2 id="featured-heading" className="mt-1 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Featured reviews & guides
            </h2>
          </div>
          <Link
            href="/blog"
            className="group hidden shrink-0 items-center gap-1 text-sm font-medium text-primary hover:underline sm:flex"
          >
            All posts
            <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
        {featured.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((post, i) => (
              <PostCard key={post.slug} post={post} variant="featured" priority={i === 0} />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">No featured posts yet. Check back soon.</p>
        )}
      </section>

      {/* ===== Category cards ===== */}
      <section aria-labelledby="categories-heading" className="border-y border-border bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
          <h2 id="categories-heading" className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Browse by category
          </h2>
          <p className="mt-2 text-muted-foreground">
            Jump straight to the topic you need — every article is expert-reviewed and updated regularly.
          </p>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => {
              const count = getAllPosts().filter((p) => p.category === cat).length;
              const Icon = categoryIcon(cat);
              return (
                <Link
                  key={cat}
                  href={`/blog?category=${encodeURIComponent(cat)}`}
                  className="group flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-serif text-lg font-semibold text-foreground group-hover:text-primary">
                      {cat}
                    </span>
                    <span className="mt-0.5 block text-sm text-muted-foreground">
                      {count} article{count === 1 ? "" : "s"}
                    </span>
                  </span>
                  <ArrowRight className="mt-1 h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== Recent + Sidebar ===== */}
      <section aria-labelledby="recent-heading" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_320px]">
          <div>
            <h2 id="recent-heading" className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Latest from {siteConfig.brand.name}
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {recent.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
            <div className="mt-8">
              <Button asChild variant="outline" className="gap-2">
                <Link href="/blog">
                  View all articles
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
            {/* Authors */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <h3 className="flex items-center gap-2 font-serif text-lg font-semibold text-foreground">
                <Award className="h-5 w-5 text-primary" aria-hidden="true" />
                Our experts
              </h3>
              <ul className="mt-4 space-y-4">
                {authors.map((a) => (
                  <li key={a.id} className="flex items-start gap-3">
                    <Avatar className="h-10 w-10 border border-border">
                      <AvatarFallback className="bg-primary/10 font-serif text-sm font-semibold text-primary">
                        {a.name.split(" ").map((p) => p[0]).join("").slice(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-foreground">{a.name}</p>
                      <p className="text-xs text-muted-foreground">{a.title}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <Button asChild variant="ghost" size="sm" className="mt-4 w-full gap-1">
                <Link href="/about">Read about our standards</Link>
              </Button>
            </div>

            {/* Tags */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <h3 className="font-serif text-lg font-semibold text-foreground">Popular tags</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {popularTags.map(([tag, count]) => (
                  <Link
                    key={tag}
                    href={`/blog?tag=${encodeURIComponent(tag)}`}
                    className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    #{tag}
                    <span className="text-[10px] opacity-60">{count}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Newsletter / safety CTA */}
            <div className="rounded-2xl border border-primary/30 bg-primary/5 p-6 shadow-sm">
              <LifeBuoy className="h-8 w-8 text-primary" aria-hidden="true" />
              <h3 className="mt-3 font-serif text-lg font-semibold text-foreground">
                Boating safety, in your inbox
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Once a month, a curated digest of our latest reviews and seamanship guides. No spam, ever.
              </p>
              <Button asChild className="mt-4 w-full gap-2">
                <Link href="/contact">Subscribe via contact</Link>
              </Button>
            </div>

            {/* RSS */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <h3 className="flex items-center gap-2 font-serif text-lg font-semibold text-foreground">
                <Rss className="h-5 w-5 text-primary" aria-hidden="true" />
                RSS feed
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Prefer a reader? Subscribe to our feed.
              </p>
              <Button asChild variant="outline" size="sm" className="mt-3 w-full">
                <a href="/feed.xml">Subscribe to /feed.xml</a>
              </Button>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

/** Category → lucide icon mapping (kept local to avoid coupling the data layer to a UI lib). */
function categoryIcon(category: string) {
  const c = category.toLowerCase();
  if (c.includes("review")) return Compass;
  if (c.includes("guide")) return MapIcon;
  if (c.includes("seamanship")) return Anchor;
  if (c.includes("electronic")) return Settings;
  if (c.includes("safety")) return LifeBuoy;
  return FileText;
}
