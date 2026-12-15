"use client";

import { useState, type FormEvent } from "react";
import { Icon } from "@/icons/Icon";
import {
  Alert,
  Badge,
  Button,
  ReviewScoreChip,
  StarRating,
  TravellerStepper,
  type BadgeType,
} from "@/components/ui";

interface PlaceCard {
  name: string;
  region: string;
  stayName: string;
  price: string;
  score: string;
  scoreLabel: string;
  stars: number;
  badge: {
    type: BadgeType;
    text: string;
  };
  perks: string[];
  spanClass: string;
}

const PLACES_TO_START: PlaceCard[] = [
  {
    name: "Banff",
    region: "Alberta, Canada",
    stayName: "Bow Valley Alpine Lodge",
    price: "$215",
    score: "9.2",
    scoreLabel: "Wonderful",
    stars: 4.5,
    badge: { type: "loyalty", text: "Member perk" },
    perks: ["Free breakfast", "Mountain view"],
    spanClass: "col-span-1 md:col-span-3 min-[1200px]:col-span-4",
  },
  {
    name: "Québec",
    region: "Québec, Canada",
    stayName: "Auberge Saint-Laurent",
    price: "$189",
    score: "8.9",
    scoreLabel: "Fabulous",
    stars: 4,
    badge: { type: "free-cancellation", text: "Free cancellation" },
    perks: ["Old Town walk", "High-speed Wi-Fi"],
    spanClass: "col-span-1 md:col-span-3 min-[1200px]:col-span-4",
  },
  {
    name: "Portland",
    region: "Oregon, USA",
    stayName: "Willamette Timber House",
    price: "$164",
    score: "8.7",
    scoreLabel: "Fabulous",
    stars: 4,
    badge: { type: "deal", text: "Weekend deal" },
    perks: ["Parking included", "Late check-out"],
    spanClass: "col-span-2 md:col-span-2 min-[1200px]:col-span-4",
  },
];

/**
 * Wayfinder Home Hero + Search Widget + Places to Start (§3.3 & §4.3).
 */
