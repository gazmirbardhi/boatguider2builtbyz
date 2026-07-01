"use client";

import { Printer } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * PrintButton — triggers window.print() for the current article.
 * Client component because it needs the onClick browser API.
 */
export function PrintButton() {
  return (
    <Button
      variant="outline"
      size="sm"
      className="gap-1.5 rounded-full"
      aria-label="Print article"
      onClick={() => {
        if (typeof window !== "undefined") window.print();
      }}
    >
      <Printer className="h-4 w-4" />
      <span className="hidden sm:inline">Print</span>
    </Button>
  );
}
