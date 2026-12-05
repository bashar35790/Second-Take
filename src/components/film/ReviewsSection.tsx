import { ReviewItem } from "@/components/film/ReviewItem";
import { Container } from "@/components/layout/Container";
import { StarRating } from "@/components/ui/StarRating";
import { formatReviewCountLabel } from "@/lib/utils";
import type { FilmDetail } from "@/types/cms";

interface ReviewsSectionProps {
  film: FilmDetail;
}

export function ReviewsSection({ film }: ReviewsSectionProps) {
  const hasReviews = film.reviews.length > 0;

  return (
    <section aria-labelledby="reviews-heading" className="pb-16 md:pb-24">
      <Container>
        <div className="rounded-md border border-hairline bg-surface">
          <div className="px-4 pt-5 sm:px-5 sm:pt-6 md:px-8 md:pt-8">
            <h2
              id="reviews-heading"
              className="font-serif text-[26px] leading-[1.15] text-primary sm:text-[28px] md:text-[32px]"
            >
              Reviews
            </h2>
            <div className="mt-3.5 h-px w-full bg-hairline sm:mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] lg:grid-cols-[220px_1fr]">
            <div className="border-b border-hairline px-4 py-5 sm:px-5 sm:py-6 md:border-r md:border-b-0 md:px-8 md:py-8">
              {film.averageRating !== null ? (
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 md:block">
                  <StarRating rating={film.averageRating} size="md" />
                  <p className="font-sans text-[13px] text-secondary md:mt-3">
                    {formatReviewCountLabel(film.scoredReviewCount)}
                  </p>
                </div>
              ) : (
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 md:block">
                  <p className="font-serif text-[22px] text-primary">Unrated</p>
                  <p className="font-sans text-[13px] text-secondary md:mt-2">
                    No scored reviews yet
                  </p>
                </div>
              )}
            </div>

            <div className="px-4 py-5 sm:px-5 sm:py-6 md:px-8 md:py-8">
              {hasReviews ? (
                <div className="divide-y divide-hairline">
                  {film.reviews.map((review) => (
                    <div
                      key={review._id}
                      className="py-5 first:pt-0 last:pb-0 sm:py-6"
                    >
                      <ReviewItem review={review} />
                    </div>
                  ))}
                </div>
              ) : (
                <p className="font-sans text-sm text-secondary">
                  No reviews yet.
                </p>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
