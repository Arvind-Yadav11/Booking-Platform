"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { Icon } from "@/icons/Icon";
import {
  Alert,
  Button,
  TravellerStepper,
} from "@/components/ui";

/**
 * Home Hero banner with continuous looping GIF and floating search widget.
 */
export function Hero() {
  const [destination, setDestination] = useState("");
  const [dates, setDates] = useState("Jan 14 - Jan 17");
  const [guests, setGuests] = useState(2);
  const [rooms, setRooms] = useState(1);
  const [entireHome, setEntireHome] = useState(false);
  const [travelingForWork, setTravelingForWork] = useState(false);
  const [showGuestsMenu, setShowGuestsMenu] = useState(false);
  const [searchSummary, setSearchSummary] = useState("");
  const guestsMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!showGuestsMenu) return;

    function handleClickOutside(event: MouseEvent) {
      if (
        guestsMenuRef.current &&
        !guestsMenuRef.current.contains(event.target as Node)
      ) {
        setShowGuestsMenu(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setShowGuestsMenu(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [showGuestsMenu]);

  function handleSearchSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const target = destination.trim() || "Banff, Alberta";
    const extras = [
      entireHome ? "entire home or apartment" : null,
      travelingForWork ? "traveling for work" : null,
    ].filter(Boolean);
    const extrasText = extras.length > 0 ? ` · ${extras.join(", ")}` : "";
    setSearchSummary(
      `Showing stays for ${target} (${dates}) · ${guests} ${
        guests === 1 ? "adult" : "adults"
      }, ${rooms} ${rooms === 1 ? "room" : "rooms"}${extrasText}.`
    );
    setShowGuestsMenu(false);
  }

  const filterOptions = [
    {
      id: "entire-home",
      label: "I'm looking for an entire home or apartment",
      checked: entireHome,
      onChange: setEntireHome,
    },
    {
      id: "traveling-for-work",
      label: "I'm traveling for work",
      checked: travelingForWork,
      onChange: setTravelingForWork,
    },
  ];

  return (
    <section className="w-full pb-8">
        <div className="relative w-full">
          {/* Continuous looping animated GIF banner */}
          <div
            className="absolute inset-x-0 top-0 bottom-[52px] md:bottom-[54px] rounded-b-[16px] md:rounded-b-[24px] overflow-hidden bg-[#1b5e63]"
            aria-hidden="true"
          >
            <Image
              src="/Hero/Hero.gif"
              alt=""
              fill
              unoptimized
              preload
              fetchPriority="high"
              sizes="100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/5 to-black/15" />
          </div>

          <div className="wf-container relative z-10 pt-10 md:pt-12 pb-2 flex flex-col items-center">
            {/* Centered Headline & Subtitle */}
            <div className="flex flex-col items-center text-center gap-3 max-w-xl">
              <h1 className="text-[34px] leading-[40px] md:text-[44px] md:leading-[52px] font-black tracking-tight text-white drop-shadow-sm">
                Where to{" "}
                <span className="inline-block bg-[var(--brand-primary)] text-[var(--text-primary)] px-2.5 py-0.5 leading-none">
                  next?
                </span>
              </h1>
              <p className="text-sm md:text-[15px] leading-relaxed text-white/95 font-medium max-w-[520px] drop-shadow-sm">
                Stays, trains and flights in one place. Total prices with taxes
                included, free cancellation on most bookings, and reviews you
                can trust.
              </p>
            </div>

            {/* Floating Search Card (overlaps bottom edge of hero banner) */}
            <div className="relative w-full max-w-[1200px] mt-24 md:mt-40">
              <form
                onSubmit={handleSearchSubmit}
                className="w-full bg-[var(--bg-surface)] rounded-[var(--radius-lg)] shadow-[var(--shadow-3)] border border-[var(--border-default)] p-4 md:px-6 md:py-5"
              >
                <div className="grid grid-cols-1 md:grid-cols-[1.15fr_1.1fr_1.1fr_auto] gap-3 md:gap-4 items-end">
                  {/* Where to */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="hero-where"
                      className="text-xs leading-4 font-semibold text-[var(--text-primary)]"
                    >
                      Where to
                    </label>
                    <div className="h-12 px-3.5 rounded-[var(--radius-md)] border border-[var(--border-default)] bg-[var(--bg-surface)] flex items-center justify-between gap-2 focus-within:border-[var(--border-focus)] focus-within:ring-1 focus-within:ring-[var(--border-focus)]">
                      <input
                        id="hero-where"
                        type="text"
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        placeholder="Banff, Alberta"
                        className="w-full bg-transparent text-[15px] leading-5 text-[var(--text-primary)] placeholder:text-[var(--text-primary)]/85 focus:outline-none"
                      />
                      <Icon
                        name="chevron-down"
                        size={16}
                        className="text-[var(--text-secondary)] shrink-0 pointer-events-none"
                      />
                    </div>
                  </div>

                  {/* Check-in and check-out */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="hero-dates"
                      className="text-xs leading-4 font-semibold text-[var(--text-primary)]"
                    >
                      Check-in and check-out
                    </label>
                    <div className="h-12 px-3.5 rounded-[var(--radius-md)] border border-[var(--border-default)] bg-[var(--bg-surface)] flex items-center gap-2.5 focus-within:border-[var(--border-focus)] focus-within:ring-1 focus-within:ring-[var(--border-focus)]">
                      <Icon
                        name="calendar"
                        size={16}
                        className="text-[var(--text-secondary)] shrink-0 pointer-events-none"
                      />
                      <input
                        id="hero-dates"
                        type="text"
                        value={dates}
                        onChange={(e) => setDates(e.target.value)}
                        placeholder="Jan 14 - Jan 17"
                        className="w-full bg-transparent text-[15px] leading-5 text-[var(--text-secondary)] focus:text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Travellers and rooms */}
                  <div ref={guestsMenuRef} className="relative flex flex-col gap-1.5">
                    <span className="text-xs leading-4 font-semibold text-[var(--text-primary)]">
                      Travellers and rooms
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowGuestsMenu((prev) => !prev)}
                      aria-expanded={showGuestsMenu}
                      className="h-12 w-full px-3.5 rounded-[var(--radius-md)] border border-[var(--border-default)] bg-[var(--bg-surface)] flex items-center justify-between gap-2 text-left hover:border-[var(--ink-300)] transition-colors wf-focus"
                    >
                      <span className="text-[15px] leading-5 text-[var(--text-primary)] truncate">
                        {guests} {guests === 1 ? "adult" : "adults"}, {rooms}{" "}
                        {rooms === 1 ? "room" : "rooms"}
                      </span>
                      <Icon
                        name={showGuestsMenu ? "chevron-up" : "chevron-down"}
                        size={16}
                        className="text-[var(--text-secondary)] shrink-0"
                      />
                    </button>

                    {showGuestsMenu && (
                      <div
                        className="absolute left-0 right-0 top-full z-30 mt-1.5 w-full min-w-[260px] rounded-[var(--radius-md)] border border-[var(--border-default)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-3)] flex flex-col gap-3"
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

                  {/* Search Button */}
                  <button
                    type="submit"
                    className="h-12 px-7 rounded-[var(--radius-md)] bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] active:bg-[var(--brand-primary-pressed)] text-[var(--text-primary)] text-[15px] font-bold transition-colors whitespace-nowrap w-full md:w-auto wf-focus"
                  >
                    Search
                  </button>
                </div>

                {/* Filter Checkboxes Row */}
                <div className="mt-3.5 flex flex-wrap items-center gap-x-6 gap-y-2">
                  {filterOptions.map((option) => (
                    <label
                      key={option.id}
                      className="inline-flex items-center gap-2.5 cursor-pointer select-none text-[13px] leading-5 text-[var(--text-primary)]"
                    >
                      <input
                        type="checkbox"
                        checked={option.checked}
                        onChange={(e) => option.onChange(e.target.checked)}
                        className="sr-only peer"
                      />
                      <span
                        className="w-[18px] h-[18px] rounded-[5px] border border-[var(--border-strong)] bg-[var(--bg-surface)] flex items-center justify-center text-[var(--brand-primary)] peer-checked:bg-[var(--ink-900)] peer-checked:border-[var(--ink-900)] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--border-focus)] transition-colors"
                        aria-hidden="true"
                      >
                        {option.checked && <Icon name="check" size={16} className="scale-75" />}
                      </span>
                      <span>{option.label}</span>
                    </label>
                  ))}
                </div>
              </form>
            </div>
          </div>
        </div>

        {searchSummary && (
          <div className="wf-container mt-4">
            <Alert
              type="info"
              form="banner"
              title="Search updated"
              message={searchSummary}
              dismissible
              onClose={() => setSearchSummary("")}
            />
          </div>
        )}
      </section>
  );
}
