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
    ? urlFor(film.stillImage).width(1600).height(1000).fit("crop").url()
    : null;
  const imageAlt = film.stillImage?.alt || `${film.title} film still`;

  return (
    <section
      aria-label={eyebrowLabel || "Editor's Pick"}
      className="pt-10 pb-8 md:pt-16 md:pb-12"
    >
      <Container>
        <div className="flex flex-col gap-7 md:gap-8 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="contents lg:col-span-5 lg:block">
            <div className="order-1">
              {eyebrowLabel ? (
                <p className="font-sans text-[13px] font-medium uppercase tracking-[0.12em] text-accent">
                  {eyebrowLabel}
                </p>
              ) : null}

              <h1 className="mt-2.5 font-serif text-[34px] leading-[1.03] tracking-[-0.01em] text-pretty text-primary sm:mt-3 sm:text-[44px] md:text-[52px] lg:text-[60px] xl:text-[76px]">
                {film.title}
              </h1>

              <div className="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-2 sm:mt-4">
                <span className="font-sans text-[14px] text-secondary sm:text-[15px]">
                  {formatFilmMeta(
                    film.releaseYear,
                    film.genre.name,
                    film.runtimeMinutes,
                  )}
                </span>

                <span aria-hidden="true" className="h-3.5 w-px bg-hairline" />

                {film.averageRating !== null ? (
                  <StarRating rating={film.averageRating} size="md" />
                ) : (
                  <span className="font-sans text-[14px] text-secondary sm:text-[15px]">
                    Unrated
                  </span>
                )}
              </div>
            </div>

            <div className="order-3 lg:mt-4">
              <p className="max-w-[44ch] font-sans text-[16px] leading-[1.6] text-primary">
                {film.synopsis}
              </p>

              <div className="mt-6">
                <Button
                  href={`/films/${film.slug}`}
                  variant="primary"
                  size="lg"
                  className="w-full sm:h-11 sm:w-auto"
                >
                  {ctaLabel || "Read reviews"}
                </Button>
              </div>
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
