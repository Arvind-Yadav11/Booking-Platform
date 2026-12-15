import Link from "next/link";
import Image from "next/image";

interface DestinationItem {
  name: string;
  slug: string;
  tags: string;
  travelers: string;
  image: string;
}

const TOP_DESTINATIONS: DestinationItem[] = [
  {
    name: "United Kingdom",
    slug: "united-kingdom",
    tags: "LONDON • EDINBURGH • HERITAGE",
    travelers: "174,688 Travelers",
    image: "/TopDestination/UK.webp",
  },
  {
    name: "Turkey",
    slug: "turkey",
    tags: "ISTANBUL • CAPPADOCIA • CULTURE",
    travelers: "142,350 Travelers",
    image: "/TopDestination/Turkey.webp",
  },
  {
    name: "Thailand",
    slug: "thailand",
    tags: "PHUKET • KRABI • ISLANDS",
    travelers: "198,420 Travelers",
    image: "/TopDestination/Thailand.webp",
  },
  {
    name: "France",
    slug: "france",
    tags: "PARIS • RIVIERA • ART & CUISINE",
    travelers: "256,100 Travelers",
    image: "/TopDestination/France.webp",
  },
  {
    name: "Japan",
    slug: "japan",
    tags: "TOKYO • KYOTO • ONSEN & CULTURE",
    travelers: "112,450 Travelers",
    image: "/TopDestination/Japan.webp",
  },
  {
    name: "Italy",
    slug: "italy",
    tags: "ROME • AMALFI • HISTORY & FOOD",
    travelers: "189,200 Travelers",
    image: "/TopDestination/Italy.webp",
  },
  {
    name: "USA",
    slug: "usa",
    tags: "NEW YORK • CALIFORNIA • CITY & PARKS",
    travelers: "220,500 Travelers",
    image: "/TopDestination/USA.webp",
  },
  {
    name: "Australia",
    slug: "australia",
    tags: "SYDNEY • MELBOURNE • COASTAL",
    travelers: "135,600 Travelers",
    image: "/TopDestination/Australia.webp",
  },
];

/**
 * Top destinations — 4-column responsive destination card grid.
 */
export function TopDestinations() {
  return (
    <section
      aria-labelledby="top-destinations-heading"
      className="py-12"
    >
      <div className="wf-container flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h2
            id="top-destinations-heading"
            className="t-h2 text-[var(--text-primary)]"
          >
            Top destinations
          </h2>
          <p className="t-small text-[var(--text-secondary)]">
            From castles and villas to boats and igloos, we have it all
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TOP_DESTINATIONS.map((destination) => (
            <Link
              key={destination.slug}
              href={"/"}
              className="group wf-card hover:border-[var(--ink-300)] hover:shadow-[var(--shadow-2)] transition-all wf-focus"
            >
              <div className="relative w-full aspect-[3/2] overflow-hidden bg-[var(--bg-subtle)]">
                <Image
                  src={destination.image}
                  alt={destination.name}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                  className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>

              <div className="p-4 flex flex-col flex-1 justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <p className="text-[11px] leading-4 font-semibold uppercase tracking-[0.04em] text-[var(--text-secondary)] truncate">
                    {destination.tags}
                  </p>
                  <h3 className="t-h4 text-[var(--text-primary)]">
                    {destination.name}
                  </h3>
                </div>

                <p className="text-[13px] leading-5 text-[var(--text-secondary)]">
                  {destination.travelers}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
