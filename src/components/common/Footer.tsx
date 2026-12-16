"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Icon, type IconName } from "@/icons/Icon";
import { AppStore } from "./AppStore";

interface FooterColumn {
  heading: string;
  links: { label: string; href: string }[];
}

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: "Explore",
    links: [
      { label: "Destinations", href: "/destinations" },
      { label: "Tours & Trips", href: "/tours" },
      { label: "Experiences", href: "/experiences" },
      { label: "Travel Guides", href: "/guides" },
      { label: "Deals & Offers", href: "/deals" },
    ],
  },
  {
    heading: "Our Services",
    links: [
      { label: "Book Flights", href: "/flights" },
      { label: "Train Tickets", href: "/trains" },
      { label: "Hotel Reservations", href: "/hotels" },
      { label: "Vacation Packages", href: "/packages" },
      { label: "Sustainability", href: "/sustainability" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Press Room", href: "/press" },
      { label: "Sustainability", href: "/sustainability" },
      { label: "Investor Relations", href: "/investors" },
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "Help Center", href: "/help" },
      { label: "Cancellation Options", href: "/cancellation" },
      { label: "Safety Information", href: "/safety" },
      { label: "Contact Us", href: "/contact" },
      { label: "Manage Booking", href: "/manage-booking" },
    ],
  },
  {
    heading: "Partners & Legal",
    links: [
      { label: "List Your Property", href: "/list-property" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Accessibility", href: "/accessibility" },
      { label: "Sitemap", href: "/sitemap" },
    ],
  },
];

const SOCIAL_LINKS: { icon: IconName; label: string; href: string }[] = [
  { icon: "facebook", label: "Facebook", href: "/" },
  { icon: "twitter", label: "Twitter", href: "/" },
  { icon: "instagram", label: "Instagram", href: "/" },
  { icon: "youtube", label: "YouTube", href: "/" },
  { icon: "linkedin", label: "LinkedIn", href: "/" },
  { icon: "tiktok", label: "TikTok", href: "/" }
];

const PAYMENT_METHODS = [
  { name: "Visa", src: "/svgIcons/visa.svg" },
  { name: "American Express", src: "/svgIcons/amex-pay.svg" },
  { name: "Mastercard", src: "/svgIcons/mastercard.svg" },
  { name: "PayPal", src: "/svgIcons/paypal.svg" },
  { name: "Stripe", src: "/svgIcons/stripe.svg" },
  { name: "Apple Pay", src: "/svgIcons/applepay.svg" },
  { name: "Google Pay", src: "/svgIcons/googlepay.svg" },
  { name: "Amazon Pay", src: "/svgIcons/amazon-pay.svg" },
];

/**
 * TravelDestination Footer - matches PDF design
 * Comprehensive footer with brand info, navigation, app download, support, and social links
 */
