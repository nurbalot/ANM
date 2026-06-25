import { AnimeCard } from "@/components/anime-card";
import type { Anime } from "@/lib/types";

export function AnimeGrid({ items }: { items: Anime[] }) {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {items.map((anime) => (
        <AnimeCard key={anime.id} anime={anime} />
      ))}
    </div>
  );
}
