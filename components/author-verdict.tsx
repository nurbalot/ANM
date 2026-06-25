export function AuthorVerdict({ children }: { children: React.ReactNode }) {
  if (!children) {
    return null;
  }

  return (
    <aside className="card relative overflow-hidden p-6 shadow-glow-pink before:absolute before:-right-12 before:-top-16 before:h-40 before:w-40 before:rounded-full before:bg-pink/20 before:blur-3xl after:absolute after:-bottom-16 after:left-8 after:h-40 after:w-40 after:rounded-full after:bg-blue/15 after:blur-3xl">
      <div className="relative">
        <p className="text-sm font-black uppercase text-pink">Авторский вердикт</p>
        <p className="mt-3 text-xl font-extrabold leading-8 text-text">{children}</p>
      </div>
    </aside>
  );
}
