import { createReadStream, existsSync } from "node:fs";
import path from "node:path";
import { loadEnvFile } from "node:process";

import { createClient, type IdentifiedSanityDocumentStub } from "@sanity/client";

const envPath = path.resolve(process.cwd(), ".env.local");
if (existsSync(envPath)) {
  loadEnvFile(envPath);
}

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2026-01-01";
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId || !dataset) {
  throw new Error(
    "Missing NEXT_PUBLIC_SANITY_PROJECT_ID or NEXT_PUBLIC_SANITY_DATASET. Add them to fullStack/.env.local."
  );
}

if (!token) {
  throw new Error(
    "Missing SANITY_API_WRITE_TOKEN. Create an Editor token in Sanity Manage and add it to fullStack/.env.local."
  );
}

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  token,
  useCdn: false,
});

interface ImageReference {
  _type: "image";
  asset: {
    _type: "reference";
    _ref: string;
  };
}

interface GenreSeed {
  _id: string;
  name: string;
  slug: string;
}

interface FilmSeed {
  _id: string;
  title: string;
  slug: string;
  releaseYear: number;
  genreId: string;
  runtimeMinutes: number;
  synopsis: string;
  imageFile: string;
  alt: string;
}

interface ReviewSeed {
  _id: string;
  filmId: string;
  reviewerName: string;
  headline: string;
  storyRating?: number;
  performancesRating?: number;
  visualsRating?: number;
  overallRatingOverride?: number;
  body: string;
  spoilerContent?: string;
  publishedAt: string;
}

const seedAssetsDir = path.resolve(process.cwd(), "seed-assets");

const genres: GenreSeed[] = [
  { _id: "genre-drama", name: "Drama", slug: "drama" },
  { _id: "genre-comedy", name: "Comedy", slug: "comedy" },
  { _id: "genre-thriller", name: "Thriller", slug: "thriller" },
  { _id: "genre-sci-fi", name: "Sci-Fi", slug: "sci-fi" },
];

const films: FilmSeed[] = [
  {
    _id: "film-the-quiet-harbor",
    title: "The Quiet Harbor",
    slug: "the-quiet-harbor",
    releaseYear: 2026,
    genreId: "genre-drama",
    runtimeMinutes: 104,
    synopsis:
      "Returning home to a fading coastal town, a lighthouse keeper finds letters lost at sea.",
    imageFile: "The Quiet Harbor.png",
    alt: "A lighthouse keeper stands on a stone breakwater at dusk, watching a lighthouse across the water.",
  },
  {
    _id: "film-one-stop-away",
    title: "One Stop Away",
    slug: "one-stop-away",
    releaseYear: 2025,
    genreId: "genre-comedy",
    runtimeMinutes: 98,
    synopsis:
      "A stranded commuter and a stationmaster trade detours until the last train becomes an unexpected friendship.",
    imageFile: "One Stop Away.png",
    alt: "Two travellers wait beneath a village railway shelter on a bright afternoon.",
  },
  {
    _id: "film-when-morning-comes",
    title: "When Morning Comes",
    slug: "when-morning-comes",
    releaseYear: 2024,
    genreId: "genre-drama",
    runtimeMinutes: 112,
    synopsis:
      "Across one sleepless night, a family in a rain-soaked alley decides what it is willing to forgive.",
    imageFile: "When Morning Comes.png",
    alt: "A lone figure walks through a narrow, rain-slicked city alley toward the light.",
  },
  {
    _id: "film-salt-and-static",
    title: "Salt & Static",
    slug: "salt-and-static",
    releaseYear: 2023,
    genreId: "genre-thriller",
    runtimeMinutes: 118,
    synopsis:
      "A radio operator on a remote island intercepts a distress call that should not exist.",
    imageFile: "One Stop Away.png",
    alt: "A traveller pauses under a wooden shelter, echoing the film's coastal isolation.",
  },
  {
    _id: "film-the-long-orbit",
    title: "The Long Orbit",
    slug: "the-long-orbit",
    releaseYear: 2022,
    genreId: "genre-sci-fi",
    runtimeMinutes: 126,
    synopsis:
      "Two engineers keep a dying research station alive while waiting for a signal from home.",
    imageFile: "The Quiet Harbor.png",
    alt: "A solitary figure looks across a dark shoreline, evoking distance and isolation.",
  },
  {
    _id: "film-a-minor-key",
    title: "A Minor Key",
    slug: "a-minor-key",
    releaseYear: 2021,
    genreId: "genre-drama",
    runtimeMinutes: 96,
    synopsis:
      "A retired piano tuner returns to the concert hall where his career quietly ended.",
    imageFile: "When Morning Comes.png",
    alt: "A figure walks down a shadowed lane, suggesting a reflective, quiet journey.",
  },
];

