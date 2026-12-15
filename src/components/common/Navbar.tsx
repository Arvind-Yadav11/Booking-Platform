"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Icon } from "@/icons/Icon";
import { Button } from "@/components/ui";

type Locale = "EN" | "FR";
type Currency = "CAD" | "USD";

interface NavLinkItem {
  label: string;
  href: string;
  badge?: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { label: "Stays", href: "/stays" },
  { label: "Trains", href: "/trains" },
  { label: "Flights", href: "/flights" },
  { label: "Packages", href: "/packages" },
  { label: "Deals", href: "/deals", badge: "20%" },
];

/**
 * TravelDestination Navbar - matches PDF design
 * Top bar: Logo + Country/Currency + Help + Sign in + Join Free
 * Bottom bar: Navigation tabs (Stays with 20% badge, Trains, Flights, Packages, Deals)
 */
export function Navbar() {
  const pathname = usePathname();
  const [locale, setLocale] = useState<Locale>("EN");
  const [currency, setCurrency] = useState<Currency>("CAD");
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActiveTab = (href: string) =>
    pathname === "/" ? href === "/stays" : pathname.startsWith(href);

  const toggleLocale = () => {
    setLocale((prev) => (prev === "EN" ? "FR" : "EN"));
  };

  const toggleCurrency = () => {
    setCurrency((prev) => (prev === "CAD" ? "USD" : "CAD"));
  };

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      {/* Top Bar */}
      <div className="border-b border-[var(--border-default)]">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link 
              href="/" 
              className="flex items-center gap-2 focus:outline-2 focus:outline-offset-2 focus:outline-[var(--border-focus)]"
            >
              <Image
                src="/svgIcons/Logo.svg"
                alt="TravelDestination"
                width={150}
                height={40}
                className="h-10 w-auto"
                priority
              />
            </Link>

            {/* Desktop Right Actions */}
            <div className="hidden md:flex items-center gap-3">
              {/* Country & Currency Selector */}
              <div className="flex items-center gap-1.5 px-2 h-10 rounded-lg hover:bg-[var(--bg-subtle)] transition-colors">
                <button
                  type="button"
                  onClick={toggleCurrency}
                  className="inline-flex items-center gap-2 px-1.5 h-8 rounded focus:outline-2 focus:outline-offset-2 focus:outline-[var(--border-focus)]"
                  aria-label={`Switch currency (current: ${currency})`}
                >
                  <Image
                    src={currency === "CAD" ? "/svgIcons/canada-flag.svg" : "/svgIcons/us-flag.svg"}
                    alt={currency === "CAD" ? "Canada" : "USA"}
                    width={24}
                    height={24}
                    className="rounded-sm"
                  />
                  <Icon name="dollarsign" size={16} />
                  <span className="t-body-bold">{currency}</span>
                </button>
                <span className="text-[var(--text-secondary)]">·</span>
                <button
                  type="button"
                  onClick={toggleLocale}
                  className="px-1.5 h-8 rounded t-body-bold focus:outline-2 focus:outline-offset-2 focus:outline-[var(--border-focus)]"
                  aria-label={`Switch language (current: ${locale})`}
                >
                  {locale}
                </button>
              </div>

              {/* Help */}
              <Link
                href="/help"
                className="flex items-center gap-2 px-3 h-10 rounded-lg hover:bg-[var(--bg-subtle)] transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-[var(--border-focus)]"
              >
                <span className="t-body">Help</span>
                <Icon name="circlequestion" size={20} />
              </Link>

              {/* Sign in */}
              <Button variant="secondary" size="md">
                Sign in
              </Button>

              {/* Join Free - Primary Yellow */}
              <Button variant="primary" size="md">
                Join Free
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex md:hidden items-center justify-center w-12 h-12 rounded-lg hover:bg-[var(--bg-subtle)] transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-[var(--border-focus)]"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              <Icon name={mobileOpen ? "close" : "menu"} size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Navigation Bar */}
      <div className="bg-[var(--bg-page)] border-b border-[var(--border-default)]">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8">
          <nav
            className="hidden md:flex items-center gap-3 py-2.5"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((item) => {
              const active = isActiveTab(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={
                    active
                      ? "relative inline-flex items-center justify-center px-5 h-10 rounded-[var(--radius-full)] bg-gradient-to-b from-[var(--brand-primary)] to-[var(--brand-primary-hover)] border border-[var(--brand-primary-pressed)]/50 text-[var(--text-primary)] shadow-[var(--shadow-1)] transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-[var(--border-focus)]"
                      : "relative inline-flex items-center justify-center px-5 h-10 rounded-[4px] bg-white text-[var(--text-primary)] hover:bg-[var(--brand-tint)] transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-[var(--border-focus)]"
                  }
                >
                  <span className="t-body-bold">{item.label}</span>
                  {item.badge && (
                    <span className="absolute -top-2.5 -right-2 inline-flex items-center justify-center px-2 h-5 bg-[var(--brand-primary)] text-[var(--text-primary)] rounded-[var(--radius-full)] text-[12px] leading-none font-bold">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[var(--border-default)] bg-white">
          <div className="px-4 py-4 space-y-2">
            {/* Mobile Navigation Links */}
            <nav className="space-y-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((item) => {
                const active = isActiveTab(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between px-4 h-12 rounded-lg transition-colors ${
                      active
                        ? "bg-[var(--brand-primary)] text-[var(--text-primary)]"
                        : "hover:bg-[var(--bg-subtle)]"
                    }`}
                  >
                    <span className="t-body-bold">{item.label}</span>
                    {item.badge && (
                      <span className="inline-flex items-center px-2.5 h-6 bg-[var(--brand-primary)] text-[var(--text-primary)] rounded-full t-small-bold">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Mobile Actions */}
            <div className="pt-4 space-y-2 border-t border-[var(--border-default)]">
              <button
                onClick={toggleCurrency}
                className="flex items-center gap-2 w-full px-4 h-12 rounded-lg hover:bg-[var(--bg-subtle)] transition-colors"
              >
                <Image
                  src={currency === "CAD" ? "/svgIcons/canada-flag.svg" : "/svgIcons/us-flag.svg"}
                  alt={currency === "CAD" ? "Canada" : "USA"}
                  width={24}
                  height={24}
                />
                <Icon name="dollarsign" size={16} />
                <span className="t-body">{currency} · {locale}</span>
              </button>

              <Link
                href="/help"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between px-4 h-12 rounded-lg hover:bg-[var(--bg-subtle)] transition-colors"
              >
                <span className="t-body">Help</span>
                <Icon name="circlequestion" size={20} />
              </Link>

              <div className="flex gap-2 pt-2">
                <Button 
                  variant="secondary" 
                  size="md" 
                  className="flex-1"
                >
                  Sign in
                </Button>
                <Button 
                  variant="primary" 
                  size="md" 
                  className="flex-1"
                >
                  Join Free
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
