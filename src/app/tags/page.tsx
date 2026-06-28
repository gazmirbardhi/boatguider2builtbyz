import type { Metadata } from "next";
import Link from "next/link";
import { Tag, ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { getAllPosts, getAllTags } from "@/lib/mdx";
import { cn } from "@/lib/utils";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { buildBreadcrumbLd, JsonLd } from "@/components/site/json-ld";

// Static route — NO edge runtime
export const metadata: Metadata = {
  title: "All Tags — Browse Topics",
  description: `Browse every topic on ${siteConfig.brand.name}. Tags cover boats, brands, marine electronics, seamanship skills, and more.`,
  alternates: { canonical: "/tags" },
  openGraph: {
    title: `All Tags | ${siteConfig.brand.name}`,
    description: `Browse every topic on ${siteConfig.brand.name}.`,
    url: `${siteConfig.brand.url}/tags`,
  },
};

export default function TagsPage() {
  const tags = getAllTags();
  const posts = getAllPosts();

  // Compute count + latest date per tag
  const tagStats = tags
    .map((tag) => {
      const matching = posts.filter((p) =>
        p.tags.some((t) => t.toLowerCase() === tag.toLowerCase()),
      );
      const latest = matching.sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
      )[0];
      return {
        tag,
        count: matching.length,
        latestDate: latest?.date,
        // Also pick a representative category for color grouping
        category: matching[0]?.category ?? "General",
      };
    })
    .sort((a, b) => b.count - a.count);

  const maxCount = Math.max(1, ...tagStats.map((t) => t.count));

  // Bucket into size classes for a tag-cloud feel
  const sizeFor = (count: number) => {
    const ratio = count / maxCount;
    if (ratio > 0.75) return "lg";
    if (ratio > 0.45) return "md";
    if (ratio > 0.2) return "sm";
    return "xs";
  };

  const sizeClass: Record<string, string> = {
    xs: "text-sm",
    sm: "text-base",
    md: "text-lg",
    lg: "text-xl sm:text-2xl",
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <JsonLd
        data={buildBreadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: "Tags", path: "/tags" },
        ])}
      />
      <Breadcrumb className="mb-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/">Home</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/blog">Blog</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Tags</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <header className="mb-10">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
          <span className="h-px w-8 bg-primary" />
          Topics
        </p>
        <h1 className="heading-underline mt-2 font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          All tags
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Every topic we cover, in one place. Click any tag to filter the blog. Larger tags = more articles.
        </p>
      </header>

      {/* Tag cloud */}
      <section
        aria-labelledby="cloud-heading"
        className="rounded-2xl border border-border bg-card p-8 shadow-sm"
      >
        <h2 id="cloud-heading" className="sr-only">
          Tag cloud
        </h2>
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-3">
          {tagStats.map(({ tag, count }) => {
            const size = sizeFor(count);
            return (
              <Link
                key={tag}
                href={`/blog?tag=${encodeURIComponent(tag)}`}
                className={cn(
                  "group inline-flex items-baseline gap-1.5 font-serif font-semibold text-foreground/70 transition-colors hover:text-primary",
                  sizeClass[size],
                )}
                title={`${count} article${count === 1 ? "" : "s"} tagged ${tag}`}
              >
                <span className="text-primary/40 group-hover:text-primary">#</span>
                <span>{tag}</span>
                <sup className="ml-0.5 text-xs font-sans font-normal text-muted-foreground">
                  {count}
                </sup>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Detailed tag list (alphabetical, with counts) */}
      <section aria-labelledby="list-heading" className="mt-12">
        <h2 id="list-heading" className="heading-underline font-serif text-2xl font-bold tracking-tight text-foreground">
          Browse alphabetically
        </h2>
        <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {[...tagStats]
            .sort((a, b) => a.tag.localeCompare(b.tag))
            .map(({ tag, count, category }) => (
              <li key={tag}>
                <Link
                  href={`/blog?tag=${encodeURIComponent(tag)}`}
                  className="group flex items-center justify-between gap-3 rounded-lg border border-transparent px-3 py-2.5 transition-colors hover:border-border hover:bg-muted/50"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <Tag className="h-4 w-4 shrink-0 text-primary/60 group-hover:text-primary" aria-hidden="true" />
                    <span className="truncate font-medium text-foreground">#{tag}</span>
                    <span className="hidden text-xs text-muted-foreground sm:inline">· {category}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-2">
                    <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-semibold text-muted-foreground">
                      {count}
                    </span>
                    <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 transition-all group-hover:translate-x-0.5 group-hover:text-primary group-hover:opacity-100" />
                  </span>
                </Link>
              </li>
            ))}
        </ul>
      </section>
    </div>
  );
}
