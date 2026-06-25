import { Star } from "lucide-react";

export function RatingBadge({ rating }: { rating: number }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1 border-2 border-ink bg-lemon px-2 py-1 text-sm font-black">
      <Star size={15} fill="currentColor" />
      {rating}
    </span>
  );
}
