"use client";

import { Printer } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * PrintToolButton — triggers window.print() for tool pages (compare, finder, quiz).
 * Mark with data-print-hide so the article print stylesheet hides it.
 * Client component because it needs the onClick browser API.
 */
export function PrintToolButton({ label = "Print" }: { label?: string }) {
  return (
    <Button
      variant="outline"
      size="sm"
      className="gap-1.5 rounded-full"
      data-print-hide
      onClick={() => {
        if (typeof window !== "undefined") window.print();
      }}
    >
      <Printer className="h-4 w-4" />
      <span className="hidden sm:inline">{label}</span>
    </Button>
  );
}
