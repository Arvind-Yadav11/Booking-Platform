import Image from "next/image";
import Link from "next/link";

export interface AppStoreProps {
  /**
   * Optional title/heading above the store buttons
   */
  title?: string;
  /**
   * Custom className for the container
   */
  className?: string;
  /**
   * Show/hide individual stores
   */
  showApple?: boolean;
  showGoogle?: boolean;
  /**
   * Custom links (defaults to # if not provided)
   */
  appleStoreUrl?: string;
  googlePlayUrl?: string;
}

/**
 * AppStore Component
 *
 * Displays Apple Store and Google Play download buttons with SVG icons from public/svgIcons.
 *
 * @example
 * <AppStore title="GET THE APP" />
 */
export function AppStore({
  title,
  className = "",
  showApple = true,
  showGoogle = true,
  appleStoreUrl = "#",
  googlePlayUrl = "#",
}: AppStoreProps) {
  const stores = [
    {
      key: "apple",
      visible: showApple,
      href: appleStoreUrl,
      label: "Apple Store",
      ariaLabel: "Download on the Apple App Store",
      iconSrc: "/svgIcons/apple-store.svg",
    },
    {
      key: "google",
      visible: showGoogle,
      href: googlePlayUrl,
      label: "Google Play",
      ariaLabel: "Get it on Google Play",
      iconSrc: "/svgIcons/google-play.svg",
    },
  ].filter((store) => store.visible);

  return (
    <div className={`flex flex-col gap-3 ${className}`.trim()}>
      {title && (
        <h3 className="t-caption text-[var(--text-secondary)]">{title}</h3>
      )}

      <div className="flex items-center gap-3 flex-wrap">
        {stores.map((store) => (
          <Link
            key={store.key}
            href={store.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-5 h-12 bg-white border border-[var(--border-default)] rounded-[var(--radius-md)] hover:bg-[var(--bg-subtle)] hover:border-[var(--border-strong)] transition-all focus:outline-2 focus:outline-offset-2 focus:outline-[var(--border-focus)]"
            aria-label={store.ariaLabel}
          >
            <Image
              src={store.iconSrc}
              alt=""
              width={24}
              height={24}
              aria-hidden="true"
              className="w-6 h-6 shrink-0"
            />
            <span className="t-body text-[var(--text-secondary)]">
              {store.label}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
