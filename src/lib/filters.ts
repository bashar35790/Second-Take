import type {
  DiscoveryFilters,
  FilmSummary,
  Genre,
  SortOption,
} from "@/types/cms";

export const SORT_OPTIONS = [
  "highest-rated",
  "newest",
  "oldest",
  "title-asc",
] as const satisfies readonly SortOption[];

export const SORT_LABELS: Record<SortOption, string> = {
  "highest-rated": "Highest rated",
  newest: "Newest first",
  oldest: "Oldest first",
  "title-asc": "Title (A–Z)",
};

export interface SearchParamsReader {
  get(name: string): string | null;
}

export interface FilterOptions {
  genres: Genre[];
  years: number[];
}

export function isSortOption(value: string | null): value is SortOption {
  return value !== null && (SORT_OPTIONS as readonly string[]).includes(value);
}

export function parseDiscoveryParams(
  searchParams: SearchParamsReader,
  validGenres: readonly string[],
  validYears: readonly number[],
  defaultSort: SortOption = "highest-rated"
): DiscoveryFilters {
  const genreParam = searchParams.get("genre");
  const yearParam = searchParams.get("year");
  const sortParam = searchParams.get("sort");

  const genre =
    genreParam !== null && validGenres.includes(genreParam)
      ? genreParam
      : "all";

  let year = "all";
  if (yearParam !== null) {
    const parsedYear = Number(yearParam);
    if (Number.isInteger(parsedYear) && validYears.includes(parsedYear)) {
      year = String(parsedYear);
    }
  }

  const sort = isSortOption(sortParam) ? sortParam : defaultSort;

  return { genre, year, sort };
}

function compareTitle(a: FilmSummary, b: FilmSummary): number {
  return a.title.localeCompare(b.title);
}

function compareHighestRated(a: FilmSummary, b: FilmSummary): number {
  if (a.averageRating !== null && b.averageRating !== null) {
    if (a.averageRating !== b.averageRating) {
      return b.averageRating - a.averageRating;
    }
  } else if (a.averageRating !== null) {
    return -1;
  } else if (b.averageRating !== null) {
    return 1;
  }

  return b.releaseYear - a.releaseYear || compareTitle(a, b);
}

export function filterAndSortFilms(
  films: readonly FilmSummary[],
  filters: DiscoveryFilters
): FilmSummary[] {
  const filtered = films.filter((film) => {
    const matchesGenre =
      filters.genre === "all" || film.genre.slug === filters.genre;
    const matchesYear =
      filters.year === "all" || String(film.releaseYear) === filters.year;
    return matchesGenre && matchesYear;
  });

  return [...filtered].sort((a, b) => {
    switch (filters.sort) {
      case "newest":
        return b.releaseYear - a.releaseYear || compareTitle(a, b);
      case "oldest":
        return a.releaseYear - b.releaseYear || compareTitle(a, b);
      case "title-asc":
        return compareTitle(a, b);
      case "highest-rated":
        return compareHighestRated(a, b);
    }
  });
}

export function extractFilterOptions(
  films: readonly FilmSummary[]
): FilterOptions {
  const genreBySlug = new Map<string, Genre>();
  const years = new Set<number>();

  for (const film of films) {
    if (!genreBySlug.has(film.genre.slug)) {
      genreBySlug.set(film.genre.slug, film.genre);
    }
    years.add(film.releaseYear);
  }

  return {
    genres: [...genreBySlug.values()].sort((a, b) =>
      a.name.localeCompare(b.name)
    ),
    years: [...years].sort((a, b) => b - a),
  };
}