export function Hero() {
  const [destination, setDestination] = useState("");
  const [dates, setDates] = useState("Jul 12 – Jul 16");
  const [guests, setGuests] = useState(2);
  const [rooms, setRooms] = useState(1);
  const [showGuestsMenu, setShowGuestsMenu] = useState(false);
  const [searchSummary, setSearchSummary] = useState("");

  function handleSearchSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const target = destination.trim() || "Canada & USA stays";
    setSearchSummary(
      `Showing stays for ${target} (${dates}) · ${guests} ${
        guests === 1 ? "traveller" : "travellers"
      }, ${rooms} ${rooms === 1 ? "room" : "rooms"}.`
    );
    setShowGuestsMenu(false);
  }

  return (
    <>
      {/* Hero & Search Bar */}
      <section className="bg-[var(--brand-primary)] pt-8 pb-12">
        <div className="wf-container flex flex-col gap-6">
          <div className="flex flex-col gap-2 max-w-2xl">
            <p className="t-caption text-[var(--text-primary)]">
              Wayfinder · Canada &amp; USA
            </p>
            <h1 className="t-display text-[var(--text-primary)]">
              Plan a little getaway
            </h1>
            <p className="t-body-l text-[var(--text-primary)]">
              A warm welcome. A clear way forward. Find your next escape.
            </p>
          </div>

          <div className="relative w-full">
            <form onSubmit={handleSearchSubmit} className="wf-search">
              <div className="wf-search__fields">
                {/* WHERE */}
                <label className="wf-search__cell">
                  <Icon
                    name="location-pin"
                    size={20}
                    className="text-[var(--text-secondary)]"
                  />
                  <span className="wf-search__cell-body">
                    <span className="t-caption wf-search__label">Where to</span>
                    <input
                      type="text"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      placeholder="Banff, Québec, Portland..."
                      className="wf-search__input"
                    />
                  </span>
                </label>

                {/* WHEN */}
                <label className="wf-search__cell">
                  <Icon
                    name="calendar"
                    size={20}
                    className="text-[var(--text-secondary)]"
                  />
                  <span className="wf-search__cell-body">
                    <span className="t-caption wf-search__label">
                      Check-in / Check-out
                    </span>
                    <input
                      type="text"
                      value={dates}
                      onChange={(e) => setDates(e.target.value)}
                      placeholder="Add dates"
                      className="wf-search__input"
                    />
                  </span>
                </label>

                {/* WHO */}
                <button
                  type="button"
                  onClick={() => setShowGuestsMenu((prev) => !prev)}
                  aria-expanded={showGuestsMenu}
                  className="wf-search__cell cursor-pointer wf-focus"
                >
                  <Icon
                    name="users"
                    size={20}
                    className="text-[var(--text-secondary)]"
                  />
                  <span className="wf-search__cell-body">
                    <span className="t-caption wf-search__label">
                      Travellers &amp; rooms
                    </span>
                    <span className="wf-search__input truncate block">
                      {guests} {guests === 1 ? "traveller" : "travellers"} ·{" "}
                      {rooms} {rooms === 1 ? "room" : "rooms"}
                    </span>
                  </span>
                  <Icon
                    name={showGuestsMenu ? "chevron-up" : "chevron-down"}
                    size={16}
                    className="text-[var(--text-secondary)]"
                  />
                </button>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                leadingIcon="search"
                className="wf-search__submit"
              >
                Search stays
              </Button>
            </form>

            {showGuestsMenu && (
              <div
                className="mt-2 w-full max-w-[358px] rounded-[var(--radius-md)] border border-[var(--border-default)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-3)] flex flex-col gap-3 md:ml-auto"
                role="region"
                aria-label="Travellers and rooms"
              >
                <TravellerStepper
                  label="Travellers"
                  value={guests}
                  min={1}
                  max={12}
                  onChange={setGuests}
                />
                <TravellerStepper
                  label="Rooms"
                  value={rooms}
                  min={1}
                  max={6}
                  onChange={setRooms}
                />
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setShowGuestsMenu(false)}
                >
                  Done
                </Button>
              </div>
            )}
          </div>

          {searchSummary && (
            <Alert
              type="info"
              form="banner"
              title="Search updated"
              message={searchSummary}
              dismissible
              onClose={() => setSearchSummary("")}
            />
          )}
        </div>
      </section>

      {/* Places to start — 4 / 8 / 12 column responsive grid */}
      <section id="places" className="pt-12 pb-8">
        <div className="wf-container mb-6 flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="t-h2">Places to start</h2>
            <p className="t-body text-[var(--text-secondary)]">
              Handpicked stays across Canada &amp; the USA with transparent
              pricing.
            </p>
          </div>
          <Button variant="tertiary" size="md" trailingIcon="arrow-right">
            Explore all destinations
          </Button>
        </div>

        <div className="wf-grid">
          {PLACES_TO_START.map((place) => (
            <article key={place.name} className={`wf-card ${place.spanClass}`}>
              <div className="h-40 bg-[var(--brand-tint)] flex flex-col justify-between p-4 border-b border-[var(--border-default)]">
                <div className="flex items-center justify-between gap-2">
                  <Badge type={place.badge.type}>{place.badge.text}</Badge>
                  <Button
                    variant="icon"
                    size="sm"
                    icon="heart"
                    aria-label={`Save ${place.stayName}`}
                  />
                </div>
                <p className="t-caption text-[var(--text-primary)]">{place.region}</p>
              </div>

              <div className="p-4 flex flex-col gap-3 flex-1 justify-between">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="t-h4">{place.name}</h3>
                    <StarRating rating={place.stars} />
                  </div>
                  <p className="t-small-bold text-[var(--text-primary)]">
                    {place.stayName}
                  </p>
                  <p className="t-small text-[var(--text-secondary)]">
                    {place.perks.join(" · ")}
                  </p>
                </div>

                <div className="flex items-end justify-between gap-2 pt-3 border-t border-[var(--border-default)]">
                  <ReviewScoreChip
                    score={place.score}
                    label={place.scoreLabel}
                  />
                  <div className="text-right">
                    <span className="t-price">{place.price}</span>
                    <span className="t-small text-[var(--text-secondary)] block">
                      per night
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Trips & Help Info Strip */}
      <section id="trips" className="pt-4 pb-14">
        <div id="help" className="wf-container flex flex-col gap-4">
          <Alert
            type="success"
            form="banner"
            title="Flexible travel across North America"
            message="Book with confidence — most Wayfinder stays include free cancellation up to 48 hours before check-in."
          />
        </div>
      </section>
    </>
  );
}
