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
  };
  options: {
    genres: string[];
    moods: string[];
    paces: string[];
    entryLevels: string[];
    heaviness: string[];
  };
  onQueryChange: (value: string) => void;
  onFilterChange: (key: keyof FilterPanelProps["selected"], value: string) => void;
};

const labels: Record<keyof FilterPanelProps["selected"], string> = {
  genre: "Жанр",
  mood: "Вайб",
  pace: "Темп",
  entryLevel: "Уровень входа",
  heaviness: "Тяжесть"
};

export function FilterPanel({ query, selected, options, onQueryChange, onFilterChange }: FilterPanelProps) {
  const groups = [
    ["genre", options.genres],
    ["mood", options.moods],
    ["pace", options.paces],
    ["entryLevel", options.entryLevels],
    ["heaviness", options.heaviness]
  ] as const;

  return (
    <section className="border-2 border-ink bg-white p-4 shadow-crisp">
      <SearchInput value={query} onChange={onQueryChange} />
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {groups.map(([key, values]) => (
          <label key={key} className="block">
            <span className="mb-2 block text-sm font-black">{labels[key]}</span>
            <select
              className="focus-ring w-full rounded-none border-2 border-ink bg-cream px-3 py-2 text-sm font-semibold"
              value={selected[key]}
              onChange={(event) => onFilterChange(key, event.target.value)}
            >
              <option value="">Любой</option>
              {values.map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
    </section>
  );
}
