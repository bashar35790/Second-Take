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
    ? urlFor(film.stillImage).width(320).height(200).fit("crop").url()
    : null;
  const thumbnailAlt = film.stillImage?.alt || `${film.title} film still`;

  return (
    <Link
      href={`/films/${film.slug}`}
      className="group grid grid-cols-[auto_1fr_auto] items-center gap-3 rounded-sm border-b border-hairline py-4 transition-colors hover:bg-[#f2ede4]/40 focus-visible:bg-[#f2ede4]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:gap-4 md:gap-5 md:py-3"
    >
      <div className="h-12 w-19.25 shrink-0 overflow-hidden rounded-xs bg-surface sm:h-14 sm:w-24 md:h-15 md:w-24">
        {thumbnailUrl ? (
          <Image
            src={thumbnailUrl}
            alt={thumbnailAlt}
            width={320}
            height={200}
            sizes="(max-width: 639px) 77px, 96px"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="h-full w-full border border-hairline bg-surface" />
        )}
      </div>

      <div className="min-w-0">
        <h3 className="font-serif text-[22px] leading-[1.15] text-primary transition-[color,transform] duration-300 ease-out group-hover:translate-x-1 group-hover:text-accent motion-reduce:group-hover:translate-x-0 sm:text-[24px] md:text-[26px]">
          {film.title}
        </h3>
        <p className="mt-1 font-sans text-[14px] text-secondary md:text-[15px]">
          {formatFilmMeta(film.releaseYear, film.genre.name)}
        </p>
      </div>

      <div className="shrink-0 justify-self-end self-center">
        {film.averageRating !== null ? (
          <StarRating rating={film.averageRating} size="md" />
        ) : (
          <span className="font-sans text-[13px] text-secondary">Unrated</span>
        )}
      </div>
    </Link>
  );
}
