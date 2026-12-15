import Link from "next/link";
import { Icon, type IconName } from "@/icons/Icon";

interface TravelOption {
  title: string;
  description: string;
  href: string;
  icon: IconName;
}

const TRAVEL_OPTIONS: TravelOption[] = [
  {
    title: "Flights",
    description: "Domestic & international airfare.",
    href: "/flights",
    icon: "plane",
  },
  {
    title: "Trains",
    description: "Amtrak, VIA Rail & Eurostar.",
    href: "/trains",
    icon: "train",
  },
  {
    title: "Stays",
    description: "Hotels, resorts & vacation rentals.",
    href: "/stays",
    icon: "bed",
  },
  {
    title: "Packages",
    description: "Bundle & save on flight + hotel.",
    href: "/packages",
    icon: "suitcaserolling",
  },
  {
    title: "Car Rental",
    description: "Road trips & airport pickups.",
    href: "/car-rental",
    icon: "car",
  },
];

/**
 * Explore all ways to travel — 5-card category strip above the footer.
 */
export function Explore() {
  return (
    <section
      aria-labelledby="explore-ways-heading"
      className="bg-[var(--bg-surface)] border-t border-b border-[var(--border-default)] py-12"
    >
      <div className="wf-container flex flex-col gap-8">
        <div className="flex flex-col items-center text-center gap-1.5">
          <h2
            id="explore-ways-heading"
            className="text-[20px] leading-7 md:text-[22px] md:leading-7 font-bold text-[var(--text-primary)]"
          >
            Explore all ways to travel
          </h2>
          <p className="text-[13px] leading-5 md:text-[14px] text-[var(--text-secondary)]">
            One platform for every journey across North America and beyond.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {TRAVEL_OPTIONS.map((option) => (
            <Link
              key={option.title}
              href={"/"}
              className="group flex flex-col items-start p-4 rounded-[var(--radius-lg)] bg-[var(--bg-surface)] border border-[var(--border-default)] hover:border-[var(--ink-300)] hover:shadow-[var(--shadow-2)] transition-all wf-focus"
            >
              <div
                className="w-10 h-10 rounded-[var(--radius-sm)] bg-[var(--info-bg)]/60 flex items-center justify-center text-[var(--yellow-800)]"
                aria-hidden="true"
              >
                <Icon name={option.icon} size={20} />
              </div>

              <h3 className="mt-4 text-[15px] leading-5 font-bold text-[var(--text-primary)]">
                {option.title}
              </h3>
              <p className="mt-1 text-[12px] leading-4 text-[var(--text-secondary)]">
                {option.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
