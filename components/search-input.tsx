"use client";

import { Search } from "lucide-react";

type SearchInputProps = {
  value: string;
  onChange: (value: string) => void;
};

export function SearchInput({ value, onChange }: SearchInputProps) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-black text-text-muted">Поиск по названию</span>
      <span className="flex items-center gap-2 rounded-md border border-border bg-bg-elevated/80 px-3 py-2.5 text-text-muted shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition focus-within:border-blue/50 focus-within:shadow-glow-blue hover:border-blue/35">
        <Search size={18} />
        <input
          className="min-h-8 w-full bg-transparent text-sm font-semibold text-text outline-none placeholder:text-text-soft"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Death Note или Тетрадь смерти"
        />
      </span>
    </label>
  );
}
