import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading
        kicker="о проекте"
        title="ANM вырос из Telegram-канала, где рекомендации звучат как разговор"
        description="Здесь не пытаются заменить энциклопедии, рейтинги и большие базы. Идея проще: быстро понять, подойдет ли тайтл именно вам сегодня."
      />
      <div className="grid gap-5 md:grid-cols-3">
        {[
          ["Не каталог ради каталога", "У каждого тайтла есть причина смотреть и причина не смотреть. Обе важны."],
          ["Вайб важнее таблички", "Жанр помогает, но настроение часто выбирает точнее."],
          ["Авторский голос", "Немного иронии, немного заботы, минимум фанатской пыли."]
        ].map(([title, text]) => (
          <article key={title} className="border-2 border-ink bg-white p-5 shadow-[4px_4px_0_#161512]">
            <h2 className="text-xl font-black">{title}</h2>
            <p className="mt-3 text-sm leading-6 text-ink/70">{text}</p>
          </article>
        ))}
      </div>
      <div className="mt-8 border-2 border-ink bg-ink p-6 text-cream shadow-crisp">
        <h2 className="text-2xl font-black">Что входит в MVP</h2>
        <p className="mt-3 leading-7 text-cream/75">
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
