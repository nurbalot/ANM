import type { Anime } from "@/lib/types";

export type AnimeFilters = {
  query?: string;
  genre?: string;
  mood?: string;
  pace?: string;
  heaviness?: string;
  entryLevel?: string;
  collection?: string;
};

export function filterAnime(items: Anime[], filters: AnimeFilters) {
  const query = filters.query?.trim().toLowerCase();

  return items.filter((item) => {
    const searchableText = [
      item.title,
      item.titleRu,
      item.shortDescription,
      item.authorVerdict,
      ...item.genres,
      ...item.moods
    ]
      .join(" ")
      .toLowerCase();
    const matchesQuery = !query || searchableText.includes(query);

    const matchesGenre = !filters.genre || item.genres.includes(filters.genre);
    const matchesMood = !filters.mood || item.moods.includes(filters.mood);
    const matchesPace = !filters.pace || item.pace === filters.pace;
    const matchesHeaviness = !filters.heaviness || item.heaviness === filters.heaviness;
    const matchesEntry = !filters.entryLevel || item.entryLevel === filters.entryLevel;
    const matchesCollection = !filters.collection || item.collections.includes(filters.collection);

    return (
      matchesQuery &&
      matchesGenre &&
      matchesMood &&
      matchesPace &&
      matchesHeaviness &&
      matchesEntry &&
      matchesCollection
    );
  });
}
