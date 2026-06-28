"use client";

import * as React from "react";
import { Fuel, Gauge, Route, DollarSign, Info, Ship, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PrintToolButton } from "@/components/site/print-tool-button";
import { cn } from "@/lib/utils";

/**
 * FuelCostClient — interactive boat fuel cost estimator.
 *
 * Inputs: burn rate (GPH), cruise speed (knots), trip distance (nm), fuel price ($/gal).
 * Outputs: fuel needed (gal), trip cost ($), trip time (h), cost per nm, NMPG.
 *
 *   fuel  = distance / speed
 *   cost  = fuel × price
 *   time  = distance / speed  (= fuel / burn rate)
 *   NMPG  = speed / burn
 *   $/nm  = cost / distance
 */

interface BoatPreset {
  id: string;
  label: string;
  burn: number; // GPH
  speed: number; // knots
  description: string;
}

const PRESETS: BoatPreset[] = [
  {
    id: "bowrider",
    label: "Small bowrider (18–20 ft)",
    burn: 8,
    speed: 22,
    description: "Single sterndrive, ~150 HP",
  },
  {
    id: "center-console",
    label: "Center console (22–26 ft)",
    burn: 6,
    speed: 25,
    description: "Outboard, ~115–150 HP, efficient cruise",
  },
  {
    id: "cruiser",
    label: "Cruiser (28–32 ft)",
    burn: 12,
    speed: 22,
    description: "Twin sterndrives or single diesel",
  },
];

