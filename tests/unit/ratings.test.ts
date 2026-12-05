import { describe, expect, it } from "vitest";

import { calculateFilmAggregate, getReviewScore, roundToHalfStar } from "@/lib/ratings";
import { formatReviewCountLabel } from "@/lib/utils";

describe("roundToHalfStar", () => {
  it("rounds values to the nearest half star", () => {
    expect(roundToHalfStar(4.167)).toBe(4);
    expect(roundToHalfStar(4.24)).toBe(4);
    expect(roundToHalfStar(4.25)).toBe(4.5);
    expect(roundToHalfStar(4.33)).toBe(4.5);
    expect(roundToHalfStar(4.5)).toBe(4.5);
  });

  it("clamps values to the 0-5 range", () => {
    expect(roundToHalfStar(-2)).toBe(0);
    expect(roundToHalfStar(7.9)).toBe(5);
  });
});

describe("getReviewScore", () => {
  it("returns null when no rating fields are provided", () => {
    expect(getReviewScore({})).toBeNull();
  });

  it("prefers an explicit overall override over sub-ratings", () => {
    expect(
      getReviewScore({
        overallRatingOverride: 3,
        storyRating: 5,
        performancesRating: 5,
        visualsRating: 5,
      })
    ).toBe(3);
  });

  it("keeps an explicit zero override", () => {
    expect(
      getReviewScore({ overallRatingOverride: 0, storyRating: 5 })
    ).toBe(0);
  });

  it("averages available sub-ratings and rounds to the nearest half", () => {
    expect(
      getReviewScore({
        storyRating: 4.5,
        performancesRating: 4,
        visualsRating: 4,
      })
    ).toBe(4);
    expect(
      getReviewScore({
        storyRating: 4.5,
        performancesRating: 4.5,
        visualsRating: 4,
      })
    ).toBe(4.5);
  });

  it("ignores missing and non-finite sub-ratings", () => {
    expect(
      getReviewScore({ storyRating: 3.5, performancesRating: undefined })
    ).toBe(3.5);
    expect(
      getReviewScore({
        storyRating: Number.NaN,
        performancesRating: 4,
        visualsRating: undefined,
      })
    ).toBe(4);
  });
});

describe("calculateFilmAggregate", () => {
  it("returns an Unrated aggregate when there are no reviews", () => {
    expect(calculateFilmAggregate([])).toEqual({
      averageRating: null,
      scoredReviewCount: 0,
    });
  });

  it("returns an Unrated aggregate when every review is unscored", () => {
    expect(calculateFilmAggregate([{}, {}])).toEqual({
      averageRating: null,
      scoredReviewCount: 0,
    });
  });

  it("excludes unscored reviews from the denominator", () => {
    expect(calculateFilmAggregate([{ storyRating: 4 }, {}])).toEqual({
      averageRating: 4,
      scoredReviewCount: 1,
    });
  });

  it("computes the mean score across scored reviews and rounds to a half star", () => {
    expect(
      calculateFilmAggregate([
        { storyRating: 4, performancesRating: 4, visualsRating: 4 },
        {
          storyRating: 4.5,
          performancesRating: 4.5,
          visualsRating: 4.5,
        },
      ])
    ).toEqual({
      averageRating: 4.5,
      scoredReviewCount: 2,
    });
  });

  it("matches the seeded Clara Bennett review aggregate", () => {
    expect(
      calculateFilmAggregate([
        { storyRating: 4.5, performancesRating: 4, visualsRating: 4 },
      ])
    ).toEqual({
      averageRating: 4,
      scoredReviewCount: 1,
    });
  });

  it("mixes explicit overrides and computed sub-rating scores", () => {
    expect(
      calculateFilmAggregate([
        {
          overallRatingOverride: 5,
          storyRating: 1,
          performancesRating: 1,
          visualsRating: 1,
        },
        { storyRating: 4, performancesRating: 4, visualsRating: 4 },
      ])
    ).toEqual({
      averageRating: 4.5,
      scoredReviewCount: 2,
    });
  });
});

describe("formatReviewCountLabel", () => {
  it("handles zero, singular, and plural review counts", () => {
    expect(formatReviewCountLabel(0)).toBe("No scored reviews yet");
    expect(formatReviewCountLabel(1)).toBe("Based on 1 scored review");
    expect(formatReviewCountLabel(2)).toBe("Based on 2 scored reviews");
  });
});
