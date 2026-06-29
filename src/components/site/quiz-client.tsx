"use client";

import * as React from "react";
import Link from "next/link";
import {
  Brain,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Trophy,
  BookOpen,
  Sparkles,
} from "lucide-react";
import { glossaryTerms, termToSlug, type GlossaryTerm } from "@/lib/glossary";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PrintToolButton } from "@/components/site/print-tool-button";
import { cn } from "@/lib/utils";

const QUESTIONS_PER_QUIZ = 10;
const OPTIONS_PER_QUESTION = 4;
const STORAGE_KEY = "boatguider:quiz-best";

interface QuizQuestion {
  term: GlossaryTerm;
  options: GlossaryTerm[];
  correctIndex: number;
}

/** Fisher-Yates shuffle (deterministic-friendly) */
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Generate a set of quiz questions from the glossary */
function generateQuiz(): QuizQuestion[] {
  const pool = shuffle(glossaryTerms);
  const questions: QuizQuestion[] = [];
  // Pick terms with definitions long enough to be meaningful
  const usable = pool.filter((t) => t.definition.length > 30);
  for (let i = 0; i < Math.min(QUESTIONS_PER_QUIZ, usable.length); i++) {
    const term = usable[i];
    // Pick 3 distractors — prefer same-category for harder questions
    const sameCategory = usable.filter(
      (t) => t.term !== term.term && t.category === term.category,
    );
    const otherCategory = usable.filter(
      (t) => t.term !== term.term && t.category !== term.category,
    );
    const distractors = [...shuffle(sameCategory).slice(0, 2), ...shuffle(otherCategory).slice(0, 1)];
    const options = shuffle([term, ...distractors]);
    const correctIndex = options.findIndex((o) => o.term === term.term);
    questions.push({ term, options, correctIndex });
  }
  return questions;
}

/**
 * QuizClient — interactive nautical vocabulary quiz.
 * Shows a definition, asks the user to pick the correct term.
 * Tracks score, shows explanations, and saves best score to localStorage.
 */
