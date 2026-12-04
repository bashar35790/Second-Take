import Image from "next/image";

import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { StarRating } from "@/components/ui/StarRating";
import { formatFilmMeta } from "@/lib/utils";
import { urlFor } from "@/sanity/image";
import type { FeaturedFilmBlockData } from "@/types/cms";

interface FeaturedFilmBlockProps {
  block: FeaturedFilmBlockData;
}

export function FeaturedFilmBlock({ block }: FeaturedFilmBlockProps) {
  const { film, eyebrowLabel, ctaLabel } = block;

  if (!film) {
    return null;
  }

  const imageUrl = film.stillImage
    ? urlFor(film.stillImage).width(1200).height(760).fit("crop").url()
    : null;
  const imageAlt = film.stillImage?.alt || `${film.title} film still`;

  return (
    <section
      aria-label={eyebrowLabel || "Editor's Pick"}
      className="py-10 md:py-14"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            {eyebrowLabel ? (
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-accent">
                {eyebrowLabel}
              </p>
            ) : null}

            <h1 className="mt-3 font-serif text-[44px] leading-[1.03] tracking-[-0.01em] text-primary sm:text-[52px] lg:text-[56px]">
              {film.title}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="font-sans text-[13px] text-secondary">
                {formatFilmMeta(
                  film.releaseYear,
                  film.genre.name,
                  film.runtimeMinutes
                )}
              </span>

              <span
                aria-hidden="true"
                className="h-3.5 w-px bg-hairline"
              />

              {film.averageRating !== null ? (
                <StarRating rating={film.averageRating} size="sm" />
              ) : (
                <span className="font-sans text-[13px] text-secondary">
                  Unrated
                </span>
              )}
            </div>

            <p className="mt-4 max-w-[44ch] font-sans text-[15px] leading-[1.6] text-primary">
              {film.synopsis}
            </p>

            <div className="mt-6">
              <Button href={`/films/${film.slug}`} variant="primary" size="md">
                {ctaLabel || "Read reviews"}
              </Button>
            </div>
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
