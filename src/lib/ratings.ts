import type { Review } from "@/types/cms";

export type ReviewScoreFields = Pick<
  Review,
  | "overallRatingOverride"
  | "storyRating"
  | "performancesRating"
  | "visualsRating"
>;

export interface FilmAggregate {
  averageRating: number | null;
  scoredReviewCount: number;
}

export function roundToHalfStar(value: number): number {
  const clamped = Math.min(5, Math.max(0, value));
  return Math.round(clamped * 2) / 2;
}

export function getReviewScore(review: ReviewScoreFields): number | null {
  if (typeof review.overallRatingOverride === "number") {
    return review.overallRatingOverride;
  }

  const subRatings = [
    review.storyRating,
    review.performancesRating,
    review.visualsRating,
  ].filter(
    (rating): rating is number =>
      typeof rating === "number" && Number.isFinite(rating)
  );

  if (subRatings.length === 0) {
    return null;
  }

  const mean =
    subRatings.reduce((sum, rating) => sum + rating, 0) / subRatings.length;
  return roundToHalfStar(mean);
}

export function calculateFilmAggregate(
  reviews: readonly ReviewScoreFields[]
): FilmAggregate {
  const scores = reviews
    .map(getReviewScore)
    .filter((score): score is number => score !== null);

  if (scores.length === 0) {
    return { averageRating: null, scoredReviewCount: 0 };
  }

  const mean = scores.reduce((sum, score) => sum + score, 0) / scores.length;
  return {
    averageRating: roundToHalfStar(mean),
    scoredReviewCount: scores.length,
  };
}
