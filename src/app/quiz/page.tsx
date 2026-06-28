import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { QuizClient } from "@/components/site/quiz-client";
import { buildBreadcrumbLd, JsonLd } from "@/components/site/json-ld";

export const metadata: Metadata = {
  title: "Nautical Vocabulary Quiz — Test Your Marine Knowledge",
  description: `Test your nautical vocabulary with ${siteConfig.brand.name}'s interactive quiz. 10 multiple-choice questions covering navigation, seamanship, equipment, safety, and construction terms.`,
  alternates: { canonical: "/quiz" },
  openGraph: {
    title: `Nautical Vocabulary Quiz | ${siteConfig.brand.name}`,
    description: `10 questions to test your marine knowledge.`,
    url: `${siteConfig.brand.url}/quiz`,
  },
};

// Static route — NO edge runtime. Quiz logic is client-side.
export default function QuizPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <JsonLd
        data={buildBreadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Quiz", path: "/quiz" },
        ])}
      />
      <QuizClient />
    </div>
  );
}
