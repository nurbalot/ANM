export type Anime = {
  id: string;
  title: string;
  titleRu: string;
  type: string;
  year: number;
  status: string;
  episodesCount: number;
  episodeDuration: string;
  primaryGenre: string;
  genres: string[];
  moods: string[];
  pace: string;
  entryLevel: string;
  heaviness: string;
  editorRating: number;
  coverImage: string;
  shortDescription: string;
  goodFor: string[];
  badFor: string[];
  whyWatch: string;
  possibleCons: string;
  authorVerdict: string;
  similarTitles: string[];
  watchAfter: string[];
  collections: string[];
  contentSource: string;
  telegramPostUrl: string | null;
  telegramAdaptedFragment: string | null;
};

export type Collection = {
  id: string;
  slug: string;
  name: string;
  type: string;
  description: string;
  heroTitle: string;
  heroDescription: string;
  priority: number;
};

export type TaxonomyItem = {
  id: string;
  name: string;
  description?: string;
  isPrimaryFilter?: boolean;
};
