import { fireEvent, render, screen } from "@testing-library/react";
import type { ComponentProps } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { FilmDiscoveryClient } from "@/components/film/FilmDiscoveryClient";
import type { FilmSummary, Genre } from "@/types/cms";

const { replaceMock, searchParamsStore } = vi.hoisted(() => {
  let value = new URLSearchParams();
  const listeners = new Set<() => void>();

  return {
    replaceMock: vi.fn(),
    searchParamsStore: {
      get: () => value,
      subscribe: (listener: () => void) => {
        listeners.add(listener);
        return () => {
          listeners.delete(listener);
        };
      },
      set: (query: string) => {
        value = new URLSearchParams(query);
        listeners.forEach((listener) => listener());
      },
      reset: () => {
        value = new URLSearchParams();
        listeners.forEach((listener) => listener());
      },
    },
  };
});

vi.mock("next/navigation", async () => {
  const { useSyncExternalStore } = await import("react");

  return {
    useRouter: () => ({
      replace: (...args: [string, { scroll?: boolean }?]) => {
        replaceMock(...args);
        const [url] = args;
        const queryIndex = url.indexOf("?");
        searchParamsStore.set(
          queryIndex === -1 ? "" : url.slice(queryIndex + 1)
        );
      },
    }),
    usePathname: () => "/",
    useSearchParams: () =>
      useSyncExternalStore(searchParamsStore.subscribe, searchParamsStore.get),
  };
});

vi.mock("@/sanity/image", () => ({
  urlFor: vi.fn(),
}));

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

const baseProps: ComponentProps<typeof FilmDiscoveryClient> = {
  films,
  heading: "Discover films",
  showGenreFilter: true,
  showYearFilter: true,
  showSortControl: true,
  defaultSort: "highest-rated",
};

function getFilmTitles(): string[] {
  return screen
    .queryAllByRole("heading", { level: 3 })
    .map((heading) => heading.textContent ?? "");
}

beforeEach(() => {
  replaceMock.mockClear();
  searchParamsStore.reset();
});

describe("FilmDiscoveryClient", () => {
  it("renders the heading, filter controls, and all films in default order", () => {
    render(<FilmDiscoveryClient {...baseProps} />);

    expect(
      screen.getByRole("heading", { name: "Discover films" })
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Genre")).toBeInTheDocument();
    expect(screen.getByLabelText("Release year")).toBeInTheDocument();
    expect(screen.getByLabelText("Sort")).toBeInTheDocument();
    expect(getFilmTitles()).toEqual([
      "Bravo",
      "Aurora",
      "Cinder",
      "Foxtrot",
      "Delta",
      "Echo",
    ]);
  });

  it("filters films by genre and syncs the URL", () => {
    render(<FilmDiscoveryClient {...baseProps} />);

    fireEvent.change(screen.getByLabelText("Genre"), {
      target: { value: "drama" },
    });

    expect(getFilmTitles()).toEqual(["Aurora", "Cinder", "Foxtrot"]);
    expect(replaceMock).toHaveBeenLastCalledWith("/?genre=drama", {
      scroll: false,
    });
  });

  it("filters films by release year and syncs the URL", () => {
    render(<FilmDiscoveryClient {...baseProps} />);

    fireEvent.change(screen.getByLabelText("Release year"), {
      target: { value: "2025" },
    });

    expect(getFilmTitles()).toEqual(["Cinder", "Echo"]);
    expect(replaceMock).toHaveBeenLastCalledWith("/?year=2025", {
      scroll: false,
    });
  });

  it("sorts films and syncs the URL", () => {
    render(<FilmDiscoveryClient {...baseProps} />);

    fireEvent.change(screen.getByLabelText("Sort"), {
      target: { value: "title-asc" },
    });

    expect(getFilmTitles()).toEqual([
      "Aurora",
      "Bravo",
      "Cinder",
      "Delta",
      "Echo",
      "Foxtrot",
    ]);
    expect(replaceMock).toHaveBeenLastCalledWith("/?sort=title-asc", {
      scroll: false,
    });
  });

  it("shows the empty state and resets filters when nothing matches", () => {
    render(<FilmDiscoveryClient {...baseProps} />);

    fireEvent.change(screen.getByLabelText("Genre"), {
      target: { value: "comedy" },
    });
    fireEvent.change(screen.getByLabelText("Release year"), {
      target: { value: "2024" },
    });

    expect(
      screen.getByText("No films match the selected filters.")
    ).toBeInTheDocument();
    expect(getFilmTitles()).toEqual([]);

    fireEvent.click(screen.getByRole("button", { name: "Reset filters" }));

    expect(getFilmTitles()).toHaveLength(6);
    expect(screen.getByLabelText("Genre")).toHaveValue("all");
    expect(screen.getByLabelText("Release year")).toHaveValue("all");
    expect(screen.getByLabelText("Sort")).toHaveValue("highest-rated");
    expect(replaceMock).toHaveBeenLastCalledWith("/", { scroll: false });
  });

  it("initializes filters from the URL search params", () => {
    searchParamsStore.set("genre=drama&year=2024");

    render(<FilmDiscoveryClient {...baseProps} />);

    expect(screen.getByLabelText("Genre")).toHaveValue("drama");
    expect(screen.getByLabelText("Release year")).toHaveValue("2024");
    expect(getFilmTitles()).toEqual(["Aurora", "Foxtrot"]);
    expect(replaceMock).not.toHaveBeenCalled();
  });

  it("falls back to defaults for invalid URL search params", () => {
    searchParamsStore.set("genre=horror&year=abc&sort=nope");

    render(<FilmDiscoveryClient {...baseProps} />);

    expect(screen.getByLabelText("Genre")).toHaveValue("all");
    expect(screen.getByLabelText("Release year")).toHaveValue("all");
    expect(screen.getByLabelText("Sort")).toHaveValue("highest-rated");
    expect(getFilmTitles()).toHaveLength(6);
  });
});
