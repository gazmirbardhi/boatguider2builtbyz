import type { Metadata } from "next";
import Link from "next/link";
import {
  Ship,
  Search,
  Brain,
  Calculator,
  Anchor,
  Fuel,
  Weight,
  ArrowRight,
  Wrench,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { buildBreadcrumbLd, JsonLd } from "@/components/site/json-ld";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Boating Tools — Calculators, Quizzes & Reference",
  description: `Free interactive boating tools from ${siteConfig.brand.name}: boat comparison, finder quiz, performance calculator, anchoring scope, fuel cost estimator, tow capacity checker, and vocabulary quiz.`,
  alternates: { canonical: "/tools" },
  openGraph: {
    title: `Boating Tools | ${siteConfig.brand.name}`,
    description: `6 free interactive tools for boaters.`,
    url: `${siteConfig.brand.url}/tools`,
  },
};

// Static route — NO edge runtime
export default function ToolsPage() {
  const tools = [
    {
      title: "Boat Comparison",
      description: "Compare up to 3 boats side-by-side with specs, pricing, and expert verdicts. Trophy icons highlight best-in-category.",
      href: "/compare",
      icon: Ship,
      category: "Decision",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Boat Finder Quiz",
      description: "Answer 5 questions about your boating needs and we'll match you with the right boat from our tested database.",
      href: "/finder",
      icon: Search,
      category: "Decision",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "Performance Calculator",
      description: "Calculate hull speed, planing speed, and required horsepower using standard naval architecture formulas.",
      href: "/calculator",
      icon: Calculator,
      category: "Calculator",
      color: "text-accent-foreground",
      bgColor: "bg-accent/15",
    },
    {
      title: "Anchoring Scope Calculator",
      description: "Calculate the exact anchor rode length you need based on water depth, bow height, and conditions.",
      href: "/tools/anchor-scope",
      icon: Anchor,
      category: "Calculator",
      color: "text-accent-foreground",
      bgColor: "bg-accent/15",
    },
    {
      title: "Fuel Cost Estimator",
      description: "Estimate trip fuel costs, fuel needed, and efficiency (NMPG) based on your boat's burn rate and distance.",
      href: "/tools/fuel-cost",
      icon: Fuel,
      category: "Calculator",
      color: "text-accent-foreground",
      bgColor: "bg-accent/15",
    },
    {
      title: "Tow Capacity Checker",
      description: "Verify your tow vehicle can safely handle your boat, trailer, fuel, and gear with color-coded pass/warn/fail results.",
      href: "/tools/tow-capacity",
      icon: Weight,
      category: "Safety",
      color: "text-red-600 dark:text-red-400",
      bgColor: "bg-red-500/10",
    },
    {
      title: "Vocabulary Quiz",
      description: "Test your nautical knowledge with 10 multiple-choice questions. Save your best score and challenge friends.",
      href: "/quiz",
      icon: Brain,
      category: "Learn",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <JsonLd
        data={buildBreadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools" },
        ])}
      />

      {/* Header */}
      <header className="mb-10">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
          <Wrench className="h-3.5 w-3.5" />
          Interactive tools
        </p>
        <h1 className="heading-underline mt-2 font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Boating tools
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Free interactive calculators, quizzes, and decision tools for boaters.
          Bookmark this page — these tools will save you time and money on every trip.
        </p>
      </header>

      {/* Tools grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => {
          const Icon = tool.icon;
          return (
            <Link
              key={tool.href}
              href={tool.href}
              className="group post-card-lift rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:border-primary/30"
            >
              <div className="flex items-start gap-3">
                <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${tool.bgColor} ${tool.color} transition-transform group-hover:scale-110`}>
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-[10px] uppercase tracking-wide">
                      {tool.category}
                    </Badge>
                  </div>
                  <h2 className="mt-1.5 font-serif text-lg font-bold text-foreground transition-colors group-hover:text-primary">
                    {tool.title}
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {tool.description}
                  </p>
                </div>
              </div>
              <p className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                Open tool
                <ArrowRight className="h-3 w-3" />
              </p>
            </Link>
          );
        })}
      </div>

      {/* CTA */}
      <div className="mt-12 rounded-2xl border border-border bg-muted/30 p-6 text-center">
        <p className="text-sm text-muted-foreground">
          Looking for something else?{" "}
          <Link href="/contact" className="font-medium text-primary underline underline-offset-2">
            Suggest a tool
          </Link>{" "}
          — we build what our readers need.
        </p>
      </div>
    </div>
  );
}
