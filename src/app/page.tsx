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
  ShieldCheck,
  Waves,
  Sailboat,
  TrendingUp,
  Ship,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { getFeaturedPosts, getRecentPosts, getPopularPosts, getCategories, getAllPosts } from "@/lib/mdx";
import { PostCard } from "@/components/site/post-card";
import { getAllAuthors } from "@/lib/authors";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { NewsletterSignup } from "@/components/site/newsletter-signup";
import { ReadingHistory } from "@/components/site/reading-history";
import { ReadingStreakWidget } from "@/components/site/reading-streak";
import { TermOfTheDay } from "@/components/site/term-of-the-day";
import { getAllBoats, formatPrice, type BoatSpec } from "@/lib/boats";

export default function HomePage() {
  const featured = getFeaturedPosts(3);
  const popular = getPopularPosts(4);
  const recent = getRecentPosts(6);
  const categories = getCategories();
  const authors = getAllAuthors();
  const totalPosts = getAllPosts().length;

  // Boat of the week — deterministic pick based on week number
  const allBoats = getAllBoats();
  const weekNum = Math.floor(Date.now() / (7 * 24 * 60 * 60 * 1000));
  const boatOfWeek = allBoats[weekNum % allBoats.length];

  // Build a slug → trending rank map so recent posts that are also popular
  // get a "Trending #N" flame badge on their card.
  const trendingRanks = new Map<string, number>();
  popular.forEach((p, i) => trendingRanks.set(p.slug, i + 1));

  // Most popular tags by post count
  const allTags = getAllPosts().flatMap((p) => p.tags);
  const tagCounts = new Map<string, number>();
  allTags.forEach((t) => tagCounts.set(t, (tagCounts.get(t) ?? 0) + 1));
  const popularTags = Array.from(tagCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12);

  // Split the tagline into two lines for visual hierarchy
  const taglineParts = siteConfig.brand.tagline.split(",");
  const heroHead = taglineParts[0]?.trim() ?? siteConfig.brand.name;
  const heroTail = taglineParts.slice(1).join(",").trim();

  return (
    <>
      {/* ===== Hero (redesigned) ===== */}
      <section className="hero-marine hero-grain relative overflow-hidden border-b border-border">
        {/* Layered wave at the bottom */}
        <div className="hero-waves absolute inset-x-0 bottom-0 h-32 text-primary/70" aria-hidden="true" />

        {/* Decorative compass rose in the background (top-right) */}
        <Compass
          className="pointer-events-none absolute -right-16 top-12 h-72 w-72 text-primary/8"
          aria-hidden="true"
          strokeWidth={0.5}
        />

        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-32 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Badge
              variant="outline"
              className="mb-6 gap-1.5 border-primary/40 bg-background/70 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary backdrop-blur shadow-sm"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Independent · Expert-Reviewed · Since 2019
            </Badge>

            <h1 className="font-serif text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
              <span className="block">{heroHead}</span>
              <span className="mt-2 block bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent">
                {heroTail}
              </span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-foreground/75 md:text-xl">
              {siteConfig.brand.description}
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Button asChild size="lg" className="gap-2 rounded-full px-7 text-base shadow-md transition-all hover:shadow-lg hover:brightness-110">
                <Link href="/blog">
                  Browse all articles
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="gap-2 rounded-full border-2 px-7 text-base transition-all hover:bg-primary/5"
              >
                <Link href="/about">
                  Meet the team
                </Link>
              </Button>
            </div>

            {/* Boat comparison tool widget */}
            <div className="mx-auto mt-10 max-w-2xl">
              <Link
                href="/tools"
                className="group block rounded-2xl border-2 border-primary/20 bg-background/70 p-5 shadow-sm backdrop-blur-sm transition-all hover:border-primary/40 hover:shadow-md md:p-6"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-transform group-hover:scale-110">
                    <Ship className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                      Free interactive tools
                    </p>
                    <p className="font-serif text-lg font-bold text-foreground">
                      Compare boats, estimate costs & find your perfect match
                    </p>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      7 free calculators and decision tools for boaters
                    </p>
                  </div>
                  <ArrowRight className="h-5 w-5 shrink-0 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-primary" />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Trust strip (marquee of credentials) ===== */}
      <section aria-label="Editorial credentials" className="border-b border-border bg-muted/40">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-4 py-5 text-xs font-medium text-muted-foreground sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-primary" />
            USCG-licensed captains
          </span>
          <span className="hidden h-1 w-1 rounded-full bg-border sm:inline-block" />
          <span className="inline-flex items-center gap-1.5">
            <Award className="h-4 w-4 text-primary" />
            Naval architects, MIT PhDs
          </span>
          <span className="hidden h-1 w-1 rounded-full bg-border sm:inline-block" />
          <span className="inline-flex items-center gap-1.5">
            <Sailboat className="h-4 w-4 text-primary" />
            20,000+ nautical miles tested
          </span>
          <span className="hidden h-1 w-1 rounded-full bg-border sm:inline-block" />
          <span className="inline-flex items-center gap-1.5">
            <Waves className="h-4 w-4 text-primary" />
            250k+ monthly readers
          </span>
        </div>
      </section>

      {/* ===== Featured ===== */}
      <section aria-labelledby="featured-heading" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <span className="h-px w-8 bg-primary" />
              Editor's picks
            </p>
            <h2 id="featured-heading" className="heading-underline mt-2 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Featured reviews &amp; guides
            </h2>
          </div>
          <Link
            href="/blog"
            className="group hidden shrink-0 items-center gap-1 rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary sm:flex"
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

      {/* ===== Popular posts ===== */}
      {popular.length > 0 && (
        <section aria-labelledby="popular-heading" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                <TrendingUp className="h-3.5 w-3.5" />
                Trending
              </p>
              <h2 id="popular-heading" className="heading-underline mt-2 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Popular with readers
              </h2>
            </div>
            <Link
              href="/search"
              className="group hidden shrink-0 items-center gap-1 rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary sm:flex"
            >
              Search all
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {popular.map((post, i) => (
              <div key={post.slug} className="relative">
                <span className="absolute -left-2 -top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-accent font-serif text-sm font-bold text-accent-foreground shadow-md">
                  {i + 1}
                </span>
                <PostCard post={post} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ===== Boat of the Week ===== */}
      {boatOfWeek && (
        <section aria-labelledby="bow-heading" className="border-y border-border bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent-foreground">
              <Ship className="h-3.5 w-3.5 text-accent" />
              Boat of the Week
            </p>
            <div className="mt-4 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_320px]">
              {/* Content */}
              <div>
                <h2 id="bow-heading" className="heading-underline font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  {boatOfWeek.brand} {boatOfWeek.model}
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-foreground/70">
                  {boatOfWeek.verdict}
                </p>
                {/* Quick specs */}
                <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { label: "LOA", value: `${boatOfWeek.loa} ft` },
                    { label: "Capacity", value: `${boatOfWeek.capacity} pax` },
                    { label: "Top speed", value: `${boatOfWeek.topSpeed} kts` },
                    { label: "Price", value: formatPrice(boatOfWeek.price) },
                  ].map(({ label, value }) => (
                    <div key={label} className="rounded-xl border border-border bg-card p-3 text-center">
                      <dt className="text-[10px] uppercase tracking-wide text-muted-foreground">{label}</dt>
                      <dd className="mt-1 font-serif text-lg font-bold text-foreground">{value}</dd>
                    </div>
                  ))}
                </dl>
                {/* Best for tags */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {boatOfWeek.bestFor.map((use) => (
                    <span key={use} className="tag-pill">{use}</span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button asChild size="sm" className="gap-2 rounded-full">
                    <Link href="/compare">
                      <Ship className="h-4 w-4" />
                      Compare this boat
                    </Link>
                  </Button>
                  <Button asChild size="sm" variant="outline" className="gap-2 rounded-full">
                    <Link href="/finder">
                      Find your perfect boat
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  {boatOfWeek.reviewSlug && (
                    <Button asChild size="sm" variant="ghost" className="gap-2 rounded-full">
                      <Link href={`/blog/${boatOfWeek.reviewSlug}`}>
                        Read full review
                      </Link>
                    </Button>
                  )}
                </div>
              </div>
              {/* Visual card */}
              <div className="relative">
                <div className="sticky top-24 rounded-2xl border-2 border-accent/30 bg-gradient-to-br from-accent/8 via-primary/5 to-transparent p-6 shadow-lg">
                  <div className="flex items-center gap-3">
                    <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                      <Ship className="h-7 w-7" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-accent-foreground">Featured</p>
                      <p className="font-serif text-lg font-bold text-foreground">{boatOfWeek.brand}</p>
                      <p className="text-sm text-muted-foreground">{boatOfWeek.model}</p>
                    </div>
                  </div>
                  <dl className="mt-5 space-y-2 text-sm">
                    <div className="flex justify-between border-b border-border/50 py-1.5">
                      <dt className="text-muted-foreground">Type</dt>
                      <dd className="font-medium text-foreground capitalize">{boatOfWeek.type.replace("-", " ")}</dd>
                    </div>
                    <div className="flex justify-between border-b border-border/50 py-1.5">
                      <dt className="text-muted-foreground">Material</dt>
                      <dd className="font-medium text-foreground capitalize">{boatOfWeek.material}</dd>
                    </div>
                    <div className="flex justify-between border-b border-border/50 py-1.5">
                      <dt className="text-muted-foreground">Saltwater</dt>
                      <dd className="font-medium text-foreground">{boatOfWeek.saltwater ? "Yes" : "No"}</dd>
                    </div>
                    <div className="flex justify-between border-b border-border/50 py-1.5">
                      <dt className="text-muted-foreground">Max HP</dt>
                      <dd className="font-medium text-foreground">{boatOfWeek.maxHp} hp</dd>
                    </div>
                    <div className="flex justify-between py-1.5">
                      <dt className="text-muted-foreground">Year</dt>
                      <dd className="font-medium text-foreground">{boatOfWeek.year}</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ===== Category cards ===== */}
      <section aria-labelledby="categories-heading" className="border-y border-border bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
            <span className="h-px w-8 bg-primary" />
            Topics
          </p>
          <h2 id="categories-heading" className="heading-underline mt-2 font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Browse by category
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">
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
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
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
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <span className="h-px w-8 bg-primary" />
              Fresh on the water
            </p>
            <h2 id="recent-heading" className="heading-underline mt-2 font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Latest from {siteConfig.brand.name}
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {recent.map((post) => (
                <PostCard key={post.slug} post={post} trendingRank={trendingRanks.get(post.slug)} />
              ))}
            </div>
            <div className="mt-8">
              <Button asChild variant="outline" className="gap-2 rounded-full">
                <Link href="/blog">
                  View all articles
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
            {/* Reading history (only shows if user has visited articles) */}
            <ReadingHistory />
            <ReadingStreakWidget />
            <TermOfTheDay />

            {/* Authors */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <h3 className="flex items-center gap-2 font-serif text-lg font-semibold text-foreground">
                <Award className="h-5 w-5 text-primary" aria-hidden="true" />
                Our experts
              </h3>
              <ul className="mt-4 space-y-4">
                {authors.map((a) => (
                  <li key={a.id}>
                    <Link
                      href={`/authors/${a.id}`}
                      className="flex items-start gap-3 rounded-lg p-1 -m-1 transition-colors hover:bg-muted/60"
                    >
                      <Avatar className="h-10 w-10 border border-border">
                        <AvatarFallback className="bg-primary/10 font-serif text-sm font-semibold text-primary">
                          {a.name.split(" ").map((p) => p[0]).join("").slice(0, 2)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-foreground group-hover:text-primary">{a.name}</p>
                        <p className="text-xs text-muted-foreground">{a.title}</p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
              <Button asChild variant="ghost" size="sm" className="mt-4 w-full gap-1">
                <Link href="/about">Read about our standards</Link>
              </Button>
            </div>

            {/* Tags */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <h3 className="flex items-center justify-between font-serif text-lg font-semibold text-foreground">
                Popular tags
                <Link href="/tags" className="text-xs font-normal text-primary hover:underline">
                  View all
                </Link>
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {popularTags.map(([tag, count]) => (
                  <Link
                    key={tag}
                    href={`/blog?tag=${encodeURIComponent(tag)}`}
                    className="tag-pill"
                  >
                    #{tag}
                    <span className="opacity-60">{count}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Newsletter (new working component) */}
            <NewsletterSignup
              heading="Boating safety, in your inbox"
              description="Once a month, a curated digest of our latest reviews and seamanship guides. No spam, ever."
            />

            {/* RSS */}
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <h3 className="flex items-center gap-2 font-serif text-lg font-semibold text-foreground">
                <Rss className="h-5 w-5 text-primary" aria-hidden="true" />
                RSS feed
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Prefer a reader? Subscribe to our feed.
              </p>
              <Button asChild variant="outline" size="sm" className="mt-3 w-full rounded-full">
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
