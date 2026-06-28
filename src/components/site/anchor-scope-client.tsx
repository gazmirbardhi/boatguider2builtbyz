"use client";

import * as React from "react";
import { Anchor, Ruler, Ship, Info, Waves } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PrintToolButton } from "@/components/site/print-tool-button";
import { cn } from "@/lib/utils";

/**
 * AnchorScopeClient — interactive anchoring scope calculator.
 * Computes total rode length from water depth, bow height, and a
 * chosen scope ratio (3:1 lunch hook through 10:1 storm).
 *
 * Formula: rode = (depth + bow height) × scope ratio
 */

type ScopeId = "3" | "5" | "7" | "10";

interface ScopeOption {
  id: ScopeId;
  ratio: number;
  label: string;
  blurb: string;
}

const SCOPES: ScopeOption[] = [
  {
    id: "3",
    ratio: 3,
    label: "3:1 — Lunch hook",
    blurb: "Short stop in calm conditions with someone aboard.",
  },
  {
    id: "5",
    ratio: 5,
    label: "5:1 — Standard",
    blurb: "Typical day anchorage in fair weather with moderate wind.",
  },
  {
    id: "7",
    ratio: 7,
    label: "7:1 — Overnight",
    blurb: "Overnight stays or when wind is expected to freshen.",
  },
  {
    id: "10",
    ratio: 10,
    label: "10:1 — Storm",
    blurb: "Heavy weather or unsheltered anchorage. Maximum holding.",
  },
];

