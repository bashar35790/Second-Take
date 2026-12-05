import { describe, expect, it } from "vitest";

import {
  SORT_OPTIONS,
  extractFilterOptions,
  filterAndSortFilms,
  isSortOption,
  parseDiscoveryParams,
  type SearchParamsReader,
} from "@/lib/filters";
import type { DiscoveryFilters, FilmSummary, Genre } from "@/types/cms";

const drama: Genre = { _id: "genre-drama", name: "Drama", slug: "drama" };
const comedy: Genre = { _id: "genre-comedy", name: "Comedy", slug: "comedy" };
const thriller: Genre = {
  _id: "genre-thriller",
  name: "Thriller",
  slug: "thriller",
};

interface MakeFilmInput {
  id: string;
  title: string;
  year: number;
  genre: Genre;
  rating?: number | null;
}

function makeFilm({
  id,
  title,
  year,
  genre,
  rating = null,
}: MakeFilmInput): FilmSummary {
  return {
    _id: id,
    title,
    slug: id,
    releaseYear: year,
    genre,
    runtimeMinutes: 100,
    synopsis: `${title} synopsis`,
    stillImage: null,
    averageRating: rating,
    scoredReviewCount: rating === null ? 0 : 1,
  };
}

const films: FilmSummary[] = [
  makeFilm({ id: "film-a", title: "Aurora", year: 2024, genre: drama, rating: 4.5 }),
  makeFilm({ id: "film-b", title: "Bravo", year: 2026, genre: comedy, rating: 4.5 }),
  makeFilm({ id: "film-c", title: "Cinder", year: 2025, genre: drama, rating: 4 }),
  makeFilm({ id: "film-d", title: "Delta", year: 2026, genre: thriller }),
  makeFilm({ id: "film-e", title: "Echo", year: 2025, genre: comedy }),
  makeFilm({ id: "film-f", title: "Foxtrot", year: 2024, genre: drama, rating: 3.5 }),
];

const validGenres = ["drama", "comedy", "thriller"];
const validYears = [2023, 2024, 2025, 2026];

const allFilters: DiscoveryFilters = {
  genre: "all",
  year: "all",
  sort: "title-asc",
};

function params(entries: Record<string, string> = {}): SearchParamsReader {
  return new URLSearchParams(entries);
}

function filmIds(result: readonly FilmSummary[]): string[] {
  return result.map((film) => film._id);
}

describe("parseDiscoveryParams", () => {
  it("returns defaults when no params are present", () => {
    expect(parseDiscoveryParams(params(), validGenres, validYears)).toEqual({
      genre: "all",
      year: "all",
      sort: "highest-rated",
    });
  });

  it("keeps valid genre, year, and sort parameters", () => {
    expect(
      parseDiscoveryParams(
        params({ genre: "drama", year: "2025", sort: "newest" }),
        validGenres,
        validYears
      )
    ).toEqual({ genre: "drama", year: "2025", sort: "newest" });
  });

  it("falls back to all for unknown genre and year values", () => {
    expect(
      parseDiscoveryParams(
        params({ genre: "horror", year: "1999" }),
        validGenres,
        validYears
      )
    ).toEqual({ genre: "all", year: "all", sort: "highest-rated" });
  });

  it("rejects non-integer and non-numeric years", () => {
    expect(
      parseDiscoveryParams(params({ year: "2025.5" }), validGenres, validYears)
        .year
    ).toBe("all");
    expect(
      parseDiscoveryParams(params({ year: "abc" }), validGenres, validYears).year
    ).toBe("all");
  });

  it("uses the provided default sort for invalid sort values", () => {
    expect(
      parseDiscoveryParams(
        params({ sort: "random" }),
        validGenres,
        validYears,
        "oldest"
      ).sort
    ).toBe("oldest");
  });
});

describe("filterAndSortFilms", () => {
  it("filters by genre", () => {
    const result = filterAndSortFilms(films, {
      ...allFilters,
      genre: "drama",
    });
    expect(filmIds(result)).toEqual(["film-a", "film-c", "film-f"]);
  });

  it("filters by release year", () => {
    const result = filterAndSortFilms(films, {
      ...allFilters,
      year: "2025",
    });
    expect(filmIds(result)).toEqual(["film-c", "film-e"]);
  });

  it("combines genre and release year filters", () => {
    const result = filterAndSortFilms(films, {
      ...allFilters,
      genre: "drama",
      year: "2024",
    });
    expect(filmIds(result)).toEqual(["film-a", "film-f"]);
  });

  it("returns an empty array when nothing matches", () => {
    expect(
      filterAndSortFilms(films, { ...allFilters, genre: "horror" })
    ).toEqual([]);
  });

  it("returns every film when the filters are set to all", () => {
    expect(filterAndSortFilms(films, allFilters)).toHaveLength(films.length);
  });

  it("does not mutate the input array", () => {
    const snapshot = [...films];
    filterAndSortFilms(films, {
      genre: "all",
      year: "all",
      sort: "highest-rated",
    });
    expect(films).toEqual(snapshot);
  });

  it("sorts highest rated first and places unrated films last", () => {
    const result = filterAndSortFilms(films, {
      genre: "all",
      year: "all",
      sort: "highest-rated",
    });
    expect(filmIds(result)).toEqual([
      "film-b",
      "film-a",
      "film-c",
      "film-f",
      "film-d",
      "film-e",
    ]);
  });

  it("sorts newest first with a title tie-break", () => {
    const result = filterAndSortFilms(films, {
      genre: "all",
      year: "all",
      sort: "newest",
    });
    expect(filmIds(result)).toEqual([
      "film-b",
      "film-d",
      "film-c",
      "film-e",
      "film-a",
      "film-f",
    ]);
  });

  it("sorts oldest first with a title tie-break", () => {
    const result = filterAndSortFilms(films, {
      genre: "all",
      year: "all",
      sort: "oldest",
    });
    expect(filmIds(result)).toEqual([
      "film-a",
      "film-f",
      "film-c",
      "film-e",
      "film-b",
      "film-d",
    ]);
  });

  it("sorts by title alphabetically", () => {
    const result = filterAndSortFilms(films, {
      genre: "all",
      year: "all",
      sort: "title-asc",
    });
    expect(filmIds(result)).toEqual([
      "film-a",
      "film-b",
      "film-c",
      "film-d",
      "film-e",
      "film-f",
    ]);
  });
});

describe("extractFilterOptions", () => {
  it("returns unique genres sorted by name and years sorted descending", () => {
    expect(extractFilterOptions(films)).toEqual({
      genres: [comedy, drama, thriller],
      years: [2026, 2025, 2024],
    });
  });

  it("returns empty options for an empty film list", () => {
    expect(extractFilterOptions([])).toEqual({ genres: [], years: [] });
  });
});

describe("isSortOption", () => {
  it("recognizes every supported sort option", () => {
    for (const option of SORT_OPTIONS) {
      expect(isSortOption(option)).toBe(true);
    }
  });

  it("rejects unsupported and missing sort options", () => {
    expect(isSortOption("random")).toBe(false);
    expect(isSortOption(null)).toBe(false);
  });
});
