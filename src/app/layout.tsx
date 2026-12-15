import type { Metadata } from "next";
import { Lato } from "next/font/google";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import "./globals.css";
import "../styles/components.css";

// Prevent Font Awesome from injecting duplicate CSS at runtime in Next.js
config.autoAddCss = false;

const lato = Lato({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "700", "900"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Wayfinder — Travel Booking",
    template: "%s | Wayfinder",
  },
  description:
    "A warm welcome. A clear way forward. Find your next escape across Canada & the USA.",
};

/**
 * Root layout wrapping all Next.js App Router routes via `{children}`.
 * Any route created under `src/app/<route>/page.tsx` automatically inherits
 * the Lato font, Wayfinder CSS tokens, and metadata template defined here.
 */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${lato.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[var(--bg-page)] text-[var(--text-primary)]">
        {children}
      </body>
    </html>
  );
}
