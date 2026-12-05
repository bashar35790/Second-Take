import { SpoilerToggle } from "@/components/film/SpoilerToggle";
import { StarRating } from "@/components/ui/StarRating";
import type { Review } from "@/types/cms";

interface ReviewItemProps {
  review: Review;
}

export function ReviewItem({ review }: ReviewItemProps) {
  const subRatings = [
    { label: "Story", value: review.storyRating },
    { label: "Performances", value: review.performancesRating },
    { label: "Visuals", value: review.visualsRating },
  ].filter(
    (rating): rating is { label: string; value: number } =>
      typeof rating.value === "number"
  );

  const spoilerContent =
    review.spoilerContent && review.spoilerContent.trim().length > 0
      ? review.spoilerContent
      : null;

  return (
    <article>
      <p className="font-sans text-sm font-medium text-accent">
        {review.reviewerName}
      </p>

      <h3 className="mt-2 font-serif text-[22px] leading-[1.2] text-primary md:text-[24px]">
        {review.headline}
      </h3>

      {subRatings.length > 0 ? (
        <>
          <div className="my-4 h-px w-full bg-hairline" />

          <dl className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {subRatings.map(({ label, value }) => (
              <div key={label} className="flex items-center gap-2">
                <dt className="font-sans text-[12px] text-secondary">
                  {label}
                </dt>
                <dd>
                  <StarRating rating={value} size="sm" />
                </dd>
              </div>
            ))}
          </dl>
        </>
      ) : null}

      <div className="my-4 h-px w-full bg-hairline" />

      <p className="whitespace-pre-line font-sans text-[15px] leading-[1.65] text-primary">
        {review.body}
      </p>

      {spoilerContent ? (
        <div className="mt-4">
          <SpoilerToggle spoilerContent={spoilerContent} />
        </div>
      ) : null}
    </article>
  );
}
