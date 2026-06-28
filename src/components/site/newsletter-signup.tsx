"use client";

import * as React from "react";
import { toast } from "sonner";
import { Mail, Loader2, CheckCircle2, LifeBuoy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface NewsletterSignupProps {
  heading?: string;
  description?: string;
  /** Compact variant renders inline (sidebar); default is a CTA panel. */
  variant?: "panel" | "inline";
  className?: string;
}

/**
 * NewsletterSignup — accessible email capture with client-side validation,
 * honeypot, optimistic UX, and toast feedback. Posts to /api/newsletter.
 */
export function NewsletterSignup({
  heading = "Subscribe to BoatGuider",
  description = "Once a month, a curated digest of our latest reviews and seamanship guides. No spam, unsubscribe anytime.",
  variant = "panel",
  className,
}: NewsletterSignupProps) {
  const [email, setEmail] = React.useState("");
  const [status, setStatus] = React.useState<"idle" | "submitting" | "success">("idle");
  // honeypot
  const [company, setCompany] = React.useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (company) {
      // bot trap
      setStatus("success");
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "site-widget" }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error || "Subscription failed");
      }
      setStatus("success");
      toast.success("You're subscribed! Check your inbox for a confirmation.");
      setEmail("");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Could not subscribe. Please try again later.",
      );
      setStatus("idle");
    }
  };

  if (status === "success") {
    return (
      <div
        className={cn(
          "rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-6 text-center",
          variant === "panel" && "shadow-sm",
          className,
        )}
      >
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600 dark:text-emerald-400" />
        <h3 className="mt-3 font-serif text-lg font-bold text-foreground">You're aboard!</h3>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Check your inbox for a confirmation email. Welcome aboard.
        </p>
        <Button
          variant="outline"
          size="sm"
          className="mt-4 rounded-full"
          onClick={() => setStatus("idle")}
        >
          Subscribe another address
        </Button>
      </div>
    );
  }

  if (variant === "inline") {
    return (
      <form onSubmit={onSubmit} className={cn("flex flex-col gap-2 sm:flex-row", className)} noValidate>
        {/* honeypot */}
        <div className="hidden" aria-hidden="true">
          <Label htmlFor="ns-company">Company (leave blank)</Label>
          <Input
            id="ns-company"
            name="company"
            tabIndex={-1}
            autoComplete="off"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
        </div>
        <Input
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1"
          aria-label="Email address"
        />
        <Button type="submit" disabled={status === "submitting"} className="gap-2">
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Subscribing…
            </>
          ) : (
            <>
              <Mail className="h-4 w-4" />
              Subscribe
            </>
          )}
        </Button>
      </form>
    );
  }

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/8 via-primary/5 to-accent/10 p-6 shadow-sm",
        className,
      )}
    >
      <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/8 blur-2xl" aria-hidden="true" />
      <LifeBuoy className="h-8 w-8 text-primary" aria-hidden="true" />
      <h3 className="mt-3 font-serif text-lg font-bold text-foreground">{heading}</h3>
      <p className="mt-2 text-sm text-foreground/70">{description}</p>
      <form onSubmit={onSubmit} className="mt-4 space-y-2" noValidate>
        {/* honeypot */}
        <div className="hidden" aria-hidden="true">
          <Label htmlFor="ns-company-2">Company (leave blank)</Label>
          <Input
            id="ns-company-2"
            name="company"
            tabIndex={-1}
            autoComplete="off"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Input
            type="email"
            name="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 bg-background/80 backdrop-blur"
            aria-label="Email address"
          />
          <Button type="submit" disabled={status === "submitting"} className="gap-2 shrink-0">
            {status === "submitting" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Subscribing…
              </>
            ) : (
              <>
                <Mail className="h-4 w-4" />
                Subscribe
              </>
            )}
          </Button>
        </div>
        <p className="text-[11px] text-muted-foreground">
          We respect your privacy. Unsubscribe with one click. Read our{" "}
          <a href="/privacy-policy" className="underline underline-offset-2 hover:text-primary">
            privacy policy
          </a>
          .
        </p>
      </form>
    </div>
  );
}
