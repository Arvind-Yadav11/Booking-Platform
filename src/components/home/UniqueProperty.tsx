"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/icons/Icon";
import { ReviewScoreChip } from "@/components/ui";

interface UniquePropertyItem {
  name: string;
  slug: string;
  badge: string;
  tags: string;
  location: string;
  stars: number;
  score: string;
  scoreLabel: string;
  reviewsCount: string;
  price: string;
  originalPrice: string;
  totalNote: string;
  image: string;
}

const UNIQUE_PROPERTIES: UniquePropertyItem[] = [
  {
    name: "Taj Fisherman’s Cove Resort & Spa, Chennai",
    slug: "taj-fishermans-cove-chennai",
    badge: "Beachfront Spa",
    tags: "CHENNAI • COVELONG",
    location: "Mahabalipuram, India",
    stars: 4,
    score: "8.7",
    scoreLabel: "Fabulous",
    reviewsCount: "1,204 reviews",
    price: "$189",
    originalPrice: "$236",
    totalNote: "$378 CAD TOTAL · 2 NIGHTS, INCL. TAXES",
    image: "/UniqueProperty/TajFisherman.webp",
  },
  {
    name: "Radisson Blu Resort Temple Bay Mamallapuram",
    slug: "radisson-blu-temple-bay",
    badge: "Poolside Villas",
    tags: "MAHABALIPURAM • COASTAL",
    location: "Mahabalipuram, India",
    stars: 4,
    score: "8.7",
    scoreLabel: "Fabulous",
    reviewsCount: "1,204 reviews",
    price: "$189",
    originalPrice: "$236",
    totalNote: "$378 CAD TOTAL · 2 NIGHTS, INCL. TAXES",
    image: "/UniqueProperty/Radisson.webp",
  },
  {
    name: "Coconut Lagoon Kumarakom - A CGH Earth Experience",
    slug: "coconut-lagoon-kumarakom",
    badge: "Heritage Eco",
    tags: "KERALA • BACKWATERS",
    location: "Kumarakom, India",
    stars: 4,
    score: "8.7",
    scoreLabel: "Fabulous",
    reviewsCount: "1,204 reviews",
    price: "$189",
    originalPrice: "$236",
    totalNote: "$378 CAD TOTAL · 2 NIGHTS, INCL. TAXES",
    image: "/UniqueProperty/Coconut.webp",
  },
  {
    name: "The Leela Kovalam, A Raviz Hotel",
    slug: "the-leela-kovalam",
    badge: "Clifftop Resort",
    tags: "KERALA • CLIFFTOP",
    location: "Kovalam, India",
    stars: 4,
    score: "8.7",
    scoreLabel: "Fabulous",
    reviewsCount: "1,204 reviews",
    price: "$189",
    originalPrice: "$236",
    totalNote: "$378 CAD TOTAL · 2 NIGHTS, INCL. TAXES",
    image: "/UniqueProperty/TheLeela.webp",
  },
];

/**
 * Stay at our top unique properties — 4-column responsive property card row.
 */
