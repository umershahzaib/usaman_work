import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarsProps {
  rating: number;
  reviewCount?: number;
  className?: string;
  size?: "sm" | "md";
}

export function Stars({ rating, reviewCount, className, size = "sm" }: StarsProps) {
  const icon = size === "sm" ? "h-3 w-3" : "h-4 w-4";
  return (
    <span className={cn("inline-flex items-center gap-1.5", className)}>
      <span className="flex items-center gap-0.5" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            className={cn(
              icon,
              i <= Math.round(rating)
                ? "fill-gold text-gold"
                : "fill-transparent text-stone/50",
            )}
          />
        ))}
      </span>
      <span className="text-[11px] text-stone">
        {rating.toFixed(1)}
        {typeof reviewCount === "number" && ` (${reviewCount})`}
      </span>
      <span className="sr-only">
        Rated {rating.toFixed(1)} out of 5
        {typeof reviewCount === "number" ? ` from ${reviewCount} reviews` : ""}
      </span>
    </span>
  );
}
