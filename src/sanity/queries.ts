import { cache } from "react";

import { isSortOption } from "@/lib/filters";
import {
  calculateFilmAggregate,
  type ReviewScoreFields,
} from "@/lib/ratings";
import type {
  FilmDetail,
  FilmSummary,
  Genre,
  PageBlock,
  PageDocument,
  Review,
  SanityImageAsset,
  SanityImageCrop,
  SanityImageHotspot,
  SiteSettings,
} from "@/types/cms";

import { sanityFetch } from "./client";

export const SITE_SETTINGS_QUERY = `*[_type == "siteSettings"][0]{
  siteTitle,
  "navItems": navItems[]{ label, href },
  defaultDescription
}`;

export const ALL_FILMS_DISCOVERY_QUERY = `*[_type == "film"] | order(releaseYear desc) {
  _id,
  title,
  "slug": slug.current,
  releaseYear,
  runtimeMinutes,
  synopsis,
  "genre": genre->{ _id, name, "slug": slug.current },
  "stillImage": stillImage{ _type, asset, alt, hotspot, crop },
  "reviews": *[_type == "review" && references(^._id)]{
    storyRating,
    performancesRating,
    visualsRating,
    overallRatingOverride
  }
}`;

export const FILM_BY_SLUG_QUERY = `*[_type == "film" && slug.current == $slug][0] {
  _id,
  title,
  "slug": slug.current,
  releaseYear,
  runtimeMinutes,
  synopsis,
  "genre": genre->{ _id, name, "slug": slug.current },
  "stillImage": stillImage{ _type, asset, alt, hotspot, crop },
  "reviews": *[_type == "review" && references(^._id)] | order(publishedAt desc) {
    _id,
    reviewerName,
    headline,
    storyRating,
    performancesRating,
    visualsRating,
    overallRatingOverride,
    body,
    spoilerContent,
    publishedAt
  }
}`;

export const PAGE_BY_SLUG_QUERY = `*[_type == "page" && slug.current == $slug][0] {
  _id,
  title,
  "slug": slug.current,
  "blocks": blocks[] {
    _key,
    _type,
    _type == "featuredFilmBlock" => {
      eyebrowLabel,
      ctaLabel,
      "film": film-> {
        _id,
        title,
        "slug": slug.current,
        releaseYear,
        runtimeMinutes,
        synopsis,
        "genre": genre->{ _id, name, "slug": slug.current },
        "stillImage": stillImage{ _type, asset, alt, hotspot, crop },
        "reviews": *[_type == "review" && references(^._id)]{
          storyRating,
          performancesRating,
          visualsRating,
          overallRatingOverride
        }
      }
    },
    _type == "filmDiscoveryBlock" => {
      heading,
      showGenreFilter,
      showYearFilter,
      showSortControl,
      defaultSort
    }
  }
}`;

interface RawReviewScore {
  storyRating?: number | null;
  performancesRating?: number | null;
  visualsRating?: number | null;
  overallRatingOverride?: number | null;
}

interface RawGenre {
  _id: string;
  name: string;
  slug: string;
}

interface RawImage {
  _type: "image";
  asset: { _type: "reference"; _ref: string } | null;
  alt?: string | null;
  hotspot?: SanityImageHotspot | null;
  crop?: SanityImageCrop | null;
}

interface RawFilmSummary {
  _id: string;
  title: string;
  slug: string;
  releaseYear: number;
  runtimeMinutes: number;
  synopsis: string;
  genre: RawGenre | null;
  stillImage: RawImage | null;
  reviews: RawReviewScore[];
}

interface RawReview extends RawReviewScore {
  _id: string;
  reviewerName: string;
  headline: string;
  body: string;
  spoilerContent?: string | null;
  publishedAt: string;
}

interface RawFilmDetail extends Omit<RawFilmSummary, "reviews"> {
  reviews: RawReview[];
}

interface RawFeaturedFilmBlock {
  _key: string;
  _type: "featuredFilmBlock";
  eyebrowLabel: string;
  ctaLabel: string;
  film: RawFilmSummary | null;
}

interface RawFilmDiscoveryBlock {
  _key: string;
  _type: "filmDiscoveryBlock";
  heading: string;
  showGenreFilter: boolean;
  showYearFilter: boolean;
  showSortControl: boolean;
  defaultSort: string;
}

type RawPageBlock = RawFeaturedFilmBlock | RawFilmDiscoveryBlock;

interface RawPage {
  _id: string;
  title: string;
  slug: string;
  blocks: RawPageBlock[];
}

interface RawSiteSettings {
  siteTitle: string;
  navItems: { label: string; href: string }[] | null;
  defaultDescription?: string | null;
}

const UNCATEGORIZED_GENRE: Genre = {
  _id: "genre-uncategorized",
  name: "Uncategorized",
  slug: "uncategorized",
};

const DEFAULT_SITE_SETTINGS: SiteSettings = {
  siteTitle: "Second Take",
  navItems: [{ label: "Films", href: "/films" }],
};

