"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Compass, Search } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { useCommandPalette } from "@/components/site/command-palette-provider";
import { cn } from "@/lib/utils";

/**
 * Navbar — sticky, hides on scroll-down, shows on scroll-up.
 * Mobile menu: focus-trapped, ESC closes, body scroll lock while open.
 */
export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [hidden, setHidden] = React.useState(false);
  const lastScrollY = React.useRef(0);
  const menuRef = React.useRef<HTMLDivElement | null>(null);
  const openBtnRef = React.useRef<HTMLButtonElement | null>(null);
  const { setOpen: setPaletteOpen } = useCommandPalette();

  // Hide/show on scroll
  React.useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        // Never hide at the very top
        if (y < 80) {
          setHidden(false);
        } else if (y > lastScrollY.current + 8) {
          setHidden(true);
        } else if (y < lastScrollY.current - 8) {
          setHidden(false);
        }
        lastScrollY.current = y;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Body scroll lock + ESC close + focus trap while mobile menu is open
  React.useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusableSelector =
      'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const menu = menuRef.current;
    const focusables = menu
      ? Array.from(menu.querySelectorAll<HTMLElement>(focusableSelector))
      : [];
    focusables[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        openBtnRef.current?.focus();
        return;
      }
      if (e.key === "Tab" && focusables.length > 0) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  // Close mobile menu on route change
  React.useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    // Strip query strings for nav-active comparison
    if (href === "/") return pathname === "/";
    if (href.startsWith("/blog?category=")) return false; // category links go through /blog
    return pathname.startsWith(href);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b border-border/70 bg-background/85 backdrop-blur-md supports-[backdrop-filter]:bg-background/70 transition-transform duration-300",
        hidden ? "-translate-y-full" : "translate-y-0",
      )}
    >
      <a
        href="#main"
        className="skip-link rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-lg"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 rounded-md px-1 py-1 font-serif text-lg font-bold tracking-tight text-foreground hover:text-primary transition-colors"
          aria-label={`${siteConfig.brand.name} home`}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm">
            <Compass className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="hidden sm:inline">{siteConfig.brand.name}</span>
          <span className="sm:hidden">BG</span>
        </Link>

        {/* Desktop nav */}
        <nav
          aria-label="Primary"
          className="ml-4 hidden flex-1 items-center gap-1 md:flex"
        >
          {siteConfig.nav.map((item) => (
            <Link
              key={`${item.title}-${item.href}`}
              href={item.href}
              className={cn(
                "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive(item.href)
                  ? "text-primary bg-secondary"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted",
              )}
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              {item.title}
            </Link>
          ))}
        </nav>

        {/* Right side actions */}
        <div className="ml-auto flex items-center gap-1 md:ml-2">
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="hidden items-center gap-2 rounded-full text-muted-foreground hover:text-foreground sm:flex"
          >
            <Link href="/search" aria-label="Search articles">
              <Search className="h-4 w-4" />
              <span className="text-sm">Search</span>
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setPaletteOpen(true)}
            className="hidden rounded-full sm:flex"
            aria-label="Open command palette (Cmd+K)"
            title="Press ⌘K to search anywhere"
          >
            <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 text-[10px] font-mono">
              ⌘K
            </kbd>
          </Button>
          <Button
            asChild
            variant="ghost"
            size="icon"
            className="rounded-full sm:hidden"
            aria-label="Search articles"
          >
            <Link href="/search">
              <Search className="h-[1.2rem] w-[1.2rem]" />
            </Link>
          </Button>
          <ThemeToggle />
          {/* Mobile menu toggle */}
          <Button
            ref={openBtnRef}
            variant="ghost"
            size="icon"
            className="rounded-full md:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? (
              <X className="h-[1.2rem] w-[1.2rem]" />
            ) : (
              <Menu className="h-[1.2rem] w-[1.2rem]" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile menu panel */}
      <div
        id="mobile-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={cn(
          "md:hidden overflow-hidden border-t border-border bg-background transition-[max-height,opacity] duration-300",
          mobileOpen ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <nav aria-label="Mobile" className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
          <ul className="flex flex-col gap-1">
            {siteConfig.nav.map((item) => (
              <li key={`m-${item.title}-${item.href}`}>
                <Link
                  href={item.href}
                  className={cn(
                    "block rounded-md px-3 py-3 text-base font-medium transition-colors",
                    isActive(item.href)
                      ? "bg-secondary text-primary"
                      : "text-foreground hover:bg-muted",
                  )}
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
