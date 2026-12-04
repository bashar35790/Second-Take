export type SortOption = "highest-rated" | "newest" | "oldest" | "title-asc";

export interface DiscoveryFilters {
  genre: string;
  year: string;
  sort: SortOption;
}

export interface SanityImageHotspot {
  x: number;
  y: number;
  height: number;
  width: number;
}

export interface SanityImageCrop {
  top: number;
  bottom: number;
  left: number;
  right: number;
}

export interface SanityImageAsset {
  _type: "image";
  asset: {
    _type: "reference";
    _ref: string;
  };
  alt?: string;
  hotspot?: SanityImageHotspot;
  crop?: SanityImageCrop;
}

export interface Genre {
  _id: string;
  name: string;
  slug: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SiteSettings {
  siteTitle: string;
  navItems: NavItem[];
  defaultDescription?: string;
}

export interface Review {
  _id: string;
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

export interface FilmSummary {
  _id: string;
  title: string;
  slug: string;
  releaseYear: number;
  genre: Genre;
  runtimeMinutes: number;
  synopsis: string;
  stillImage: SanityImageAsset | null;
  averageRating: number | null;
  scoredReviewCount: number;
}

export interface FilmDetail extends FilmSummary {
  reviews: Review[];
}

export interface FeaturedFilmBlockData {
  _type: "featuredFilmBlock";
  _key: string;
  eyebrowLabel: string;
  ctaLabel: string;
  film: FilmSummary | null;
}

export interface FilmDiscoveryBlockData {
  _type: "filmDiscoveryBlock";
  _key: string;
  heading: string;
  showGenreFilter: boolean;
  showYearFilter: boolean;
  showSortControl: boolean;
  defaultSort: SortOption;
}

export type PageBlock = FeaturedFilmBlockData | FilmDiscoveryBlockData;

export interface PageDocument {
  _id: string;
  title: string;
  slug: string;
  blocks: PageBlock[];
}
