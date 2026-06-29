"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Plus,
  X,
  ArrowRight,
  Ship,
  Trophy,
  CheckCircle2,
  XCircle,
  Waves,
  Fuel,
  Users,
  Gauge,
  DollarSign,
  Ruler,
  Weight,
  Share2,
  Info,
} from "lucide-react";
import { PrintToolButton } from "@/components/site/print-tool-button";
import {
  boats,
  getAllBoats,
  getBoatTypes,
  formatPrice,
  formatNumber,
  type BoatSpec,
} from "@/lib/boats";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "boatguider:compare-selection";
const MAX_COMPARE = 3;

/** Spec rows for the comparison table */
interface SpecRow {
  label: string;
  icon: React.ElementType;
  get: (b: BoatSpec) => string | number | boolean;
  format: (v: string | number | boolean) => string;
  /** Higher is better for ranking */
  rank?: "high" | "low";
}

const SPEC_ROWS: SpecRow[] = [
  { label: "LOA", icon: Ruler, get: (b) => b.loa, format: (v) => `${v} ft`, rank: "high" },
  { label: "Beam", icon: Ruler, get: (b) => b.beam, format: (v) => `${v} ft` },
  { label: "Draft", icon: Ruler, get: (b) => b.draft, format: (v) => `${v} in`, rank: "low" },
  { label: "Weight (rigged)", icon: Weight, get: (b) => b.weight, format: (v) => `${formatNumber(v as number)} lb` },
  { label: "Passenger capacity", icon: Users, get: (b) => b.capacity, format: (v) => `${v}`, rank: "high" },
  { label: "Max HP", icon: Gauge, get: (b) => b.maxHp, format: (v) => `${v} hp`, rank: "high" },
  { label: "Fuel capacity", icon: Fuel, get: (b) => b.fuel, format: (v) => `${v} gal` },
  { label: "Top speed", icon: Gauge, get: (b) => b.topSpeed, format: (v) => `${v} kts`, rank: "high" },
  { label: "Cruise speed", icon: Gauge, get: (b) => b.cruiseSpeed, format: (v) => `${v} kts` },
  { label: "Fuel burn at cruise", icon: Fuel, get: (b) => b.cruiseBurn, format: (v) => `${v} gph`, rank: "low" },
  { label: "Price (rigged)", icon: DollarSign, get: (b) => b.price, format: (v) => formatPrice(v as number), rank: "low" },
];

/**
 * CompareClient — interactive boat comparison tool.
 * Users select up to 3 boats and see them side-by-side with specs,
 * verdicts, and "best value" / "fastest" / etc. highlights.
 */
