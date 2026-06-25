import Link from "next/link";
import { notFound } from "next/navigation";
import { AnimeCard } from "@/components/anime-card";
import { EmptyState } from "@/components/empty-state";
import { SectionHeading } from "@/components/section-heading";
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
      <SectionHeading kicker="подборка" title={collection.heroTitle || collection.name} description={collection.heroDescription || collection.description} />
      {items.length ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {items.map((anime) => (
            <AnimeCard key={anime.id} anime={anime} />
          ))}
        </div>
      ) : (
        <EmptyState title="Подборка пока пустая" text="Данные уже подключены, но для этой подборки тайтлы еще не размечены." />
      )}
    </section>
  );
}
