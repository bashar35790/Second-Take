import { useId } from "react";

interface StarRatingProps {
  rating: number;
  size?: "sm" | "md";
  className?: string;
}

const STAR_PATH =
  "M12 2.25l2.95 5.98 6.6.96-4.77 4.65 1.13 6.57L12 17.31l-5.91 3.1 1.13-6.57L2.45 9.19l6.6-.96L12 2.25z";

const SIZE_CLASSES: Record<NonNullable<StarRatingProps["size"]>, string> = {
  sm: "h-4 w-4",
  md: "h-[18px] w-[18px]",
};

function normalizeRating(value: number): number {
  const clamped = Math.min(5, Math.max(0, value));
  return Math.round(clamped * 2) / 2;
}

export function StarRating({
  rating,
  size = "md",
  className = "",
}: StarRatingProps) {
  const baseId = useId();
  const normalized = normalizeRating(rating);
  const iconSizeClass = SIZE_CLASSES[size];

  return (
    <div
      role="img"
      aria-label={`${normalized} out of 5 stars`}
      className={`inline-flex items-center gap-1 ${className}`.trim()}
    >
      {Array.from({ length: 5 }, (_, index) => {
        const starPosition = index + 1;
        const isFull = normalized >= starPosition;
        const isHalf = !isFull && normalized >= starPosition - 0.5;
        const gradientId = `${baseId}-half-${index}`;

        let fillValue = "var(--star-empty, #E2DACD)";
        if (isFull) {
          fillValue = "var(--accent-primary, #A33C32)";
        } else if (isHalf) {
          fillValue = `url(#${gradientId})`;
        }

        return (
          <svg
            key={starPosition}
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
            className={`${iconSizeClass} shrink-0`}
          >
            {isHalf ? (
              <defs>
                <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="50%" stopColor="var(--accent-primary, #A33C32)" />
                  <stop offset="50%" stopColor="var(--star-empty, #E2DACD)" />
                </linearGradient>
              </defs>
            ) : null}
            <path d={STAR_PATH} fill={fillValue} />
          </svg>
        );
      })}
    </div>
  );
}
