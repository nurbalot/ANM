import { CollectionCard } from "@/components/collection-card";
import { SectionHeading } from "@/components/section-heading";
import { collectionList } from "@/lib/data";

export default function CollectionsPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeading
        kicker="подборки"
        title="Маршруты вместо бесконечного скролла"
        description="Каждая подборка отвечает на простой человеческий запрос: что включить, когда хочется вот такого."
      />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {collectionList.map((collection) => (
          <CollectionCard key={collection.id} collection={collection} />
        ))}
      </div>
    </section>
  );
}
