import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimeCover } from "@/components/anime-cover";
import { RatingBadge } from "@/components/rating-badge";
import { TagList } from "@/components/tag-list";
import type { Anime } from "@/lib/types";

type AnimeCardProps = {
  anime: Anime;
};

export function AnimeCard({ anime }: AnimeCardProps) {
  return (
    <article className="group flex h-full flex-col justify-between border-2 border-ink bg-cream p-5 shadow-[4px_4px_0_#161512] transition hover:-translate-y-0.5 hover:shadow-crisp">
      <div>
        <AnimeCover src={anime.coverImage} title={anime.titleRu} className="mb-4 aspect-[16/10]" />
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-black uppercase text-coral">
              {anime.type} / {anime.year} / {anime.episodesCount} серий
            </p>
            <h3 className="mt-2 text-xl font-black leading-tight">{anime.titleRu}</h3>
            <p className="mt-1 text-sm font-semibold text-ink/55">{anime.title}</p>
          </div>
          <RatingBadge rating={anime.editorRating} />
        </div>
        <p className="mt-4 text-sm leading-6 text-ink/75">{anime.shortDescription}</p>
        <div className="mt-4 space-y-3">
          <TagList items={anime.genres} />
          <TagList items={anime.moods} />
        </div>
      </div>
      <Link
        href={`/anime/${anime.id}`}
        className="btn btn-secondary focus-ring mt-5 justify-between px-4 py-2 text-sm group-hover:border-blue/50 group-hover:text-text"
      >
        Открыть карточку
        <ArrowRight size={17} />
      </Link>
    </article>
  );
}