export function FuelCostClient() {
  const [burn, setBurn] = React.useState("");
  const [speed, setSpeed] = React.useState("");
  const [distance, setDistance] = React.useState("");
  const [price, setPrice] = React.useState("");
  const [activePreset, setActivePreset] = React.useState<string | null>(null);

  const burnNum = parseFloat(burn);
  const speedNum = parseFloat(speed);
  const distanceNum = parseFloat(distance);
  const priceNum = parseFloat(price);

  const result = React.useMemo(() => {
    if (
      !burnNum ||
      !speedNum ||
      !distanceNum ||
      !priceNum ||
      burnNum <= 0 ||
      speedNum <= 0 ||
      distanceNum <= 0 ||
      priceNum <= 0
    ) {
      return null;
    }
    const time = distanceNum / speedNum; // hours
    const fuel = distanceNum / speedNum * burnNum; // gallons
    const cost = fuel * priceNum; // dollars
    const costPerNm = cost / distanceNum;
    const nmpg = speedNum / burnNum;
    return {
      time: Math.round(time * 10) / 10,
      fuel: Math.round(fuel * 10) / 10,
      cost: Math.round(cost * 100) / 100,
      costPerNm: Math.round(costPerNm * 100) / 100,
      nmpg: Math.round(nmpg * 10) / 10,
    };
  }, [burnNum, speedNum, distanceNum, priceNum]);

  function applyPreset(p: BoatPreset) {
    setBurn(String(p.burn));
    setSpeed(String(p.speed));
    setActivePreset(p.id);
  }

  return (
    <>
      {/* Header */}
      <header className="mb-8">
        <div className="flex items-center justify-between gap-4">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
            <Fuel className="h-3.5 w-3.5" />
            Interactive tool
          </p>
          <PrintToolButton label="Print" />
        </div>
        <h1 className="heading-underline mt-2 font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Boat fuel cost estimator
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Plan your next trip with realistic fuel numbers. Enter your
          boat&apos;s burn rate, cruise speed, trip distance, and local fuel
          price — get gallons needed, total cost, time underway, and
          efficiency in nautical miles per gallon.
        </p>
      </header>

      {/* Boat type presets */}
      <div className="mb-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Quick presets
        </p>
        <div className="grid gap-3 sm:grid-cols-3">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => applyPreset(p)}
              aria-pressed={activePreset === p.id}
              className={cn(
                "group flex flex-col items-start gap-1 rounded-2xl border-2 p-3 text-left transition-all",
                activePreset === p.id
                  ? "border-primary bg-primary/5 shadow-sm"
                  : "border-border bg-card hover:border-primary/30",
              )}
            >
              <span className="flex items-center gap-1.5 font-serif text-sm font-bold text-foreground">
                <Ship className="h-4 w-4 text-primary" />
                {p.label}
              </span>
              <span className="text-xs text-muted-foreground">{p.description}</span>
              <span className="mt-1 text-xs font-medium text-foreground">
                {p.burn} GPH @ {p.speed} kn
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Calculator card */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-serif text-xl">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Fuel className="h-5 w-5" />
            </span>
            Trip fuel estimator
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Adjust any field after picking a preset. All calculations update
            live.
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="burn" className="flex items-center gap-2">
                <Fuel className="h-4 w-4 text-primary" />
                Fuel burn rate — GPH
              </Label>
              <Input
                id="burn"
                type="number"
                value={burn}
                onChange={(e) => {
                  setBurn(e.target.value);
                  setActivePreset(null);
                }}
                placeholder="e.g. 6"
                min="0.1"
                step="0.1"
                className="h-12 text-base"
              />
              <p className="text-xs text-muted-foreground">
                Gallons per hour at your cruising throttle, not WOT.
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="speed" className="flex items-center gap-2">
                <Gauge className="h-4 w-4 text-primary" />
                Cruise speed — knots
              </Label>
              <Input
                id="speed"
                type="number"
                value={speed}
                onChange={(e) => {
                  setSpeed(e.target.value);
                  setActivePreset(null);
                }}
                placeholder="e.g. 25"
                min="1"
                step="0.1"
                className="h-12 text-base"
              />
              <p className="text-xs text-muted-foreground">
                Comfortable cruise speed — typically best-economy throttle.
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="distance" className="flex items-center gap-2">
                <Route className="h-4 w-4 text-primary" />
                Trip distance — nautical miles
              </Label>
              <Input
                id="distance"
                type="number"
                value={distance}
                onChange={(e) => setDistance(e.target.value)}
                placeholder="e.g. 40"
                min="0.1"
                step="0.1"
                className="h-12 text-base"
              />
              <p className="text-xs text-muted-foreground">
                One-way or round-trip distance to estimate.
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="price" className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-primary" />
                Fuel price — $/gal
              </Label>
              <Input
                id="price"
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="e.g. 4.50"
                min="0.01"
                step="0.01"
                className="h-12 text-base"
              />
              <p className="text-xs text-muted-foreground">
                Marine fuel prices often run higher than roadside.
              </p>
            </div>
          </div>

          {result && (
            <div className="fade-up mt-6">
              {/* Headline result */}
              <div className="rounded-xl border-2 border-primary/30 bg-primary/5 p-5">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-serif text-4xl font-bold text-primary sm:text-5xl">
                    ${result.cost.toFixed(2)}
                  </span>
                  <span className="text-lg font-medium text-muted-foreground">
                    total trip fuel cost
                  </span>
                </div>
                <p className="mt-2 font-mono text-xs text-muted-foreground">
                  cost = (distance / speed) × burn × price = ({distanceNum} / {speedNum}) × {burnNum} × ${priceNum}
                </p>
              </div>

              {/* Secondary metrics */}
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <Metric
                  icon={Fuel}
                  label="Fuel needed"
                  value={`${result.fuel} gal`}
                />
                <Metric
                  icon={Clock}
                  label="Trip time"
                  value={`${result.time} h`}
                />
                <Metric
                  icon={Route}
                  label="Cost per nm"
                  value={`$${result.costPerNm.toFixed(2)}`}
                />
                <Metric
                  icon={Gauge}
                  label="Efficiency"
                  value={`${result.nmpg} NMPG`}
                />
              </div>

              <p className="mt-4 text-sm leading-relaxed text-foreground/80">
                A {distanceNum} nm trip at {speedNum} knots in a boat burning{" "}
                {burnNum} GPH will take about{" "}
                <strong>{result.time} hours</strong> underway, consume{" "}
                <strong>{result.fuel} gallons</strong> of fuel, and cost{" "}
                <strong>${result.cost.toFixed(2)}</strong> at{" "}
                ${priceNum}/gal. That works out to{" "}
                <strong>{result.nmpg} nautical miles per gallon</strong> and{" "}
                <strong>${result.costPerNm.toFixed(2)} per nautical
                mile</strong>. Plan a 20–30% reserve for current, wind, and
                detours.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Educational note */}
      <Card className="mt-8 border-primary/20 bg-primary/5">
        <CardContent className="p-5">
          <div className="flex gap-3">
            <Info className="h-5 w-5 shrink-0 text-primary" />
            <div>
              <h3 className="font-serif text-sm font-bold text-foreground">
                Reading your fuel numbers
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Most planing boats hit their best economy just after getting on
                plane — usually mid-throttle. Pushing the last few knots
                toward wide-open throttle can double fuel burn for a marginal
                speed gain. <strong>NMPG</strong> (nautical miles per gallon)
                is the most useful figure for comparing boats and throttle
                settings: higher is better. On long trips, plan to arrive with{" "}
                <strong>one-third of your fuel still in the tank</strong> —
                the old &quot;thirds rule&quot; (a third out, a third back, a
                third reserve) still applies. Always recheck burn numbers
                after prop or load changes; an under-propped or overloaded
                boat burns far more than the brochure figure.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
}

function Metric({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-lg border border-border bg-card p-3">
      <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        <Icon className="h-3.5 w-3.5 text-primary" />
        {label}
      </p>
      <p className="mt-1 font-serif text-2xl font-bold text-foreground">
        {value}
      </p>
    </div>
  );
}
