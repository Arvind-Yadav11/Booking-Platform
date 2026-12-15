import { Navbar } from "@/components/common/Navbar";
import { Hero } from "@/components/home/Hero";
import { Footer } from "@/components/common/Footer";

/**
 * Home Page (/) — composes Navbar, Hero sections, and Footer.
 */
export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
      </main>
      <Footer />
    </div>
  );
}
