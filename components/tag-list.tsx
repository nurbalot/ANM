export function TagList({ items }: { items: string[] }) {
  if (!items.length) {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span key={item} className="inline-flex rounded-full border border-ink/20 bg-white/70 px-3 py-1 text-xs font-black uppercase">
          {item}
        </span>
      ))}
    </div>
  );
}
