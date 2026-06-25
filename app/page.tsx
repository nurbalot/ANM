import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { AnimeCard } from "@/components/anime-card";
import { CollectionCard } from "@/components/collection-card";
import { SectionHeading } from "@/components/section-heading";
import { TelegramNote } from "@/components/telegram-note";
import { animeList, collectionList, getPopularAnime, getRecommendationOfDay, getTelegramAnime } from "@/lib/data";

export default function HomePage() {
  const dayPick = getRecommendationOfDay();
  const telegramPick = getTelegramAnime()[0];
  const quickPicks = [
    { label: "Хочу мрачное", href: "/anime?mood=мрачно" },
    { label: "Хочу комедию", href: "/anime?genre=комедия" },
    { label: "Хочу фэнтези", href: "/anime?genre=фэнтези" },
    { label: "Новичку в каталоге", href: "/anime?entryLevel=новичку" },
    { label: "Хочу красивую анимацию", href: "/collections/best-animation" },
    { label: "Для новичков", href: "/collections/for-beginners" },
    { label: "После тяжелого дня", href: "/collections/after-work" }
  ];

  return (
    <>
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 md:py-12 lg:grid-cols-[1.08fr_0.92fr] lg:px-8">
          <div>
            <p className="inline-flex rounded-pill border border-pink/30 bg-pink/10 px-3 py-1 text-sm font-black uppercase text-pink shadow-glow-pink">
              авторские рекомендации без сухого рейтинга
            </p>
            <h1 className="mt-6 max-w-4xl font-display text-4xl font-extrabold leading-[1.02] sm:text-5xl lg:text-6xl">
              Найди аниме <span className="bg-gradient-primary bg-clip-text text-transparent">под настроение</span>, а не по сухому рейтингу
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-text-muted">
              Авторские рекомендации по вайбу, жанру, темпу и честному ощущению: кому зайдет, кому лучше не мучиться
              и почему вообще стоит нажать play.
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
          <div className="card relative overflow-hidden p-5 before:absolute before:-right-16 before:-top-16 before:h-44 before:w-44 before:rounded-full before:bg-pink/20 before:blur-3xl after:absolute after:-bottom-20 after:left-10 after:h-48 after:w-48 after:rounded-full after:bg-blue/15 after:blur-3xl">
            <div className="relative">
            <div className="flex items-center gap-2 text-sm font-black uppercase text-blue">
              <Sparkles size={18} />
              сейчас в базе {animeList.length} рекомендаций
            </div>
            <h2 className="mt-5 text-3xl font-black leading-tight">Не рейтинг. Не энциклопедия. Не свалка постеров.</h2>
            <p className="mt-4 leading-7 text-text-muted">
              У каждого тайтла есть короткий вердикт, кому зайдет, кому лучше не мучиться, и почему вообще стоит
              нажать play.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 text-sm font-black">
              {["Вайб", "Темп", "Тяжесть", "Уровень входа"].map((item) => (
                <span key={item} className="rounded-md border border-border bg-surface-strong px-3 py-3 text-text-muted transition hover:border-blue/35 hover:text-text">
                  {item}
                </span>
              ))}
            </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <SectionHeading title="Быстрый выбор" description="Не знаете жанр, но знаете состояние души? Уже достаточно." />
        <div className="flex flex-wrap gap-3">
          {quickPicks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="btn btn-secondary focus-ring px-4 py-2 text-sm"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-surface">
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
