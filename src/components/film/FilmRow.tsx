import Image from "next/image";
import Link from "next/link";

import { StarRating } from "@/components/ui/StarRating";
import { formatFilmMeta } from "@/lib/utils";
import { urlFor } from "@/sanity/image";
import type { FilmSummary } from "@/types/cms";

interface FilmRowProps {
  film: FilmSummary;
}

export function FilmRow({ film }: FilmRowProps) {
  const thumbnailUrl = film.stillImage
    ? urlFor(film.stillImage).width(192).height(116).fit("crop").url()
    : null;
  const thumbnailAlt = film.stillImage?.alt || `${film.title} film still`;

  return (
    <Link
      href={`/films/${film.slug}`}
      className="group flex items-center justify-between gap-3 rounded-sm border-b border-hairline py-3.5 transition-colors hover:bg-[#f2ede4]/40 focus-visible:bg-[#f2ede4]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:gap-4 sm:py-4 md:py-5"
    >
      <div className="flex min-w-0 items-center gap-3 sm:gap-4 md:gap-5">
        <div className="h-12 w-18 shrink-0 overflow-hidden rounded-xs bg-surface sm:h-16 sm:w-[106px] md:h-[72px] md:w-[120px]">
          {thumbnailUrl ? (
            <Image
              src={thumbnailUrl}
              alt={thumbnailAlt}
              width={192}
              height={116}
              sizes="(max-width: 639px) 72px, (max-width: 767px) 106px, 120px"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="h-full w-full border border-hairline bg-surface" />
          )}
        </div>

        <div className="min-w-0">
          <h3 className="font-serif text-[20px] leading-[1.15] text-primary transition-colors group-hover:text-accent sm:text-[22px] md:text-[26px]">
            {film.title}
          </h3>
          <p className="mt-1 font-sans text-[13px] text-secondary">
            {formatFilmMeta(film.releaseYear, film.genre.name)}
          </p>
        </div>
      </div>

      <div className="shrink-0 self-center">
        {film.averageRating !== null ? (
          <StarRating rating={film.averageRating} size="sm" />
        ) : (
          <span className="font-sans text-[13px] text-secondary">Unrated</span>
        )}
      </div>
    </Link>
  );
}
