"use client";

import Link from "next/link";
import { Compass, Rss, Twitter } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

/**
 * Footer — sticky-to-bottom via parent flex column (mt-auto on this element).
 * Three columns: brand blurb, Content links, Company links.
 * Includes RSS feed link and social handles.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="mt-auto border-t border-border bg-muted/40"
      aria-labelledby="footer-heading"
    >
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          {/* Brand column */}
          <div className="md:col-span-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-serif text-2xl font-bold text-foreground hover:text-primary transition-colors"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </span>
              {siteConfig.brand.name}
            </Link>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
              {siteConfig.brand.tagline}
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={`https://twitter.com/${siteConfig.brand.twitter.replace("@", "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                aria-label={`BoatGuider on Twitter (${siteConfig.brand.twitter})`}
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="/feed.xml"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                aria-label="RSS feed"
              >
                <Rss className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Footer link columns from site config */}
          {siteConfig.footer.columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={`${col.title}-${link.title}-${link.href}`}>
                    <Link
                      href={link.href}
                      className="text-base text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-start gap-3 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <p>
              © {year} {siteConfig.brand.name}. All rights reserved.
            </p>
            <button
              type="button"
              onClick={() => {
                window.dispatchEvent(new KeyboardEvent("keydown", { key: "?" }));
              }}
              className="inline-flex items-center gap-1 rounded-full border border-border px-2 py-0.5 text-[11px] font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              aria-label="Show keyboard shortcuts"
            >
              <kbd className="font-mono">?</kbd>
              Shortcuts
            </button>
          </div>
          <p className="max-w-xl sm:text-right">
            As an Amazon Associate and affiliate partner, {siteConfig.brand.name}{" "}
            earns from qualifying purchases. See our{" "}
            <Link
              href="/disclosures"
              className="font-medium text-foreground underline underline-offset-2 hover:text-primary"
            >
              disclosures
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
