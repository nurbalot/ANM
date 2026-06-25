"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimeGrid } from "@/components/anime-grid";
import { EmptyState } from "@/components/empty-state";
import { FilterPanel } from "@/components/filter-panel";
import { SectionHeading } from "@/components/section-heading";
import { animeList, collectionList, entryLevelOptions, genreList, heavinessOptions, moodList, paceOptions } from "@/lib/data";
import { filterAnime } from "@/lib/filter";

function AnimeCatalog() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [filters, setFilters] = useState({
    genre: searchParams.get("genre") ?? "",
    mood: searchParams.get("mood") ?? "",
    pace: searchParams.get("pace") ?? "",
    entryLevel: searchParams.get("entryLevel") ?? "",
    heaviness: searchParams.get("heaviness") ?? "",
    collection: searchParams.get("collection") ?? ""
  });

  useEffect(() => {
    setQuery(searchParams.get("q") ?? "");
    setFilters({
      genre: searchParams.get("genre") ?? "",
      mood: searchParams.get("mood") ?? "",
      pace: searchParams.get("pace") ?? "",
      entryLevel: searchParams.get("entryLevel") ?? "",
      heaviness: searchParams.get("heaviness") ?? "",
      collection: searchParams.get("collection") ?? ""
    });
  }, [searchParams]);

  const filtered = useMemo(
    () =>
      filterAnime(animeList, {
        query,
        genre: filters.genre,
        mood: filters.mood,
        pace: filters.pace,
        entryLevel: filters.entryLevel,
        heaviness: filters.heaviness,
        collection: filters.collection
      }),
    [filters, query]
  );

  function updateUrlParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    const nextQuery = params.toString();
    router.replace(nextQuery ? `${pathname}?${nextQuery}` : pathname, { scroll: false });
  }

  function handleQueryChange(value: string) {
    setQuery(value);
    updateUrlParam("q", value);
  }

  function handleFilterChange(key: keyof typeof filters, value: string) {
    setFilters((current) => ({ ...current, [key]: value }));
    updateUrlParam(key, value);
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeading
        kicker="аниме"
        title="Каталог рекомендаций"
        description="Фильтруй по настроению, жанру и уровню входа. Без сухого рейтинга, зато с человеческим ощущением, что включать сегодня."
      />
      <FilterPanel
        query={query}
        selected={filters}
        options={{
          genres: genreList,
          moods: moodList,
          paces: paceOptions,
          entryLevels: entryLevelOptions,
          heaviness: heavinessOptions,
          collections: collectionList.map((collection) => ({ id: collection.id, name: collection.name }))
        }}
        onQueryChange={handleQueryChange}
        onFilterChange={handleFilterChange}
      />
      <p className="mt-6 text-sm font-black uppercase text-text-soft">Найдено: {filtered.length}</p>
      <div className="mt-5">
        {filtered.length ? (
          <AnimeGrid items={filtered} />
        ) : (
          <EmptyState title="Ничего не нашли." text="Попробуй убрать часть фильтров — аниме тоже иногда прячется." />
        )}
      </div>
    </section>
  );
}

export default function AnimePage() {
  return (
    <Suspense>
      <AnimeCatalog />
    </Suspense>
  );
}
