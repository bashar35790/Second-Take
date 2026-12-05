import Image from "next/image";

import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { formatFilmMeta } from "@/lib/utils";
import { urlFor } from "@/sanity/image";
import type { FilmSummary } from "@/types/cms";

interface FilmDetailHeroProps {
  film: FilmSummary;
}

export function FilmDetailHero({ film }: FilmDetailHeroProps) {
  const imageUrl = film.stillImage
    ? urlFor(film.stillImage).width(1200).height(760).fit("crop").url()
    : null;
  const imageAlt = film.stillImage?.alt || `${film.title} film still`;

  return (
    <section
      aria-labelledby="film-title"
      className="pt-6 pb-8 sm:pt-8 sm:pb-10 md:pt-10 md:pb-14"
    >
      <Container>
        <Button href="/" variant="secondary" size="sm">
          <span aria-hidden="true">←</span>
          Back to films
        </Button>

        <div className="mt-6 grid grid-cols-1 items-center gap-7 sm:mt-8 sm:gap-8 md:mt-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h1
              id="film-title"
              className="font-serif text-[36px] leading-[1.03] tracking-[-0.01em] text-primary sm:text-[48px] lg:text-[56px]"
            >
              {film.title}
            </h1>

            <p className="mt-3 font-sans text-[13px] text-secondary sm:mt-4">
              {formatFilmMeta(
                film.releaseYear,
                film.genre.name,
                film.runtimeMinutes
              )}
            </p>

            <p className="mt-3 max-w-[48ch] font-sans text-[14.5px] leading-[1.6] text-primary sm:mt-4 sm:text-[15px]">
              {film.synopsis}
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-xs bg-surface">
              {imageUrl ? (
                <Image
                  src={imageUrl}
                  alt={imageAlt}
                  width={1200}
                  height={760}
                  sizes="(max-width: 1023px) 100vw, 58vw"
                  preload
                  className="aspect-1200/760 h-auto w-full object-cover"
                />
              ) : (
                <div className="flex aspect-1200/760 w-full items-center justify-center border border-hairline font-sans text-sm text-secondary">
                  No still available
                </div>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
