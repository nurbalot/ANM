import { Star } from "lucide-react";

export function RatingBadge({ rating }: { rating: number }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1 rounded-pill border border-pink/35 bg-pink/15 px-2.5 py-1 text-sm font-black text-pink shadow-glow-pink">
      <Star size={15} fill="currentColor" />
      {rating}
    </span>
  );
}
