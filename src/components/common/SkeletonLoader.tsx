import type { CSSProperties } from "react";

export type SkeletonRadius = "sm" | "md" | "lg" | "full";
export type SkeletonVariant =
  | "page"
  | "cards"
  | "card"
  | "text"
  | "form"
  | "block";

export interface SkeletonBlockProps {
  width?: string | number;
  height?: string | number;
  rounded?: SkeletonRadius;
  className?: string;
  style?: CSSProperties;
}

/**
 * Base animated skeleton block built on `.wf-skeleton`.
 */
export function SkeletonBlock({
  width = "100%",
  height = 16,
  rounded = "sm",
  className = "",
  style,
}: SkeletonBlockProps) {
  return (
    <span
      aria-hidden="true"
      className={`wf-skeleton wf-skeleton--${rounded} ${className}`.trim()}
      style={{ width, height, ...style }}
    />
  );
}

export interface SkeletonTextProps {
  lines?: number;
  className?: string;
}

/**
 * Multi-line text skeleton for descriptions, titles, or messages.
 */
export function SkeletonText({ lines = 3, className = "" }: SkeletonTextProps) {
  return (
    <div className={`flex flex-col gap-2 ${className}`.trim()}>
      {Array.from({ length: lines }).map((_, idx) => (
        <SkeletonBlock
          key={idx}
          height={16}
          width={idx === lines - 1 && lines > 1 ? "65%" : "100%"}
        />
      ))}
    </div>
  );
}

export interface SkeletonCardProps {
  className?: string;
}

/**
 * Single stay/listing card skeleton matching `.wf-card`.
 */
export function SkeletonCard({ className = "" }: SkeletonCardProps) {
  return (
    <div className={`wf-card ${className}`.trim()}>
      <div className="h-40 p-4 border-b border-[var(--border-default)] bg-[var(--bg-subtle)] flex flex-col justify-between">
        <div className="flex items-center justify-between gap-2">
          <SkeletonBlock width={110} height={24} rounded="full" />
          <SkeletonBlock width={40} height={40} rounded="md" />
        </div>
        <SkeletonBlock width={120} height={14} />
      </div>

      <div className="p-4 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <SkeletonBlock width="55%" height={24} />
          <SkeletonBlock width={88} height={16} />
        </div>
        <SkeletonBlock width="75%" height={16} />
        <SkeletonBlock width="60%" height={14} />

        <div className="flex items-end justify-between gap-2 pt-3 border-t border-[var(--border-default)]">
          <div className="flex items-center gap-2">
            <SkeletonBlock width={34} height={24} rounded="sm" />
            <SkeletonBlock width={68} height={16} />
          </div>
          <div className="flex flex-col items-end gap-1">
            <SkeletonBlock width={64} height={26} />
            <SkeletonBlock width={52} height={14} />
          </div>
        </div>
      </div>
    </div>
  );
}

export interface SkeletonFormProps {
  fields?: number;
  className?: string;
}

/**
 * Form skeleton matching 48px `.wf-control` inputs and primary submit button.
 */
export function SkeletonForm({ fields = 4, className = "" }: SkeletonFormProps) {
  return (
    <div className={`flex flex-col gap-5 ${className}`.trim()}>
      {Array.from({ length: fields }).map((_, idx) => (
        <div key={idx} className="flex flex-col gap-2">
          <SkeletonBlock width={130} height={16} />
          <SkeletonBlock height={48} rounded="md" />
        </div>
      ))}
      <SkeletonBlock width={180} height={48} rounded="md" className="mt-1" />
    </div>
  );
}

export interface SkeletonPageProps {
  cardCount?: number;
}

/**
 * Full-page loading skeleton for App Router `loading.tsx` and route transitions.
 */
export function SkeletonPage({ cardCount = 3 }: SkeletonPageProps) {
  return (
    <div className="flex flex-col gap-10 pb-14">
      {/* Hero / Search area skeleton */}
      <div className="bg-[var(--bg-subtle)] border-b border-[var(--border-default)] py-10">
        <div className="wf-container flex flex-col gap-6">
          <div className="flex flex-col gap-3 max-w-xl">
            <SkeletonBlock width={160} height={14} />
            <SkeletonBlock width="80%" height={44} />
            <SkeletonBlock width="65%" height={20} />
          </div>
          <div className="rounded-[var(--radius-lg)] bg-[var(--bg-surface)] border border-[var(--border-default)] p-3 shadow-[var(--shadow-2)] grid grid-cols-1 md:grid-cols-4 gap-3">
            <SkeletonBlock height={48} rounded="md" />
            <SkeletonBlock height={48} rounded="md" />
            <SkeletonBlock height={48} rounded="md" />
            <SkeletonBlock height={48} rounded="md" />
          </div>
        </div>
      </div>

      {/* Cards grid skeleton */}
      <div className="wf-container flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <SkeletonBlock width={220} height={32} />
          <SkeletonBlock width={320} height={18} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 min-[1200px]:grid-cols-3 gap-6">
          {Array.from({ length: cardCount }).map((_, idx) => (
            <SkeletonCard key={idx} />
          ))}
        </div>
      </div>
    </div>
  );
}

export interface SkeletonLoaderProps {
  variant?: SkeletonVariant;
  count?: number;
  lines?: number;
  width?: string | number;
  height?: string | number;
  rounded?: SkeletonRadius;
  label?: string;
  className?: string;
}

/**
 * Universal Wayfinder SkeletonLoader.
 * Use across all pages (`loading.tsx` / `<Suspense>`) and async components:
 * - `variant="page"` (default): full page + search bar + card grid
 * - `variant="cards"`: responsive grid of `count` listing cards
 * - `variant="card"`: single card
 * - `variant="form"`: `count` form inputs + submit button
 * - `variant="text"`: `lines` text bars
 * - `variant="block"`: custom single block (`width`, `height`, `rounded`)
 */
export function SkeletonLoader({
  variant = "page",
  count = 3,
  lines = 3,
  width,
  height,
  rounded,
  label = "Loading content...",
  className = "",
}: SkeletonLoaderProps) {
  return (
    <div role="status" aria-busy="true" className={className || undefined}>
      <span className="sr-only">{label}</span>
      {variant === "page" && <SkeletonPage cardCount={count} />}
      {variant === "cards" && (
        <div className="grid grid-cols-1 md:grid-cols-2 min-[1200px]:grid-cols-3 gap-6">
          {Array.from({ length: count }).map((_, idx) => (
            <SkeletonCard key={idx} />
          ))}
        </div>
      )}
      {variant === "card" && <SkeletonCard />}
      {variant === "form" && <SkeletonForm fields={count} />}
      {variant === "text" && <SkeletonText lines={lines} />}
      {variant === "block" && (
        <SkeletonBlock width={width} height={height} rounded={rounded} />
      )}
    </div>
  );
}

export default SkeletonLoader;
