import Link from "next/link";
import { Compass, Search, Home, ArrowRight, LifeBuoy } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { getPopularPosts, getCategories } from "@/lib/mdx";
import { PostCard } from "@/components/site/post-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

/**
 * not-found.tsx — branded 404 page rendered for any unmatched route.
 * Shows: large 404, helpful message, quick links, popular posts, categories.
 */
export default function NotFound() {
  const popular = getPopularPosts(3);
  const categories = getCategories();

  return (
    <div className="relative overflow-hidden">
      {/* Decorative marine background */}
      <div className="hero-marine hero-grain absolute inset-0 h-[480px]" aria-hidden="true" />
      <div className="hero-waves absolute inset-x-0 top-[420px] h-24 text-primary/40" aria-hidden="true" />

      <div className="relative mx-auto max-w-4xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        {/* Hero */}
        <div className="text-center">
          <Badge
            variant="outline"
            className="mb-6 gap-1.5 border-primary/40 bg-background/70 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary backdrop-blur"
          >
            <Compass className="h-3.5 w-3.5" />
            Lost at sea?
          </Badge>

          <h1 className="font-serif text-[7rem] font-bold leading-none tracking-tighter text-foreground sm:text-[10rem]">
            <span className="bg-gradient-to-br from-primary via-primary to-accent bg-clip-text text-transparent">
              404
            </span>
          </h1>

          <h2 className="mt-2 font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            This page drifted off course
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-foreground/70 md:text-lg">
            The page you're looking for doesn't exist — it may have been moved, renamed, or never
            existed. Let's get you back to charted waters.
          </p>

          {/* Quick actions */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg" className="gap-2 rounded-full px-6 shadow-md">
              <Link href="/">
                <Home className="h-4 w-4" />
                Back to home
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="gap-2 rounded-full border-2 px-6">
              <Link href="/blog">
                <Search className="h-4 w-4" />
                Browse all articles
              </Link>
            </Button>
          </div>
        </div>

        {/* Categories */}
        {categories.length > 0 && (
          <section className="mt-16" aria-labelledby="cats-heading">
            <h2 id="cats-heading" className="text-center font-serif text-lg font-semibold text-foreground">
              Or jump to a category
            </h2>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              {categories.map((cat) => (
                <Link
                  key={cat}
                  href={`/blog?category=${encodeURIComponent(cat)}`}
                  className="tag-pill"
                >
                  {cat}
                </Link>
              ))}
              <Link href="/tags" className="tag-pill">
                All tags
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </section>
        )}

        {/* Popular posts */}
        {popular.length > 0 && (
          <section aria-labelledby="popular-heading" className="mt-16">
            <p className="text-center text-xs font-semibold uppercase tracking-wider text-primary">
              Popular right now
            </p>
            <h2 id="popular-heading" className="heading-underline heading-underline-center mt-2 text-center font-serif text-2xl font-bold tracking-tight text-foreground">
              Reader favorites
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {popular.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          </section>
        )}

        {/* Help CTA */}
        <div className="mt-16 rounded-2xl border border-border bg-card p-6 text-center shadow-sm">
          <LifeBuoy className="mx-auto h-8 w-8 text-primary" aria-hidden="true" />
          <h2 className="mt-3 font-serif text-lg font-bold text-foreground">
            Still can't find what you're looking for?
          </h2>
          <p className="mt-1.5 text-sm text-muted-foreground">
            We answer every email within 48 hours.
          </p>
          <Button asChild variant="outline" size="sm" className="mt-4 gap-2 rounded-full">
            <Link href="/contact">
              Contact us
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