export function Footer() {
  const [language, setLanguage] = useState<"EN" | "FR">("EN");
  const [currency, setCurrency] = useState<"USD" | "CAD">("USD");

  return (
    <footer className="bg-white border-t border-[var(--border-default)] mt-auto overflow-x-hidden">
      {/* Main Footer Content */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 min-[1200px]:px-0 py-10">
        {/* Top Section: Brand (left), GET THE APP + 24/7 SUPPORT (right), Action Row (below) */}
        <div className="pb-10 border-b border-[var(--border-default)]">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10">
            {/* Brand Section */}
            <div className="flex flex-col">
              <Link
                href="/"
                className="inline-flex flex-col w-fit focus:outline-2 focus:outline-offset-2 focus:outline-[var(--border-focus)]"
              >
                <Image
                  src="/svgIcons/Logo.svg"
                  alt="TravelDestination"
                  width={260}
                  height={65}
                  className="h-14 md:h-16 w-auto"
                />
                <span className="pl-[54px] md:pl-[62px] -mt-2 text-[13px] leading-4 font-bold text-[var(--ink-700)]">
                  slogan here
                </span>
              </Link>
              <p className="mt-4 t-body text-[var(--text-secondary)] max-w-md">
                Curated journeys, honest prices, and local expertise in 90+ countries.
                We help you travel deeper not just further.
              </p>
            </div>

            {/* Right Group: App Download + 24/7 Support */}
            <div className="flex flex-col sm:flex-row items-start gap-10 lg:gap-14 lg:pt-1">
              <AppStore
                title="GET THE APP"
                appleStoreUrl="https://apps.apple.com/app/traveldestination"
                googlePlayUrl="https://play.google.com/store/apps/details?id=com.traveldestination"
              />

              {/* 24/7 Support Section */}
              <div className="flex flex-col gap-3">
                <h3 className="t-caption text-[var(--text-secondary)]">
                  24/7 SUPPORT
                </h3>
                <div className="flex flex-col gap-1">
                  <Link
                    href="tel:+15121000000"
                    className="inline-flex items-center gap-2 t-body-bold text-[var(--text-primary)] hover:underline whitespace-nowrap"
                  >
                    <Icon
                      name="headset"
                      size={16}
                      className="text-[var(--info)]"
                    />
                    <span>+1 51 210 000 0</span>
                  </Link>
                  <p className="t-small text-[var(--text-secondary)]">
                    Average reply: 3 min
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Row: Join Travel Rewards (left) + Back to top (right) */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 w-fit px-5 h-12 bg-[var(--brand-primary)] text-[var(--text-primary)] rounded-[var(--radius-md)] hover:bg-[var(--brand-primary-hover)] transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-[var(--border-focus)]"
            >
              <Icon name="gift" size={20} />
              <span className="t-body-bold">Join Travel Rewards</span>
            </Link>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-2 min-h-[48px] px-2 text-[var(--info)] hover:underline t-body-bold focus:outline-2 focus:outline-offset-2 focus:outline-[var(--border-focus)]"
            >
              <span>Back to top</span>
              <Icon name="arrowup" size={16} />
            </button>
          </div>
        </div>

        {/* Navigation Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8 py-10 border-b border-[var(--border-default)]">
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.heading} className="flex flex-col gap-3 min-w-0">
              <h3 className="t-body-bold text-[var(--text-primary)]">
                {column.heading}
              </h3>
              <ul className="flex flex-col gap-2">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="t-small text-[var(--text-secondary)] hover:text-[var(--text-link)] hover:underline transition-colors focus:outline-2 focus:outline-offset-2 focus:outline-[var(--border-focus)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section: Language/Currency, Social, Copyright, Payment */}
        <div className="pt-8 flex flex-col gap-6">
          {/* Language/Currency & Social Links Row */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            {/* Language & Currency Selectors */}
            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
              {/* Language Selector */}
              <button
                type="button"
                onClick={() => setLanguage(language === "EN" ? "FR" : "EN")}
                className="inline-flex items-center gap-2 px-3.5 min-h-[40px] py-2 bg-white border border-[var(--border-default)] rounded-lg hover:border-[var(--border-strong)] transition-colors whitespace-nowrap shrink-0 focus:outline-2 focus:outline-offset-2 focus:outline-[var(--border-focus)]"
              >
                <Icon name="globe" size={16} />
                <span className="t-body whitespace-nowrap">
                  {language === "EN" ? "English / Français" : "Français / English"}
                </span>
                <Icon name="chevron-down" size={16} />
              </button>

              {/* Currency Selector */}
              <button
                type="button"
                onClick={() => setCurrency(currency === "USD" ? "CAD" : "USD")}
                className="inline-flex items-center gap-2 px-3.5 min-h-[40px] py-2 bg-white border border-[var(--border-default)] rounded-lg hover:border-[var(--border-strong)] transition-colors whitespace-nowrap shrink-0 focus:outline-2 focus:outline-offset-2 focus:outline-[var(--border-focus)]"
              >
                <Icon name="dollarsign" size={16} />
                <span className="t-body whitespace-nowrap">{currency} $</span>
                <Icon name="chevron-down" size={16} />
              </button>
            </div>

            {/* Social Links */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 w-full md:w-auto">
              <span className="t-body-bold text-[var(--text-secondary)] whitespace-nowrap">
                FOLLOW US
              </span>
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                {SOCIAL_LINKS.map((social) => (
                  <Link
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-10 h-10 bg-white border border-[var(--border-default)] rounded-full hover:border-[var(--border-strong)] hover:bg-[var(--bg-subtle)] transition-all shrink-0 focus:outline-2 focus:outline-offset-2 focus:outline-[var(--border-focus)]"
                    aria-label={social.label}
                  >
                    <Icon name={social.icon} size={20} />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Copyright & Payment Methods Row */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pt-6 border-t border-[var(--border-default)]">
            {/* Copyright */}
            <p className="t-small text-[var(--text-secondary)]">
              © 2026 Travel Destination Ltd. All rights reserved.
            </p>

            {/* Payment Methods */}
            <div className="flex items-center gap-3 flex-wrap">
              {PAYMENT_METHODS.map((method) => (
                <div
                  key={method.name}
                  className="flex items-center justify-center w-12 h-8 bg-white border border-[var(--border-default)] rounded"
                  title={method.name}
                >
                  <Image
                    src={method.src}
                    alt={method.name}
                    width={100}
                    height={100}
                    className="w-auto h-10 object-contain "
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Footer Illustration */}
      <div className="hidden lg:block w-full">
        <Image
          src="/Footer/Footer_Image.webp"
          alt="footer-illustration"
          width={1344}
          height={756}
          sizes="100vw"
          className="w-full h-auto block"
        />
      </div>
    </footer>
  );
}