export function QuizClient() {
  const [questions, setQuestions] = React.useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [selectedAnswer, setSelectedAnswer] = React.useState<number | null>(null);
  const [answers, setAnswers] = React.useState<boolean[]>([]);
  const [showResults, setShowResults] = React.useState(false);
  const [bestScore, setBestScore] = React.useState<number | null>(null);
  const [started, setStarted] = React.useState(false);

  // Load best score on mount
  React.useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setBestScore(parseInt(saved, 10));
    } catch { /* ignore */ }
  }, []);

  const startQuiz = () => {
    setQuestions(generateQuiz());
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setAnswers([]);
    setShowResults(false);
    setStarted(true);
  };

  const selectAnswer = (index: number) => {
    if (selectedAnswer !== null) return; // Lock after first selection
    setSelectedAnswer(index);
    const correct = index === questions[currentIndex].correctIndex;
    setAnswers((prev) => [...prev, correct]);
  };

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1);
      setSelectedAnswer(null);
    } else {
      // Quiz complete
      setShowResults(true);
      const score = answers.filter(Boolean).length;
      if (bestScore === null || score > bestScore) {
        setBestScore(score);
        try {
          localStorage.setItem(STORAGE_KEY, String(score));
        } catch { /* ignore */ }
      }
    }
  };

  // Start screen
  if (!started) {
    return (
      <div className="text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <Brain className="h-8 w-8" />
        </span>
        <p className="mt-4 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
          <Sparkles className="h-3.5 w-3.5" />
          Interactive tool
        </p>
        <h1 className="heading-underline heading-underline-center mt-2 inline-block font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Nautical vocabulary quiz
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
          Test your marine knowledge with {QUESTIONS_PER_QUIZ} multiple-choice questions.
          We'll show you a definition — you pick the correct term.
        </p>

        {/* Stats */}
        <div className="mx-auto mt-8 flex max-w-md items-center justify-center gap-6">
          <div className="text-center">
            <p className="font-serif text-3xl font-bold text-foreground">{QUESTIONS_PER_QUIZ}</p>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Questions</p>
          </div>
          <div className="h-12 w-px bg-border" />
          <div className="text-center">
            <p className="font-serif text-3xl font-bold text-foreground">{glossaryTerms.length}+</p>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Terms</p>
          </div>
          {bestScore !== null && (
            <>
              <div className="h-12 w-px bg-border" />
              <div className="text-center">
                <p className="font-serif text-3xl font-bold text-accent">{bestScore}/{QUESTIONS_PER_QUIZ}</p>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">Your best</p>
              </div>
            </>
          )}
        </div>

        <Button onClick={startQuiz} size="lg" className="mt-8 gap-2 rounded-full">
          <Brain className="h-5 w-5" />
          Start quiz
        </Button>
      </div>
    );
  }

  // Results screen
  if (showResults) {
    const score = answers.filter(Boolean).length;
    const percentage = Math.round((score / questions.length) * 100);
    const isPassing = percentage >= 70;
    const isPerfect = score === questions.length;

    return (
      <div className="text-center fade-up">
        <span className={cn(
          "mx-auto flex h-20 w-20 items-center justify-center rounded-2xl",
          isPerfect ? "bg-accent/15 text-accent" : isPassing ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" : "bg-muted text-muted-foreground",
        )}>
          {isPerfect ? <Trophy className="h-10 w-10" /> : <Brain className="h-10 w-10" />}
        </span>

        <h1 className="mt-4 font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          {isPerfect ? "Perfect score!" : isPassing ? "Well done!" : "Keep studying!"}
        </h1>

        <p className="mt-3 text-lg text-muted-foreground">
          You scored{" "}
          <span className="font-bold text-foreground">{score} out of {questions.length}</span>{" "}
          ({percentage}%)
        </p>

        {/* Best score badge */}
        {bestScore !== null && score >= bestScore && score > 0 && (
          <Badge className="mt-3 gap-1 bg-accent text-accent-foreground">
            <Trophy className="h-3 w-3" />
            New best score!
          </Badge>
        )}

        {/* Answer review */}
        <div className="mt-10 space-y-3 text-left">
          <h2 className="font-serif text-lg font-bold text-foreground">Review your answers</h2>
          {questions.map((q, i) => {
            const wasCorrect = answers[i];
            return (
              <div
                key={i}
                className={cn(
                  "rounded-xl border p-4",
                  wasCorrect
                    ? "border-emerald-500/30 bg-emerald-500/5"
                    : "border-red-500/30 bg-red-500/5",
                )}
              >
                <div className="flex items-start gap-3">
                  {wasCorrect ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-muted-foreground">Q{i + 1}. {q.term.definition.slice(0, 100)}…</p>
                    <p className="mt-1 text-sm">
                      <span className="font-semibold text-foreground">{q.term.term}</span>
                      {!wasCorrect && (
                        <span className="text-muted-foreground"> — correct answer</span>
                      )}
                    </p>
                  </div>
                  <Link
                    href={`/glossary/${termToSlug(q.term.term)}`}
                    className="shrink-0 text-xs font-medium text-primary hover:underline"
                  >
                    Learn more
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3" data-quiz-hide>
          <Button onClick={startQuiz} size="lg" className="gap-2 rounded-full">
            <RotateCcw className="h-4 w-4" />
            Try again
          </Button>
          <PrintToolButton label="Print score card" />
          <Button asChild variant="outline" size="lg" className="gap-2 rounded-full">
            <Link href="/glossary">
              <BookOpen className="h-4 w-4" />
              Study the glossary
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  // Quiz in progress
  const current = questions[currentIndex];
  if (!current) return null;
  const progress = ((currentIndex) / questions.length) * 100;
  const hasAnswered = selectedAnswer !== null;

  return (
    <div>
      {/* Header */}
      <div className="mb-8 text-center">
        <p className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
          <Brain className="h-3.5 w-3.5" />
          Nautical vocabulary quiz
        </p>
        <h1 className="mt-1 font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Question {currentIndex + 1} of {questions.length}
        </h1>
      </div>

      {/* Progress bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>
            Score: {answers.filter(Boolean).length}/{currentIndex}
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

      {/* Question */}
      <div key={currentIndex} className="fade-up">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            What term matches this definition?
          </p>
          <p className="mt-3 font-serif text-xl font-medium leading-relaxed text-foreground sm:text-2xl">
            {current.term.definition}
          </p>
          <Badge variant="outline" className="mt-3 text-[10px] uppercase">
            {current.term.category}
          </Badge>
        </div>

        {/* Options */}
        <div className="mt-6 grid gap-3">
          {current.options.map((option, i) => {
            const isCorrect = i === current.correctIndex;
            const isSelected = selectedAnswer === i;
            const showCorrect = hasAnswered && isCorrect;
            const showWrong = hasAnswered && isSelected && !isCorrect;

            return (
              <button
                key={option.term}
                type="button"
                onClick={() => selectAnswer(i)}
                disabled={hasAnswered}
                className={cn(
                  "group flex items-center justify-between gap-3 rounded-xl border-2 p-4 text-left transition-all",
                  !hasAnswered && "border-border bg-card hover:border-primary/40 hover:bg-muted/30 cursor-pointer",
                  showCorrect && "border-emerald-500 bg-emerald-500/5",
                  showWrong && "border-red-500 bg-red-500/5",
                  hasAnswered && !showCorrect && !showWrong && "border-border bg-card opacity-60",
                )}
              >
                <span className={cn(
                  "font-serif text-base font-semibold",
                  showCorrect ? "text-emerald-700 dark:text-emerald-400" : "text-foreground",
                  showWrong && "text-red-700 dark:text-red-400",
                )}>
                  {option.term}
                </span>
                {showCorrect && <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />}
                {showWrong && <XCircle className="h-5 w-5 text-red-600 dark:text-red-400" />}
              </button>
            );
          })}
        </div>

        {/* Next button */}
        {hasAnswered && (
          <div className="mt-6 flex justify-end fade-up">
            <Button onClick={nextQuestion} className="gap-2 rounded-full">
              {currentIndex < questions.length - 1 ? "Next question" : "See results"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