export function AnchorScopeClient() {
  const [depth, setDepth] = React.useState("");
  const [bowHeight, setBowHeight] = React.useState("");
  const [scopeId, setScopeId] = React.useState<ScopeId>("5");

  const depthNum = parseFloat(depth);
  const bowNum = parseFloat(bowHeight);
  const scope = SCOPES.find((s) => s.id === scopeId)!;

  const result = React.useMemo(() => {
    if (!depthNum || !bowNum || depthNum <= 0 || bowNum < 0) return null;
    const totalRode = (depthNum + bowNum) * scope.ratio;
    // Chain recommendation: roughly 1 ft of chain per ft of water depth,
    // clamped to a sensible minimum for holding power.
    const chainRec = Math.max(Math.round(depthNum), 10);
    return {
      totalRode: Math.round(totalRode * 10) / 10,
      chainRec,
      scopeRatio: scope.ratio,
    };
  }, [depthNum, bowNum, scope]);

  return (
    <>
      {/* Header */}
      <header className="mb-8">
        <div className="flex items-center justify-between gap-4">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
            <Anchor className="h-3.5 w-3.5" />
            Interactive tool
          </p>
          <PrintToolButton label="Print" />
        </div>
        <h1 className="heading-underline mt-2 font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Anchoring scope calculator
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Work out how much anchor rode (chain + rope) to pay out for safe
          holding in any depth and conditions. Choose a scope ratio that
          matches the weather, your bottom type, and how long you plan to
          stay.
        </p>
      </header>

      {/* Calculator card */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-serif text-xl">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Anchor className="h-5 w-5" />
            </span>
            Scope &amp; rode calculator
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Enter your water depth, bow height above the waterline, and pick a
            scope ratio. The tool returns the total rode to deploy plus a
            chain-length recommendation.
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="depth" className="flex items-center gap-2">
                  <Ruler className="h-4 w-4 text-primary" />
                  Water depth — feet
                </Label>
                <Input
                  id="depth"
                  type="number"
                  value={depth}
                  onChange={(e) => setDepth(e.target.value)}
                  placeholder="e.g. 15"
                  min="1"
                  step="0.1"
                  className="h-12 text-base"
                />
                <p className="text-xs text-muted-foreground">
                  Depth where the anchor will set, measured at high tide.
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="bowHeight" className="flex items-center gap-2">
                  <Ship className="h-4 w-4 text-primary" />
                  Bow height above waterline — feet
                </Label>
                <Input
                  id="bowHeight"
                  type="number"
                  value={bowHeight}
                  onChange={(e) => setBowHeight(e.target.value)}
                  placeholder="e.g. 4"
                  min="0"
                  step="0.1"
                  className="h-12 text-base"
                />
                <p className="text-xs text-muted-foreground">
                  Height from the water to your bow roller. Adds to effective
                  depth.
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="scope" className="flex items-center gap-2">
                <Waves className="h-4 w-4 text-primary" />
                Scope ratio
              </Label>
              <Select value={scopeId} onValueChange={(v) => setScopeId(v as ScopeId)}>
                <SelectTrigger id="scope" className="h-12 text-base">
                  <SelectValue placeholder="Pick a scope ratio" />
                </SelectTrigger>
                <SelectContent>
                  {SCOPES.map((s) => (
                    <SelectItem key={s.id} value={s.id}>
                      {s.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">{scope.blurb}</p>
            </div>

            {result && (
              <div className="fade-up rounded-xl border-2 border-primary/30 bg-primary/5 p-5">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-serif text-4xl font-bold text-primary sm:text-5xl">
                    {result.totalRode}
                  </span>
                  <span className="text-lg font-medium text-muted-foreground">
                    ft of rode to deploy
                  </span>
                </div>
                <p className="mt-2 font-mono text-xs text-muted-foreground">
                  rode = (depth + bow height) × scope = ({depthNum} + {bowNum}) × {result.scopeRatio}
                </p>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border border-border bg-card p-3">
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      Chain recommendation
                    </p>
                    <p className="mt-1 font-serif text-2xl font-bold text-foreground">
                      {result.chainRec} ft
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Minimum all-chain lead for holding power. Add more in
                      rough bottoms or soft mud.
                    </p>
                  </div>
                  <div className="rounded-lg border border-border bg-card p-3">
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      Rope rode portion
                    </p>
                    <p className="mt-1 font-serif text-2xl font-bold text-foreground">
                      {Math.max(result.totalRode - result.chainRec, 0).toFixed(0)} ft
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Nylon three-strand or brait. Stretches under load to
                      absorb shock.
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                  In <strong>{depthNum} ft</strong> of water with a{" "}
                  <strong>{bowNum} ft</strong> bow height at a{" "}
                  <strong>{result.scopeRatio}:1</strong> scope, pay out{" "}
                  <strong>{result.totalRode} ft</strong> of total rode. Mark
                  your rode at intervals so you can measure what you&apos;ve
                  let out, and verify set by backing down gently under engine.
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Scope ratio reference */}
      <Card className="mt-8 border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-serif text-xl">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Waves className="h-5 w-5" />
            </span>
            Scope ratios explained
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Scope is the ratio of rode paid out to the vertical distance from
            the bow roller to the seabed. More scope means a flatter pull
            angle on the anchor — and better holding.
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2">
            {SCOPES.map((s) => (
              <div
                key={s.id}
                className={cn(
                  "rounded-xl border-2 p-4 transition-colors",
                  s.id === scopeId
                    ? "border-primary bg-primary/5"
                    : "border-border bg-card",
                )}
              >
                <p className="font-serif text-sm font-bold text-foreground">
                  {s.label}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{s.blurb}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Educational note */}
      <Card className="mt-8 border-primary/20 bg-primary/5">
        <CardContent className="p-5">
          <div className="flex gap-3">
            <Info className="h-5 w-5 shrink-0 text-primary" />
            <div>
              <h3 className="font-serif text-sm font-bold text-foreground">
                About anchoring scope
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Scope is what keeps the anchor&apos;s shank flat on the bottom
                so the flukes can dig in. A short, vertical rode lifts the
                shank and pulls the anchor out — the most common cause of
                dragging. As a rule of thumb:{" "}
                <strong>use more scope in soft bottoms, high wind, or
                anywhere you can&apos;t visually verify the set</strong>.
                Chain near the anchor keeps the pull angle low; nylon rope
                adds stretch that absorbs wave shock. Always account for{" "}
                <strong>tide range</strong> — calculate scope at high water,
                not low. When in doubt, let out more.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
