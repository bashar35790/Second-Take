import { ReviewItem } from "@/components/film/ReviewItem";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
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
        <Reveal mode="inView" y={14} duration={0.65}>
          <div className="rounded-md border border-hairline bg-surface">
            <div className="px-6 pt-6 md:px-12 md:pt-10">
              <TextReveal
                as="h2"
                id="reviews-heading"
                text="Reviews"
                mode="inView"
                className="font-serif text-[28px] leading-[1.15] text-primary sm:text-[30px] md:text-[34px]"
              />
              <div className="mt-4 h-px w-full bg-hairline" />
            </div>

            <div className="grid grid-cols-1 px-6 md:grid-cols-[300px_1fr] md:px-12">
              <div className="border-b border-hairline py-6 md:border-r md:border-b-0 md:py-8 md:pr-8">
                <Reveal mode="inView" delay={0.08} y={10} duration={0.55}>
                  {film.averageRating !== null ? (
                    <div>
                      <StarRating rating={film.averageRating} size="md" />
                      <p className="mt-2 font-sans text-[14px] text-secondary">
                        {formatReviewCountLabel(film.scoredReviewCount)}
                      </p>
                    </div>
                  ) : (
                    <div>
                      <p className="font-serif text-[22px] text-primary">
                        Unrated
                      </p>
                      <p className="mt-2 font-sans text-[13px] text-secondary">
                        No scored reviews yet
                      </p>
                    </div>
                  )}
                </Reveal>
              </div>

              <div className="py-6 md:py-8 md:pl-12">
                {hasReviews ? (
                  <div className="divide-y divide-hairline">
                    {film.reviews.map((review, index) => (
                      <div
                        key={review._id}
                        className="py-6 first:pt-0 last:pb-0"
                      >
                        <Reveal
                          mode="inView"
                          delay={Math.min(index * 0.08, 0.24)}
                          y={12}
                          duration={0.6}
                        >
                          <ReviewItem review={review} />
                        </Reveal>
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
        </Reveal>
      </Container>
    </section>
  );
}
