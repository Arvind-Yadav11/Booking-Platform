"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/icons/Icon";

interface SkiTripItem {
  name: string;
  slug: string;
  tags: string;
  subtitle: string;
  image: string;
}

const SKI_TRIPS: SkiTripItem[] = [
  {
    name: "Shiga Kogen",
    slug: "shiga-kogen",
    tags: "NAGANO • CHUBU • POWDER SNOW",
    subtitle: "Nagano • Chubu • Powder snow",
    image: "/SkiTrip/Shiga Kogen.webp",
  },
  {
    name: "Niseko United",
    slug: "niseko-united",
    tags: "HOKKAIDO • DOUOU • WORLD-FAMOUS",
    subtitle: "Hokkaido • Douou • World-famous",
    image: "/SkiTrip/Niseko United.webp",
  },
  {
    name: "Kamui Ski Links",
    slug: "kamui-ski-links",
    tags: "ASAHIKAWA • DOUHOKU • DRY POWDER",
    subtitle: "Asahikawa • Douhoku • Dry powder",
    image: "/SkiTrip/Kamui Ski Links.webp",
  },
  {
    name: "Gujo & Takayama",
    slug: "gujo-takayama",
    tags: "GIFU • CHUBU • ONSEN & FAMILY",
    subtitle: "Gifu • Chubu • Onsen & family",
    image: "/SkiTrip/Gujo.webp",
  },
];

/**
 * Looking for a ski trip? — 4-column responsive ski destination card row.
 */
export function SkiTrip() {
  const [offset, setOffset] = useState(0);
  const total = SKI_TRIPS.length;

  const orderedTrips = SKI_TRIPS.map(
    (_, idx) => SKI_TRIPS[(idx + offset) % total]
  );

  function handleStep(direction: "prev" | "next") {
    setOffset((prev) =>
      direction === "next" ? (prev + 1) % total : (prev - 1 + total) % total
    );
  }

  return (
    <section aria-labelledby="ski-trip-heading" className="py-12">
      <div className="wf-container flex flex-col gap-6">
        {/* Header Row + Controls */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2
              id="ski-trip-heading"
              className="t-h2 text-[var(--text-primary)]"
            >
              Looking for a ski trip?
            </h2>
            <p className="t-small text-[var(--text-secondary)]">
              Explore resorts, flights, and more to start planning
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleStep("prev")}
              aria-label="Previous ski trips"
              className="w-10 h-10 rounded-[var(--radius-sm)] bg-[var(--bg-subtle)] hover:bg-[var(--ink-200)] text-[var(--text-primary)] flex items-center justify-center transition-colors wf-focus"
            >
              <Icon name="arrow-left" size={16} />
            </button>
            <button
              type="button"
              onClick={() => handleStep("next")}
              aria-label="Next ski trips"
              className="w-10 h-10 rounded-[var(--radius-sm)] bg-[var(--info-bg)]/70 hover:bg-[var(--info-bg)] text-[var(--text-primary)] flex items-center justify-center transition-colors wf-focus"
            >
              <Icon name="arrow-right" size={16} />
            </button>
          </div>
        </div>

        {/* 4-Column Ski Trip Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {orderedTrips.map((trip) => (
            <article
              key={trip.slug}
              className="wf-card hover:border-[var(--ink-300)] hover:shadow-[var(--shadow-2)] transition-all"
            >
              <div className="relative w-full aspect-[3/2] overflow-hidden bg-[var(--bg-subtle)]">
                <Image
                  src={trip.image}
                  alt={trip.name}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                  className="object-cover object-center"
                />
              </div>

              <div className="p-4 flex flex-col flex-1 justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <p className="text-[11px] leading-4 font-semibold uppercase tracking-[0.04em] text-[var(--text-secondary)] truncate">
                    {trip.tags}
                  </p>
                  <h3 className="t-h4 text-[var(--text-primary)]">
                    {trip.name}
                  </h3>
                  <p className="mt-2 text-[13px] leading-5 text-[var(--text-secondary)]">
                    {trip.subtitle}
                  </p>
                </div>

                <Link
                  href={"/"}
                  className="w-full h-11 rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:bg-[var(--bg-subtle)] text-[14px] leading-5 font-bold text-[var(--text-primary)] flex items-center justify-center transition-colors wf-focus"
                >
                  View stay
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
