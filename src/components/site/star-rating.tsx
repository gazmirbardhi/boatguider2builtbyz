import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  rating: number;
  /** Size in pixels (default 16) */
  size?: number;
  className?: string;
  /** Show the numeric rating next to the stars */
  showNumber?: boolean;
}

/**
 * StarRating — displays 5 stars with the filled portion matching the rating.
 * Supports half-star display for ratings like 4.5.
 */
export function StarRating({ rating, size = 16, className, showNumber = false }: StarRatingProps) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.25 && rating % 1 < 0.75;
  const roundedUp = rating % 1 >= 0.75;

  return (
    <span
      className={cn("inline-flex items-center gap-0.5", className)}
      aria-label={`${rating} out of 5 stars`}
      role="img"
    >
      {Array.from({ length: 5 }, (_, i) => {
        const isFull = i < fullStars || (roundedUp && i === fullStars);
        const isHalf = !isFull && hasHalf && i === fullStars;
        return (
          <span
            key={i}
            className="relative inline-block"
            style={{ width: size, height: size }}
          >
            {/* Background star (empty) */}
            <Star
              className="absolute inset-0 text-muted-foreground/30"
              style={{ width: size, height: size }}
              fill="currentColor"
              aria-hidden="true"
            />
            {/* Filled star (full or half) */}
            {isFull && (
              <Star
                className="absolute inset-0 text-amber-500"
                style={{ width: size, height: size }}
                fill="currentColor"
                aria-hidden="true"
              />
            )}
            {isHalf && (
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: size / 2 }}
              >
                <Star
                  className="text-amber-500"
                  style={{ width: size, height: size }}
                  fill="currentColor"
                  aria-hidden="true"
                />
              </span>
            )}
          </span>
        );
      })}
      {showNumber && (
        <span className="ml-1.5 text-sm font-semibold text-foreground">{rating.toFixed(1)}</span>
      )}
    </span>
  );
}
