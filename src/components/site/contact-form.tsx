"use client";

import * as React from "react";
import { toast } from "sonner";
import { Send, Loader2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const subjects = [
  "Boat review request",
  "Marine electronics question",
  "Editorial correction",
  "Advertising / partnership",
  "Affiliate inquiry",
  "Other",
] as const;

export function ContactForm() {
  const [status, setStatus] = React.useState<"idle" | "submitting" | "success">("idle");
  const [form, setForm] = React.useState<{
    name: string;
    email: string;
    subject: (typeof subjects)[number];
    message: string;
    website: string;
  }>({
    name: "",
    email: "",
    subject: subjects[0],
    message: "",
    /** Honeypot field — bots fill this in, humans don't see it */
    website: "",
  });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.website) {
      // Bot trap triggered — silently succeed
      setStatus("success");
      return;
    }
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in your name, email, and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      toast.success("Message sent — we'll be in touch within 48 hours.");
      setForm({ name: "", email: "", subject: subjects[0], message: "", website: "" });
    } catch {
      toast.error("Something went wrong. Please email us directly at hello@boatguider.com.");
      setStatus("idle");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600 dark:text-emerald-400" />
        <h3 className="mt-4 font-serif text-xl font-semibold text-foreground">Thanks for reaching out</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Your message is on its way. We reply to every email within 48 hours.
        </p>
        <Button
          variant="outline"
          className="mt-4"
          onClick={() => setStatus("idle")}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      {/* Honeypot — hidden from users, visible to bots */}
      <div className="hidden" aria-hidden="true">
        <Label htmlFor="website">Website (leave blank)</Label>
        <Input
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm((f) => ({ ...f, website: e.target.value }))}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Name <span className="text-destructive">*</span></Label>
          <Input
            id="name"
            name="name"
            required
            autoComplete="name"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            placeholder="Jane Mariner"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email <span className="text-destructive">*</span></Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            placeholder="jane@example.com"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="subject">Subject</Label>
        <Select
          value={form.subject}
          onValueChange={(v) => setForm((f) => ({ ...f, subject: v as (typeof subjects)[number] }))}
        >
          <SelectTrigger id="subject" className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {subjects.map((s) => (
              <SelectItem key={s} value={s}>{s}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Message <span className="text-destructive">*</span></Label>
        <Textarea
          id="message"
          name="message"
          required
          rows={6}
          value={form.message}
          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
          placeholder="Tell us what's on your mind. If you're asking about a specific boat or product, include the make and model."
          className="resize-y"
        />
      </div>

      <Button
        type="submit"
        disabled={status === "submitting"}
        className="w-full gap-2 sm:w-auto"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending…
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Send message
          </>
        )}
      </Button>
      <p className="text-xs text-muted-foreground">
        We respect your privacy. Your email is used only to reply to your message — never sold, never added to a list without consent.
      </p>
    </form>
  );
}
