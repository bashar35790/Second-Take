"use client";

import { useCallback, useId, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { FilmRow } from "@/components/film/FilmRow";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { Button } from "@/components/ui/Button";
import { SelectField, type SelectOption } from "@/components/ui/SelectField";
import {
  extractFilterOptions,
  filterAndSortFilms,
  isSortOption,
  parseDiscoveryParams,
  SORT_LABELS,
  SORT_OPTIONS,
} from "@/lib/filters";
import type { DiscoveryFilters, FilmSummary, SortOption } from "@/types/cms";

interface FilmDiscoveryClientProps {
  films: FilmSummary[];
  heading: string;
  showGenreFilter: boolean;
  showYearFilter: boolean;
  showSortControl: boolean;
  defaultSort: SortOption;
}

export function FilmDiscoveryClient({
  films,
  heading,
  showGenreFilter,
  showYearFilter,
  showSortControl,
  defaultSort,
}: FilmDiscoveryClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const headingId = useId();

  const filterOptions = useMemo(() => extractFilterOptions(films), [films]);
  const genreSlugs = useMemo(
    () => filterOptions.genres.map((genre) => genre.slug),
    [filterOptions]
  );
  const validYears = useMemo(() => filterOptions.years, [filterOptions]);

  const filters = useMemo<DiscoveryFilters>(
    () =>
      parseDiscoveryParams(searchParams, genreSlugs, validYears, defaultSort),
    [searchParams, genreSlugs, validYears, defaultSort]
  );

  const visibleFilms = useMemo(
    () => filterAndSortFilms(films, filters),
    [films, filters]
  );

  const updateFilters = useCallback(
    (patch: Partial<DiscoveryFilters>) => {
      const nextFilters: DiscoveryFilters = { ...filters, ...patch };
      const params = new URLSearchParams(searchParams.toString());

      if (nextFilters.genre === "all") {
        params.delete("genre");
      } else {
        params.set("genre", nextFilters.genre);
      }

      if (nextFilters.year === "all") {
        params.delete("year");
      } else {
        params.set("year", nextFilters.year);
      }

      if (nextFilters.sort === defaultSort) {
        params.delete("sort");
      } else {
        params.set("sort", nextFilters.sort);
      }

      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
    },
    [defaultSort, filters, pathname, router, searchParams]
  );

  const resetFilters = useCallback(() => {
    updateFilters({ genre: "all", year: "all", sort: defaultSort });
  }, [defaultSort, updateFilters]);

  const genreOptions = useMemo<SelectOption[]>(
    () => [
      { label: "All genres", value: "all" },
      ...filterOptions.genres.map((genre) => ({
        label: genre.name,
        value: genre.slug,
      })),
    ],
    [filterOptions]
  );

  const yearOptions = useMemo<SelectOption[]>(
    () => [
      { label: "All years", value: "all" },
      ...filterOptions.years.map((year) => ({
        label: String(year),
        value: String(year),
      })),
    ],
    [filterOptions]
  );

  const sortOptions = useMemo<SelectOption[]>(
    () =>
      SORT_OPTIONS.map((option) => ({
        label: SORT_LABELS[option],
        value: option,
      })),
    []
  );

  const hasControls = showGenreFilter || showYearFilter || showSortControl;

  return (
    <section
      id="discover"
      aria-labelledby={headingId}
      className="scroll-mt-4 pb-14 sm:pb-16 md:pb-24"
    >
      <Container>
        <div className="border-t border-hairline pt-8 sm:pt-10 md:pt-12">
          <div className="flex flex-col gap-5 sm:gap-6 md:flex-row md:items-end md:justify-between">
            <TextReveal
              as="h2"
              id={headingId}
              text={heading || "Discover films"}
              mode="inView"
              className="font-serif text-[32px] leading-[1.1] tracking-[-0.01em] text-primary sm:text-[34px] md:text-[38px]"
            />

            {hasControls ? (
              <Reveal mode="inView" delay={0.08} y={10} duration={0.6}>
                <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:w-auto md:min-w-105">
                  {showGenreFilter ? (
                    <SelectField
                      label="Genre"
                      options={genreOptions}
                      value={filters.genre}
                      onChange={(event) =>
                        updateFilters({ genre: event.target.value })
                      }
                    />
                  ) : null}

                  {showYearFilter ? (
                    <SelectField
                      label="Release year"
                      options={yearOptions}
                      value={filters.year}
                      onChange={(event) =>
                        updateFilters({ year: event.target.value })
                      }
                    />
                  ) : null}

                  {showSortControl ? (
                    <SelectField
                      label="Sort"
                      options={sortOptions}
                      value={filters.sort}
                      wrapperClassName="col-span-2 sm:col-span-1"
                      onChange={(event) => {
                        const value = event.target.value;
                        if (isSortOption(value)) {
                          updateFilters({ sort: value });
                        }
                      }}
                    />
                  ) : null}
                </div>
              </Reveal>
            ) : null}
          </div>

          {visibleFilms.length > 0 ? (
            <div className="mt-6 border-t border-hairline sm:mt-8">
              {visibleFilms.map((film, index) => (
                <Reveal
                  key={film._id}
                  mode="inView"
                  delay={Math.min(index * 0.05, 0.25)}
                  y={10}
                  duration={0.55}
                >
                  <FilmRow film={film} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-6 flex flex-col items-center gap-4 border-y border-hairline px-4 py-10 text-center sm:mt-8 sm:py-12">
              <p className="font-sans text-sm text-secondary">
                {films.length === 0
                  ? "No films available yet."
                  : "No films match the selected filters."}
              </p>
              {films.length > 0 ? (
                <Button variant="secondary" size="sm" onClick={resetFilters}>
                  Reset filters
                </Button>
              ) : null}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
