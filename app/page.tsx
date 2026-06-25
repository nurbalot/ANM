import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { AnimeCard } from "@/components/anime-card";
import { CollectionCard } from "@/components/collection-card";
import { SectionHeading } from "@/components/section-heading";
import { TelegramNote } from "@/components/telegram-note";
import { animeList, collectionList, getPopularAnime, getRecommendationOfDay, getTelegramAnime, moodList } from "@/lib/data";

export default function HomePage() {
  const dayPick = getRecommendationOfDay();
  const telegramPick = getTelegramAnime()[0];

  return (
    <>
      <section className="border-b-2 border-ink">
        <div className="mx-auto grid min-h-[calc(100vh-72px)] max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:px-8">
          <div>
            <p className="inline-flex border-2 border-ink bg-lemon px-3 py-1 text-sm font-black uppercase shadow-[3px_3px_0_#161512]">
              аниме под настроение, а не под отчет
            </p>
            <h1 className="mt-6 max-w-4xl text-5xl font-black leading-[0.98] sm:text-6xl lg:text-7xl">
              Быстро выбрать, что смотреть сегодня.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/75">
              Авторские рекомендации из Telegram-канала: по вайбу, жанру, темпу, тяжести и тому самому ощущению
              "хочу что-то как любимый тайтл, но не клон".
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link className="btn btn-primary focus-ring px-5 py-3" href="/anime">
                Открыть каталог <ArrowRight size={18} />
              </Link>
              <Link className="btn btn-secondary focus-ring px-5 py-3" href="/collections">
                Смотреть подборки
              </Link>
            </div>
          </div>
          <div className="border-2 border-ink bg-ink p-5 text-cream shadow-crisp">
            <div className="flex items-center gap-2 text-sm font-black uppercase text-lemon">
              <Sparkles size={18} />
              сейчас в базе {animeList.length} рекомендаций
            </div>
            <h2 className="mt-5 text-3xl font-black leading-tight">Не рейтинг. Не энциклопедия. Не свалка постеров.</h2>
            <p className="mt-4 leading-7 text-cream/75">
              У каждого тайтла есть короткий вердикт, кому зайдет, кому лучше не мучиться, и почему вообще стоит
              нажать play.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 text-sm font-black">
              {["вайб", "темп", "тяжесть", "уровень входа"].map((item) => (
                <span key={item} className="border border-cream/20 bg-cream/10 px-3 py-3">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeading title="Быстрый выбор по вайбу" description="Не знаете жанр, но знаете состояние души? Уже достаточно." />
        <div className="flex flex-wrap gap-3">
          {moodList.slice(0, 10).map((mood) => (
            <Link
              key={mood}
              href="/anime"
              className="btn btn-secondary focus-ring px-4 py-2 text-sm"
            >
              {mood}
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y-2 border-ink bg-teal text-cream">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
          <SectionHeading kicker="рекомендация дня" title={dayPick.titleRu} description={dayPick.authorVerdict} />
          <AnimeCard anime={dayPick} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeading kicker="подборки" title="Не по алфавиту, а по ситуации" description="Для вечера после работы, первого знакомства или умного уикенда." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {collectionList.slice(0, 6).map((collection) => (
            <CollectionCard key={collection.id} collection={collection} />
          ))}
        </div>
      </section>

      {telegramPick ? (
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <SectionHeading
              kicker="из telegram-канала"
              title="Фрагменты, которые стали карточками"
              description="Если у тайтла есть связанный пост, карточка показывает адаптированный кусок без ощущения, что вас перекинули читать простыню."
            />
            <TelegramNote anime={telegramPick} />
          </div>
        </section>
      ) : null}

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <SectionHeading kicker="популярные рекомендации" title="То, с чего удобно начать" />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {getPopularAnime().map((anime) => (
            <AnimeCard key={anime.id} anime={anime} />
          ))}
        </div>
      </section>
    </>
  );
}
