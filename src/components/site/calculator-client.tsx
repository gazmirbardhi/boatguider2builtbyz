"use client";

import * as React from "react";
import Link from "next/link";
import { Calculator, Gauge, Weight, Ruler, Ship, Info, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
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
import { cn } from "@/lib/utils";

/**
 * CalculatorClient — interactive boat performance calculator.
 * Estimates hull speed, planing speed, and required horsepower using
 * standard naval architecture formulas.
 */

type CalcType = "hull-speed" | "planing-speed" | "required-hp";

const CALC_TYPES: { id: CalcType; label: string; description: string; icon: React.ElementType }[] = [
  {
    id: "hull-speed",
    label: "Hull Speed",
    description: "Theoretical max speed of a displacement hull",
    icon: Ship,
  },
  {
    id: "planing-speed",
    label: "Planing Speed",
    description: "Speed at which a planing hull lifts onto plane",
    icon: Gauge,
  },
  {
    id: "required-hp",
    label: "Required HP",
    description: "Horsepower needed to reach a target speed",
    icon: Weight,
  },
];

export function CalculatorClient() {
  const [calcType, setCalcType] = React.useState<CalcType>("hull-speed");
  // Hull speed inputs
  const [lwl, setLwl] = React.useState(""); // length at waterline (ft)
  // Planing speed inputs
  const [weight, setWeight] = React.useState(""); // lbs
  const [hp, setHp] = React.useState(""); // horsepower
  // Required HP inputs
  const [targetSpeed, setTargetSpeed] = React.useState(""); // knots
  const [reqWeight, setReqWeight] = React.useState(""); // lbs
  const [reqLwl, setReqLwl] = React.useState(""); // ft

  // Hull Speed = 1.34 × √LWL
  const hullSpeed = React.useMemo(() => {
    const l = parseFloat(lwl);
    if (!l || l <= 0) return null;
    return 1.34 * Math.sqrt(l);
  }, [lwl]);

  // Planing speed (Crouch's formula): Speed = C × √(HP / Weight) × √(Weight)
  // Simplified: Speed (mph) = C × √(HP / Weight × 1000), where C depends on hull type
  // We use: Speed (knots) ≈ 2.5 × √(HP / (Weight / 1000)) for typical planing hulls
  const planingSpeed = React.useMemo(() => {
    const w = parseFloat(weight);
    const h = parseFloat(hp);
    if (!w || !h || w <= 0 || h <= 0) return null;
    // Crouch's formula: mph = C × sqrt(HP / (displacement/1000))
    // C = 180 for typical planing hull, 200 for high-performance, 150 for heavy
    const c = 180;
    const mph = c * Math.sqrt(h / (w / 1000));
    return mph * 0.868976; // convert mph to knots
  }, [weight, hp]);

  // Required HP: HP = Weight × (Speed / C)² / 1000
  const requiredHp = React.useMemo(() => {
    const w = parseFloat(reqWeight);
    const s = parseFloat(targetSpeed);
    if (!w || !s || w <= 0 || s <= 0) return null;
    const mph = s / 0.868976; // convert knots to mph
    const c = 180;
    const hp = w * Math.pow(mph / c, 2) / 1000;
    return hp;
  }, [reqWeight, targetSpeed]);

  return (
    <>
      {/* Header */}
      <header className="mb-8">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
          <Calculator className="h-3.5 w-3.5" />
          Interactive tool
        </p>
        <h1 className="heading-underline mt-2 font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Boat performance calculator
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Estimate your boat's hull speed, planing speed, and required horsepower
          using standard naval architecture formulas. Results are theoretical —
          actual performance depends on hull condition, trim, and sea state.
        </p>
      </header>

      {/* Calculator type selector */}
      <div className="mb-8 grid gap-3 sm:grid-cols-3">
        {CALC_TYPES.map(({ id, label, description, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setCalcType(id)}
            className={cn(
              "group flex flex-col items-start gap-2 rounded-2xl border-2 p-4 text-left transition-all",
              calcType === id
                ? "border-primary bg-primary/5 shadow-sm"
                : "border-border bg-card hover:border-primary/30",
            )}
            aria-pressed={calcType === id}
          >
            <span className={cn(
              "flex h-9 w-9 items-center justify-center rounded-lg transition-colors",
              calcType === id ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
            )}>
              <Icon className="h-4 w-4" />
            </span>
            <span className="font-serif text-sm font-bold text-foreground">{label}</span>
            <span className="text-xs text-muted-foreground">{description}</span>
          </button>
        ))}
      </div>

      {/* Calculator panels */}
      {calcType === "hull-speed" && (
        <CalcCard
          title="Hull Speed Calculator"
          subtitle="The theoretical maximum speed of a displacement hull. Planing hulls can exceed this."
          icon={Ship}
        >
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="lwl" className="flex items-center gap-2">
                <Ruler className="h-4 w-4 text-primary" />
                Length at Waterline (LWL) — feet
              </Label>
              <Input
                id="lwl"
                type="number"
                value={lwl}
                onChange={(e) => setLwl(e.target.value)}
                placeholder="e.g. 20"
                min="1"
                step="0.1"
                className="h-12 text-base"
              />
              <p className="text-xs text-muted-foreground">
                The length of the boat at the waterline, not the overall length (LOA).
                Typically 5-10% shorter than LOA.
              </p>
            </div>
            {hullSpeed !== null && (
              <ResultCard
                value={hullSpeed.toFixed(1)}
                unit="knots"
                formula="Hull Speed = 1.34 × √LWL"
                explanation={`A boat with ${lwl} ft at the waterline has a theoretical hull speed of ${hullSpeed.toFixed(1)} knots (${(hullSpeed * 1.151).toFixed(1)} mph). Displacement hulls cannot exceed this; planing hulls can.`}
              />
            )}
          </div>
        </CalcCard>
      )}

      {calcType === "planing-speed" && (
        <CalcCard
          title="Planing Speed Estimator"
          subtitle="Estimates top speed of a planing hull using Crouch's formula."
          icon={Gauge}
        >
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="weight" className="flex items-center gap-2">
                  <Weight className="h-4 w-4 text-primary" />
                  Boat Weight (rigged) — lbs
                </Label>
                <Input
                  id="weight"
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder="e.g. 3000"
                  min="100"
                  className="h-12 text-base"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="hp" className="flex items-center gap-2">
                  <Gauge className="h-4 w-4 text-primary" />
                  Engine Horsepower
                </Label>
                <Input
                  id="hp"
                  type="number"
                  value={hp}
                  onChange={(e) => setHp(e.target.value)}
                  placeholder="e.g. 200"
                  min="1"
                  className="h-12 text-base"
                />
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              Weight should include boat, engine, fuel, gear, and passengers.
              Crouch's constant (180) is for typical planing hulls.
            </p>
            {planingSpeed !== null && (
              <ResultCard
                value={planingSpeed.toFixed(1)}
                unit="knots"
                formula="Speed = C × √(HP / (Weight/1000))"
                explanation={`A ${weight} lb boat with ${hp} HP should reach approximately ${planingSpeed.toFixed(1)} knots (${(planingSpeed * 1.151).toFixed(1)} mph) at top speed. Actual speed varies ±15% based on hull design, trim, and water conditions.`}
              />
            )}
          </div>
        </CalcCard>
      )}

      {calcType === "required-hp" && (
        <CalcCard
          title="Required Horsepower Calculator"
          subtitle="How much horsepower do you need to reach a target speed?"
          icon={Weight}
        >
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="reqWeight" className="flex items-center gap-2">
                  <Weight className="h-4 w-4 text-primary" />
                  Boat Weight (rigged) — lbs
                </Label>
                <Input
                  id="reqWeight"
                  type="number"
                  value={reqWeight}
                  onChange={(e) => setReqWeight(e.target.value)}
                  placeholder="e.g. 3000"
                  min="100"
                  className="h-12 text-base"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="targetSpeed" className="flex items-center gap-2">
                  <Gauge className="h-4 w-4 text-primary" />
                  Target Speed — knots
                </Label>
                <Input
                  id="targetSpeed"
                  type="number"
                  value={targetSpeed}
                  onChange={(e) => setTargetSpeed(e.target.value)}
                  placeholder="e.g. 30"
                  min="1"
                  className="h-12 text-base"
                />
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              Add 10-20% safety margin for real-world conditions (waves, growth, extra gear).
            </p>
            {requiredHp !== null && (
              <ResultCard
                value={String(Math.ceil(requiredHp / 10) * 10)}
                unit="HP (recommended)"
                formula="HP = Weight × (Speed / C)² / 1000"
                explanation={`To reach ${targetSpeed} knots in a ${reqWeight} lb boat, you need approximately ${Math.ceil(requiredHp)} HP. We recommend rounding up to ${Math.ceil(requiredHp / 10) * 10} HP for a safety margin. Add 20% more if running in saltwater with growth.`}
              />
            )}
          </div>
        </CalcCard>
      )}

      {/* Educational note */}
      <Card className="mt-8 border-primary/20 bg-primary/5">
        <CardContent className="p-5">
          <div className="flex gap-3">
            <Info className="h-5 w-5 shrink-0 text-primary" />
            <div>
              <h3 className="font-serif text-sm font-bold text-foreground">About these formulas</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                These calculations use standard naval architecture formulas (Froude number for hull speed,
                Crouch's formula for planing speed). They provide theoretical estimates — actual performance
                depends on hull condition, bottom paint, trim, sea state, and propeller selection. For
                precise calculations, consult a naval architect.
              </p>
              <Button asChild variant="ghost" size="sm" className="mt-3 gap-1 px-0">
                <Link href="/glossary/hull-speed">
                  Learn more about hull speed
                </Link>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
}

function CalcCard({
  title,
  subtitle,
  icon: Icon,
  children,
}: {
  title: string;
  subtitle: string;
  icon: React.ElementType;
  children: React.ReactNode;
}) {
  return (
    <Card className="border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-serif text-xl">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Icon className="h-5 w-5" />
          </span>
          {title}
        </CardTitle>
        <p className="text-sm text-muted-foreground">{subtitle}</p>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

function ResultCard({
  value,
  unit,
  formula,
  explanation,
}: {
  value: string;
  unit: string;
  formula: string;
  explanation: string;
}) {
  return (
    <div className="fade-up rounded-xl border-2 border-primary/30 bg-primary/5 p-5">
      <div className="flex items-baseline gap-2">
        <span className="font-serif text-4xl font-bold text-primary sm:text-5xl">{value}</span>
        <span className="text-lg font-medium text-muted-foreground">{unit}</span>
      </div>
      <p className="mt-2 font-mono text-xs text-muted-foreground">{formula}</p>
      <p className="mt-3 text-sm leading-relaxed text-foreground/80">{explanation}</p>
    </div>
  );
}
