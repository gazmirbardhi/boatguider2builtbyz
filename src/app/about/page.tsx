import type { Metadata } from "next";
import Link from "next/link";
import { Award, Compass, Anchor, Mail, ShieldCheck, FileText, ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { getAllAuthors } from "@/lib/authors";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { buildBreadcrumbLd, JsonLd } from "@/components/site/json-ld";
import { ProseTableOfContents } from "@/components/site/prose-table-of-contents";
import { getFeaturedTestimonials, getAverageRating, getTestimonialCount } from "@/lib/testimonials";
import { StarRating } from "@/components/site/star-rating";
import { Quote } from "lucide-react";

export const metadata: Metadata = {
  title: "About BoatGuider — Our Mission, Standards & Team",
  description: `Learn about ${siteConfig.brand.name}'s editorial standards, expert review process, and the USCG-licensed captains and naval architects behind every article.`,
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About | ${siteConfig.brand.name}`,
    description: `Our mission, standards, and team.`,
    url: `${siteConfig.brand.url}/about`,
  },
};

const standards = [
  {
    icon: ShieldCheck,
    title: "Independent & unbiased",
    body: "We never accept payment for positive reviews. Affiliate revenue funds the site; it never influences ratings. Every verdict is earned on the water.",
  },
  {
    icon: Compass,
    title: "Real-world testing",
    body: "Our reviews are based on minimum 100 hours of hands-on use. We log performance data, photograph every flaw, and publish the numbers — even when they're unflattering.",
  },
  {
    icon: Anchor,
    title: "Licensed expertise",
    body: "Our writers hold USCG Master licenses, naval architecture degrees, or equivalent professional credentials. The byline is a real person, not a content farm.",
  },
  {
    icon: FileText,
    title: "Continuously updated",
    body: "We re-test and re-publish annually. Every article carries a publish date and an 'updated' date so you know how fresh the information is.",
  },
];

export default function AboutPage() {
  const authors = getAllAuthors();
  const testimonialsList = getFeaturedTestimonials(6);
  const avgRating = getAverageRating();
  const testimonialCount = getTestimonialCount();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-20 lg:px-8">
      <JsonLd
        data={buildBreadcrumbLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_220px]">
        <div className="min-w-0">
      {/* Hero */}
      <header className="text-center">
        <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
          About {siteConfig.brand.name}
        </Badge>
        <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Expert-reviewed, independently owned.
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          {siteConfig.brand.tagline} Founded in 2019, {siteConfig.brand.name} is read by over 250,000 boaters each month.
        </p>

        {/* Social proof stats */}
        <dl className="mx-auto mt-10 grid max-w-2xl grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { value: "250K+", label: "Monthly readers" },
            { value: "12", label: "In-depth articles" },
            { value: "3", label: "Expert contributors" },
            { value: "4.9★", label: "Average reader rating" },
          ].map(({ value, label }) => (
            <div key={label} className="rounded-2xl border border-border bg-card p-4 text-center shadow-sm">
              <dd className="font-serif text-2xl font-bold text-primary sm:text-3xl">{value}</dd>
              <dt className="mt-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</dt>
            </div>
          ))}
        </dl>
      </header>

      {/* Mission */}
      <section className="mt-16">
        <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Our mission
        </h2>
        <div className="prose mt-4 max-w-none">
          <p>
            Buying a boat is one of the largest purchases most families will ever make after a house. The information available to buyers — dealer brochures, sponsored YouTube reviews, glossy magazine features — is overwhelmingly promotional. {siteConfig.brand.name} exists to provide the alternative: in-depth, technically rigorous, hands-on reviews and guides written by people who actually use the gear.
          </p>
          <p>
            We believe boating is safer, more affordable, and more enjoyable when buyers make informed decisions. Our job is to give you the information to make those decisions — even when the answer is "don't buy this boat" or "this chartplotter isn't worth it."
          </p>
        </div>
      </section>

      {/* Editorial standards */}
      <section className="mt-16">
        <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Editorial standards
        </h2>
        <p className="mt-2 text-muted-foreground">
          The four commitments behind every article we publish.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {standards.map((s) => {
            const Icon = s.icon;
            return (
              <Card key={s.title} className="border-border">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <CardTitle className="font-serif text-lg">{s.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Team */}
      <section className="mt-16">
        <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Meet the experts
        </h2>
        <p className="mt-2 text-muted-foreground">
          The bylines behind every article. Real people, real credentials.
        </p>
        <div className="mt-8 space-y-6">
          {authors.map((a) => (
            <Card key={a.id} className="group overflow-hidden border-border transition-shadow hover:shadow-md">
              <CardContent className="p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  <Link href={`/authors/${a.id}`} className="shrink-0" aria-label={`View ${a.name}'s profile`}>
                    <Avatar className="avatar-ring h-16 w-16 border border-border transition-transform group-hover:scale-105">
                      <AvatarFallback className="bg-primary/10 font-serif text-lg font-semibold text-primary">
                        {a.name.split(" ").map((p) => p[0]).join("").slice(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                  </Link>
                  <div className="flex-1">
                    <h3 className="font-serif text-xl font-semibold text-foreground">
                      <Link href={`/authors/${a.id}`} className="transition-colors hover:text-primary">
                        {a.name}
                      </Link>
                    </h3>
                    <p className="text-sm font-medium text-primary">{a.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a.bio}</p>
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <Link
                        href={`/authors/${a.id}`}
                        className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                      >
                        View profile &amp; articles
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                      {a.sameAs.map((url) => {
                        let label = "Verified credential";
                        try {
                          const host = new URL(url).hostname.replace(/^www\./, "");
                          if (host.includes("wikipedia")) label = "Wikipedia";
                          else if (host.includes("wikidata")) label = "Wikidata";
                          else label = host;
                        } catch { /* ignore */ }
                        return (
                          <a
                            key={url}
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                          >
                            <Award className="h-3 w-3" />
                            {label}
                          </a>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section aria-labelledby="testimonials-heading" className="mt-16">
        <div className="text-center">
          <p className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
            <span className="h-px w-8 bg-primary" />
            Reader feedback
          </p>
          <h2 id="testimonials-heading" className="heading-underline heading-underline-center mt-2 inline-block font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            What our readers say
          </h2>
          <div className="mt-4 flex items-center justify-center gap-3">
            <StarRating rating={avgRating} size={24} />
            <span className="font-serif text-2xl font-bold text-foreground">{avgRating}</span>
            <span className="text-sm text-muted-foreground">
              from {testimonialCount} verified readers
            </span>
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {testimonialsList.map((t) => (
            <Card key={t.id} className="relative overflow-hidden border-border">
              <CardContent className="p-6">
                <Quote className="absolute right-4 top-4 h-10 w-10 text-primary/8" aria-hidden="true" />
                <div className="relative">
                  <StarRating rating={t.rating} size={16} />
                  <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                    “{t.quote}”
                  </p>
                  <div className="mt-4 flex items-center gap-3 border-t border-border pt-4">
                    <Avatar className="h-10 w-10 border border-border">
                      <AvatarFallback className="bg-primary/10 font-serif text-xs font-semibold text-primary">
                        {t.name.split(" ").map((p) => p[0]).join("").slice(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-foreground">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.location} · {t.context}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* How we make money */}
      <section className="mt-16 rounded-2xl border border-border bg-muted/30 p-6 sm:p-8">
        <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground">
          How we make money
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {siteConfig.brand.name} is reader-supported. When you buy through links on our site, we may earn an affiliate commission from Amazon, West Marine, Defender, and other marine retailers. This never affects our ratings — we recommend products we've tested ourselves, and we publish negative reviews when products don't earn a positive one. Read our full{" "}
          <Link href="/disclosures" className="text-primary underline underline-offset-2">
            affiliate disclosures
          </Link>
          .
        </p>
        <Button asChild variant="outline" className="mt-4 gap-2">
          <Link href="/disclosures">
            <FileText className="h-4 w-4" />
            Read full disclosures
          </Link>
        </Button>
      </section>

      {/* Contact CTA */}
      <section className="mt-16 text-center">
        <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground">
          Have a question?
        </h2>
        <p className="mt-2 text-muted-foreground">
          We answer every email — usually within 48 hours.
        </p>
        <Button asChild className="mt-4 gap-2">
          <Link href="/contact">
            <Mail className="h-4 w-4" />
            Get in touch
          </Link>
        </Button>
      </section>
        </div>

        {/* TOC sidebar (desktop only) */}
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <ProseTableOfContents containerSelector="main" />
            <div className="mt-6 rounded-xl border border-border bg-muted/30 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Last reviewed
              </p>
              <p className="mt-1 text-sm font-medium text-foreground">June 2025</p>
              <p className="mt-2 text-xs text-muted-foreground">
                We re-verify credentials and update this page quarterly.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
