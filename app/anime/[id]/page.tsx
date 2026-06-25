import Link from "next/link";
import { notFound } from "next/navigation";
import { AnimeCover } from "@/components/anime-cover";
import { AnimeGrid } from "@/components/anime-grid";
import { AuthorVerdict } from "@/components/author-verdict";
import { RatingBadge } from "@/components/rating-badge";
import { TagList } from "@/components/tag-list";
import { TelegramNote } from "@/components/telegram-note";
import { animeList, getAnimeById, getAnimeByReference, getCollectionById, getCollectionTitle } from "@/lib/data";
import type { Anime } from "@/lib/types";

type AnimeDetailsPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return animeList.map((anime) => ({ id: anime.id }));
}

function TextBlock({ title, children }: { title: string; children: React.ReactNode }) {
  if (!children) {
    return null;
  }

  return (
    <section className="border-2 border-ink bg-white p-5 shadow-[4px_4px_0_#161512]">
      <h2 className="text-2xl font-black">{title}</h2>
      <div className="mt-3 leading-7 text-ink/75">{children}</div>
    </section>
  );
}

function ListBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <TextBlock title={title}>
      {items.length ? (
        <ul className="list-inside list-disc space-y-2">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : (
        <p>Пока не заполнено.</p>
      )}
    </TextBlock>
  );
}

function relatedAnime(ids: string[]): Anime[] {
  const seen = new Set<string>();

  return ids
    .map(getAnimeByReference)
    .filter((item): item is Anime => Boolean(item))
    .filter((item) => {
      if (seen.has(item.id)) {
        return false;
      }

      seen.add(item.id);
      return true;
    });
}

export default async function AnimeDetailsPage({ params }: AnimeDetailsPageProps) {
  const { id } = await params;
  const anime = getAnimeById(id);

  if (!anime) {
    notFound();
  }

  const similar = relatedAnime(anime.similarTitles);
  const watchAfter = relatedAnime(anime.watchAfter);

  return (
    <article>
      <section className="border-b-2 border-ink bg-ink text-cream">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div>
            <Link href="/anime" className="btn btn-ghost focus-ring px-4 py-2 text-sm">
              Назад к аниме
            </Link>
            <p className="mt-8 text-sm font-black uppercase text-lemon">
              {anime.type} / {anime.year} / {anime.status}
            </p>
            <h1 className="mt-3 text-5xl font-black leading-none sm:text-6xl">{anime.titleRu}</h1>
            <p className="mt-3 text-xl font-semibold text-cream/60">{anime.title}</p>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-cream/80">{anime.shortDescription}</p>
            <div className="mt-6">
              <TagList items={anime.genres.concat(anime.moods)} />
            </div>
          </div>
          <div className="border-2 border-cream bg-cream p-5 text-ink shadow-[6px_6px_0_#F4C95D]">
            <AnimeCover src={anime.coverImage} title={anime.titleRu} className="mb-5 aspect-[16/10]" />
            <div className="flex items-center justify-between border-b-2 border-ink pb-4">
              <span className="text-sm font-black uppercase">оценка редактора</span>
              <RatingBadge rating={anime.editorRating} />
            </div>
            <dl className="mt-6 grid grid-cols-2 gap-3 text-sm">
              {[
                ["Жанр", anime.primaryGenre],
                ["Темп", anime.pace],
                ["Вход", anime.entryLevel],
                ["Тяжесть", anime.heaviness],
                ["Серий", String(anime.episodesCount)],
                ["Длительность", anime.episodeDuration]
              ].map(([label, value]) => (
                <div key={label} className="border-2 border-ink bg-white p-3">
                  <dt className="font-black uppercase text-ink/50">{label}</dt>
                  <dd className="mt-1 font-black">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:px-8">
        <ListBlock title="Кому зайдет" items={anime.goodFor} />
        <ListBlock title="Кому не зайдет" items={anime.badFor} />
        <TextBlock title="Почему советуем">{anime.whyWatch || "Пока не заполнено."}</TextBlock>
        <TextBlock title="Что может не понравиться">{anime.possibleCons || "Пока не заполнено."}</TextBlock>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-4 pb-10 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
        <AuthorVerdict>{anime.authorVerdict}</AuthorVerdict>
        <TelegramNote anime={anime} />
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-black">В подборках</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          {anime.collections.map((collectionId) => (
            (() => {
              const collection = getCollectionById(collectionId);

              if (!collection) {
                return null;
              }

              return (
                <Link
                  key={collectionId}
                  href={`/collections/${collection.slug}`}
                  className="btn btn-secondary focus-ring px-4 py-2 text-sm"
                >
                  {getCollectionTitle(collectionId)}
                </Link>
              );
            })()
          ))}
        </div>
      </section>

      {similar.length ? (
        <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-black">Похожие тайтлы</h2>
          <div className="mt-4">
            <AnimeGrid items={similar} />
          </div>
        </section>
      ) : null}

      {watchAfter.length ? (
        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-black">Смотреть после</h2>
          <div className="mt-4">
            <AnimeGrid items={watchAfter} />
          </div>
        </section>
      ) : null}
    </article>
  );
}
