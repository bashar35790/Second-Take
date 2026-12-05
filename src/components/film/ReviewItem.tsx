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
      typeof rating.value === "number",
  );

  const spoilerContent =
    review.spoilerContent && review.spoilerContent.trim().length > 0
      ? review.spoilerContent
      : null;

  return (
    <article>
      <p className="font-sans text-[13px] font-medium text-accent sm:text-sm">
        {review.reviewerName}
      </p>

      <h3 className="mt-1.5 font-serif text-[20px] leading-[1.2] text-primary sm:mt-2 sm:text-[22px] md:text-[24px]">
        {review.headline}
      </h3>

      {subRatings.length > 0 ? (
        <>
          <div className="my-3.5 h-px w-full bg-hairline sm:my-4" />

          <dl className="flex flex-wrap items-center gap-x-4 gap-y-2.5 sm:gap-x-6 sm:gap-y-3">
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

      <div className="my-3.5 h-px w-full bg-hairline sm:my-4" />

      <p className="whitespace-pre-line font-sans text-[14.5px] leading-[1.65] text-primary sm:text-[15px]">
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
