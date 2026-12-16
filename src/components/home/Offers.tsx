import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/icons/Icon";

interface OfferCollageImage {
  src: string;
  alt: string;
  desktopClass: string;
  sizes: string;
}

const OFFER_IMAGES: OfferCollageImage[] = [
  {
    src: "/Offers/Offer1.webp",
    alt: "Traveler relaxing with view of airplane",
    desktopClass: "md:left-[4%] md:top-2 md:w-[132px] md:z-20 md:rotate-[14deg]",
    sizes: "(max-width: 767px) 45vw, 132px",
  },
  {
    src: "/Offers/Offer2.webp",
    alt: "Coastal bay pier getaway",
    desktopClass: "md:left-[18%] md:top-12 md:w-[176px] md:z-10 md:rotate-0",
    sizes: "(max-width: 767px) 45vw, 176px",
  },
  {
    src: "/Offers/Offer3.webp",
    alt: "Scenic mountain lake destination",
    desktopClass: "md:right-[5%] md:top-3 md:w-[216px] md:z-20 md:-rotate-[9deg]",
    sizes: "(max-width: 767px) 45vw, 216px",
  },
  {
    src: "/Offers/Offer4.webp",
    alt: "Friends dining together on vacation",
    desktopClass: "md:right-[2%] md:bottom-1 md:w-[144px] md:z-30 md:rotate-[9deg]",
    sizes: "(max-width: 767px) 45vw, 144px",
  },
];

/**
 * Offers for you — promotional banner with tilted photo collage.
 */
export function Offers() {
  return (
    <section aria-labelledby="offers-heading" className="py-8">
      <div className="wf-container">
        <div className="relative overflow-hidden rounded-[var(--radius-lg)] bg-[var(--ink-100)] border border-[var(--border-default)] px-6 py-7 md:px-10 md:py-6 min-h-[272px] flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Decorative Yellow Brushstroke Curves */}
          <svg
            aria-hidden="true"
            viewBox="0 0 640 240"
            fill="none"
            className="hidden md:block pointer-events-none absolute right-0 bottom-0 w-[560px] lg:w-[640px] h-auto text-[var(--brand-primary)]"
          >
            <path
              d="M24 222C145 152 292 146 420 176C512 197 586 156 632 82"
              stroke="currentColor"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M96 232C212 184 342 192 460 156C542 131 598 92 634 46"
              stroke="currentColor"
              strokeWidth="10"
              strokeLinecap="round"
            />
          </svg>

          {/* Left Copy & CTA */}
          <div className="relative z-10 flex flex-col items-start gap-2.5 max-w-md">
            <h2
              id="offers-heading"
              className="text-[20px] leading-7 md:text-[22px] font-bold text-[var(--text-primary)]"
            >
              &ldquo;Offers for you&rdquo;
            </h2>
            <p className="text-[18px] leading-6 md:text-[20px] md:leading-7 font-bold text-[var(--text-primary)]">
              15% or more off end-of-year stays
            </p>
            <p className="text-[13px] leading-5 text-[var(--text-secondary)]">
              Book by December 9, 2026 for stays through Jan 7, 2027.
            </p>

            <Link
              href="/deals"
              className="mt-1.5 inline-flex items-center gap-2 h-11 px-5 rounded-[var(--radius-md)] bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] active:bg-[var(--brand-primary-pressed)] text-[var(--text-primary)] text-[14px] leading-5 font-bold transition-colors wf-focus"
            >
              <span>View all offers</span>
              <Icon name="compass" size={16} />
            </Link>

            <Link
              href="/terms"
              className="mt-1 text-[12px] leading-4 text-[var(--text-secondary)] underline underline-offset-2 hover:text-[var(--text-primary)] transition-colors wf-focus"
            >
              See terms
            </Link>
          </div>

          {/* Right Photo Collage (2x2 on mobile, layered collage on desktop) */}
          <div className="relative z-10 grid grid-cols-2 gap-3 w-full md:block md:w-[440px] lg:w-[500px] md:h-[232px] shrink-0">
            {OFFER_IMAGES.map((image) => (
              <div
                key={image.src}
                className={`relative aspect-[3/2] w-full rounded-[var(--radius-md)] overflow-hidden bg-[var(--bg-surface)] shadow-[var(--shadow-2)] border border-white/80 md:absolute ${image.desktopClass}`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes={image.sizes}
                  className="object-cover object-center"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
