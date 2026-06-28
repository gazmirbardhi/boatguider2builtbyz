import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { format } from "date-fns";
import {
  Clock,
  Calendar,
  Tag,
  ChevronRight,
  ArrowLeft,
  Share2,
  Mail,
} from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode from "rehype-pretty-code";
import {
  getAllPosts,
  getPost,
  getRelatedPosts,
} from "@/lib/mdx";
import { getAuthor } from "@/lib/authors";
import { siteConfig } from "@/lib/site-config";
import { mdxComponents } from "@/components/mdx/components";
import { TableOfContents } from "@/components/site/table-of-contents";
import { MobileTableOfContents } from "@/components/site/mobile-table-of-contents";
import { PrintButton } from "@/components/site/print-button";
import { PostCard } from "@/components/site/post-card";
import { ReadingProgress } from "@/components/site/reading-progress";
import { ArticleTracker } from "@/components/site/article-tracker";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

// STATIC route — NO edge runtime (uses generateStaticParams + generateMetadata).
// Per Cloudflare / Edge rules, this must NOT declare `runtime`.

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  const author = (() => {
    try {
      return getAuthor(post.author);
    } catch {
      return null;
    }
  })();

  const url = `${siteConfig.brand.url}/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      modifiedTime: post.updated,
      authors: author ? [author.name] : undefined,
      tags: post.tags,
      // Dynamic OG image generated at /api/og/[slug] — branded with title, author, category
      images: [
        {
          url: `/api/og/${post.slug}`,
          width: 1200,
          height: 630,
          alt: post.title,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [`/api/og/${post.slug}`],
    },
    robots: { index: true, follow: true },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const author = (() => {
    try {
      return getAuthor(post.author);
    } catch {
      return null;
    }
  })();

  const related = siteConfig.features.relatedPosts ? getRelatedPosts(slug, 3) : [];
  const tocItems = post.toc ?? [];
  const published = new Date(post.date);
  const updated = post.updated ? new Date(post.updated) : null;

  // JSON-LD structured data
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    wordCount: post.wordCount,
    articleSection: post.category,
    keywords: post.tags.join(", "),
    inLanguage: "en-US",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteConfig.brand.url}/blog/${post.slug}`,
    },
    image: post.coverImage
      ? [post.coverImage]
      : [`${siteConfig.brand.url}${siteConfig.brand.ogImage}`],
    author: author
      ? {
          "@type": "Person",
          name: author.name,
          jobTitle: author.title,
          description: author.bio,
          url: `${siteConfig.brand.url}/authors/${post.author}`,
          sameAs: author.sameAs,
        }
      : { "@type": "Organization", name: siteConfig.brand.name },
    publisher: {
      "@type": "Organization",
      name: siteConfig.brand.name,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.brand.url}${siteConfig.brand.logo}`,
      },
    },
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.brand.url },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${siteConfig.brand.url}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: `${siteConfig.brand.url}/blog/${post.slug}` },
    ],
  };

  // FAQPage JSON-LD — emitted only when the article has extracted FAQ Q&A pairs
  // (extracted at prebuild time by scripts/prebuild-content.mjs).
  const faqItems = post.faq ?? [];
  const faqLd = faqItems.length > 0
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqItems.map((qa) => ({
          "@type": "Question",
          name: qa.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: qa.answer,
          },
        })),
      }
    : null;

  return (
    <>
      <ReadingProgress targetSelector="[data-article-body]" readingTime={post.readingTime} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      {faqLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      )}

      <article className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-12 lg:px-8">
        {/* Breadcrumbs */}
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
              <BreadcrumbPage>{post.title}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {/* Header */}
        <header className="mx-auto max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="gap-1 bg-primary/10 text-primary border-primary/20">
              <Tag className="h-3 w-3" />
              {post.category}
            </Badge>
            <span className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground">
              <Clock className="h-3.5 w-3.5" />
              {post.readingTime} min read
            </span>
            {updated && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2.5 py-0.5 text-xs font-semibold text-amber-700 dark:text-amber-400">
                Updated {format(updated, "MMM yyyy")}
              </span>
            )}
          </div>
          <h1 className="mt-4 font-serif text-3xl font-bold leading-[1.15] tracking-tight text-foreground sm:text-4xl md:text-5xl md:leading-[1.1]">
            {post.title}
          </h1>

          {/* Quick Answer — featured-snippet-optimized summary visible above the fold */}
          <div className="mt-4 rounded-2xl border-2 border-primary/20 bg-primary/5 p-4 md:p-5">
            <p className="text-base font-medium leading-relaxed text-foreground/90 md:text-lg">
              {post.description}
            </p>
            <div className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              <span>{post.readingTime} min read</span>
              {author && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>By {author.name}</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <time dateTime={post.date}>{format(published, "MMM d, yyyy")}</time>
            </div>
          </div>
        </header>

        {/* Featured image */}
        {post.coverImage && (
          <div className="mx-auto mt-6 max-w-4xl overflow-hidden rounded-2xl border border-border shadow-lg">
            <Image
              src={post.coverImage}
              alt={post.coverAlt ?? post.title}
              width={1200}
              height={675}
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="h-auto w-full object-cover"
              priority
            />
          </div>
        )}

        {/* Byline + share — after image so TL;DR is above the fold */}
        <div className="mx-auto mt-6 max-w-3xl">
          <div className="flex flex-wrap items-center gap-4 border-y border-border py-4 text-sm text-muted-foreground">
            {author && (
              <Link
                href={`/authors/${author.id}`}
                className="group flex items-center gap-2.5 rounded-full p-1 pr-3 transition-colors hover:bg-muted/60"
              >
                <Avatar className="h-10 w-10 border border-border md:h-9 md:w-9">
                  <AvatarFallback className="bg-primary/10 font-serif text-sm font-semibold text-primary">
                    {author.name.split(" ").map((p) => p[0]).join("").slice(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <span className="text-left">
                  <span className="block font-semibold text-foreground group-hover:text-primary">{author.name}</span>
                  <span className="block text-xs text-muted-foreground">{author.title}</span>
                </span>
              </Link>
            )}
            <Separator orientation="vertical" className="hidden h-10 sm:block" />
            <div className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              <time dateTime={post.date} className="text-foreground/80">{format(published, "MMM d, yyyy")}</time>
            </div>
            <div className="ml-auto flex items-center gap-2" data-print-hide>
              <ShareButtons slug={post.slug} title={post.title} />
              <PrintButton />
            </div>
          </div>
        </div>

        {/* Body + TOC */}
        <div className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-[1fr_240px]">
          <div
            data-article-body
            className="prose min-w-0 max-w-none"
          >
            <MDXRemote
              source={post.content}
              components={mdxComponents}
              options={{
                mdxOptions: {
                  remarkPlugins: [remarkGfm],
                  rehypePlugins: [
                    rehypeSlug,
                    [
                      rehypePrettyCode,
                      {
                        theme: { dark: "github-dark-dimmed", light: "github-light" },
                        keepBackground: false,
                        onVisitLine(node: any) {
                          if (node.children.length === 0) {
                            node.children = [{ type: "text", value: " " }];
                          }
                        },
                      },
                    ],
                  ],
                },
              }}
            />

            {/* Tags */}
            <div className="mt-10 flex flex-wrap gap-2 border-t border-border pt-6 not-prose">
              {post.tags.map((t) => (
                <Link
                  key={t}
                  href={`/blog?tag=${encodeURIComponent(t)}`}
                  className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <Tag className="h-3 w-3" />
                  {t}
                </Link>
              ))}
            </div>

            {/* Share + back */}
            <div className="mt-6 flex items-center justify-between border-t border-border pt-6 not-prose">
              <Button asChild variant="ghost" size="sm" className="gap-1">
                <Link href="/blog">
                  <ArrowLeft className="h-4 w-4" />
                  All articles
                </Link>
              </Button>
              <ShareButtons slug={post.slug} title={post.title} />
            </div>

            {/* Author bio */}
            {author && (
              <aside
                aria-labelledby="author-bio-heading"
                className="mt-10 rounded-2xl border border-border bg-muted/30 p-6 not-prose"
              >
                <h2 id="author-bio-heading" className="sr-only">About the author</h2>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  <Avatar className="h-16 w-16 border border-border">
                    <AvatarFallback className="bg-primary/10 font-serif text-lg font-semibold text-primary">
                      {author.name.split(" ").map((p) => p[0]).join("").slice(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-serif text-lg font-semibold text-foreground">{author.name}</p>
                    <p className="text-sm text-primary">{author.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{author.bio}</p>
                    <Button asChild variant="outline" size="sm" className="mt-3">
                      <Link href="/about">More about our team</Link>
                    </Button>
                  </div>
                </div>
              </aside>
            )}
          </div>

          {/* TOC sidebar (desktop) */}
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <TableOfContents items={tocItems} />
            </div>
          </aside>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section aria-labelledby="related-heading" className="mx-auto mt-20 max-w-6xl" data-print-hide>
            <div className="flex items-center gap-2">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                <span className="h-px w-8 bg-primary" />
                Keep reading
              </p>
            </div>
            <h2 id="related-heading" className="heading-underline mt-2 font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Related articles
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </section>
        )}
      </article>

      {/* Mobile TOC drawer (only renders if >1 TOC item) */}
      <MobileTableOfContents items={tocItems} />

      {/* Reading history tracker (invisible, records scroll progress to localStorage) */}
      <ArticleTracker
        slug={post.slug}
        title={post.title}
        category={post.category}
        readingTime={post.readingTime}
      />
    </>
  );
}

function ShareButtons({ slug, title }: { slug: string; title: string }) {
  const url = `${siteConfig.brand.url}/blog/${slug}`;
  const encoded = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  return (
    <div className="flex items-center gap-2">
      <span className="hidden text-xs text-muted-foreground sm:inline">Share:</span>
      <a
        href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encoded}&via=${siteConfig.brand.twitter.replace("@", "")}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
        aria-label="Share on Twitter"
      >
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      </a>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encoded}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
        aria-label="Share on Facebook"
      >
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encoded}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
        aria-label="Share on LinkedIn"
      >
        <Share2 className="h-4 w-4" />
      </a>
      <a
        href={`mailto:?subject=${encodedTitle}&body=I thought you might find this BoatGuider article interesting:%0D%0A%0D%0A${encodedTitle}%0D%0A${encoded}`}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
        aria-label="Share via email"
      >
        <Mail className="h-4 w-4" />
      </a>
    </div>
  );
}
