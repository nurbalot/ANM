import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const dataDir = path.join(root, "src", "data");
const publicDir = path.join(root, "public");

const errors = [];
const warnings = [];
const info = [];

function readJson(fileName) {
  const filePath = path.join(dataDir, fileName);

  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch (error) {
    errors.push(`${fileName}: cannot read or parse JSON (${error.message})`);
    return [];
  }
}

function normalize(value) {
  return String(value ?? "").trim().toLowerCase();
}

function isBlank(value) {
  return value == null || (typeof value === "string" && value.trim() === "");
}

function asArray(value) {
  return Array.isArray(value) ? value : [];
}

function addDuplicateChecks(items, key, label) {
  const seen = new Map();

  for (const item of items) {
    const value = normalize(item?.[key]);

    if (!value) {
      continue;
    }

    if (seen.has(value)) {
      errors.push(`${label}: duplicate ${key} "${item[key]}"`);
    } else {
      seen.set(value, item);
    }
  }
}

function makeTaxonomySet(items) {
  const values = new Set();

  for (const item of items) {
    if (typeof item === "string") {
      values.add(normalize(item));
      continue;
    }

    values.add(normalize(item?.id));
    values.add(normalize(item?.slug));
    values.add(normalize(item?.name));
  }

  values.delete("");
  return values;
}

function makeAnimeReferenceMap(anime) {
  const refs = new Map();

  for (const title of anime) {
    for (const value of [title.id, title.slug, title.title, title.titleRu]) {
      const key = normalize(value);
      if (key) {
        refs.set(key, title);
      }
    }
  }

  return refs;
}

function publicAssetExists(src) {
  if (isBlank(src)) {
    return false;
  }

  const normalizedSrc = String(src).replace(/^\/+/, "");
  return fs.existsSync(path.join(publicDir, normalizedSrc));
}

function validateTaxonomy(items, label) {
  addDuplicateChecks(items, "id", label);
  addDuplicateChecks(items, "slug", label);

  for (const item of items) {
    if (typeof item === "string") {
      if (isBlank(item)) {
        errors.push(`${label}: empty string item`);
      }
      continue;
    }

    if (isBlank(item?.id)) {
      errors.push(`${label}: item is missing id`);
    }

    if (isBlank(item?.name)) {
      errors.push(`${label}: item "${item?.id ?? "unknown"}" is missing name`);
    }
  }
}

function validateCollections(collections, anime, animeRefs) {
  addDuplicateChecks(collections, "id", "collections.json");
  addDuplicateChecks(collections, "slug", "collections.json");

  const animeByCollection = new Map();
  for (const title of anime) {
    for (const collectionId of asArray(title.collections)) {
      const current = animeByCollection.get(collectionId) ?? [];
      current.push(title.id);
      animeByCollection.set(collectionId, current);
    }
  }

  for (const collection of collections) {
    if (isBlank(collection?.id)) {
      errors.push("collections.json: collection is missing id");
    }

    if (isBlank(collection?.slug)) {
      errors.push(`collections.json: collection "${collection?.id ?? "unknown"}" is missing slug`);
    }

    if (isBlank(collection?.name)) {
      errors.push(`collections.json: collection "${collection?.id ?? collection?.slug ?? "unknown"}" is missing name`);
    }

    for (const animeId of asArray(collection?.animeIds)) {
      if (!animeRefs.has(normalize(animeId))) {
        errors.push(`collections.json: collection "${collection.slug}" has unknown animeId "${animeId}"`);
      }
    }

    for (const title of asArray(collection?.titles)) {
      if (!animeRefs.has(normalize(title))) {
        errors.push(`collections.json: collection "${collection.slug}" has unknown title "${title}"`);
      }
    }

    const linkedAnime = animeByCollection.get(collection?.id) ?? [];
    if (linkedAnime.length === 0) {
      warnings.push(`collections.json: collection "${collection?.slug ?? collection?.id}" is empty`);
    }
  }
}

function validateAnime(anime, collections, genreSet, moodSet, animeRefs) {
  addDuplicateChecks(anime, "id", "anime.json");

  const collectionIds = new Set(collections.map((collection) => normalize(collection.id)).filter(Boolean));

  for (const title of anime) {
    const label = title?.id || title?.title || "unknown";

    if (isBlank(title?.id)) {
      errors.push(`anime.json: title "${label}" is missing id`);
    }

    if (isBlank(title?.slug) && isBlank(title?.id)) {
      errors.push(`anime.json: title "${label}" needs slug or id for routing`);
    }

    if (isBlank(title?.title)) {
      errors.push(`anime.json: title "${label}" has empty title`);
    }

    if (isBlank(title?.titleRu)) {
      errors.push(`anime.json: title "${label}" has empty titleRu`);
    }

    for (const genre of asArray(title?.genres)) {
      if (!genreSet.has(normalize(genre))) {
        errors.push(`anime.json: "${label}" uses unknown genre "${genre}"`);
      }
    }

    for (const mood of asArray(title?.moods)) {
      if (!moodSet.has(normalize(mood))) {
        errors.push(`anime.json: "${label}" uses unknown mood "${mood}"`);
      }
    }

    for (const collectionId of asArray(title?.collections)) {
      if (!collectionIds.has(normalize(collectionId))) {
        errors.push(`anime.json: "${label}" uses unknown collection "${collectionId}"`);
      }
    }

    for (const reference of asArray(title?.similarTitles)) {
      if (!animeRefs.has(normalize(reference))) {
        warnings.push(`anime.json: "${label}" similarTitles has external or unknown title "${reference}"`);
      }
    }

    for (const reference of asArray(title?.watchAfter)) {
      if (!animeRefs.has(normalize(reference))) {
        warnings.push(`anime.json: "${label}" watchAfter has external or unknown title "${reference}"`);
      }
    }

    if (!isBlank(title?.coverImage) && !publicAssetExists(title.coverImage)) {
      warnings.push(`anime.json: "${label}" missing asset ${title.coverImage}`);
    }

    if (isBlank(title?.coverImage)) {
      warnings.push(`anime.json: "${label}" has empty coverImage`);
    }
  }
}

const anime = readJson("anime.json");
const collections = readJson("collections.json");
const genres = readJson("genres.json");
const moods = readJson("moods.json");

const animeRefs = makeAnimeReferenceMap(anime);

validateTaxonomy(genres, "genres.json");
validateTaxonomy(moods, "moods.json");
validateCollections(collections, anime, animeRefs);
validateAnime(anime, collections, makeTaxonomySet(genres), makeTaxonomySet(moods), animeRefs);

info.push(`anime: ${anime.length}`);
info.push(`collections: ${collections.length}`);
info.push(`genres: ${genres.length}`);
info.push(`moods: ${moods.length}`);

function printSection(title, items) {
  console.log(`\n${title}`);
  if (items.length === 0) {
    console.log("  none");
    return;
  }

  for (const item of items) {
    console.log(`  - ${item}`);
  }
}

console.log("ANM data validation report");
printSection("Summary", info);
printSection("Errors", errors);
printSection("Warnings", warnings);

if (errors.length > 0) {
  console.error(`\nValidation failed: ${errors.length} error(s), ${warnings.length} warning(s).`);
  process.exit(1);
}

console.log(`\nValidation passed: 0 error(s), ${warnings.length} warning(s).`);