const reviews: ReviewSeed[] = [
  {
    _id: "review-quiet-harbor-clara-bennett",
    filmId: "film-the-quiet-harbor",
    reviewerName: "Clara Bennett",
    headline: "Where the tide keeps secrets",
    storyRating: 4.5,
    performancesRating: 4,
    visualsRating: 4,
    body: "With salt in its air and grief at its heart, The Quiet Harbor finds poetry in a lighthouse keeper's daily rituals. A cache of unsent letters draws her back into the life of the town she left behind. Small gestures carry the story, while the patient camera lets sea and silence say what its characters cannot.",
    spoilerContent:
      "The final letter reveals that the keeper's brother never left the harbor at all; the lighthouse lamp she tends each night was his last request. Knowing this reframes every ritual in the film as an act of quiet devotion.",
    publishedAt: "2026-02-14T09:00:00.000Z",
  },
  {
    _id: "review-one-stop-away-marcus-reed",
    filmId: "film-one-stop-away",
    reviewerName: "Marcus Reed",
    headline: "A small detour worth taking",
    storyRating: 4,
    performancesRating: 4,
    visualsRating: 4,
    body: "One Stop Away understands that the best comedies are built on patience. Its two leads bicker with the timing of a long-married couple, and the film's warmth sneaks up on you between missed trains and shared sandwiches.",
    publishedAt: "2025-09-03T12:00:00.000Z",
  },
  {
    _id: "review-salt-and-static-ada-okafor",
    filmId: "film-salt-and-static",
    reviewerName: "Ada Okafor",
    headline: "A frequency that will not let go",
    storyRating: 4,
    performancesRating: 4,
    visualsRating: 5,
    body: "Salt & Static turns a radio room into a pressure cooker. Every hiss and crackle feels deliberate, and the film's isolation drills into you long before the mystery resolves.",
    spoilerContent:
      "The distress call is her own voice, recorded years earlier on a loop the station has been broadcasting to itself. The island was never haunted; it was grieving.",
    publishedAt: "2024-01-19T18:30:00.000Z",
  },
  {
    _id: "review-salt-and-static-noah-whitfield",
    filmId: "film-salt-and-static",
    reviewerName: "Noah Whitfield",
    headline: "Tense, but thinner than it thinks",
    storyRating: 3.5,
    performancesRating: 3.5,
    visualsRating: 3.5,
    overallRatingOverride: 3.5,
    body: "The atmosphere is immaculate and the central performance is committed, though the final act mistakes volume for clarity. Still, it lingers like static in a quiet room.",
    publishedAt: "2024-02-02T08:15:00.000Z",
  },
  {
    _id: "review-the-long-orbit-priya-nair",
    filmId: "film-the-long-orbit",
    reviewerName: "Priya Nair",
    headline: "Distance, measured in patience",
    storyRating: 4.5,
    performancesRating: 4.5,
    visualsRating: 4.5,
    body: "The Long Orbit is science fiction with the temperament of a chamber play. Its silences are enormous, and its two engineers make loneliness feel like a shared, almost tender responsibility.",
    publishedAt: "2023-06-11T20:00:00.000Z",
  },
  {
    _id: "review-a-minor-key-tomas-lindqvist",
    filmId: "film-a-minor-key",
    reviewerName: "Tomas Lindqvist",
    headline: "The room remembers",
    storyRating: 3,
    performancesRating: 3.5,
    visualsRating: 3,
    body: "A Minor Key is modest to a fault, but its closing recital earns the restraint that precedes it. A film about returning to the scene of a small, private failure.",
    publishedAt: "2022-03-27T10:45:00.000Z",
  },
];

