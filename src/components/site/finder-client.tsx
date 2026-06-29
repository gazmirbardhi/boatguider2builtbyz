"use client";

import * as React from "react";
import Link from "next/link";
import {
  Waves,
  Ship,
  Users,
  DollarSign,
  Anchor,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Compass,
  Trophy,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { boats, getAllBoats, formatPrice, type BoatSpec } from "@/lib/boats";
import { Button } from "@/components/ui/button";
import { PrintToolButton } from "@/components/site/print-tool-button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

/** A single quiz question */
interface Question {
  id: string;
  question: string;
  subtitle?: string;
  icon: React.ElementType;
  options: {
    id: string;
    label: string;
    description?: string;
    icon?: React.ElementType;
    /** Filter/scoring function applied to the boat list */
    filter?: (b: BoatSpec) => boolean;
    /** Score boost for matching boats */
    score?: (b: BoatSpec) => number;
  }[];
}

const QUESTIONS: Question[] = [
  {
    id: "water",
    question: "Where will you do most of your boating?",
    subtitle: "This determines hull material, corrosion resistance, and trailer needs.",
    icon: Waves,
    options: [
      {
        id: "saltwater",
        label: "Saltwater / coastal",
        description: "Ocean, bays, inlets — saltwater requires corrosion-resistant hardware",
        icon: Anchor,
        filter: (b) => b.saltwater,
        score: () => 50,
      },
      {
        id: "freshwater",
        label: "Freshwater / lakes",
        description: "Lakes, rivers, reservoirs — no corrosion concerns, lighter boats OK",
        score: (b) => (b.saltwater ? -5 : 10),
      },
      {
        id: "both",
        label: "Both — I trailer between them",
        description: "Need a boat that works in both environments",
        score: (b) => (b.saltwater ? 20 : 5),
      },
    ],
  },
  {
    id: "activity",
    question: "What's your primary activity?",
    subtitle: "We'll match hull type and features to how you'll use the boat.",
    icon: Ship,
    options: [
      {
        id: "fishing",
        label: "Fishing",
        description: "Casting decks, livewells, rod storage",
        score: (b) => {
          let s = 0;
          if (b.type === "center-console") s += 80;
          if (b.type === "skiff") s += 70;
          if (b.bestFor.some((u) => /fish/i.test(u))) s += 30;
          return s;
        },
      },
      {
        id: "cruising",
        label: "Day cruising & sandbars",
        description: "Comfortable seating, swim platforms, shade",
        score: (b) => {
          let s = 0;
          if (b.type === "bowrider") s += 60;
          if (b.type === "pontoon") s += 80;
          if (b.bestFor.some((u) => /cruis|sandbar|day/i.test(u))) s += 30;
          return s;
        },
      },
      {
        id: "watersports",
        label: "Watersports",
        description: "Wakeboarding, surfing, skiing — needs inboard + tower",
        score: (b) => {
          let s = 0;
          if (b.type === "bowrider" && b.maxHp >= 300) s += 90;
          if (b.bestFor.some((u) => /wake|ski|watersport/i.test(u))) s += 40;
          return s;
        },
      },
      {
        id: "overnight",
        label: "Overnight cruising",
        description: "Cabin, head, galley — multi-day trips",
        score: (b) => {
          let s = 0;
          if (b.type === "cruiser") s += 100;
          if (b.bestFor.some((u) => /overnight|cruis/i.test(u))) s += 30;
          return s;
        },
      },
    ],
  },
  {
    id: "passengers",
    question: "How many people, typically?",
    subtitle: "Capacity affects both safety and comfort — bigger isn't always better.",
    icon: Users,
    options: [
      {
        id: "small",
        label: "2-4 people",
        description: "Couples or small families",
        score: (b) => {
          if (b.capacity <= 6) return 40;
          if (b.capacity <= 8) return 20;
          return -10;
        },
      },
      {
        id: "medium",
        label: "5-8 people",
        description: "Standard family + friends",
        score: (b) => {
          if (b.capacity >= 6 && b.capacity <= 8) return 50;
          return 10;
        },
      },
      {
        id: "large",
        label: "9+ people",
        description: "Large groups, parties, extended family",
        score: (b) => {
          if (b.capacity >= 10) return 70;
          if (b.capacity >= 8) return 30;
          return -20;
        },
      },
    ],
  },
  {
    id: "budget",
    question: "What's your budget (rigged, ready to launch)?",
    subtitle: "Includes trailer, motor, and basic safety gear. Be realistic.",
    icon: DollarSign,
    options: [
      {
        id: "budget",
        label: "Under $40,000",
        description: "Entry-level — often used or smaller new boats",
        filter: (b) => b.price <= 40000,
      },
      {
        id: "mid",
        label: "$40,000 – $70,000",
        description: "Mid-range new boats, well-equipped",
        filter: (b) => b.price > 40000 && b.price <= 70000,
      },
      {
        id: "premium",
        label: "$70,000 – $120,000",
        description: "Premium brands and larger models",
        filter: (b) => b.price > 70000 && b.price <= 120000,
      },
      {
        id: "any",
        label: "Show me everything",
        description: "Budget isn't the primary constraint",
      },
    ],
  },
  {
    id: "experience",
    question: "What's your boating experience?",
    subtitle: "Beginners benefit from forgiving, easy-to-handle boats.",
    icon: Compass,
    options: [
      {
        id: "beginner",
        label: "First-time boat owner",
        description: "I'm new to boating — I want something easy",
        score: (b) => {
          let s = 0;
          if (b.loa <= 20) s += 30;
          if (b.bestFor.some((u) => /first|beginner/i.test(u))) s += 40;
          if (b.weight <= 3000) s += 20;
          return s;
        },
      },
      {
        id: "intermediate",
        label: "Some experience",
        description: "I've owned or operated boats before",
        score: () => 10,
      },
      {
        id: "expert",
        label: "Experienced captain",
        description: "I can handle larger, more complex boats",
        score: (b) => {
          let s = 0;
          if (b.loa >= 21) s += 20;
          if (b.maxHp >= 200) s += 20;
          return s;
        },
      },
    ],
  },
];

/**
 * FinderClient — multi-step boat recommendation quiz.
 * Asks 5 questions, scores each boat, and shows top 3 matches with reasoning.
 */
export function FinderClient() {
  const [step, setStep] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<string, string>>({});
  const [showResults, setShowResults] = React.useState(false);

  const currentQuestion = QUESTIONS[step];
  const isLastQuestion = step === QUESTIONS.length - 1;

  const selectOption = (questionId: string, optionId: string) => {
    const newAnswers = { ...answers, [questionId]: optionId };
    setAnswers(newAnswers);
    // Auto-advance after a short delay for visual feedback
    setTimeout(() => {
      if (isLastQuestion) {
        setShowResults(true);
      } else {
        setStep((s) => s + 1);
      }
    }, 250);
  };

  const goBack = () => {
    if (step > 0) setStep((s) => s - 1);
    if (showResults) {
      setShowResults(false);
      setStep(QUESTIONS.length - 1);
    }
  };

  const restart = () => {
    setAnswers({});
    setStep(0);
    setShowResults(false);
  };

  // Calculate recommendations
  const recommendations = React.useMemo(() => {
    if (!showResults) return [];
    let candidates = [...boats];

    // Apply filters first (hard constraints)
    for (const q of QUESTIONS) {
      const answerId = answers[q.id];
      if (!answerId) continue;
      const option = q.options.find((o) => o.id === answerId);
      if (option?.filter) {
        candidates = candidates.filter(option.filter);
      }
    }

    // If filters eliminated everything, fall back to all boats
    if (candidates.length === 0) candidates = [...boats];

    // Apply scoring
    const scored = candidates.map((boat) => {
      let score = 0;
      const reasons: string[] = [];
      for (const q of QUESTIONS) {
        const answerId = answers[q.id];
        if (!answerId) continue;
        const option = q.options.find((o) => o.id === answerId);
        if (option?.score) {
          const boost = option.score(boat);
          score += boost;
          if (boost > 20) {
            reasons.push(option.label);
          }
        }
      }
      return { boat, score, reasons };
    });

    return scored.sort((a, b) => b.score - a.score).slice(0, 3);
  }, [showResults, answers]);

  // Progress percentage
  const progress = showResults ? 100 : (step / QUESTIONS.length) * 100;

  return (
    <>
      {/* Header */}
      <header className="mb-8 text-center">
        <p className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
          <Sparkles className="h-3.5 w-3.5" />
          Interactive tool
        </p>
        <h1 className="heading-underline heading-underline-center mt-2 inline-block font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Boat finder
        </h1>
        <p className="mt-4 max-w-xl text-lg text-muted-foreground">
          Answer {QUESTIONS.length} quick questions and we'll match you with the right boat based on our expert reviews.
        </p>
      </header>

      {/* Progress bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>
            {showResults
              ? "Results"
              : `Question ${step + 1} of ${QUESTIONS.length}`}
          </span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted">
          <div
            className="reading-progress-fill h-full rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Quiz step */}
      {!showResults && currentQuestion && (
        <div key={currentQuestion.id} className="fade-up">
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <currentQuestion.icon className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground">
                {currentQuestion.question}
              </h2>
              {currentQuestion.subtitle && (
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {currentQuestion.subtitle}
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {currentQuestion.options.map((option) => {
              const isSelected = answers[currentQuestion.id] === option.id;
              const Icon = option.icon;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => selectOption(currentQuestion.id, option.id)}
                  className={cn(
                    "group flex items-start gap-3 rounded-2xl border-2 p-4 text-left transition-all",
                    isSelected
                      ? "border-primary bg-primary/5 shadow-md"
                      : "border-border bg-card hover:border-primary/40 hover:bg-muted/30",
                  )}
                  aria-pressed={isSelected}
                >
                  {Icon && (
                    <span
                      className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors",
                        isSelected
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary",
                      )}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block font-serif text-base font-bold text-foreground">
                      {option.label}
                    </span>
                    {option.description && (
                      <span className="mt-0.5 block text-sm text-muted-foreground">
                        {option.description}
                      </span>
                    )}
                  </span>
                  {isSelected && (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Back button */}
          {step > 0 && (
            <div className="mt-6">
              <Button variant="ghost" size="sm" onClick={goBack} className="gap-1">
                <ArrowLeft className="h-4 w-4" />
                Previous question
              </Button>
            </div>
          )}
        </div>
      )}

      {/* Results */}
      {showResults && (
        <div className="fade-up space-y-6">
          <div className="text-center">
            <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Your recommended boats
            </h2>
            <p className="mt-2 text-muted-foreground">
              Based on your answers, here are our top {recommendations.length} matches from boats we've tested.
            </p>
          </div>

          {recommendations.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-muted/20 py-12 text-center">
              <p className="text-muted-foreground">
                No matches found. Try adjusting your answers.
              </p>
              <Button onClick={restart} variant="outline" className="mt-4 gap-2">
                <RotateCcw className="h-4 w-4" />
                Start over
              </Button>
            </div>
          ) : (
            <>
              {/* Top recommendation — hero card */}
              {recommendations[0] && (
                <RecommendationCard
                  rec={recommendations[0]}
                  rank={1}
                  isTop
                />
              )}

              {/* Other recommendations */}
              {recommendations.slice(1).map((rec, i) => (
                <RecommendationCard
                  key={rec.boat.id}
                  rec={rec}
                  rank={i + 2}
                />
              ))}

              {/* Actions */}
              <div className="flex flex-wrap items-center justify-center gap-3 pt-4" data-finder-hide>
                <Button onClick={restart} variant="outline" className="gap-2 rounded-full">
                  <RotateCcw className="h-4 w-4" />
                  Retake quiz
                </Button>
                <PrintToolButton label="Print results" />
                <Button asChild className="gap-2 rounded-full">
                  <Link href="/compare">
                    <Ship className="h-4 w-4" />
                    Compare these boats
                  </Link>
                </Button>
                <Button asChild variant="ghost" className="gap-2 rounded-full">
                  <Link href="/blog?category=Guides">
                    Read buying guides
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
}

interface Recommendation {
  boat: BoatSpec;
  score: number;
  reasons: string[];
}

function RecommendationCard({
  rec,
  rank,
  isTop = false,
}: {
  rec: Recommendation;
  rank: number;
  isTop?: boolean;
}) {
  const { boat, reasons } = rec;
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border bg-card p-6 shadow-sm",
        isTop ? "border-accent/40 bg-gradient-to-br from-accent/5 to-transparent" : "border-border",
      )}
    >
      {isTop && (
        <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground shadow-md">
          <Trophy className="h-3.5 w-3.5" />
          Top match
        </div>
      )}
      <div className="flex items-start gap-4">
        <span
          className={cn(
            "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl font-serif text-xl font-bold",
            isTop
              ? "bg-accent text-accent-foreground"
              : "bg-primary/10 text-primary",
          )}
        >
          {rank}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-[10px] uppercase">
              {boat.type.replace("-", " ")}
            </Badge>
            {boat.saltwater && (
              <Badge variant="outline" className="border-primary/30 text-[10px] uppercase text-primary">
                <Anchor className="mr-1 h-2.5 w-2.5" />
                Saltwater
              </Badge>
            )}
          </div>
          <h3 className="mt-1.5 font-serif text-xl font-bold text-foreground sm:text-2xl">
            {boat.brand} {boat.model}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">{boat.verdict}</p>

          {/* Why this boat */}
          {reasons.length > 0 && (
            <div className="mt-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Why we picked this
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {reasons.map((r) => (
                  <span
                    key={r}
                    className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary"
                  >
                    <CheckCircle2 className="h-3 w-3" />
                    {r}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Quick specs */}
          <dl className="mt-4 grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
            <div className="rounded-lg bg-muted/40 px-2.5 py-1.5">
              <dt className="text-[10px] uppercase tracking-wide text-muted-foreground">LOA</dt>
              <dd className="font-semibold text-foreground">{boat.loa} ft</dd>
            </div>
            <div className="rounded-lg bg-muted/40 px-2.5 py-1.5">
              <dt className="text-[10px] uppercase tracking-wide text-muted-foreground">Capacity</dt>
              <dd className="font-semibold text-foreground">{boat.capacity} pax</dd>
            </div>
            <div className="rounded-lg bg-muted/40 px-2.5 py-1.5">
              <dt className="text-[10px] uppercase tracking-wide text-muted-foreground">Top speed</dt>
              <dd className="font-semibold text-foreground">{boat.topSpeed} kts</dd>
            </div>
            <div className="rounded-lg bg-muted/40 px-2.5 py-1.5">
              <dt className="text-[10px] uppercase tracking-wide text-muted-foreground">Price</dt>
              <dd className="font-semibold text-foreground">{formatPrice(boat.price)}</dd>
            </div>
          </dl>

          {/* Actions */}
          <div className="mt-4 flex flex-wrap gap-2">
            {boat.reviewSlug && (
              <Button asChild size="sm" className="gap-1.5 rounded-full">
                <Link href={`/blog/${boat.reviewSlug}`}>
                  Read our review
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            )}
            <Button asChild size="sm" variant="outline" className="gap-1.5 rounded-full">
              <Link href="/compare">
                <Ship className="h-3.5 w-3.5" />
                Compare
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
