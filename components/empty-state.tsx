export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="card p-8 text-center">
      <h2 className="text-2xl font-black">{title}</h2>
      <p className="mt-2 text-text-muted">{text}</p>
    </div>
  );
}