function toScoreFields(raw: RawReviewScore): ReviewScoreFields {
  return {
    storyRating: raw.storyRating ?? undefined,
    performancesRating: raw.performancesRating ?? undefined,
    visualsRating: raw.visualsRating ?? undefined,
    overallRatingOverride: raw.overallRatingOverride ?? undefined,
  };
}

function toGenre(raw: RawGenre | null): Genre {
  if (!raw) {
    return UNCATEGORIZED_GENRE;
  }
  return { _id: raw._id, name: raw.name, slug: raw.slug };
}

function toStillImage(raw: RawImage | null): SanityImageAsset | null {
  if (!raw || !raw.asset) {
    return null;
  }
  return {
    _type: "image",
    asset: raw.asset,
    alt: raw.alt ?? undefined,
    hotspot: raw.hotspot ?? undefined,
    crop: raw.crop ?? undefined,
  };
}

function toFilmSummary(raw: RawFilmSummary): FilmSummary {
  const aggregate = calculateFilmAggregate(raw.reviews.map(toScoreFields));
  return {
    _id: raw._id,
    title: raw.title,
    slug: raw.slug,
    releaseYear: raw.releaseYear,
    genre: toGenre(raw.genre),
    runtimeMinutes: raw.runtimeMinutes,
    synopsis: raw.synopsis,
    stillImage: toStillImage(raw.stillImage),
    averageRating: aggregate.averageRating,
    scoredReviewCount: aggregate.scoredReviewCount,
  };
}

function toReview(raw: RawReview): Review {
  return {
    _id: raw._id,
    reviewerName: raw.reviewerName,
    headline: raw.headline,
    storyRating: raw.storyRating ?? undefined,
    performancesRating: raw.performancesRating ?? undefined,
    visualsRating: raw.visualsRating ?? undefined,
    overallRatingOverride: raw.overallRatingOverride ?? undefined,
    body: raw.body,
    spoilerContent: raw.spoilerContent ?? undefined,
    publishedAt: raw.publishedAt,
  };
}

function toPageBlock(raw: RawPageBlock): PageBlock | null {
  if (raw._type === "featuredFilmBlock") {
    return {
      _type: "featuredFilmBlock",
      _key: raw._key,
      eyebrowLabel: raw.eyebrowLabel,
      ctaLabel: raw.ctaLabel,
      film: raw.film ? toFilmSummary(raw.film) : null,
    };
  }

  if (raw._type === "filmDiscoveryBlock") {
    return {
      _type: "filmDiscoveryBlock",
      _key: raw._key,
      heading: raw.heading,
      showGenreFilter: raw.showGenreFilter,
      showYearFilter: raw.showYearFilter,
      showSortControl: raw.showSortControl,
      defaultSort: isSortOption(raw.defaultSort)
        ? raw.defaultSort
        : "highest-rated",
    };
  }

  return null;
}

export const getSiteSettings = cache(async (): Promise<SiteSettings> => {
  const raw = await sanityFetch<RawSiteSettings | null>({
    query: SITE_SETTINGS_QUERY,
    tags: ["siteSettings"],
  });

  if (!raw) {
    return DEFAULT_SITE_SETTINGS;
  }

  return {
    siteTitle: raw.siteTitle || DEFAULT_SITE_SETTINGS.siteTitle,
    navItems:
      raw.navItems && raw.navItems.length > 0
        ? raw.navItems
        : DEFAULT_SITE_SETTINGS.navItems,
    defaultDescription: raw.defaultDescription ?? undefined,
  };
});

export const getPageBySlug = cache(
  async (slug: string): Promise<PageDocument | null> => {
    const raw = await sanityFetch<RawPage | null>({
      query: PAGE_BY_SLUG_QUERY,
      params: { slug },
      tags: ["page", "film", "review"],
    });

    if (!raw) {
      return null;
    }

    const blocks = raw.blocks
      .map(toPageBlock)
      .filter((block): block is PageBlock => block !== null);

    return {
      _id: raw._id,
      title: raw.title,
      slug: raw.slug,
      blocks,
    };
  }
);

export const getAllFilmsForDiscovery = cache(
  async (): Promise<FilmSummary[]> => {
    const raw = await sanityFetch<RawFilmSummary[]>({
      query: ALL_FILMS_DISCOVERY_QUERY,
      tags: ["film", "review", "genre"],
    });

    return raw.map(toFilmSummary);
  }
);

export const getFilmBySlug = cache(
  async (slug: string): Promise<FilmDetail | null> => {
    const raw = await sanityFetch<RawFilmDetail | null>({
      query: FILM_BY_SLUG_QUERY,
      params: { slug },
      tags: ["film", "review", "genre"],
    });

    if (!raw) {
      return null;
    }

    return {
      ...toFilmSummary(raw),
      reviews: raw.reviews.map(toReview),
    };
  }
);