export function CompareClient() {
  const allBoats = React.useMemo(() => getAllBoats(), []);
  const types = React.useMemo(() => getBoatTypes(), []);
  const [selectedIds, setSelectedIds] = React.useState<string[]>([]);
  const [typeFilter, setTypeFilter] = React.useState<string>("all");
  const [showPicker, setShowPicker] = React.useState(false);

  // Load persisted selection on mount — also reads URL ?boats= for shareable links
  React.useEffect(() => {
    try {
      // Check URL params first (for shared links)
      if (typeof window !== "undefined") {
        const params = new URLSearchParams(window.location.search);
        const urlBoats = params.get("boats");
        if (urlBoats) {
          const ids = urlBoats
            .split(",")
            .filter(Boolean)
            .filter((id) => boats.some((b) => b.id === id))
            .slice(0, MAX_COMPARE);
          if (ids.length > 0) {
            setSelectedIds(ids);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
            return;
          }
        }
      }
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const ids: string[] = JSON.parse(saved);
        const valid = ids.filter((id) => boats.some((b) => b.id === id)).slice(0, MAX_COMPARE);
        setSelectedIds(valid);
      } else {
        // Default: select first 2 boats for demo
        setSelectedIds([allBoats[0].id, allBoats[1].id]);
      }
    } catch { /* ignore */ }
  }, [allBoats]);

  // Persist selection + update URL
  React.useEffect(() => {
    if (selectedIds.length > 0) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(selectedIds));
        // Update URL query string for shareable links (replaceState = no history entry)
        if (typeof window !== "undefined") {
          const url = new URL(window.location.href);
          if (selectedIds.length > 0) {
            url.searchParams.set("boats", selectedIds.join(","));
          } else {
            url.searchParams.delete("boats");
          }
          window.history.replaceState({}, "", url.toString());
        }
      } catch { /* ignore */ }
    }
  }, [selectedIds]);

  const selectedBoats = React.useMemo(
    () => selectedIds.map((id) => boats.find((b) => b.id === id)!).filter(Boolean),
    [selectedIds],
  );

  const availableBoats = React.useMemo(() => {
    if (typeFilter === "all") return allBoats.filter((b) => !selectedIds.includes(b.id));
    return allBoats.filter((b) => b.type === typeFilter && !selectedIds.includes(b.id));
  }, [allBoats, selectedIds, typeFilter]);

  const addBoat = (id: string) => {
    if (selectedIds.length >= MAX_COMPARE) return;
    setSelectedIds((prev) => [...prev, id]);
    setShowPicker(false);
  };

  const removeBoat = (id: string) => {
    setSelectedIds((prev) => prev.filter((sid) => sid !== id));
  };

  // Compute "best in category" highlights
  const highlights = React.useMemo(() => {
    if (selectedBoats.length < 2) return {};
    const result: Record<string, string> = {}; // specLabel → boatId
    for (const row of SPEC_ROWS) {
      if (!row.rank) continue;
      let best: BoatSpec | null = null;
      let bestVal: number | null = null;
      for (const b of selectedBoats) {
        const v = row.get(b) as number;
        if (bestVal === null) {
          best = b;
          bestVal = v;
        } else if (row.rank === "high" && v > bestVal) {
          best = b;
          bestVal = v;
        } else if (row.rank === "low" && v < bestVal) {
          best = b;
          bestVal = v;
        }
      }
      if (best) result[row.label] = best.id;
    }
    return result;
  }, [selectedBoats]);

  return (
    <>
      {/* Header */}
      <header className="mb-8">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
          <Ship className="h-3.5 w-3.5" />
          Interactive tool
        </p>
        <h1 className="heading-underline mt-2 font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Compare boats
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Select up to {MAX_COMPARE} boats and compare specs, pricing, and expert verdicts side-by-side. We've tested every boat in this database.
        </p>
      </header>

      {/* Selected boats grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {selectedBoats.map((boat) => (
          <BoatSelectionCard
            key={boat.id}
            boat={boat}
            onRemove={() => removeBoat(boat.id)}
          />
        ))}
        {selectedBoats.length < MAX_COMPARE && (
          <button
            type="button"
            onClick={() => setShowPicker(true)}
            className="flex min-h-[180px] flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-border bg-muted/30 p-6 text-muted-foreground transition-all hover:border-primary hover:bg-primary/5 hover:text-primary"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
              <Plus className="h-6 w-6" />
            </span>
            <span className="text-sm font-medium">Add a boat to compare</span>
            <span className="text-xs text-muted-foreground/70">
              {selectedBoats.length}/{MAX_COMPARE} selected
            </span>
          </button>
        )}
      </div>

      {/* Comparison table */}
      {selectedBoats.length >= 2 ? (
        <div className="mt-10">
          <div className="flex items-center justify-between gap-4">
            <h2 className="heading-underline font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Side-by-side comparison
            </h2>
            <div className="flex items-center gap-2">
              <PrintToolButton label="Print" />
              <ShareComparisonButton selectedIds={selectedIds} />
            </div>
          </div>
          {/* Print-only header */}
          <div className="compare-print-header">
            <h1>BoatGuider — Boat Comparison</h1>
            <p>{selectedBoats.map((b) => `${b.brand} ${b.model}`).join(" vs ")}</p>
          </div>

          {/* Desktop table */}
          <div className="mt-6 hidden overflow-hidden rounded-2xl border border-border shadow-sm md:block">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="w-44 p-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Specification
                  </th>
                  {selectedBoats.map((boat) => (
                    <th key={boat.id} className="p-4 text-left">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-serif text-base font-bold text-foreground">{boat.brand}</p>
                          <p className="text-sm text-muted-foreground">{boat.model}</p>
                          <Badge variant="outline" className="mt-1 text-[10px] uppercase">
                            {boat.type.replace("-", " ")}
                          </Badge>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeBoat(boat.id)}
                          className="flex h-6 w-6 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
                          aria-label={`Remove ${boat.brand} ${boat.model}`}
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SPEC_ROWS.map((row) => {
                  const Icon = row.icon;
                  const winnerId = highlights[row.label];
                  return (
                    <tr key={row.label} className="border-b border-border last:border-0">
                      <td className="p-4 text-sm font-medium text-muted-foreground">
                        <span className="flex items-center gap-2">
                          <Icon className="h-3.5 w-3.5 text-primary/60" />
                          {row.label}
                        </span>
                      </td>
                      {selectedBoats.map((boat) => {
                        const value = row.get(boat);
                        const isWinner = winnerId === boat.id;
                        return (
                          <td key={boat.id} className="p-4">
                            <span
                              className={cn(
                                "inline-flex items-center gap-1.5 text-sm font-semibold",
                                isWinner ? "text-primary" : "text-foreground",
                              )}
                            >
                              {isWinner && <Trophy className="h-3.5 w-3.5 text-accent" />}
                              {row.format(value)}
                            </span>
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
                {/* Saltwater + material row */}
                <tr className="border-b border-border last:border-0">
                  <td className="p-4 text-sm font-medium text-muted-foreground">
                    <span className="flex items-center gap-2">
                      <Waves className="h-3.5 w-3.5 text-primary/60" />
                      Saltwater rated
                    </span>
                  </td>
                  {selectedBoats.map((boat) => (
                    <td key={boat.id} className="p-4">
                      {boat.saltwater ? (
                        <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <XCircle className="h-5 w-5 text-muted-foreground/40" />
                      )}
                    </td>
                  ))}
                </tr>
                {/* Verdict row */}
                <tr className="bg-muted/20">
                  <td className="p-4 text-sm font-semibold text-foreground">Our verdict</td>
                  {selectedBoats.map((boat) => (
                    <td key={boat.id} className="p-4 text-sm leading-relaxed text-foreground/80">
                      {boat.verdict}
                      {boat.reviewSlug && (
                        <Link
                          href={`/blog/${boat.reviewSlug}`}
                          className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                        >
                          Read full review
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      )}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          {/* Mobile cards (stacked) */}
          <div className="mt-6 space-y-4 md:hidden">
            {selectedBoats.map((boat) => (
              <div key={boat.id} className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                <div className="mb-3 flex items-start justify-between">
                  <div>
                    <p className="font-serif text-lg font-bold text-foreground">{boat.brand} {boat.model}</p>
                    <Badge variant="outline" className="mt-1 text-[10px] uppercase">
                      {boat.type.replace("-", " ")}
                    </Badge>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeBoat(boat.id)}
                    className="flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
                    aria-label={`Remove ${boat.brand} ${boat.model}`}
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <dl className="grid grid-cols-2 gap-2 text-sm">
                  {SPEC_ROWS.map((row) => {
                    const Icon = row.icon;
                    const isWinner = highlights[row.label] === boat.id;
                    return (
                      <div key={row.label} className="flex items-center justify-between gap-2 border-b border-border/50 py-1.5">
                        <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Icon className="h-3 w-3" />
                          {row.label}
                        </dt>
                        <dd className={cn(
                          "text-xs font-semibold",
                          isWinner ? "text-primary" : "text-foreground",
                        )}>
                          {isWinner && "🏆 "}
                          {row.format(row.get(boat))}
                        </dd>
                      </div>
                    );
                  })}
                  <div className="col-span-2 flex items-center justify-between border-b border-border/50 py-1.5">
                    <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Waves className="h-3 w-3" />
                      Saltwater
                    </dt>
                    <dd>
                      {boat.saltwater ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                      ) : (
                        <XCircle className="h-4 w-4 text-muted-foreground/40" />
                      )}
                    </dd>
                  </div>
                </dl>
                <p className="mt-3 text-xs leading-relaxed text-foreground/70">{boat.verdict}</p>
                {boat.reviewSlug && (
                  <Link
                    href={`/blog/${boat.reviewSlug}`}
                    className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                  >
                    Read full review
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border border-dashed border-border bg-muted/20 py-16 text-center">
          <Ship className="mx-auto h-10 w-10 text-muted-foreground/60" aria-hidden="true" />
          <h3 className="mt-3 font-serif text-xl font-bold text-foreground">Select at least 2 boats</h3>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Add boats above to see a side-by-side comparison with specs, pricing, and highlights.
          </p>
        </div>
      )}

      {/* Boat specs glossary */}
      <SpecsGlossary />

      {/* Boat picker modal */}
      {showPicker && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label="Add a boat to compare"
        >
          <button
            type="button"
            className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
            aria-label="Close boat picker"
            onClick={() => setShowPicker(false)}
          />
          <div className="relative z-10 max-h-[80vh] w-full max-w-2xl overflow-y-auto scroll-area-styled rounded-t-2xl border border-border bg-card p-6 shadow-2xl sm:rounded-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-serif text-lg font-bold text-foreground">Add a boat</h3>
              <button
                type="button"
                onClick={() => setShowPicker(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Type filter */}
            <div className="mb-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setTypeFilter("all")}
                className={cn(
                  "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                  typeFilter === "all"
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-muted-foreground hover:border-primary hover:text-primary",
                )}
              >
                All types
              </button>
              {types.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTypeFilter(t)}
                  className={cn(
                    "rounded-full border px-3 py-1 text-xs font-medium capitalize transition-colors",
                    typeFilter === t
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-muted-foreground hover:border-primary hover:text-primary",
                  )}
                >
                  {t.replace("-", " ")}
                </button>
              ))}
            </div>

            {/* Available boats */}
            <ul className="space-y-2">
              {availableBoats.length === 0 ? (
                <li className="py-8 text-center text-sm text-muted-foreground">
                  No boats available. Remove one from your comparison or change the filter.
                </li>
              ) : (
                availableBoats.map((boat) => (
                  <li key={boat.id}>
                    <button
                      type="button"
                      onClick={() => addBoat(boat.id)}
                      className="group flex w-full items-center gap-4 rounded-xl border border-border p-4 text-left transition-all hover:border-primary hover:bg-primary/5"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <Ship className="h-5 w-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-serif text-sm font-bold text-foreground">{boat.brand} {boat.model}</span>
                        <span className="block text-xs text-muted-foreground capitalize">
                          {boat.type.replace("-", " ")} · {boat.loa} ft · {formatPrice(boat.price)}
                        </span>
                      </span>
                      <Plus className="h-5 w-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
                    </button>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}

/** Boat selection card (shown in the top grid) */
function BoatSelectionCard({ boat, onRemove }: { boat: BoatSpec; onRemove: () => void }) {
  return (
    <div className="relative rounded-2xl border border-border bg-card p-5 shadow-sm">
      <button
        type="button"
        onClick={onRemove}
        className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
        aria-label={`Remove ${boat.brand} ${boat.model}`}
      >
        <X className="h-4 w-4" />
      </button>
      <div className="flex items-start gap-3 pr-8">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Ship className="h-6 w-6" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-serif text-base font-bold text-foreground">{boat.brand}</p>
          <p className="text-sm text-muted-foreground">{boat.model}</p>
          <Badge variant="outline" className="mt-1.5 text-[10px] uppercase">
            {boat.type.replace("-", " ")}
          </Badge>
        </div>
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-2 text-xs">
        <div className="flex justify-between rounded-lg bg-muted/40 px-2.5 py-1.5">
          <dt className="text-muted-foreground">LOA</dt>
          <dd className="font-semibold text-foreground">{boat.loa} ft</dd>
        </div>
        <div className="flex justify-between rounded-lg bg-muted/40 px-2.5 py-1.5">
          <dt className="text-muted-foreground">Price</dt>
          <dd className="font-semibold text-foreground">{formatPrice(boat.price)}</dd>
        </div>
        <div className="flex justify-between rounded-lg bg-muted/40 px-2.5 py-1.5">
          <dt className="text-muted-foreground">Top</dt>
          <dd className="font-semibold text-foreground">{boat.topSpeed} kts</dd>
        </div>
        <div className="flex justify-between rounded-lg bg-muted/40 px-2.5 py-1.5">
          <dt className="text-muted-foreground">Cap.</dt>
          <dd className="font-semibold text-foreground">{boat.capacity} pax</dd>
        </div>
      </dl>
    </div>
  );
}

/** Share comparison button — copies shareable URL to clipboard */
function ShareComparisonButton({ selectedIds }: { selectedIds: string[] }) {
  const [copied, setCopied] = React.useState(false);
  const handleShare = async () => {
    if (typeof window === "undefined") return;
    const url = `${window.location.origin}/compare?boats=${selectedIds.join(",")}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: select the URL in a prompt
      window.prompt("Copy this link to share your comparison:", url);
    }
  };
  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={handleShare}
      className="gap-1.5 rounded-full"
      aria-label="Share this comparison"
    >
      {copied ? (
        <>
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          <span className="hidden sm:inline">Link copied!</span>
        </>
      ) : (
        <>
          <Share2 className="h-4 w-4" />
          <span className="hidden sm:inline">Share</span>
        </>
      )}
    </Button>
  );
}

/** Specs glossary — expandable section explaining what each spec means */
const SPECS_GLOSSARY: { term: string; definition: string }[] = [
  { term: "LOA (Length Overall)", definition: "The maximum length of the boat from bow to stern, including pulpits and platforms. Affects storage and slip fees." },
  { term: "Beam", definition: "The widest point of the boat. Wider beam = more deck space and stability, but harder to trailer (8.5 ft is the legal max without permits)." },
  { term: "Draft", definition: "The minimum water depth needed to float without touching bottom. Shallower draft = more places you can go, but less stability." },
  { term: "Weight (rigged)", definition: "Total weight with engine, fuel, and standard equipment. Affects trailering (tow vehicle capacity) and fuel efficiency." },
  { term: "Passenger capacity", definition: "Maximum people the boat is rated to carry safely. The coast guard plate number — comfort capacity is usually 60-70% of this." },
  { term: "Max HP", definition: "Maximum engine horsepower the transom is rated for. Exceeding this is illegal and dangerous." },
  { term: "Fuel capacity", definition: "Total fuel tank capacity in gallons. Range = capacity ÷ burn rate × cruise speed." },
  { term: "Top speed", definition: "Maximum speed achieved at full throttle in calm water. Real-world speed is 5-10% less in choppy conditions." },
  { term: "Cruise speed", definition: "The most efficient speed for distance — typically 60-70% of top speed. This is where NMPG (nautical miles per gallon) peaks." },
  { term: "Fuel burn at cruise", definition: "Gallons per hour consumed at cruise speed. Lower is better for range; divide cruise speed by this to get NMPG." },
  { term: "Price (rigged)", definition: "Approximate cost with engine, trailer, and basic safety gear. Doesn't include tax, registration, or dealer prep." },
  { term: "Saltwater rated", definition: "Whether the boat has corrosion-resistant hardware (stainless steel, bronze) and closed-loop cooling suitable for saltwater use." },
];

function SpecsGlossary() {
  const [open, setOpen] = React.useState(false);
  return (
    <section className="mt-12" data-print-hide>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-2 rounded-xl border border-border bg-card p-4 text-left transition-colors hover:bg-muted/30"
        aria-expanded={open}
      >
        <span className="flex items-center gap-2">
          <Info className="h-5 w-5 text-primary" />
          <span className="font-serif text-sm font-bold text-foreground">
            What do these specs mean?
          </span>
        </span>
        <span className="text-xs text-muted-foreground">
          {open ? "Hide" : "Show"} definitions
        </span>
      </button>
      {open && (
        <dl className="mt-3 grid gap-3 sm:grid-cols-2 fade-up">
          {SPECS_GLOSSARY.map(({ term, definition }) => (
            <div key={term} className="rounded-lg border border-border bg-card p-3">
              <dt className="font-serif text-sm font-bold text-foreground">{term}</dt>
              <dd className="mt-1 text-xs leading-relaxed text-muted-foreground">{definition}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}
