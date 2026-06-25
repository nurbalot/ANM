export function TagList({ items }: { items: string[] }) {
  if (!items.length) {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span key={item} className="inline-flex rounded-pill border border-border bg-surface-strong px-3 py-1 text-xs font-black uppercase text-text-muted">
          {item}
        </span>
      ))}
    </div>
  );
}
