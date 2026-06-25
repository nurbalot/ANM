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
    <section className="card p-5">
      <h2 className="text-2xl font-black">{title}</h2>
      <div className="mt-3 leading-7 text-text-muted">{children}</div>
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

function displayValue(value: string | number | null | undefined) {
  if (value === null || value === undefined || value === "") {
    return "Не указано";
  }

  return String(value);
}

function relatedAnime(ids: string[], exclude = new Set<string>()): Anime[] {
  const seen = new Set<string>(exclude);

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
  const watchAfter = relatedAnime(anime.watchAfter, new Set(similar.map((item) => item.id)));

  return (
    <article>
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[0.78fr_1.22fr] lg:px-8">
          <div className="card p-4 sm:p-5">
            <AnimeCover
              src={anime.coverImage}
              title={anime.titleRu}
              variantKey={anime.id}
              className="aspect-[16/10] sm:aspect-[16/9] lg:aspect-[4/3]"
            />
          </div>

          <div>
            <Link href="/anime" className="btn btn-ghost focus-ring px-4 py-2 text-sm">
              Назад к аниме
            </Link>
            <p className="mt-7 text-sm font-black uppercase text-blue">
              {displayValue(anime.year)} / {displayValue(anime.type)} / {displayValue(anime.status)} / {displayValue(anime.episodesCount)} серий
            </p>
            <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h1 className="font-display text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">{anime.titleRu}</h1>
                <p className="mt-3 text-xl font-semibold text-text-muted">{anime.title}</p>
              </div>
              <RatingBadge rating={anime.editorRating} />
            </div>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-text-muted">{anime.shortDescription}</p>
            <div className="mt-6">
              <TagList items={anime.genres.concat(anime.moods)} />
            </div>

            <dl className="card mt-7 grid grid-cols-2 gap-3 p-4 text-sm sm:grid-cols-3">
              {[
                ["Жанр", anime.primaryGenre],
                ["Темп", anime.pace],
                ["Вход", anime.entryLevel],
                ["Тяжесть", anime.heaviness],
                ["Серий", anime.episodesCount],
                ["Длительность", anime.episodeDuration]
              ].map(([label, value]) => (
                <div key={label} className="rounded-md border border-border bg-surface-strong p-3">
                  <dt className="font-black uppercase text-text-soft">{label}</dt>
                  <dd className="mt-1 font-black">{displayValue(value)}</dd>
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
