import Link from "next/link";
import Image from "next/image";

interface FavouriteStayItem {
  title: string;
  slug: string;
  discount: string;
  image: string;
}

const FAVOURITE_STAYS: FavouriteStayItem[] = [
  {
    title: "Pet-friendly",
    slug: "pet-friendly",
    discount: "20% off",
    image: "/FavouriteStay/PetFriendly.webp",
  },
  {
    title: "Villas",
    slug: "villas",
    discount: "5% off",
    image: "/FavouriteStay/Villas.webp",
  },
  {
    title: "Apartment",
    slug: "apartment",
    discount: "45% off",
    image: "/FavouriteStay/Apartment.webp",
  },
  {
    title: "Spa",
    slug: "spa",
    discount: "60% off",
    image: "/FavouriteStay/Spa.webp",
  },
];

/**
 * Discover your new favourite stay — 4-column deal category image cards.
 */
export function FavouriteStay() {
  return (
    <section aria-labelledby="favourite-stay-heading" className="py-12">
      <div className="wf-container flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h2
            id="favourite-stay-heading"
            className="t-h2 text-[var(--text-primary)]"
          >
            Discover your new favourite stay
          </h2>
          <p className="t-small text-[var(--text-secondary)]">
            Minimum 10% off deals for your next weekend getaway!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FAVOURITE_STAYS.map((stay) => (
            <Link
              key={stay.slug}
              href={"/"}
              className="group relative aspect-[5/6] w-full rounded-[var(--radius-lg)] overflow-hidden bg-[var(--ink-900)] shadow-[var(--shadow-1)] hover:shadow-[var(--shadow-2)] transition-shadow wf-focus"
            >
              <Image
                src={stay.image}
                alt={stay.title}
                fill
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 flex flex-col items-start gap-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[var(--brand-primary)] text-[var(--text-primary)] text-[11px] leading-4 font-bold">
                  {stay.discount}
                </span>
                <h3 className="text-[20px] leading-6 font-bold text-white">
                  {stay.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
