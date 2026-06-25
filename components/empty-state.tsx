export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="border-2 border-ink bg-white p-8 text-center shadow-crisp">
      <h2 className="text-2xl font-black">{title}</h2>
      <p className="mt-2 text-ink/70">{text}</p>
    </div>
  );
}
