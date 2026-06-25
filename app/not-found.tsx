import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto min-h-[70vh] max-w-3xl px-4 py-20 text-center sm:px-6">
      <p className="text-sm font-black uppercase text-pink">404</p>
      <h1 className="mt-3 text-4xl font-black">Такого тайтла в подборке нет</h1>
      <p className="mt-4 text-lg text-text-muted">Возможно, он еще ждет своего часа и крепкого авторского вердикта.</p>
      <Link className="btn btn-primary focus-ring mt-8 px-5 py-3" href="/anime">
        Вернуться в каталог
      </Link>
    </section>
  );
}
