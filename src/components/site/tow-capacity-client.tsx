"use client";

import * as React from "react";
import { Truck, Ship, Fuel, Package, Info, AlertTriangle, CheckCircle2, XCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PrintToolButton } from "@/components/site/print-tool-button";
import { cn } from "@/lib/utils";

/**
 * TowCapacityClient — interactive boat tow capacity calculator.
 *
 * Inputs:
 *   - tow vehicle capacity (lbs)
 *   - boat weight (lbs, dry/rigged)
 *   - trailer weight (lbs)
 *   - fuel weight (gal × 6 lbs)
 *   - gear weight (lbs)
 *
 * Outputs:
 *   - total towed weight
 *   - remaining capacity (vehicle capacity - total towed)
 *   - safety margin % (remaining / capacity)
 *   - pass / warn / fail indicator
 *
 * Guideline: keep total towed weight at or below 80% of rated tow capacity.
 *   green  — <= 80% of capacity (safe)
 *   amber  — 80–100% of capacity (marginal — slow down, check tires/hitch)
 *   red    — > 100% of capacity (overloaded — do not tow)
 */

type Verdict = "pass" | "warn" | "fail";

const FUEL_LBS_PER_GAL = 6;

export function TowCapacityClient() {
  const [vehicleCapacity, setVehicleCapacity] = React.useState("");
  const [boatWeight, setBoatWeight] = React.useState("");
  const [trailerWeight, setTrailerWeight] = React.useState("");
  const [fuelGallons, setFuelGallons] = React.useState("");
  const [gearWeight, setGearWeight] = React.useState("");

  const cap = parseFloat(vehicleCapacity);
  const boat = parseFloat(boatWeight);
  const trailer = parseFloat(trailerWeight);
  const gallons = parseFloat(fuelGallons);
  const gear = parseFloat(gearWeight);

  const result = React.useMemo(() => {
    const fuelWeight = isNaN(gallons) ? 0 : gallons * FUEL_LBS_PER_GAL;
    const boatNum = isNaN(boat) ? 0 : boat;
    const trailerNum = isNaN(trailer) ? 0 : trailer;
    const gearNum = isNaN(gear) ? 0 : gear;
    const capNum = isNaN(cap) || cap <= 0 ? 0 : cap;

    const totalTowed = boatNum + trailerNum + fuelWeight + gearNum;
    const remaining = capNum - totalTowed;
    const marginPct = capNum > 0 ? (remaining / capNum) * 100 : 0;
    // 80% rule: green if totalTowed <= 80% of capacity, amber if <= 100%, red if > 100%
    let verdict: Verdict = "fail";
    if (capNum > 0) {
      if (totalTowed <= capNum * 0.8) verdict = "pass";
      else if (totalTowed <= capNum) verdict = "warn";
      else verdict = "fail";
    }
    return {
      fuelWeight: Math.round(fuelWeight),
      totalTowed: Math.round(totalTowed),
      remaining: Math.round(remaining),
      marginPct: Math.round(marginPct * 10) / 10,
      verdict,
      hasInput: capNum > 0 || boatNum > 0 || trailerNum > 0,
    };
  }, [cap, boat, trailer, gallons, gear]);

  return (
    <>
      {/* Header */}
      <header className="mb-8">
        <div className="flex items-center justify-between gap-4">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
            <Truck className="h-3.5 w-3.5" />
            Interactive tool
          </p>
          <PrintToolButton label="Print" />
        </div>
        <h1 className="heading-underline mt-2 font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Boat tow capacity calculator
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Add up every pound going on the trailer — boat, trailer, fuel, and
          gear — and check it against your tow vehicle&apos;s rated capacity.
          We follow the <strong>80% rule</strong>: keep total towed weight at
          or below 80% of capacity for a safe, comfortable tow.
        </p>
      </header>

      {/* Calculator card */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-serif text-xl">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Truck className="h-5 w-5" />
            </span>
            Tow weight &amp; safety check
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Enter all five fields for the most accurate verdict. Leave a field
            blank to skip it.
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="vehicleCapacity" className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-primary" />
                Tow vehicle capacity — lbs
              </Label>
              <Input
                id="vehicleCapacity"
                type="number"
                value={vehicleCapacity}
                onChange={(e) => setVehicleCapacity(e.target.value)}
                placeholder="e.g. 5000"
                min="0"
                step="1"
                className="h-12 text-base"
              />
              <p className="text-xs text-muted-foreground">
                Manufacturer&apos;s rated tow capacity for your vehicle &amp;
                hitch combination.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="boatWeight" className="flex items-center gap-2">
                  <Ship className="h-4 w-4 text-primary" />
                  Boat weight — lbs
                </Label>
                <Input
                  id="boatWeight"
                  type="number"
                  value={boatWeight}
                  onChange={(e) => setBoatWeight(e.target.value)}
                  placeholder="e.g. 2800"
                  min="0"
                  step="1"
                  className="h-12 text-base"
                />
                <p className="text-xs text-muted-foreground">
                  Rigged dry weight from the builder, including engine(s).
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="trailerWeight" className="flex items-center gap-2">
                  <Truck className="h-4 w-4 text-primary" />
                  Trailer weight — lbs
                </Label>
                <Input
                  id="trailerWeight"
                  type="number"
                  value={trailerWeight}
                  onChange={(e) => setTrailerWeight(e.target.value)}
                  placeholder="e.g. 900"
                  min="0"
                  step="1"
                  className="h-12 text-base"
                />
                <p className="text-xs text-muted-foreground">
                  Empty single-axle ~600–1000 lb; tandem ~1000–1800 lb.
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="fuelGallons" className="flex items-center gap-2">
                  <Fuel className="h-4 w-4 text-primary" />
                  Fuel on board — gallons
                </Label>
                <Input
                  id="fuelGallons"
                  type="number"
                  value={fuelGallons}
                  onChange={(e) => setFuelGallons(e.target.value)}
                  placeholder="e.g. 50"
                  min="0"
                  step="0.1"
                  className="h-12 text-base"
                />
                <p className="text-xs text-muted-foreground">
                  Auto-converted at {FUEL_LBS_PER_GAL} lbs/gal. Add water
                  tank weight in gear if applicable.
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="gearWeight" className="flex items-center gap-2">
                  <Package className="h-4 w-4 text-primary" />
                  Gear &amp; extras — lbs
                </Label>
                <Input
                  id="gearWeight"
                  type="number"
                  value={gearWeight}
                  onChange={(e) => setGearWeight(e.target.value)}
                  placeholder="e.g. 300"
                  min="0"
                  step="1"
                  className="h-12 text-base"
                />
                <p className="text-xs text-muted-foreground">
                  Coolers, anchors, batteries, water toys, canvas, etc.
                </p>
              </div>
            </div>

            {result.hasInput && (
              <ResultPanel result={result} />
            )}
          </div>
        </CardContent>
      </Card>

      {/* Safety guidelines */}
      <Card className="mt-8 border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-serif text-xl">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <AlertTriangle className="h-5 w-5" />
            </span>
            Towing safety guidelines
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            The 80% rule is a long-standing guideline that leaves headroom for
            hills, wind, emergency maneuvers, and the additional weight you&apos;ll
            inevitably add over time.
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-3">
            <VerdictCard
              verdict="pass"
              title="Green — Safe"
              body="Total towed weight is at or below 80% of capacity. Standard towing is fine; keep an eye on tire pressure and tongue weight."
            />
            <VerdictCard
              verdict="warn"
              title="Amber — Marginal"
              body="Total weight is between 80–100% of capacity. Slow down, increase following distance, and re-check hitch, brakes, and tire ratings before a long haul."
            />
            <VerdictCard
              verdict="fail"
              title="Red — Overloaded"
              body="Total weight exceeds rated capacity. Do not tow. Reduce load or upgrade your tow vehicle."
            />
          </div>
          <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
            <li>• Check your <strong>tongue weight</strong> too — aim for 10–15% of total trailer weight on the hitch.</li>
            <li>• Trailer brakes are usually required above 1,500–3,000 lb (varies by state). Confirm yours work.</li>
            <li>• Account for <strong>fuel in the tow vehicle</strong> and passengers — they reduce payload, not tow rating, but still matter.</li>
            <li>• Inflate trailer tires to the sidewall max, not the door-jamb pressure.</li>
            <li>• Re-check weight after adding batteries, wakeboard towers, or T-tops — they add up fast.</li>
          </ul>
        </CardContent>
      </Card>

      {/* Educational note */}
      <Card className="mt-8 border-primary/20 bg-primary/5">
        <CardContent className="p-5">
          <div className="flex gap-3">
            <Info className="h-5 w-5 shrink-0 text-primary" />
            <div>
              <h3 className="font-serif text-sm font-bold text-foreground">
                About tow capacity vs. payload
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                <strong>Tow capacity</strong> is what the vehicle can pull;
                <strong> payload</strong> is what it can carry (including
                tongue weight from the trailer). Two numbers, both matter. A
                small SUV may list a 3,500 lb tow rating but only 800 lb of
                payload — a 400 lb tongue weight plus four passengers and
                cargo will overload the axle before you ever reach the tow
                limit. Use this calculator as a first-pass sanity check, then
                confirm against your vehicle&apos;s tire-and-loading sticker
                (usually on the driver&apos;s door jamb) and your trailer&apos;s
                GVWR placard. When in doubt, scale-weigh the loaded rig at a
                commercial CAT scale — it costs a few dollars and tells you
                the truth.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
}

interface TowResult {
  fuelWeight: number;
  totalTowed: number;
  remaining: number;
  marginPct: number;
  verdict: Verdict;
  hasInput: boolean;
}

function ResultPanel({ result }: { result: TowResult }) {
  const { verdict, totalTowed, remaining, marginPct, fuelWeight } = result;

  const verdictConfig: Record<
    Verdict,
    {
      label: string;
      icon: React.ElementType;
      border: string;
      bg: string;
      text: string;
      ring: string;
    }
  > = {
    pass: {
      label: "Safe to tow",
      icon: CheckCircle2,
      border: "border-emerald-500/40",
      bg: "bg-emerald-500/10",
      text: "text-emerald-600 dark:text-emerald-400",
      ring: "ring-emerald-500/20",
    },
    warn: {
      label: "Marginal — caution",
      icon: AlertTriangle,
      border: "border-amber-500/50",
      bg: "bg-amber-500/10",
      text: "text-amber-600 dark:text-amber-400",
      ring: "ring-amber-500/20",
    },
    fail: {
      label: "Overloaded — do not tow",
      icon: XCircle,
      border: "border-red-500/50",
      bg: "bg-red-500/10",
      text: "text-red-600 dark:text-red-400",
      ring: "ring-red-500/20",
    },
  };

  const cfg = verdictConfig[verdict];
  const Icon = cfg.icon;

  return (
    <div className={cn("fade-up rounded-xl border-2 p-5", cfg.border, cfg.bg)}>
      <div className="flex items-center gap-3">
        <span className={cn("flex h-10 w-10 items-center justify-center rounded-full ring-2", cfg.bg, cfg.text, cfg.ring)}>
          <Icon className="h-5 w-5" />
        </span>
        <div>
          <p className={cn("font-serif text-2xl font-bold", cfg.text)}>
            {cfg.label}
          </p>
          <p className="text-xs text-muted-foreground">
            Based on the 80% safe-towing guideline.
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <Metric label="Total towed weight" value={`${totalTowed.toLocaleString()} lb`} />
        <Metric
          label="Remaining capacity"
          value={`${remaining >= 0 ? remaining.toLocaleString() : `-${Math.abs(remaining).toLocaleString()}`} lb`}
          tone={remaining < 0 ? "bad" : remaining >= 0 ? "good" : "neutral"}
        />
        <Metric
          label="Safety margin"
          value={`${marginPct >= 0 ? "+" : ""}${marginPct}%`}
          tone={verdict === "pass" ? "good" : verdict === "warn" ? "warn" : "bad"}
        />
      </div>

      <p className="mt-3 text-xs text-muted-foreground">
        Fuel weight included: <strong>{fuelWeight.toLocaleString()} lb</strong>{" "}
        (gallons × {FUEL_LBS_PER_GAL} lb/gal).
      </p>
    </div>
  );
}

function Metric({
  label,
  value,
  tone = "neutral",
}: {
  label: string;
  value: string;
  tone?: "neutral" | "good" | "warn" | "bad";
}) {
  const toneClass =
    tone === "good"
      ? "text-emerald-600 dark:text-emerald-400"
      : tone === "warn"
        ? "text-amber-600 dark:text-amber-400"
        : tone === "bad"
          ? "text-red-600 dark:text-red-400"
          : "text-foreground";
  return (
    <div className="rounded-lg border border-border bg-card p-3">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className={cn("mt-1 font-serif text-2xl font-bold", toneClass)}>
        {value}
      </p>
    </div>
  );
}

function VerdictCard({
  verdict,
  title,
  body,
}: {
  verdict: Verdict;
  title: string;
  body: string;
}) {
  const styles: Record<Verdict, string> = {
    pass: "border-emerald-500/30 bg-emerald-500/5",
    warn: "border-amber-500/40 bg-amber-500/5",
    fail: "border-red-500/40 bg-red-500/5",
  };
  const titleColor: Record<Verdict, string> = {
    pass: "text-emerald-600 dark:text-emerald-400",
    warn: "text-amber-600 dark:text-amber-400",
    fail: "text-red-600 dark:text-red-400",
  };
  return (
    <div className={cn("rounded-xl border-2 p-4", styles[verdict])}>
      <p className={cn("font-serif text-sm font-bold", titleColor[verdict])}>
        {title}
      </p>
      <p className="mt-1 text-xs text-muted-foreground">{body}</p>
    </div>
  );
}
