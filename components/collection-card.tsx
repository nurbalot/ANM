import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Collection } from "@/lib/types";

export function CollectionCard({ collection }: { collection: Collection }) {
  return (
    <Link
      href={`/collections/${collection.slug}`}
      className="focus-ring group block h-full border-2 border-ink bg-white p-5 shadow-[4px_4px_0_#161512] transition hover:-translate-y-0.5 hover:bg-lemon hover:shadow-crisp"
    >
      <p className="text-xs font-black uppercase text-plum">{collection.type}</p>
      <h3 className="mt-3 text-2xl font-black leading-tight">{collection.name}</h3>
      <p className="mt-3 text-sm leading-6 text-ink/70">{collection.description}</p>
      <span className="mt-5 inline-flex items-center gap-2 text-sm font-black">
        Смотреть подборку <ArrowRight size={17} className="transition group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
