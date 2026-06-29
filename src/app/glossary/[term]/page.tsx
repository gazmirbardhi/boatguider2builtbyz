import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, ArrowRight, Tag } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import {
  glossaryTerms,
  getAllGlossarySlugs,
  getGlossaryTermBySlug,
  termToSlug,
  getRelatedArticlesForTerm,
  type GlossaryTerm,
} from "@/lib/glossary";
import { getAllPosts } from "@/lib/mdx";
import { buildBreadcrumbLd, JsonLd } from "@/components/site/json-ld";
import { PostCard } from "@/components/site/post-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { cn } from "@/lib/utils";

// Static route — NO edge runtime (uses generateStaticParams)
interface PageProps {
  params: Promise<{ term: string }>;
}

export function generateStaticParams() {
  return getAllGlossarySlugs().map(({ slug }) => ({ term: slug }));
}

export const dynamicParams = false;

const CATEGORY_LABELS: Record<string, string> = {
  navigation: "Navigation",
  seamanship: "Seamanship",
  equipment: "Equipment",
  safety: "Safety",
  construction: "Construction",
};

const CATEGORY_COLORS: Record<string, string> = {
  navigation: "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/30",
  seamanship: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/30",
  equipment: "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/30",
  safety: "bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/30",
  construction: "bg-purple-500/10 text-purple-700 dark:text-purple-400 border-purple-500/30",
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { term: slug } = await params;
  const term = getGlossaryTermBySlug(slug);
  if (!term) return {};

  return {
    title: `${term.term} — Marine Glossary`,
    description: `${term.definition.slice(0, 155)}...`,
    alternates: { canonical: `/glossary/${slug}` },
    openGraph: {
      title: `${term.term} | ${siteConfig.brand.name} Glossary`,
      description: term.definition,
      url: `${siteConfig.brand.url}/glossary/${slug}`,
      type: "article",
    },
  };
}

export default async function GlossaryTermPage({ params }: PageProps) {
  const { term: slug } = await params;
  const term = getGlossaryTermBySlug(slug);
  if (!term) notFound();

  // Find related articles
  const allPosts = getAllPosts();
  const relatedArticles = getRelatedArticlesForTerm(term, allPosts);

  // Find see-also terms (resolve by name)
  const seeAlsoTerms = (term.seeAlso ?? [])
    .map((name) => glossaryTerms.find((t) => t.term.toLowerCase() === name.toLowerCase()))
    .filter((t): t is GlossaryTerm => t !== undefined);

  // Find next/prev terms (alphabetical within same letter)
  const sameLetterTerms = glossaryTerms
    .filter((t) => t.letter === term.letter)
    .sort((a, b) => a.term.localeCompare(b.term));
  const currentIndex = sameLetterTerms.findIndex((t) => t.term === term.term);
  const prevTerm = currentIndex > 0 ? sameLetterTerms[currentIndex - 1] : null;
  const nextTerm = currentIndex < sameLetterTerms.length - 1 ? sameLetterTerms[currentIndex + 1] : null;

  // JSON-LD DefinedTerm schema
  const definedTermLd = {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    name: term.term,
    description: term.definition,
    inDefinedTermSet: {
      "@type": "DefinedTermSet",
      name: `${siteConfig.brand.name} Marine Glossary`,
      url: `${siteConfig.brand.url}/glossary`,
    },
    termCode: term.category,
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.brand.url },
      { "@type": "ListItem", position: 2, name: "Glossary", item: `${siteConfig.brand.url}/glossary` },
      { "@type": "ListItem", position: 3, name: term.term, item: `${siteConfig.brand.url}/glossary/${slug}` },
    ],
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <JsonLd data={definedTermLd} />
      <JsonLd data={breadcrumbLd} />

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
              <Link href="/glossary">Glossary</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{term.term}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Back link */}
      <Button asChild variant="ghost" size="sm" className="mb-6 gap-1">
        <Link href="/glossary">
          <ArrowLeft className="h-4 w-4" />
          All glossary terms
        </Link>
      </Button>

      {/* Term definition */}
      <article className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <BookOpen className="h-3.5 w-3.5" />
              Marine Glossary
            </p>
            <h1 className="mt-2 font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {term.term}
            </h1>
          </div>
          <Badge
            variant="outline"
            className={cn(
              "shrink-0 border text-xs font-semibold uppercase tracking-wide",
              CATEGORY_COLORS[term.category],
            )}
          >
            {CATEGORY_LABELS[term.category]}
          </Badge>
        </div>

        <p className="mt-4 text-lg leading-relaxed text-foreground/80">
          {term.definition}
        </p>

        {/* See also */}
        {seeAlsoTerms.length > 0 && (
          <div className="mt-6 border-t border-border pt-4">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              See also
            </h2>
            <div className="mt-2 flex flex-wrap gap-2">
              {seeAlsoTerms.map((t) => (
                <Link
                  key={t.term}
                  href={`/glossary/${termToSlug(t.term)}`}
                  className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-3 py-1 text-sm font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <Tag className="h-3 w-3" />
                  {t.term}
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Letter navigation */}
        <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
          {prevTerm ? (
            <Link
              href={`/glossary/${termToSlug(prevTerm.term)}`}
              className="group flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
              <span>
                <span className="block text-[10px] uppercase tracking-wide">Previous</span>
                <span className="font-medium">{prevTerm.term}</span>
              </span>
            </Link>
          ) : (
            <span />
          )}
          {nextTerm ? (
            <Link
              href={`/glossary/${termToSlug(nextTerm.term)}`}
              className="group flex items-center gap-2 text-right text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              <span>
                <span className="block text-[10px] uppercase tracking-wide">Next</span>
                <span className="font-medium">{nextTerm.term}</span>
              </span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          ) : (
            <span />
          )}
        </div>
      </article>

      {/* Related articles */}
      {relatedArticles.length > 0 && (
        <section className="mt-12" aria-labelledby="related-heading">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
            <span className="h-px w-8 bg-primary" />
            Learn more
          </p>
          <h2 id="related-heading" className="heading-underline mt-2 font-serif text-2xl font-bold tracking-tight text-foreground">
            Articles mentioning “{term.term}”
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {relatedArticles.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
