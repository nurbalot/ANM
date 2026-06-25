import Link from "next/link";
import { notFound } from "next/navigation";
import { AnimeGrid } from "@/components/anime-grid";
import { EmptyState } from "@/components/empty-state";
import { collectionList, getAnimeForCollection, getCollectionBySlug } from "@/lib/data";

type CollectionPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return collectionList.map((collection) => ({ slug: collection.slug }));
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);

  if (!collection) {
    notFound();
  }

  const items = getAnimeForCollection(collection);

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link href="/collections" className="btn btn-ghost focus-ring px-4 py-2 text-sm">
        Все подборки
      </Link>
      <div className="card relative mt-6 overflow-hidden p-6 before:absolute before:-right-16 before:-top-20 before:h-52 before:w-52 before:rounded-full before:bg-pink/20 before:blur-3xl after:absolute after:-bottom-20 after:left-10 after:h-52 after:w-52 after:rounded-full after:bg-blue/15 after:blur-3xl sm:p-8">
        <div className="relative">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-pill border border-purple/35 bg-purple/10 px-3 py-1 text-xs font-black uppercase text-purple">
              {collection.type}
            </span>
            <span className="rounded-pill border border-border bg-surface-strong px-3 py-1 text-xs font-black uppercase text-text-muted">
              {items.length} тайтлов
            </span>
          </div>
          <p className="mt-6 text-sm font-black uppercase text-blue">{collection.name}</p>
          <h1 className="mt-2 max-w-4xl font-display text-4xl font-extrabold leading-tight sm:text-5xl">
            {collection.heroTitle || collection.name}
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-text-muted">
            {collection.heroDescription || collection.description}
          </p>
        </div>
      </div>

      <div className="mt-8">
        {items.length ? (
          <AnimeGrid items={items} />
        ) : (
          <EmptyState title="Подборка пока пустая" text="Данные уже подключены, но для этой подборки тайтлы еще не размечены." />
        )}
      </div>
    </section>
  );
}
