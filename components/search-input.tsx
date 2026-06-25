"use client";

import { Search } from "lucide-react";

type SearchInputProps = {
  value: string;
  onChange: (value: string) => void;
};

export function SearchInput({ value, onChange }: SearchInputProps) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-black">Поиск по названию</span>
      <span className="flex items-center gap-2 border-2 border-ink bg-cream px-3 py-2">
        <Search size={18} />
        <input
          className="w-full bg-transparent text-sm font-semibold outline-none placeholder:text-ink/40"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Death Note или Тетрадь смерти"
        />
      </span>
    </label>
  );
}
