import { CollectionCard } from "@/components/collection-card";
import { SectionHeading } from "@/components/section-heading";
import { animeList, collectionList } from "@/lib/data";

const groups = [
  {
    title: "С чего начать",
    matches: ["for-beginners", "for-non-anime-fans", "no-cringe"]
  },
  {
    title: "По настроению",
    types: ["вайб", "сценарий", "похожесть"]
  },
  {
    title: "По жанрам",
    types: ["жанр", "жанр/вайб"]
  },
  {
    title: "По эпохам",
    types: ["эпоха"]
  },
  {
    title: "Редакционные",
    types: ["редакционная"]
  }
];

function getAnimeCount(collectionId: string) {
  return animeList.filter((anime) => anime.collections.includes(collectionId)).length;
}

export default function CollectionsPage() {
  const used = new Set<string>();
  const grouped = groups
    .map((group) => {
      const collections = collectionList.filter((collection) => {
        if (used.has(collection.id)) {
          return false;
        }

        const byId = group.matches?.includes(collection.id);
        const byType = group.types?.includes(collection.type);
        return byId || byType;
      });

      collections.forEach((collection) => used.add(collection.id));

      return { title: group.title, collections };
    })
    .filter((group) => group.collections.length > 0);

  const rest = collectionList.filter((collection) => !used.has(collection.id));

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeading
        kicker="подборки"
        title="Подборки под ситуацию"
        description="Все маршруты из collections.json: по настроению, жанру, эпохе и простому человеческому запросу."
      />
      <div className="space-y-10">
        {grouped.map((group) => (
          <section key={group.title}>
            <h2 className="mb-4 font-display text-2xl font-extrabold">{group.title}</h2>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {group.collections.map((collection) => (
                <CollectionCard key={collection.id} collection={collection} animeCount={getAnimeCount(collection.id)} />
              ))}
            </div>
          </section>
        ))}

        {rest.length ? (
          <section>
            <h2 className="mb-4 font-display text-2xl font-extrabold">Другие</h2>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((collection) => (
                <CollectionCard key={collection.id} collection={collection} animeCount={getAnimeCount(collection.id)} />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </section>
  );
}
