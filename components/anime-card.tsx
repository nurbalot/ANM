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
    <article className="card card-hover group flex h-full flex-col justify-between p-5">
      <div>
        <AnimeCover src={anime.coverImage} title={anime.titleRu} variantKey={anime.id} className="mb-4 aspect-[16/10]" />
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-black uppercase text-pink">
              {anime.type} / {anime.year} / {anime.episodesCount} серий
            </p>
            <h3 className="mt-2 text-xl font-black leading-tight">{anime.titleRu}</h3>
            <p className="mt-1 text-sm font-semibold text-text-muted">{anime.title}</p>
          </div>
          <RatingBadge rating={anime.editorRating} />
        </div>
        <p className="mt-4 text-sm leading-6 text-text-muted">{anime.shortDescription}</p>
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
