import Image from "next/image";

import { BackToFilms } from "@/components/film/BackToFilms";
import { Container } from "@/components/layout/Container";
import { formatFilmMeta } from "@/lib/utils";
import { urlFor } from "@/sanity/image";
import type { FilmSummary } from "@/types/cms";

interface FilmDetailHeroProps {
  film: FilmSummary;
}

export function FilmDetailHero({ film }: FilmDetailHeroProps) {
  const imageUrl = film.stillImage
    ? urlFor(film.stillImage).width(1600).height(1000).fit("crop").url()
    : null;
  const imageAlt = film.stillImage?.alt || `${film.title} film still`;

  return (
    <section
      aria-labelledby="film-title"
      className="pt-8 pb-10 md:pt-10 md:pb-16"
    >
      <Container>
        <BackToFilms />

        <div className="mt-8 flex flex-col gap-7 md:mt-10 md:gap-8 lg:grid lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="contents lg:col-span-5 lg:block">
            <div className="order-1">
              <h1
                id="film-title"
                className="font-serif text-[34px] max-w-62.5 leading-[1.03] tracking-[-0.01em] text-pretty text-primary sm:text-[44px] md:text-[52px] lg:text-[60px] xl:text-[76px]"
              >
                {film.title}
              </h1>

              <p className="mt-3 font-sans text-[14px] text-secondary sm:mt-4 sm:text-[15px]">
                {formatFilmMeta(
                  film.releaseYear,
                  film.genre.name,
                  film.runtimeMinutes,
                )}
              </p>
            </div>

            <div className="order-3 lg:mt-4">
              <p className="max-w-[48ch] font-sans text-[16px] leading-[1.6] text-primary">
                {film.synopsis}
              </p>
            </div>
          </div>

          <div className="order-2 overflow-hidden rounded-xs bg-surface lg:col-span-7">
            {imageUrl ? (
              <Image
                src={imageUrl}
                alt={imageAlt}
                width={1600}
                height={1000}
                sizes="(max-width: 1023px) 100vw, 56vw"
                preload
                className="aspect-16/10 h-auto w-full object-cover"
              />
            ) : (
              <div className="flex aspect-16/10 w-full items-center justify-center border border-hairline font-sans text-sm text-secondary">
                No still available
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
