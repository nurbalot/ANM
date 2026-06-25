export function AuthorVerdict({ children }: { children: React.ReactNode }) {
  if (!children) {
    return null;
  }

  return (
    <aside className="border-2 border-ink bg-ink p-5 text-cream shadow-crisp">
      <p className="text-sm font-black uppercase text-lemon">Авторский вердикт</p>
      <p className="mt-3 text-xl font-black leading-8">{children}</p>
    </aside>
  );
}
