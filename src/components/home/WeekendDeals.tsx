"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/icons/Icon";
import { Badge, ReviewScoreChip } from "@/components/ui";

interface WeekendDealItem {
  name: string;
  slug: string;
  badge: string;
  propertyType: string;
  stars: number;
  subtitle: string;
  score: string;
  scoreLabel: string;
  reviewsCount: string;
  image: string;
}

const WEEKEND_DEALS: WeekendDealItem[] = [
  {
    name: "Shiga Kogen",
    slug: "shiga-kogen",
    badge: "20% off",
    propertyType: "HOTEL",
    stars: 4,
    subtitle: "Nagano • Chubu • Powder snow",
    score: "8.7",
    scoreLabel: "Fabulous",
    reviewsCount: "1,204 reviews",
    image: "/WeekendDeals/Shiga Kogen.webp",
  },
  {
    name: "Niseko United",
    slug: "niseko-united",
    badge: "15% off",
    propertyType: "INN",
    stars: 4,
    subtitle: "Hokkaido • Douou • World-famous",
    score: "8.9",
    scoreLabel: "Fabulous",
    reviewsCount: "2,310 reviews",
    image: "/WeekendDeals/Niseko United.webp",
  },
  {
    name: "Kamui Ski Links",
    slug: "kamui-ski-links",
    badge: "20% off",
    propertyType: "HOTEL",
    stars: 4,
    subtitle: "Asahikawa • Douhoku • Dry powder",
    score: "8.7",
    scoreLabel: "Fabulous",
    reviewsCount: "1,204 reviews",
    image: "/WeekendDeals/Kamui Ski.webp",
  },
  {
    name: "Gujo & Takayama",
    slug: "gujo-takayama",
    badge: "Member price",
    propertyType: "HOTEL",
    stars: 5,
    subtitle: "Gifu • Chubu • Onsen & family",
    score: "9.2",
    scoreLabel: "Wonderful",
    reviewsCount: "876 reviews",
    image: "/WeekendDeals/Gujo.webp",
  },
];

/**
 * Last-minute weekend deals — 4-column deal cards with free cancellation and yellow CTA.
 */
export function WeekendDeals() {
  const [offset, setOffset] = useState(0);
  const total = WEEKEND_DEALS.length;

  const orderedDeals = WEEKEND_DEALS.map(
    (_, idx) => WEEKEND_DEALS[(idx + offset) % total]
  );

  function handleNext() {
    setOffset((prev) => (prev + 1) % total);
  }

  return (
    <section aria-labelledby="weekend-deals-heading" className="py-12">
      <div className="wf-container flex flex-col gap-6">
        {/* Header Row */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2
              id="weekend-deals-heading"
              className="t-h2 text-[var(--text-primary)]"
            >
              Last-minute weekend deals
            </h2>
            <p className="t-small text-[var(--text-secondary)]">
              Minimum 20% off deals for your next weekend getaway!
            </p>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-2 h-11 px-5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:bg-[var(--bg-subtle)] text-[14px] leading-5 font-bold text-[var(--text-primary)] transition-colors wf-focus"
          >
            <span>See all deals</span>
            <Icon name="arrow-right" size={16} />
          </Link>
        </div>

        {/* 4-Column Deal Cards Grid */}
        <div className="relative">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {orderedDeals.map((deal) => (
              <article
                key={deal.slug}
                className="wf-card hover:border-[var(--ink-300)] hover:shadow-[var(--shadow-2)] transition-all"
              >
                {/* Image + Discount Pill */}
                <div className="relative w-full aspect-[3/2] overflow-hidden bg-[var(--bg-subtle)]">
                  <Image
                    src={deal.image}
                    alt={deal.name}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                    className="object-cover object-center"
                  />
                  <span className="absolute left-3 bottom-3 inline-flex items-center px-3 py-1 rounded-full bg-[var(--brand-primary)] text-[var(--text-primary)] text-[11px] leading-4 font-bold shadow-[var(--shadow-1)]">
                    {deal.badge}
                  </span>
                </div>

                {/* Card Content */}
                <div className="p-4 flex flex-col flex-1 justify-between gap-4">
                  <div className="flex flex-col gap-2.5">
                    {/* Property Type + Stars */}
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] leading-4 font-semibold uppercase tracking-[0.04em] text-[var(--text-secondary)]">
                        {deal.propertyType}
                      </span>
                      <span
                        className="inline-flex items-center gap-0.5 shrink-0"
                        role="img"
                        aria-label={`${deal.stars} out of 5 stars`}
                      >
                        {[1, 2, 3, 4, 5].map((starIndex) => (
                          <Icon
                            key={starIndex}
                            name={
                              starIndex <= deal.stars ? "star" : "star-outline"
                            }
                            size={16}
                            className={
                              starIndex <= deal.stars
                                ? "text-[var(--yellow-500)]"
                                : "text-[var(--ink-300)]"
                            }
                          />
                        ))}
                      </span>
                    </div>

                    {/* Title & Subtitle */}
                    <div>
                      <h3 className="t-h4 text-[var(--text-primary)]">
                        {deal.name}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-5 text-[var(--text-secondary)]">
                        {deal.subtitle}
                      </p>
                    </div>

                    {/* Review Score */}
                    <div className="flex items-center gap-2">
                      <ReviewScoreChip
                        score={deal.score}
                        label={deal.scoreLabel}
                      />
                      <span className="text-[12px] leading-4 text-[var(--text-secondary)]">
                        {deal.reviewsCount}
                      </span>
                    </div>

                    {/* Free Cancellation Pill */}
                    <div className="pt-0.5">
                      <Badge type="free-cancellation" className="w-fit">
                        <span className="inline-flex items-center gap-1.5">
                          <Icon name="check" size={16} />
                          <span>Free cancellation</span>
                        </span>
                      </Badge>
                    </div>
                  </div>

                  {/* Primary Yellow CTA */}
                  <Link
                    href={"/"}
                    className="w-full h-11 rounded-[var(--radius-md)] bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] active:bg-[var(--brand-primary-pressed)] text-[var(--text-primary)] text-[14px] leading-5 font-bold flex items-center justify-center transition-colors wf-focus"
                  >
                    View stay
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next weekend deals"
            className="hidden lg:flex absolute -right-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-[var(--bg-surface)] border border-[var(--border-default)] shadow-[var(--shadow-2)] hover:bg-[var(--bg-subtle)] text-[var(--text-primary)] items-center justify-center transition-colors wf-focus"
          >
            <Icon name="arrow-right" size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
