"use client";

import { useMemo, useState } from "react";
import { AnimeGrid } from "@/components/anime-grid";
import { EmptyState } from "@/components/empty-state";
import { FilterPanel } from "@/components/filter-panel";
import { SectionHeading } from "@/components/section-heading";
import { animeList, entryLevelOptions, genreList, heavinessOptions, moodList, paceOptions } from "@/lib/data";
import { filterAnime } from "@/lib/filter";

export default function AnimePage() {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState({
    genre: "",
    mood: "",
    pace: "",
    entryLevel: "",
    heaviness: ""
  });

  const filtered = useMemo(
    () =>
      filterAnime(animeList, {
        query,
        genre: filters.genre,
        mood: filters.mood,
        pace: filters.pace,
        entryLevel: filters.entryLevel,
        heaviness: filters.heaviness
      }),
    [filters, query]
  );

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeading
        kicker="аниме"
        title="Каталог рекомендаций"
        description="Поиск по названию и простая фильтрация по жанру, вайбу, темпу, уровню входа и тяжести."
      />
      <FilterPanel
        query={query}
        selected={filters}
        options={{
          genres: genreList,
          moods: moodList,
          paces: paceOptions,
          entryLevels: entryLevelOptions,
          heaviness: heavinessOptions
        }}
        onQueryChange={setQuery}
        onFilterChange={(key, value) => setFilters((current) => ({ ...current, [key]: value }))}
      />
      <p className="mt-6 text-sm font-black uppercase text-ink/60">Найдено: {filtered.length}</p>
      <div className="mt-5">
        {filtered.length ? (
          <AnimeGrid items={filtered} />
        ) : (
          <EmptyState title="Ничего не нашлось" text="Фильтры получились суровее финального босса. Попробуйте снять один-два." />
        )}
      </div>
    </section>
  );
}
