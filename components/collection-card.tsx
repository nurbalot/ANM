import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Collection } from "@/lib/types";

export function CollectionCard({ collection, animeCount }: { collection: Collection; animeCount?: number }) {
  const count = animeCount ?? 0;

  return (
    <Link
      href={`/collections/${collection.slug}`}
      className="card card-hover focus-ring group relative block h-full overflow-hidden p-5 before:absolute before:-right-12 before:-top-14 before:h-32 before:w-32 before:rounded-full before:bg-purple/15 before:blur-3xl after:absolute after:-bottom-16 after:left-8 after:h-36 after:w-36 after:rounded-full after:bg-blue/10 after:blur-3xl"
    >
      <div className="relative">
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs font-black uppercase text-purple">{collection.type}</p>
          <span className={`rounded-pill border px-2.5 py-1 text-xs font-black ${count ? "border-border bg-surface-strong text-text-muted" : "border-pink/35 bg-pink/10 text-pink"}`}>
            {count ? `${count} тайтлов` : "скоро"}
          </span>
        </div>
        <h3 className="mt-3 text-2xl font-black leading-tight">{collection.name}</h3>
        <p className="mt-3 text-sm leading-6 text-text-muted">{collection.description}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-blue">
          Смотреть подборку <ArrowRight size={17} className="transition group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
