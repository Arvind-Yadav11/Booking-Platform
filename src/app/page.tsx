import { Navbar } from "@/components/common/Navbar";
import { Hero } from "@/components/home/Hero";
import { Explore } from "@/components/home/Explore";
import { Footer } from "@/components/common/Footer";
import {TopDestinations} from "@/components/home/TopDestination";
import {UniqueProperties} from "@/components/home/UniqueProperty";
import {SkiTrip} from "@/components/home/SkiTrip";
import {FavouriteStay} from "@/components/home/FavouriteStay";
import {WeekendDeals} from "@/components/home/WeekendDeals";
import {Offers} from "@/components/home/Offers";

/**
 * Home Page (/) — composes Navbar, Hero sections, Explore strip, and Footer.
 */
export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <WeekendDeals />
        <Offers />
        <FavouriteStay />
        <SkiTrip />
        <UniqueProperties />
        <TopDestinations />
        <Explore />
      </main>
      <Footer />
    </div>
  );
}