export function UniqueProperties() {
  const [offset, setOffset] = useState(0);
  const total = UNIQUE_PROPERTIES.length;

  const orderedProperties = UNIQUE_PROPERTIES.map(
    (_, idx) => UNIQUE_PROPERTIES[(idx + offset) % total]
  );

  function handleStep(direction: "prev" | "next") {
    setOffset((prev) =>
      direction === "next" ? (prev + 1) % total : (prev - 1 + total) % total
    );
  }

  return (
    <section aria-labelledby="unique-properties-heading" className="py-12">
      <div className="wf-container flex flex-col gap-6">
        {/* Header Row + Carousel Controls */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2
              id="unique-properties-heading"
              className="t-h2 text-[var(--text-primary)]"
            >
              Stay at our top unique properties
            </h2>
            <p className="t-small text-[var(--text-secondary)]">
              From castles and villas to boats and igloos, we have it all
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleStep("prev")}
              aria-label="Previous unique properties"
              className="w-10 h-10 rounded-[var(--radius-sm)] bg-[var(--bg-subtle)] hover:bg-[var(--ink-200)] text-[var(--text-primary)] flex items-center justify-center transition-colors wf-focus"
            >
              <Icon name="arrow-left" size={16} />
            </button>
            <button
              type="button"
              onClick={() => handleStep("next")}
              aria-label="Next unique properties"
              className="w-10 h-10 rounded-[var(--radius-sm)] bg-[var(--info-bg)]/70 hover:bg-[var(--info-bg)] text-[var(--text-primary)] flex items-center justify-center transition-colors wf-focus"
            >
              <Icon name="arrow-right" size={16} />
            </button>
          </div>
        </div>

        {/* 4-Column Property Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {orderedProperties.map((property) => (
            <article
              key={property.slug}
              className="wf-card hover:border-[var(--ink-300)] hover:shadow-[var(--shadow-2)] transition-all"
            >
              {/* Property Image + Floating Pill Badge */}
              <div className="relative w-full aspect-[3/2] overflow-hidden bg-[var(--bg-subtle)]">
                <Image
                  src={property.image}
                  alt={property.name}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                  className="object-cover object-center"
                />
                <span className="absolute left-3 bottom-3 inline-flex items-center px-3 py-1 rounded-full bg-[var(--brand-primary)] text-[var(--text-primary)] text-[11px] leading-4 font-bold shadow-[var(--shadow-1)]">
                  {property.badge}
                </span>
              </div>

              {/* Card Content */}
              <div className="p-4 flex flex-col flex-1 justify-between gap-4">
                <div className="flex flex-col gap-2">
                  {/* Tags + Stars */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="min-w-0 text-[11px] leading-4 font-semibold uppercase tracking-[0.04em] text-[var(--text-secondary)] truncate">
                      {property.tags}
                    </span>
                    <span
                      className="inline-flex items-center gap-0.5 shrink-0"
                      role="img"
                      aria-label={`${property.stars} out of 5 stars`}
                    >
                      {[1, 2, 3, 4, 5].map((starIndex) => (
                        <Icon
                          key={starIndex}
                          name={starIndex <= property.stars ? "star" : "star-outline"}
                          size={16}
                          className={
                            starIndex <= property.stars
                              ? "text-[var(--yellow-500)]"
                              : "text-[var(--ink-300)]"
                          }
                        />
                      ))}
                    </span>
                  </div>

                  {/* Title & Location */}
                  <div>
                    <h3 className="text-[16px] leading-[22px] font-bold text-[var(--text-primary)] line-clamp-2 min-h-[44px]">
                      {property.name}
                    </h3>
                    <p className="mt-1 text-[12px] leading-4 text-[var(--text-secondary)]">
                      {property.location}
                    </p>
                  </div>

                  {/* Review Score */}
                  <div className="flex items-center gap-2 pt-1">
                    <ReviewScoreChip
                      score={property.score}
                      label={property.scoreLabel}
                    />
                    <span className="text-[12px] leading-4 text-[var(--text-secondary)]">
                      {property.reviewsCount}
                    </span>
                  </div>
                </div>

                {/* Price + Action Button */}
                <div className="flex flex-col gap-3">
                  <div className="flex flex-col gap-0.5">
                    <div className="flex items-baseline gap-2">
                      <span className="t-price text-[var(--text-primary)]">
                        {property.price}
                      </span>
                      <span className="text-[14px] leading-5 text-[var(--text-secondary)] line-through">
                        {property.originalPrice}
                      </span>
                    </div>
                    <p className="text-[12px] leading-4 text-[var(--text-secondary)]">
                      per night · 1 room, 2 adults
                    </p>
                    <p className="mt-0.5 text-[11px] leading-4 font-bold uppercase tracking-[0.02em] text-[var(--text-primary)]">
                      {property.totalNote}
                    </p>
                  </div>

                  <Link
                    href={"/"}
                    className="w-full h-11 rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:bg-[var(--bg-subtle)] text-[14px] leading-5 font-bold text-[var(--text-primary)] flex items-center justify-center transition-colors wf-focus"
                  >
                    View stay
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
