import type { ReactNode } from "react";
import { Icon } from "@/icons/Icon";

export type BadgeType =
  | "loyalty"
  | "free-cancellation"
  | "deal"
  | "info"
  | "error"
  | "neutral"
  | "new";

export interface BadgeProps {
  type?: BadgeType;
  children: ReactNode;
  className?: string;
}

/**
 * Wayfinder Badge — height 24px, radius full, Small-Bold.
 * Types: loyalty | free-cancellation | deal | info | error | neutral | new
 */
export function Badge({
  type = "neutral",
  children,
  className = "",
}: BadgeProps) {
  return (
    <span className={`wf-badge wf-badge--${type} ${className}`.trim()}>
      {type === "loyalty" && <Icon name="star" size={16} />}
      <span>{children}</span>
    </span>
  );
}

export interface ReviewScoreChipProps {
  score: string | number;
  label?: string;
}

/**
 * Review score chip — ink/900 box with white number + Small-Bold label.
 */
export function ReviewScoreChip({ score, label }: ReviewScoreChipProps) {
  return (
    <span className="wf-score-chip">
      <span className="wf-score-chip__num">{score}</span>
      {label && <span className="wf-score-chip__label">{label}</span>}
    </span>
  );
}

export interface StarRatingProps {
  rating?: number;
  max?: number;
}

/**
 * Star rating row — 5 x 16px stars (solid / half / outline) in ink/900.
 */
export function StarRating({ rating = 5, max = 5 }: StarRatingProps) {
  const stars: ReactNode[] = [];

  for (let i = 1; i <= max; i += 1) {
    if (rating >= i) {
      stars.push(<Icon key={i} name="star" size={16} />);
    } else if (rating >= i - 0.5) {
      stars.push(<Icon key={i} name="star-half" size={16} />);
    } else {
      stars.push(<Icon key={i} name="star-outline" size={16} />);
    }
  }

  return (
    <span
      className="wf-stars"
      role="img"
      aria-label={`${rating} out of ${max} stars`}
    >
      {stars}
    </span>
  );
}
