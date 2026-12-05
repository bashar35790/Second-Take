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
          <div className="px-6 pt-6 md:px-12 md:pt-10">
            <h2
              id="reviews-heading"
              className="font-serif text-[28px] leading-[1.15] text-primary sm:text-[30px] md:text-[34px]"
            >
              Reviews
            </h2>
            <div className="mt-4 h-px w-full bg-hairline" />
          </div>

          <div className="grid grid-cols-1 px-6 md:grid-cols-[300px_1fr] md:px-12">
            <div className="border-b border-hairline py-6 md:border-r md:border-b-0 md:py-8 md:pr-8">
              {film.averageRating !== null ? (
                <div>
                  <StarRating rating={film.averageRating} size="md" />
                  <p className="mt-2 font-sans text-[14px] text-secondary">
                    {formatReviewCountLabel(film.scoredReviewCount)}
                  </p>
                </div>
              ) : (
                <div>
                  <p className="font-serif text-[22px] text-primary">Unrated</p>
                  <p className="mt-2 font-sans text-[13px] text-secondary">
                    No scored reviews yet
                  </p>
                </div>
              )}
            </div>

            <div className="py-6 md:py-8 md:pl-12">
              {hasReviews ? (
                <div className="divide-y divide-hairline">
                  {film.reviews.map((review) => (
                    <div
                      key={review._id}
                      className="py-6 first:pt-0 last:pb-0"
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
