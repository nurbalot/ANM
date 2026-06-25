import anime from "@/src/data/anime.json";
import collections from "@/src/data/collections.json";
import genres from "@/src/data/genres.json";
import moods from "@/src/data/moods.json";
import type { Anime, Collection, TaxonomyItem } from "@/lib/types";

export const animeList = anime as Anime[];
export const collectionList = collections as Collection[];
const genreItems = genres as TaxonomyItem[];
const moodItems = moods as TaxonomyItem[];

function unique(values: string[]) {
  return Array.from(new Set(values)).sort((a, b) => a.localeCompare(b, "ru"));
}

export const genreList = unique(animeList.flatMap((item) => item.genres));
export const moodList = unique(animeList.flatMap((item) => item.moods));
export const genreDirectory = genreItems;
export const moodDirectory = moodItems;

export const paceOptions = Array.from(new Set(animeList.map((item) => item.pace)));
export const heavinessOptions = Array.from(new Set(animeList.map((item) => item.heaviness)));
export const entryLevelOptions = Array.from(new Set(animeList.map((item) => item.entryLevel)));

export function getAnimeById(id: string) {
  return animeList.find((item) => item.id === id);
}

export function getAnimeByReference(reference: string) {
  const normalized = reference.trim().toLowerCase();
  return animeList.find((item) =>
    [item.id, item.title, item.titleRu].some((value) => value.toLowerCase() === normalized)
  );
}

export function getCollectionBySlug(slug: string) {
  return collectionList.find((item) => item.slug === slug);
}

export function getCollectionById(id: string) {
  return collectionList.find((item) => item.id === id);
}

export function getCollectionTitle(id: string) {
  const collection = collectionList.find((item) => item.id === id);
  return collection?.name ?? collection?.heroTitle ?? id;
}

export function getAnimeForCollection(collection: Collection) {
  return animeList.filter((item) => item.collections.includes(collection.id));
}

export function getTelegramAnime() {
  return animeList.filter((item) => item.telegramAdaptedFragment);
}

export function getRecommendationOfDay() {
  return animeList
    .slice()
    .sort((a, b) => b.editorRating - a.editorRating)[0];
}

export function getPopularAnime() {
  return animeList
    .slice()
    .sort((a, b) => b.editorRating - a.editorRating)
    .slice(0, 4);
}
