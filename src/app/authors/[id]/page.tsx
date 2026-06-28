import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { format } from "date-fns";
import { ArrowLeft, Mail, ExternalLink, Award, FileText, Clock } from "lucide-react";
import { getAllAuthors, getAuthor } from "@/lib/authors";
import { getAllPosts } from "@/lib/mdx";
import { siteConfig } from "@/lib/site-config";
import { PostCard } from "@/components/site/post-card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

// Static route — NO edge runtime (uses generateStaticParams)
interface PageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return getAllAuthors().map((a) => ({ id: a.id }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  let author;
  try {
    author = getAuthor(id);
  } catch {
    return {};
  }
  const url = `${siteConfig.brand.url}/authors/${author.id}`;
  return {
    title: `${author.name} — ${author.title}`,
    description: author.bio,
    alternates: { canonical: `/authors/${author.id}` },
    openGraph: {
      type: "profile",
      url,
      title: `${author.name} — ${author.title}`,
      description: author.bio,
    },
    twitter: {
      card: "summary",
      title: `${author.name} — ${author.title}`,
      description: author.bio,
    },
  };
}

export default async function AuthorPage({ params }: PageProps) {
  const { id } = await params;
  let author;
  try {
    author = getAuthor(id);
  } catch {
    notFound();
  }

  const posts = getAllPosts().filter((p) => p.author === author.id);
  const totalWords = posts.reduce((sum, p) => sum + p.wordCount, 0);

  // "Related from other experts" — posts by OTHER authors that share tags
  // or category with this author's posts. Excludes this author's own work.
  const authorTagSet = new Set(posts.flatMap((p) => p.tags));
  const authorCategories = new Set(posts.map((p) => p.category));
  const otherPosts = getAllPosts()
    .filter((p) => p.author !== author.id)
    .map((p) => {
      let score = 0;
      const sharedTags = p.tags.filter((t) => authorTagSet.has(t)).length;
      score += sharedTags * 3;
      if (authorCategories.has(p.category)) score += 5;
      return { post: p, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((x) => x.post);

  // JSON-LD Person schema for E-E-A-T
  const personLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: author.name,
    jobTitle: author.title,
    description: author.bio,
    url: `${siteConfig.brand.url}/authors/${author.id}`,
    image: `${siteConfig.brand.url}${author.avatar}`,
    sameAs: author.sameAs,
    worksFor: {
      "@type": "Organization",
      name: siteConfig.brand.name,
    },
  };

  // ProfilePage schema — tells Google this is an author profile page
  const profilePageLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: author.name,
      jobTitle: author.title,
      description: author.bio,
      url: `${siteConfig.brand.url}/authors/${author.id}`,
      image: `${siteConfig.brand.url}${author.avatar}`,
      sameAs: author.sameAs,
    },
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.brand.url },
      { "@type": "ListItem", position: 2, name: "About", item: `${siteConfig.brand.url}/about` },
      { "@type": "ListItem", position: 3, name: author.name, item: `${siteConfig.brand.url}/authors/${author.id}` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 md:py-14 lg:px-8">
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
                <Link href="/about">About</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{author.name}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {/* Author header card */}
        <Card className="overflow-hidden border-border">
          <CardContent className="p-0">
            {/* Banner */}
            <div className="relative h-32 bg-gradient-to-r from-primary/20 via-primary/10 to-accent/20 sm:h-40">
              <div className="hero-waves absolute inset-x-0 bottom-0 h-12 text-primary/40" aria-hidden="true" />
            </div>
            <div className="px-6 pb-6 sm:px-8 sm:pb-8">
              <div className="-mt-12 flex flex-col items-start gap-5 sm:-mt-14 sm:flex-row sm:items-end">
                <Avatar className="avatar-ring h-24 w-24 border-4 border-background sm:h-28 sm:w-28">
                  <AvatarFallback className="bg-primary/10 font-serif text-3xl font-bold text-primary">
                    {author.name.split(" ").map((p) => p[0]).join("").slice(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 pb-1">
                  <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                    {author.name}
                  </h1>
                  <p className="mt-1 text-base font-medium text-primary">{author.title}</p>
                </div>
              </div>

              <p className="mt-5 max-w-3xl text-base leading-relaxed text-foreground/80">
                {author.bio}
              </p>

              {/* Verified credentials */}
              <div className="mt-5 flex flex-wrap items-center gap-2">
                {author.sameAs.map((url) => {
                  let label = "Verified credential";
                  let host = "";
                  try {
                    host = new URL(url).hostname.replace(/^www\./, "");
                    if (host.includes("wikipedia")) label = "Wikipedia";
                    else if (host.includes("wikidata")) label = "Wikidata";
                    else label = host;
                  } catch {
                    /* ignore */
                  }
                  return (
                    <a
                      key={url}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      <Award className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      {label}
                      <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats row */}
        <dl className="mt-6 grid grid-cols-3 gap-3">
          {[
            { label: "Articles", value: String(posts.length), icon: FileText },
            { label: "Words published", value: totalWords.toLocaleString(), icon: Award },
            { label: "Latest", value: posts[0] ? format(new Date(posts[0].date), "MMM yyyy") : "—", icon: Clock },
          ].map(({ label, value, icon: Icon }) => (
            <Card key={label} className="border-border text-center">
              <CardContent className="px-3 py-4">
                <Icon className="mx-auto h-5 w-5 text-primary" aria-hidden="true" />
                <dd className="mt-1.5 font-serif text-xl font-bold text-foreground sm:text-2xl">
                  {value}
                </dd>
                <dt className="mt-0.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                  {label}
                </dt>
              </CardContent>
            </Card>
          ))}
        </dl>

        {/* Posts by this author */}
        <section aria-labelledby="posts-heading" className="mt-12">
          <div className="flex items-center justify-between gap-4">
            <h2 id="posts-heading" className="heading-underline font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Articles by {author.name.split(" ").slice(-1)[0]}
            </h2>
            <Badge variant="secondary" className="shrink-0">
              {posts.length} article{posts.length === 1 ? "" : "s"}
            </Badge>
          </div>
          {posts.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          ) : (
            <p className="mt-8 text-muted-foreground">No articles published yet.</p>
          )}
        </section>

        {/* Related from other experts */}
        {otherPosts.length > 0 && (
          <section aria-labelledby="other-experts-heading" className="mt-16">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <span className="h-px w-8 bg-primary" />
              Cross-discipline
            </p>
            <h2 id="other-experts-heading" className="heading-underline mt-2 font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Related from other experts
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
              Articles from {siteConfig.brand.name}'s other contributors that complement {author.name.split(" ").slice(0, 1)[0]}'s work.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {otherPosts.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </section>
        )}

        {/* Footer CTA */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-muted/30 p-6">
          <div>
            <p className="font-serif text-lg font-semibold text-foreground">
              Have a question for {author.name.split(" ").slice(0, 1)[0]}?
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              We forward reader questions to the right expert.
            </p>
          </div>
          <Button asChild className="gap-2 rounded-full">
            <Link href="/contact">
              <Mail className="h-4 w-4" />
              Get in touch
            </Link>
          </Button>
        </div>

        <div className="mt-8">
          <Button asChild variant="ghost" size="sm" className="gap-1">
            <Link href="/about">
              <ArrowLeft className="h-4 w-4" />
              All experts
            </Link>
          </Button>
        </div>
      </div>
    </>
  );
}
