import type { Metadata } from "next";
import { Mail, MapPin, Clock, Twitter, Rss } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { ContactForm } from "@/components/site/contact-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buildBreadcrumbLd, JsonLd } from "@/components/site/json-ld";

export const metadata: Metadata = {
  title: "Contact BoatGuider — Questions, Tips, Partnerships",
  description: `Get in touch with ${siteConfig.brand.name}. We answer every email within 48 hours — boat review requests, editorial corrections, advertising, and general inquiries.`,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact | ${siteConfig.brand.name}`,
    description: `Get in touch with ${siteConfig.brand.name}.`,
    url: `${siteConfig.brand.url}/contact`,
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 md:py-20 lg:px-8">
      <JsonLd
        data={buildBreadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <header className="text-center">
        <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Get in touch
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Have a boat you'd like us to review? Found a typo in a chart symbol guide? Want to advertise to 250,000+ monthly boaters? We'd love to hear from you.
        </p>
      </header>

      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_320px]">
        {/* Form */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="font-serif text-xl">Send us a message</CardTitle>
          </CardHeader>
          <CardContent>
            <ContactForm />
          </CardContent>
        </Card>

        {/* Sidebar: contact details */}
        <aside className="space-y-6">
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="font-serif text-lg">Reach us directly</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="font-medium text-foreground">Email</p>
                  <a
                    href="mailto:hello@boatguider.com"
                    className="text-muted-foreground hover:text-primary"
                  >
                    hello@boatguider.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="font-medium text-foreground">Editorial office</p>
                  <p className="text-muted-foreground">
                    Beaufort, North Carolina<br />
                    United States
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="font-medium text-foreground">Response time</p>
                  <p className="text-muted-foreground">Within 48 hours, Mon–Fri</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Twitter className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="font-medium text-foreground">Twitter / X</p>
                  <a
                    href={`https://twitter.com/${siteConfig.brand.twitter.replace("@", "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary"
                  >
                    {siteConfig.brand.twitter}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Rss className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="font-medium text-foreground">RSS feed</p>
                  <a href="/feed.xml" className="text-muted-foreground hover:text-primary">
                    /feed.xml
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/30 bg-primary/5">
            <CardHeader>
              <CardTitle className="font-serif text-lg">For PR & partnerships</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              <p>
                Review units, sponsored content, and partnership proposals: please email{" "}
                <a href="mailto:partnerships@boatguider.com" className="text-primary underline underline-offset-2">
                  partnerships@boatguider.com
                </a>{" "}
                with a brief and your media kit.
              </p>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