async function getOrUploadImage(fileName: string): Promise<ImageReference> {
  const existingAssetId = await client.fetch<string | null>(
    `*[_type == "sanity.imageAsset" && originalFilename == $fileName][0]._id`,
    { fileName }
  );

  if (existingAssetId) {
    return {
      _type: "image",
      asset: { _type: "reference", _ref: existingAssetId },
    };
  }

  const filePath = path.join(seedAssetsDir, fileName);
  if (!existsSync(filePath)) {
    throw new Error(
      `Missing seed asset "${fileName}". Expected at ${filePath}. Add landscape still images to fullStack/seed-assets/ (see execution-plan M-2).`
    );
  }

  const asset = await client.assets.upload("image", createReadStream(filePath), {
    filename: fileName,
  });

  return {
    _type: "image",
    asset: { _type: "reference", _ref: asset._id },
  };
}

async function main() {
  console.log(`Seeding dataset "${dataset}" in project "${projectId}"...`);

  const imageCache = new Map<string, ImageReference>();
  for (const film of films) {
    if (!imageCache.has(film.imageFile)) {
      imageCache.set(film.imageFile, await getOrUploadImage(film.imageFile));
    }
  }

  const genreDocuments = genres.map((genre) => ({
    _id: genre._id,
    _type: "genre",
    name: genre.name,
    slug: { _type: "slug", current: genre.slug },
  }));

  const filmDocuments = films.map((film) => ({
    _id: film._id,
    _type: "film",
    title: film.title,
    slug: { _type: "slug", current: film.slug },
    releaseYear: film.releaseYear,
    genre: { _type: "reference", _ref: film.genreId },
    runtimeMinutes: film.runtimeMinutes,
    synopsis: film.synopsis,
    stillImage: {
      ...imageCache.get(film.imageFile),
      alt: film.alt,
    },
  }));

  const reviewDocuments = reviews.map((review) => ({
    _id: review._id,
    _type: "review",
    film: { _type: "reference", _ref: review.filmId },
    reviewerName: review.reviewerName,
    headline: review.headline,
    ...(review.storyRating !== undefined
      ? { storyRating: review.storyRating }
      : {}),
    ...(review.performancesRating !== undefined
      ? { performancesRating: review.performancesRating }
      : {}),
    ...(review.visualsRating !== undefined
      ? { visualsRating: review.visualsRating }
      : {}),
    ...(review.overallRatingOverride !== undefined
      ? { overallRatingOverride: review.overallRatingOverride }
      : {}),
    body: review.body,
    ...(review.spoilerContent !== undefined
      ? { spoilerContent: review.spoilerContent }
      : {}),
    publishedAt: review.publishedAt,
  }));

  const siteSettingsDocument = {
    _id: "siteSettings",
    _type: "siteSettings",
    siteTitle: "Second Take",
    navItems: [
      { _key: "nav-films", _type: "navItem", label: "Films", href: "/films" },
    ],
    defaultDescription:
      "An editorial film journal of quiet, considered reviews and the films worth a second look.",
  };

  const homePageDocument = {
    _id: "page-home",
    _type: "page",
    title: "Home",
    slug: { _type: "slug", current: "home" },
    blocks: [
      {
        _key: "block-featured-film",
        _type: "featuredFilmBlock",
        eyebrowLabel: "EDITOR'S PICK",
        film: { _type: "reference", _ref: "film-the-quiet-harbor" },
        ctaLabel: "Read reviews",
      },
      {
        _key: "block-film-discovery",
        _type: "filmDiscoveryBlock",
        heading: "Discover films",
        showGenreFilter: true,
        showYearFilter: true,
        showSortControl: true,
        defaultSort: "highest-rated",
      },
    ],
  };

  const documents: IdentifiedSanityDocumentStub[] = [
    ...genreDocuments,
    ...filmDocuments,
    ...reviewDocuments,
    siteSettingsDocument,
    homePageDocument,
  ];

  const transaction = client.transaction();
  for (const document of documents) {
    transaction.createOrReplace(document);
  }
  await transaction.commit();

  console.log(
    `Seeded ${genreDocuments.length} genres, ${filmDocuments.length} films, ${reviewDocuments.length} reviews, 1 siteSettings and 1 page.`
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
