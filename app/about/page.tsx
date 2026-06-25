import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="card relative overflow-hidden p-6 before:absolute before:-right-16 before:-top-20 before:h-52 before:w-52 before:rounded-full before:bg-pink/20 before:blur-3xl after:absolute after:-bottom-20 after:left-10 after:h-52 after:w-52 after:rounded-full after:bg-blue/15 after:blur-3xl sm:p-8">
        <div className="relative">
          <SectionHeading
            kicker="о проекте"
            title="ANM вырос из Telegram-канала, где рекомендации звучат как разговор"
            description="Здесь не пытаются заменить энциклопедии, рейтинги и большие базы. Идея проще: быстро понять, подойдет ли тайтл именно вам сегодня."
          />
        </div>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {[
          ["Не каталог ради каталога", "У каждого тайтла есть причина смотреть и причина не смотреть. Обе важны."],
          ["Вайб важнее таблички", "Жанр помогает, но настроение часто выбирает точнее."],
          ["Авторский голос", "Немного иронии, немного заботы, минимум фанатской пыли."]
        ].map(([title, text]) => (
          <article key={title} className="card card-hover p-5">
            <h2 className="text-xl font-black">{title}</h2>
            <p className="mt-3 text-sm leading-6 text-text-muted">{text}</p>
          </article>
        ))}
      </div>

      <div className="card mt-8 p-6 shadow-glow-blue">
        <h2 className="font-display text-2xl font-extrabold">Что входит в MVP</h2>
        <p className="mt-3 leading-7 text-text-muted">
          Главная, каталог, карточки тайтлов, страницы подборок, поиск, фильтры, Telegram-фрагменты и адаптивная
          верстка на локальных JSON-данных.
        </p>
        <Link href="/anime" className="btn btn-primary focus-ring mt-5 px-5 py-3">
          Перейти к рекомендациям <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}
