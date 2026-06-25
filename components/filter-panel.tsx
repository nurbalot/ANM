"use client";

import { SearchInput } from "@/components/search-input";

type FilterPanelProps = {
  query: string;
  selected: {
    genre: string;
    mood: string;
    pace: string;
    entryLevel: string;
    heaviness: string;
    collection: string;
  };
  options: {
    genres: string[];
    moods: string[];
    paces: string[];
    entryLevels: string[];
    heaviness: string[];
    collections: { id: string; name: string }[];
  };
  onQueryChange: (value: string) => void;
  onFilterChange: (key: keyof FilterPanelProps["selected"], value: string) => void;
};

const labels: Record<keyof FilterPanelProps["selected"], string> = {
  genre: "Жанр",
  mood: "Вайб",
  pace: "Темп",
  entryLevel: "Уровень входа",
  heaviness: "Тяжесть",
  collection: "Подборка"
};

export function FilterPanel({ query, selected, options, onQueryChange, onFilterChange }: FilterPanelProps) {
  const groups = [
    ["genre", options.genres],
    ["mood", options.moods],
    ["pace", options.paces],
    ["entryLevel", options.entryLevels],
    ["heaviness", options.heaviness],
    ["collection", options.collections]
  ] as const;

  return (
    <section className="card p-4 sm:p-5">
      <SearchInput value={query} onChange={onQueryChange} />
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {groups.map(([key, values]) => (
          <label key={key} className="block">
            <span className="mb-2 block text-sm font-black text-text-muted">{labels[key]}</span>
            <select
              className="focus-ring w-full rounded-md border border-border bg-bg-elevated/80 px-3 py-2.5 text-sm font-semibold text-text shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition hover:border-blue/35 focus:border-blue/50 focus:shadow-glow-blue"
              value={selected[key]}
              onChange={(event) => onFilterChange(key, event.target.value)}
            >
              <option value="">Любой</option>
              {values.map((value) => (
                <option key={typeof value === "string" ? value : value.id} value={typeof value === "string" ? value : value.id}>
                  {typeof value === "string" ? value : value.name}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
    </section>
  );
}
