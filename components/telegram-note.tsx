import Link from "next/link";
import { MessageCircle } from "lucide-react";
import type { Anime } from "@/lib/types";

export function TelegramNote({ anime }: { anime?: Anime }) {
  if (!anime?.telegramAdaptedFragment) {
    return null;
  }

  return (
    <aside className="border-2 border-ink bg-ink p-5 text-cream shadow-crisp">
      <div className="flex items-center gap-2 text-sm font-black uppercase text-lemon">
        <MessageCircle size={18} />
        Из Telegram-канала
      </div>
      <p className="mt-4 text-lg font-semibold leading-7">"{anime.telegramAdaptedFragment}"</p>
      {anime.telegramPostUrl ? (
        <Link className="btn btn-secondary focus-ring mt-5 px-4 py-2 text-sm" href={anime.telegramPostUrl}>
          Открыть пост
        </Link>
      ) : null}
    </aside>
  );
}
